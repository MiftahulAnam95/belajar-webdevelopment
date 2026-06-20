const fs = require("node:fs");
const path = require("node:path");

const topics = [
  "html",
  "git",
  "css",
  "web-fundamental",
  "javascript",
  "debugging-backend",
  "sql",
  "database-design",
  "php",
  "laravel",
  "testing",
  "system-design",
  "devops",
  "security",
  "performance",
];

const root = path.resolve(__dirname, "..");

function pageTemplate(topic, lesson) {
  return `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#f97316" />
    <meta name="description" content="Materi Fullstack Sheets" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Finlandica:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../../../styles.css" />
    <script defer src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
    <script defer src="../../../app.js"></script>
  </head>
  <body data-page="lesson" data-topic="${topic}" data-lesson="${lesson}">
    <main id="lessonPage"></main>
  </body>
</html>
`;
}

topics.forEach((topic) => {
  for (let lesson = 0; lesson < 6; lesson += 1) {
    const directory = path.join(root, "materi", topic, String(lesson + 1).padStart(2, "0"));
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, "index.html"), pageTemplate(topic, lesson));
  }
});

console.log(`Generated ${topics.length * 6} static lesson pages.`);
