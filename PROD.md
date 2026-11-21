## 📄 PDF Storage

### Current Implementation
At the moment, generated PDFs are stored locally within the application storage directory:

```text
app/storage
```

This means PDFs remain on the server or machine where the application is running and are not uploaded to any external storage service.

### Future Improvement: Cloud Storage
When **ChapterChords** is deployed to a production environment, PDF storage should be migrated to a private cloud object storage solution.

Possible options include:

- AWS S3 (private buckets)
- Cloudflare R2
- Google Cloud Storage
- Azure Blob Storage

### Benefits of Cloud Storage

- ✅ Persistent storage across deployments
- ✅ Better scalability
- ✅ Reduced server disk usage
- ✅ Easier backup and recovery
- ✅ Secure access control for private files

### Migration Plan

1. Generate PDF as usual.
2. Upload the PDF to a private object storage bucket.
3. Store only the file URL/path in the database.
4. Retrieve PDFs through secure, authenticated access when required.
5. Remove dependency on local `app/storage` for production environments.

> **Note:** Local storage is sufficient for development and testing. Cloud storage should be implemented before production deployment to ensure reliability and scalability.