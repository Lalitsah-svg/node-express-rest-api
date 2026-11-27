## Week 6: Image Upload

Added image upload functionality for blog posts using **Supabase Storage**.

### Features

- Upload images while creating posts
- Supabase Storage integration
- Supported image formats:
  - JPG
  - JPEG
  - PNG
  - WEBP
- Maximum image size: **2 MB**
- Server-side file type validation
- Server-side file size validation
- Uploaded image public URL stored in PostgreSQL
- Image URL returned in the post API response

### Upload Flow

```text
Client
  ↓
Express API
  ↓
Multer File Validation
  ↓
Supabase Storage
  ↓
Public Image URL
  ↓
PostgreSQL image_url
```

### API Endpoint

```text
POST /api/posts
```

For multipart form-data, use:

| Field | Type | Required |
|---|---|---|
| title | text | Yes |
| content | text | Yes |
| authorId | text | Yes |
| image | file | No |

### Validation

Images must be one of:

```text
JPG
JPEG
PNG
WEBP
```

Maximum file size:

```text
2 MB
```

Invalid file types or oversized images are rejected by the API.

### Example Successful Response

```json
{
  "success": true,
  "message": "Post created successfully",
  "data": {
    "id": "13",
    "title": "API Image Upload Test",
    "content": "Testing image upload without Postman",
    "author_id": "1",
    "image_url": "https://.../storage/v1/object/public/post-images/..."
  }
}
```

### Technology Used

- Node.js
- Express.js
- PostgreSQL
- Supabase Storage
- Multer
- JWT Authentication
- REST API