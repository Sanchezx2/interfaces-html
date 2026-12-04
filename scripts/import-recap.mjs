import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const RAW_DIR = path.resolve(ROOT_DIR, "assets/audio/_raw");
const OUT_DIR = path.resolve(ROOT_DIR, "assets/audio/recap");
const SNIPPET_FILE = path.resolve(ROOT_DIR, "assets/audio/_recap-snippet.js");
const MUSIC_DATA_FILE = path.resolve(ROOT_DIR, "js/data/music.js");

const BITRATE = "112k";
const AUDIO_EXTS = new Set([".mp3", ".m4a", ".wav", ".flac", ".ogg", ".opus", ".webm", ".aac"]);

function slugify(text) {
  const normalized = String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return normalized || "pista";
}

function cleanTrackTitle(filename) {
  let title = path.basename(filename, path.extname(filename));
  // Quita IDs entre corchetes típicos de yt-dlp: [L-xH8AZhh4w]
  title = title.replace(/\s*\[[a-zA-Z0-9_-]{6,}\]\s*/g, " ");
  // Quita etiquetas habituales de YouTube entre paréntesis o corchetes
  title = title.replace(
    /\s*[\(\[]\s*(official\s*(music\s*)?(lyric\s*)?(video|audio|visualizer)|lyrics?|audio|visualizer|hd|4k|video\s*oficial|letra)\s*[\)\]]/gi,
    " "
  );
  return title.replace(/\s+/g, " ").trim() || "Pista sin título";
}

function readExistingArtistIds() {
  if (!fs.existsSync(MUSIC_DATA_FILE)) return new Set();
  const content = fs.readFileSync(MUSIC_DATA_FILE, "utf8");
  const ids = new Set();
  const re = /id:\s*["']([^"']+)["']/g;
  let match;
  while ((match = re.exec(content)) !== null) {
    ids.add(match[1]);
  }
  return ids;
}

function formatMB(bytes) {
  return (bytes / (1024 * 1024)).toFixed(2);
}

