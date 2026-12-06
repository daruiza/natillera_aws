// Genera records/estado-proyecto.html inyectando records/estado-proyecto.json en la plantilla.
// Uso (desde la raíz del repo): node .agents/skills/estado-proyecto/scripts/build-html.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const skillDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = resolve(skillDir, "..", "..", "..");
const jsonPath = join(repoRoot, "records", "estado-proyecto.json");
const htmlPath = join(repoRoot, "records", "estado-proyecto.html");

const data = JSON.parse(readFileSync(jsonPath, "utf8"));
for (const key of ["project", "generatedAt", "fronts", "requirements", "releases", "decisions", "openQuestions", "gaps", "nextSteps", "history"]) {
  if (!(key in data)) throw new Error(`Falta la clave "${key}" en ${jsonPath}`);
}

const template = readFileSync(join(skillDir, "assets", "plantilla.html"), "utf8");
const payload = JSON.stringify(data).replace(/</g, "\\u003c");
writeFileSync(htmlPath, template.replace("/*__DATA__*/{}", payload), "utf8");
console.log(`OK: ${htmlPath}`);
