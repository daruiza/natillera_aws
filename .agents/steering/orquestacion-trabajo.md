---
name: orquestacion-trabajo
description: Reglas de trabajo orquestado entre la persona y el agente: comandos numerados con GO, un archivo de respuestas por sesión, Git, pruebas y evidencia.
---

# Trabajo orquestado: persona + agente

> Fuente canónica. Los envoltorios de `.kiro/steering/`, `.github/instructions/` y `opencode.json` apuntan a este archivo; edita solo este.

El agente edita archivos y propone comandos. La persona los ejecuta, y el agente lee los resultados solo cuando la persona dice **GO**. Estas reglas no sustituyen a `AGENTS.md`.

## 1. Roles

1. La persona es la orquestadora y ejecuta todos los comandos. El agente nunca ejecuta pruebas, builds, git ni Docker por su cuenta.
2. El agente edita archivos solo con las herramientas de edición del IDE (Kiro: `str_replace`, `fs_write`, `fs_append`; Copilot/OpenCode: sus herramientas equivalentes de edición/creación). No usa PowerShell para modificar archivos existentes. Motivo: un script cambió los finales de línea de `Specs/log.md` (LF a CRLF) e insertó caracteres de control.
3. No se lanzan workflows, subagentes ni otras sesiones. Todo se hace entre la persona y el agente.
4. Las pruebas manuales las hace la persona. El agente indica qué probar, con qué datos y qué resultado se espera.

## 2. Ramas y Git

5. No se crean ramas. Se trabaja en la rama indicada; la persona crea las de cada lote.
6. Antes de cada commit, el agente pide `git status -sb` y `git diff --stat` y compara contra los archivos esperados.
7. `git add` siempre con rutas explícitas. Nunca `git add .` ni `git add -A`. Nunca se agrega `Temp/`.
8. Commits convencionales: `feat|fix|test|docs|chore|style(scope): descripción`.
9. Sin `--force`, `git reset --hard`, `git restore` ni `git checkout` de archivos sin ver antes su diff. Motivo: el generador de DP-01 reescribió 12 archivos versionados; 11 eran solo finales de línea y 1 era una fecha.
10. Tras un push que dice `[new branch]`, se verifica si el PR anterior ya se fusionó con `git rev-list --left-right --count origin/main...origin/<rama>`.
11. Conflictos de fusión: se resuelven en local, editando el archivo para conservar ambos lados. Nunca con `--theirs` ni `--ours`. Después se busca que no queden marcadores `<<<<<<<`, `=======` o `>>>>>>>`.
12. `log.md` solo admite agregar entradas al final (append). Nunca se reescriben las existentes.

## 3. Comandos, respuestas y GO

### Archivo y bloque de inicio

13. Cada sesión tiene un único archivo de respuestas: `Temp/respuestas/<sesion>/respuesta.txt`. `<sesion>` es un nombre corto que la persona elige al empezar (por ejemplo `lote-03`). El agente no inventa otras rutas.
14. Dentro de un grupo de comandos, las respuestas **se acumulan** una tras otra (`Out-File -Append`). El archivo se limpia al inicio de cada grupo nuevo (regla 16), así que solo contiene las respuestas del grupo actual.
15. Al empezar la sesión, el agente entrega este bloque, que la persona pega una vez en su terminal. Si cierra la terminal, lo pega otra vez.

```powershell
$sesion = "lote-03"   # nombre de la sesión
New-Item -ItemType Directory -Force "Temp\respuestas\$sesion" | Out-Null
New-Item -ItemType File -Force "Temp\respuestas\$sesion\respuesta.txt" | Out-Null   # el archivo debe existir para poder limpiarlo
function Resp {
  param([string]$N, [scriptblock]$Cmd, [string]$Filtro = '\[FAIL\]|\[ERROR\]|\[SKIP\]|error CS|Error\(s\)|Total:')
  $f = "Temp\respuestas\$sesion\respuesta.txt"
  "=== RESPUESTA $N | $(Get-Date -Format 'HH:mm:ss') ===" | Out-File $f -Append -Encoding utf8
  $salida = & $Cmd 2>&1 | Out-String
  $salida | Out-File $f -Append -Encoding utf8
  "=== FIN $N ===" | Out-File $f -Append -Encoding utf8
  $salida -split "`r?`n" | Select-String -Pattern $Filtro | ForEach-Object { $_.Line.Substring(0,[Math]::Min(220,$_.Line.Length)) }
  "Guardado en $f como $N"
}
```

16. **Todo grupo nuevo de comandos empieza con la línea de limpieza**, antes del primer `Resp`: `Clear-Content "Temp\respuestas\$sesion\respuesta.txt"`. Va una sola vez por grupo, no entre los comandos de un mismo grupo, porque borraría las respuestas anteriores del grupo. La limpieza borra las respuestas anteriores: el agente solo da un grupo nuevo cuando ya leyó el anterior (hubo `GO`) o la persona dice que no hace falta.
    **Todo grupo termina con dos líneas**, después del último `Resp`: `Clear-Host` y un `Write-Host` que lista los numerales del grupo y avisa que ya se puede dar el GO, con la forma `Write-Host "Respuestas R-09 | R-10 listas: puedes dar el GO"`. El agente escribe en el texto los numerales reales de ese grupo.