function escapeJsString(str) {
  return String(str).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function ensureDirectories() {
  fs.mkdirSync(RAW_DIR, { recursive: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

function collectRawGroups() {
  const groups = [];
  const entries = fs.readdirSync(RAW_DIR, { withFileTypes: true });

  const looseFiles = entries
    .filter((e) => e.isFile() && AUDIO_EXTS.has(path.extname(e.name).toLowerCase()))
    .map((e) => path.join(RAW_DIR, e.name));

  if (looseFiles.length > 0) {
    groups.push({ artistName: "Varios", files: looseFiles });
  }

  const dirs = entries
    .filter((e) => e.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name, "es"));

  for (const dir of dirs) {
    const dirPath = path.join(RAW_DIR, dir.name);
    const files = fs
      .readdirSync(dirPath, { withFileTypes: true })
      .filter((e) => e.isFile() && AUDIO_EXTS.has(path.extname(e.name).toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name, "es"))
      .map((e) => path.join(dirPath, e.name));

    if (files.length > 0) {
      groups.push({ artistName: dir.name, files });
    }
  }

  return groups;
}

function checkFfmpegAvailable() {
  const probe = spawnSync("ffmpeg", ["-version"], { encoding: "utf8" });
  return !probe.error && probe.status === 0;
}

function uniqueOutputName(baseSlug, usedNames) {
  let candidate = `${baseSlug}.m4a`;
  let counter = 2;
  while (usedNames.has(candidate)) {
    candidate = `${baseSlug}-${counter}.m4a`;
    counter += 1;
  }
  usedNames.add(candidate);
  return candidate;
}

function main() {
  ensureDirectories();
  const groups = collectRawGroups();

  if (groups.length === 0) {
    console.log("No hay audios pendientes en assets/audio/_raw/.");
    console.log("");
    console.log("Cómo usarlo:");
    console.log("  1. Crea una subcarpeta por artista dentro de assets/audio/_raw/");
    console.log("     Ejemplo: assets/audio/_raw/The Weeknd/  o  assets/audio/_raw/Bad Bunny/");
    console.log("  2. Suelta ahí las canciones descargadas (.mp3, .m4a, .webm, .opus, .wav...)");
    console.log("  3. Vuelve a ejecutar: npm run audio:import");
    process.exit(0);
  }

  if (!checkFfmpegAvailable()) {
    console.error("ERROR: No se encontró `ffmpeg` en el PATH del sistema.");
    console.error("Instala FFmpeg o añádelo al PATH antes de ejecutar npm run audio:import.");
    process.exit(1);
  }

  const existingIds = readExistingArtistIds();
  let convertedCount = 0;
  let skippedCount = 0;
  let failedCount = 0;
  let totalRawBytes = 0;
  let totalOutBytes = 0;

  const snippetSections = [];

  for (const group of groups) {
    const artistSlug = slugify(group.artistName);
    const artistOutDir = path.join(OUT_DIR, artistSlug);
    fs.mkdirSync(artistOutDir, { recursive: true });

    const usedNames = new Set();
    const trackLines = [];
    const isExisting = existingIds.has(artistSlug);

    console.log(`\n→ Procesando ${group.artistName} (${group.files.length} archivos)...`);

    for (const inPath of group.files) {
      const cleanTitle = cleanTrackTitle(inPath);
      const outFile = uniqueOutputName(slugify(cleanTitle), usedNames);
      const outPath = path.join(artistOutDir, outFile);
      const rawStats = fs.statSync(inPath);
      totalRawBytes += rawStats.size;

      if (fs.existsSync(outPath)) {
        const existingStats = fs.statSync(outPath);
        totalOutBytes += existingStats.size;
        skippedCount += 1;
        console.log(`  [OMITIDO] Ya existe recap/${artistSlug}/${outFile}`);
      } else {
        const res = spawnSync(
          "ffmpeg",
          [
            "-y",
            "-i",
            inPath,
            "-vn",
            "-c:a",
            "aac",
            "-b:a",
            BITRATE,
            "-ar",
            "44100",
            "-ac",
            "2",
            "-movflags",
            "+faststart",
            outPath
          ],
          { encoding: "utf8" }
        );

        if (res.error || res.status !== 0 || !fs.existsSync(outPath)) {
          failedCount += 1;
          console.error(`  [ERROR] No se pudo convertir ${path.basename(inPath)}`);
          continue;
        }

        const outStats = fs.statSync(outPath);
        totalOutBytes += outStats.size;
        convertedCount += 1;
        console.log(
          `  [OK] ${path.basename(inPath)} → recap/${artistSlug}/${outFile} (${formatMB(rawStats.size)} MB → ${formatMB(outStats.size)} MB)`
        );
      }

      if (isExisting) {
        trackLines.push(`"${escapeJsString(cleanTitle)} | recap/${artistSlug}/${outFile}"`);
      } else {
        trackLines.push(`"${escapeJsString(cleanTitle)} | ${outFile}"`);
      }
    }

    if (trackLines.length === 0) continue;

    if (isExisting) {
      snippetSections.push(
        `// === ARTISTA EXISTENTE: ${group.artistName} (id: "${artistSlug}") ===\n` +
          `// Pega estas líneas dentro de su array \`tracks\` en js/data/music.js:\n` +
          trackLines.map((l) => `${l},`).join("\n")
      );
    } else {
      snippetSections.push(
        `// === ARTISTA NUEVO: ${group.artistName} ===\n` +
          `// Guarda su foto en assets/images/artists/${artistSlug}.jpg y pega este bloque en \`rawMusicArtists\` (js/data/music.js):\n` +
          `{\n` +
          `  id: "${artistSlug}",\n` +
          `  name: "${escapeJsString(group.artistName)}",\n` +
          `  subtitle: "RECAP · BANDA SONORA",\n` +
          `  desc: "Recuerdo o nota sobre este artista...",\n` +
          `  quote: "“Tu frase aquí.”",\n` +
          `  image: "assets/images/artists/${artistSlug}.jpg",\n` +
          `  focus: "50% 25%",\n` +
          `  audioDir: "recap/${artistSlug}/",\n` +
          `  tracks: [\n` +
          trackLines.map((l) => `    ${l}`).join(",\n") +
          `\n  ]\n` +
          `},`
      );
    }
  }

  const header =
    `/* ============================================================================\n` +
    `   BLOQUES GENERADOS AUTOMÁTICAMENTE DESDE assets/audio/_raw/\n` +
    `   Copia lo que necesites en js/data/music.js\n` +
    `   ============================================================================ */\n\n`;

  fs.writeFileSync(SNIPPET_FILE, header + snippetSections.join("\n\n") + "\n", "utf8");

  console.log("\n========================================================");
  console.log("Resumen de importación:");
  console.log(`  Convertidos: ${convertedCount}`);
  console.log(`  Omitidos (ya existían): ${skippedCount}`);
  if (failedCount > 0) console.log(`  Con error: ${failedCount}`);
  console.log(`  Peso origen: ${formatMB(totalRawBytes)} MB → Salida (.m4a ${BITRATE}): ${formatMB(totalOutBytes)} MB`);
  console.log(`  Snippet generado en: assets/audio/_recap-snippet.js`);
  console.log("========================================================");

  if (failedCount > 0) {
    process.exit(1);
  }
}

main();
