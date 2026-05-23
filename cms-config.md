# Strapi CMS Setup for PGF

## 1) Start Strapi
```bash
docker compose up -d
```
Open: http://localhost:1337/admin and create your admin account.

## 2) Create Content Types
Create these in Strapi Content-Type Builder:

### Single Type: `site`
Fields:
- `heroTag` (Text)
- `heroTitle` (Text)
- `heroLead` (Rich text)
- `aboutText` (Rich text)
- `visionText` (Rich text)
- `missionText` (Rich text)

### Collection Type: `value`
Fields:
- `label` (Text)

### Collection Type: `stat`
Fields:
- `key` (Text)
- `value` (Text)

### Collection Type: `program`
Fields:
- `title` (Text)
- `text` (Rich text)

### Collection Type: `story`
Fields:
- `title` (Text)
- `text` (Rich text)

### Collection Type: `sdg`
Fields:
- `label` (Text)

### Single Type: `contact`
Fields:
- `org` (Text)
- `address` (Text)
- `office` (Text)
- `phone` (Text)
- `email` (Email)

## 3) Permissions
In Settings → Users & Permissions → Roles → Public:
- Enable `find` for collection types.
- Enable `find` for single types.

## 4) Frontend Connection
The frontend automatically requests data from `http://localhost:1337/api`.
If not available, it falls back to built-in default content.

## 5) Optional API Token
If you lock down public content, create a read-only API token and add it in `script.js` as `STRAPI_API_TOKEN`.
