import { fork } from "node:child_process";
import { readdirSync, watchFile, writeFileSync } from "node:fs";
import { compile } from "sass";

// Проверяю время изменения файлов, чтобы отслеживать правки и в WSL на диске Windows
function watch(file, onChange) {
  watchFile(file, { interval: 400 }, (current, previous) => {
    if (current.mtimeMs !== previous.mtimeMs) {
      onChange();
    }
  });
}

function buildStyles() {
  try {
    const result = compile("../client/styles/style.scss");
    writeFileSync("../client/style.css", result.css);
    console.log("Стили собраны");
    return true;
  } catch (error) {
    console.error(error.message);
    return false;
  }
}

buildStyles();
let server = fork("index.js", ["--dev"]);

// Сначала собираю стили, чтобы страница обновилась уже с новым CSS
for (const name of readdirSync("../client", { recursive: true })) {
  if (!/\.(html|js|scss|svg|css)$/.test(name) || name === "style.css") {
    continue;
  }
  watch("../client/" + name, () => {
    if (name.endsWith("routes.js")) return restartServer();
    if (name.endsWith(".scss") && !buildStyles()) {
      return;
    }
    if (server.connected) {
      server.send("reload");
    }
  });
}

function restartServer() {
  if (server.exitCode !== null || server.signalCode !== null) {
    server = fork("index.js", ["--dev"]);
  } else if (!server.killed) {
    server.once("exit", () => {
      server = fork("index.js", ["--dev"]);
    });
    server.kill();
  }
}

for (const file of ["index.js", "constants/index.js", "api/health.js", "api/movies.js", ".env"]) {
  watch(file, restartServer);
}

process.on("exit", () => server.kill());
