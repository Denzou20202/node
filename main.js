const fs = require("fs");
const path = require("path");

const baseFolder = path.join(__dirname, "baseFolder");

if (!fs.existsSync(baseFolder)) {
  fs.mkdirSync(baseFolder);
  console.log(`${baseFolder} -> папка`);
}

for (let i = 1; i <= 5; i++) {

  const folderPath = path.join(baseFolder, `folder_${i}`);
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
  }

  for (let j = 1; j <= 5; j++) {

    const filePath = path.join(folderPath, `file_${j}.txt`);
    fs.writeFileSync(
      filePath,
      `Це файл ${j} у папці ${i}`
    );
  }
}

function checkItems(currentPath) {

  const items = fs.readdirSync(currentPath);
  for (const item of items) {

    const fullPath = path.join(currentPath, item);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      console.log(`${fullPath} -> папка`);
      checkItems(fullPath);

    } else if (stats.isFile()) {
      console.log(`${fullPath} -> файл`);
    }
  }
}

console.log("\nПеревірка структури:\n");
checkItems(baseFolder);