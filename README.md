# 📂 CloudVault  

## 🔹 Overview  
**CloudVault** is a secure file vault application deployed on an **Azure Virtual Machine**.  
It allows users to upload, store, and manage files using **Azure Blob Storage** with features like **versioning, access control, and automation scripts**.  

This project demonstrates **VM setup, web app deployment, and cloud storage integration** as part of Cloud Computing Lab Assignments.  

---

## 🔹 Features  

1. **Upload & Store Files**  
   - Upload PDFs, images, documents, ZIPs, etc.  
   - Files stored in **Azure Blob Storage**.  

2. **Versioning (Planned/Configurable)**  
   - Enable versioning at the container level to restore old file versions.  

3. **Access Control**  
   - **Public**: Anyone with link can access.  
   - **Private**: Only admin/uploader can access.  
   - **Signed URL**: Temporary secure links for file sharing.  

4. **File Management**  
   - List uploaded files with metadata (name, size, upload time, version).  
   - Download via direct/public links or signed URLs.  

5. **Admin Scripts (Automation)**  
   - **Bulk Upload**: Upload an entire local folder to Azure Storage.  
   - **Bulk Download**: Download all files from cloud storage into local backup.  

---

## 🔹 Tech Stack  

- **Backend:** Node.js (Express.js)  
- **Storage:** Azure Blob Storage  
- **VM Host:** Azure VM (Ubuntu, free tier)  
- **Reverse Proxy:** Apache2 (serving app behind port 80 → 3000)  
- **Automation Scripts:** Node.js with Azure SDK  
- **Frontend:** Static HTML + CSS (upload form, file list)  

---

## 🔹 Project Structure  

cloud-app/
│── .env
│── package.json
│── server.js
│
├── config/
│   └── azure.js
│
├── routes/
│   └── files.js
│
├── scripts/
│   ├── upload.js
│   └── download.js
│
├── uploads/      # local folder for uploads (optional)
└── downloads/    # local folder for downloads (auto-created)

---

## 🔹 Deployment Workflow  

1. **Azure VM Setup**  
   - Created an **Ubuntu VM** on Microsoft Azure free account.  
   - Installed Node.js, npm, and Apache2.  
   - Configured Apache as **reverse proxy** → routes traffic from `http://<VM_IP>` to Node.js app.  

2. **App Deployment**  
   - App runs on port `3000`.  
   - Apache serves it on **port 80**.  
   - Accessible at: `http://<VM_PUBLIC_IP>`  

3. **File Storage**  
   - Uploaded files are stored in an **Azure Blob Storage container**.  
   - Download links generated from Azure.  

4. **Automation Scripts**  
   - `node scripts/upload.js` → Upload all files from `/uploads` folder to Azure Blob Storage.  
   - `node scripts/download.js` → Download all files from Azure Blob Storage to `/downloads` folder.  

---
✅ This app covers:

* **Step 1** (VM setup)
* **Step 2** (Deploy Node.js app behind Apache + reverse proxy)
* **Step 3** (Cloud Storage: versioning, access control, automation scripts)

