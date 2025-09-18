require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { containerClient } = require("../config/azure");

const folderPath = "./uploads";

async function uploadFiles() {
  try {
    const files = fs.readdirSync(folderPath);

    for (const fileName of files) {
      const filePath = path.join(folderPath, fileName);
      const blockBlobClient = containerClient.getBlockBlobClient(fileName);

      await blockBlobClient.uploadFile(filePath);
      console.log(`✅ Uploaded: ${fileName}`);
    }
  } catch (err) {
    console.error("Upload failed:", err);
  }
}

uploadFiles();
