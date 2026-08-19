# vrushant-portfoilio

A full-stack MERN video editing portfolio for **Vrushant Sheldiya**.

## Tech Stack
- **Frontend:** React.js
- **Backend:** Node.js + Express.js
- **Database:** MongoDB
- **Storage:** Cloudinary (videos & thumbnails — manual upload)
- **Auth:** JWT-based admin panel

## Features
- Single-page scrollable portfolio (Hero, About, Work, Skills, Contact)
- Video portfolio with Cloudinary-hosted videos & custom thumbnails
- Category-based video filtering with premium gradient category cards
- Admin panel: manage videos, categories, skills, and profile content
- Dark / Light mode toggle
- WhatsApp contact form integration
- Fully responsive design

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/apex1603/vrushant-portfoilio.git
cd vrushant-portfoilio
```

### 2. Install dependencies
```bash
# Server
cd server && npm install

# Client
cd ../client && npm install
```

### 3. Configure environment
Create `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/vrushant_portfolio
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=vrushantsheldiya@gmail.com
ADMIN_PASSWORD=your_password
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

Create `client/.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Run
```bash
# Terminal 1 — backend (port 5000)
cd server && npm run dev

# Terminal 2 — frontend (port 3000)
cd client && npm start
```

### 5. Admin panel
Visit `http://localhost:3000/admin/login`  
Default credentials are set via the `.env` file above.
