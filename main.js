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

  console.log(`${folderPath} -> папка`);

  for (let j = 1; j <= 5; j++) {
    const filePath = path.join(folderPath, `file_${j}.txt`);

    fs.writeFileSync(filePath, `Це файл ${j} у папці ${i}`);

    console.log(`${filePath} -> файл`);
  }
}