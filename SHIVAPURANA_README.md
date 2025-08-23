# Shiva Purana Stories Feature

## Setup Instructions

### 1. Environment Variables
Copy `.env.local.example` to `.env.local` and fill in the values:

```bash
cp .env.local.example .env.local
```

Required variables:
- `MONGODB_URI`: Your MongoDB Atlas connection string
- `JWT_SECRET`: A secure random string for JWT tokens
- `ADMIN_SETUP_KEY`: A secure key for initial admin setup
- `NEXT_PUBLIC_BASE_URL`: Your application URL

### 2. MongoDB Atlas Setup
1. Create a free MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address
5. Get your connection string and add it to `.env.local`

### 3. Install Dependencies
```bash
npm install
```

### 4. Create Admin Account
Run the setup script to create your first admin account:

```bash
node scripts/setup-admin.js
```

Or manually via API:
```bash
curl -X POST http://localhost:3000/api/admin/setup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "your-password",
    "setupKey": "your-setup-key"
  }'
```

## Features

### Public Pages
- `/shivapurana/general` - Shows random Shiva Purana stories
- `/shivapurana/jyotirlinga/[name]` - Shows specific Jyotirlinga stories

Available Jyotirlinga URLs:
- `/shivapurana/jyotirlinga/somnath`
- `/shivapurana/jyotirlinga/mallikarjuna`
- `/shivapurana/jyotirlinga/mahakaleshwar`
- `/shivapurana/jyotirlinga/omkareshwar`
- `/shivapurana/jyotirlinga/kedarnath`
- `/shivapurana/jyotirlinga/bhimashankar`
- `/shivapurana/jyotirlinga/kashi-vishwanath`
- `/shivapurana/jyotirlinga/trimbakeshwar`
- `/shivapurana/jyotirlinga/vaidyanath`
- `/shivapurana/jyotirlinga/nageshwar`
- `/shivapurana/jyotirlinga/rameshwar`
- `/shivapurana/jyotirlinga/grishneshwar`

### Admin Panel
- `/admin/login` - Admin login page
- `/admin` - Admin dashboard with story management

Features:
- Create, edit, and delete stories
- Rich markdown editor with preview
- Support for general stories and Jyotirlinga-specific stories
- Meta descriptions for SEO

## API Endpoints

### Public APIs
- `GET /api/stories/random` - Get random general story
- `GET /api/stories/jyotirlinga/[name]` - Get specific Jyotirlinga story

### Admin APIs (Protected)
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/stories` - List all stories
- `POST /api/admin/stories` - Create new story
- `PUT /api/admin/stories/[id]` - Update story
- `DELETE /api/admin/stories/[id]` - Delete story

## Development

```bash
npm run dev
```

Visit http://localhost:3000

## Production Deployment

1. Set environment variables in your hosting platform
2. Build the application:
```bash
npm run build
```
3. Start the production server:
```bash
npm start
```

## Security Notes
- Change default JWT_SECRET in production
- Use strong passwords for admin accounts
- Keep ADMIN_SETUP_KEY secure and don't commit it
- Enable MongoDB Atlas IP whitelist in production
- Use HTTPS in production