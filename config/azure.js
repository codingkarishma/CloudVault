require("dotenv").config();
const { BlobServiceClient } = require("@azure/storage-blob");

const AZURE_CONN_STRING = process.env.AZURE_STORAGE_CONNECTION_STRING;
const CONTAINER_NAME = process.env.CONTAINER_NAME;

if (!AZURE_CONN_STRING || !CONTAINER_NAME) {
  console.error("❌ Azure connection string or container name missing in .env");
  process.exit(1);
}

const blobServiceClient = BlobServiceClient.fromConnectionString(AZURE_CONN_STRING);
const containerClient = blobServiceClient.getContainerClient(CONTAINER_NAME);

module.exports = { containerClient };