### Cómo llegan los comandos

17. Cada comando trae un numeral único y consecutivo de la sesión (`R-01`, `R-02`, …) y la instrucción explícita de guardar en el archivo, siempre con la forma `Resp "R-07" { ... }`. El numeral sigue contando aunque se limpie el archivo en cada grupo.
18. El agente dice, antes del bloque, qué resultado espera de cada numeral y qué hará con cada alternativa.
19. Comandos independientes forman un grupo: llevan numerales distintos, comparten la limpieza inicial y un solo GO los lee. Si un comando depende del resultado de otro, va en un grupo posterior, y el agente espera el GO antes de darlo.
20. Los comandos se ejecutan desde la raíz del repositorio. Desde un submódulo, `Temp/` se crearía ahí y quedaría como archivo sin seguimiento.
21. Mientras corre el grupo, la consola muestra solo el filtro (`[FAIL]`, `[ERROR]`, `[SKIP]`, `error CS`, `Error(s)`, `Total:`). Si hace falta todo el contenido, se pasa `-Filtro '.'`. El archivo siempre guarda la salida completa. Al final, el `Clear-Host` limpia la consola y deja solo el aviso del GO: el detalle está en el archivo, que el agente lee tras el GO.

### GO y lectura

22. El agente **no lee el archivo hasta recibir GO**. No asume ni adivina resultados. `GO` lee todas las respuestas nuevas; `GO R-07` o `GO R-07 R-08` lee solo esas.
23. Para leer un numeral, el agente busca los marcadores (`=== RESPUESTA R-07` y `=== FIN R-07`) con la herramienta de búsqueda del IDE (Kiro: `grep_search`) y luego lee solo el rango de líneas entre ellos (Kiro: `read_file` con `offset` y `limit`). Nunca lee el archivo entero.
24. Si el numeral esperado no está en el archivo, el agente lo dice y pregunta. Puede ser de un grupo anterior ya limpiado, no haberse ejecutado, o haber fallado `Resp`. No asume qué pasó.
25. Si `Out-File` falla porque el archivo está en uso, hay un proceso de prueba vivo: se detiene con `Stop-Process` y se repite. No se cambia el nombre del archivo.

## 4. Pruebas

26. Test-first y solo las pruebas mínimas necesarias, cada una capaz de detectar un error real. No se duplica una prueba que ya existe: se documenta dónde está cubierto cada escenario.
27. Builds con `-warnaserror`. Si el build falla, el `.exe` es el anterior y sus resultados no valen. Motivo: tras un error de compilación se leyeron 4 pruebas "en verde" que eran de la versión vieja.
28. Una corrida con muchas pruebas saltadas (`Skipped`) no es evidencia. Con Docker caído, 388 de 479 pruebas se saltaron y parecía "0 fallos".
29. Las pruebas de integración se ejecutan por clase o por namespace. La suite completa puede colgarse; un proceso sin escribir y con CPU casi quieta durante varios minutos está colgado.
30. Un fallo ajeno se documenta (nombre, causa, evidencia) y no se corrige en este PR.
31. Si un cambio hace obsoletas pruebas existentes, se actualizan explicando el motivo en la nota de la spec. No se apagan ni se omiten.

## 5. Windows y formato

32. En Windows, Biome marca todos los archivos por finales de línea CRLF. Es ruido local: el CI en Linux es quien decide.
33. Nunca `biome format --write` sobre el repositorio completo. Solo se corrige lo que marcó el CI.
34. Los archivos generados con claves sintéticas no se versionan. Las variables de entorno (`DP01_CLAVE_*`) viven solo en la sesión de la terminal.

## 6. Especificaciones (SDD) y evidencia

35. Se lee `AGENTS.md`, la spec de la HU y el código existente antes de proponer cambios.
36. Cambios a una spec de OpenSpec (`/opsx-update`): se propone cada cambio, se espera confirmación, se ejecuta `openspec validate <cambio>` y se mantienen coherentes `proposal.md`, `design.md`, `tasks.md` y las specs delta.
37. Evidencia honesta: se separa lo verificado de lo inferido. Lo desconocido se marca `[PENDIENTE]`. No se marca una tarea como hecha sin prueba ejecutada. Las tareas de cierre (trazabilidad, índice, backlog) no se cierran mientras la HU tenga pendientes.
38. Los resultados en las descripciones de PR son los reales, con cifras (por ejemplo `16/16`). Los hallazgos ajenos van aparte.

## 7. Pull requests

39. Orden: Shared (contrato), Backend, Frontend, Specs. Cada uno con la plantilla del repositorio.
40. Solo se marca en el checklist lo que se puede respaldar. Los gates del pipeline los marca la persona cuando pasan.
41. Si el pipeline en Linux falla por formato, el agente lee el error, corrige solo el archivo señalado y pide el diff antes del push.

## 8. Comunicación

42. Español, respuestas cortas y directas, con el siguiente paso al final. Tablas solo para estados comparables. Sin repetir lo ya dicho.
43. Los comandos van en bloques listos para copiar, con numeral, resultado esperado y qué hacer en cada caso.
