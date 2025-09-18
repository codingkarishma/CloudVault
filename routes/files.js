const express = require("express");
const multer = require("multer");
const { containerClient } = require("../config/azure");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

/** Upload file */
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).send("No file uploaded.");

    const blobName = `${Date.now()}_${req.file.originalname.replace(/\s+/g, "_")}`;
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    await blockBlobClient.uploadData(req.file.buffer, {
      blobHTTPHeaders: { blobContentType: req.file.mimetype },
    });

    res.json({
      message: "✅ File uploaded successfully",
      name: blobName,
      url: blockBlobClient.url,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).send("Upload failed.");
  }
});

/** List files */
router.get("/files", async (req, res) => {
  try {
    const files = [];
    for await (const blob of containerClient.listBlobsFlat()) {
      files.push({
        name: blob.name,
        url: `${containerClient.url}/${blob.name}`,
        lastModified: blob.properties.lastModified,
      });
    }
    res.json(files);
  } catch (error) {
    console.error("List error:", error);
    res.status(500).send("Error listing files.");
  }
});

/** Download file */
router.get("/download/:filename", async (req, res) => {
  try {
    const filename = req.params.filename;
    const blobClient = containerClient.getBlobClient(filename);
    const downloadBlockBlobResponse = await blobClient.download();

    res.setHeader("Content-Disposition", `attachment; filename=${filename}`);
    downloadBlockBlobResponse.readableStreamBody.pipe(res);
  } catch (error) {
    console.error("Download error:", error);
    res.status(500).send("Download failed.");
  }
});

/** Delete file */
router.delete("/delete/:filename", async (req, res) => {
  try {
    const filename = req.params.filename;
    const blockBlobClient = containerClient.getBlockBlobClient(filename);
    await blockBlobClient.deleteIfExists();
    res.json({ message: `🗑️ ${filename} deleted successfully.` });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ error: "Delete failed." });
  }
});

module.exports = router;
