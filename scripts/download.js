require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { containerClient } = require("../config/azure");

const downloadDir = "./downloads";
if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir);

async function downloadFiles() {
  try {
    for await (const blob of containerClient.listBlobsFlat()) {
      const blobClient = containerClient.getBlobClient(blob.name);
      const blockBlobDownload = await blobClient.download();
      const destPath = path.join(downloadDir, path.basename(blob.name));

      const writeStream = fs.createWriteStream(destPath);
      await new Promise((resolve, reject) => {
        blockBlobDownload.readableStreamBody
          .pipe(writeStream)
          .on("finish", resolve)
          .on("error", reject);
      });

      console.log(`⬇️ Downloaded: ${blob.name}`);
    }
  } catch (err) {
    console.error("Download failed:", err);
  }
}

downloadFiles();
