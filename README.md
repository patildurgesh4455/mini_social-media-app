# MiniSocial — Full-Stack Community Social Post App

![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-2563eb?logo=react&logoColor=white)
![Material UI](https://img.shields.io/badge/UI-Material%20UI%20(MUI)-007FFF?logo=mui&logoColor=white)
![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?logo=mongodb&logoColor=white)

A clean, modern, full-stack **MERN Social Post Application** built by **[Durgesh Patil](https://github.com/patildurgesh4455)** for the **3W Full Stack Internship Assignment (Task 1)** — inspired by the **TaskPlanet** social feed.

Users can create accounts, log in, share posts with **text, images, or both**, browse a responsive public community feed, like/unlike posts, comment in real time, and view the usernames of everyone who liked or commented.

---

## Key Features

- **Authentication:** Simple email & password signup/login using `bcryptjs` password hashing and JWT sessions stored in `localStorage`.
- **Flexible Post Creation:** Post **text only**, **image only**, or **both** (neither field is mandatory on its own). Supports both:
  - Direct **photo upload** (automatically resized/compressed client-side to keep storage lightweight).
  - External **image URL** attachment with live preview.
- **Responsive Public Feed:** Clean **3-column Material UI layout** (Left Profile Sidebar | Main Feed | Right Highlights Sidebar) that adapts smoothly to tablets and mobile phones with a bottom navigation bar.
- **Featured Highlights & Fixed-Height Media:** 4 curated visual highlight cards plus fixed-height post images with smooth hover zoom and a click-to-expand full-screen lightbox dialog.
- **Instant Likes & Comments:** Optimistic UI updates for like toggles, expandable `"Liked by ..."` username chips, and inline comments with author username and timestamps.
- **Filters & Pagination:** Filter by **All Posts**, **With Photos**, or **My Posts**, plus efficient backend pagination (`Load More Posts`).
- **Delete Own Posts:** Ownership-verified delete action on posts created by the logged-in user.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18 (Vite), **Material UI (MUI)**, Emotion, MUI Icons *(no TailwindCSS, no plain CSS file)* |
| **Backend** | Node.js, Express.js, JWT (`jsonwebtoken`), `bcryptjs`, CORS, `dotenv` |
| **Database** | MongoDB Atlas (Mongoose) — **strictly 2 collections (`users` and `posts`)** |
| **Deployment** | Frontend: Vercel / Netlify • Backend: Render • Database: MongoDB Atlas |

---

## Database Design (Only 2 Collections)

To keep the schema simple and adhere strictly to the assignment guidelines, **likes and comments are embedded directly inside each `post` document**:

1. **`users`**
   - `username` (String, unique)
   - `email` (String, unique)
   - `password` (String, bcrypt hash)
   - `createdAt`, `updatedAt`

2. **`posts`**
   - `user` (ObjectId ref `User`)
   - `username` (String)
   - `text` (String, optional if image is provided)
   - `image` (String, optional if text is provided — URL or compressed data URL)
   - `likes`: `[{ user, username }]`
   - `comments`: `[{ user, username, text, createdAt }]`
   - `createdAt`, `updatedAt`

---

## Project Structure

```text
mini-social-app/
├── backend/
│   ├── server.js              # Express setup, CORS, routes, MongoDB Atlas connection
│   ├── .env.example           # Environment variable template
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── models/
│   │   ├── User.js            # Collection 1: users
│   │   └── Post.js            # Collection 2: posts (embedded likes & comments)
│   └── routes/
│       ├── auth.js            # /api/auth/signup, /login, /me
│       └── posts.js           # /api/posts (feed, create, like, comment, delete)
└── frontend/
    ├── index.html
    ├── vite.config.js         # Local dev proxy (/api -> http://localhost:5000)
    ├── vercel.json            # SPA rewrite config for Vercel
    ├── .env.example           # Production API URL template
    ├── public/
    │   ├── _redirects         # SPA rewrite config for Netlify
    │   └── images/            # 4 local featured highlight images
    └── src/
        ├── main.jsx           # React entry point with MUI ThemeProvider & CssBaseline
        ├── theme.js           # Custom Material UI theme & hover transitions
        ├── api.js             # Centralized fetch() API helper functions
        ├── utils.js           # Avatar colors, initials, time ago, image compression
        ├── App.jsx            # 3-column layout, auth state, filters & pagination
        └── components/
            ├── Navbar.jsx             # Top AppBar + mobile BottomNavigation
            ├── AuthForm.jsx           # Login / Sign Up dialog
            ├── CreatePost.jsx         # Text + photo upload / image URL composer
            ├── PostCard.jsx           # Post card with instant likes & comments
            ├── PostImagePreview.jsx   # Fixed-height image with hover zoom & lightbox
            ├── ProfileSidebar.jsx     # Left profile summary, stats & explore menu
            ├── FeaturedHighlights.jsx # 4-card featured visual highlights grid
            └── RightSidebar.jsx       # Live top contributors, topics & tip card
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/` | No | Health check |
| `POST` | `/api/auth/signup` | No | Register a new account and return JWT |
| `POST` | `/api/auth/login` | No | Log in with email & password |
| `GET` | `/api/auth/me` | Yes | Fetch the currently logged-in user |
| `GET` | `/api/posts?page=1&limit=6&filter=all` | No | Public paginated feed (`all`, `images`, `mine`) |
| `POST` | `/api/posts` | Yes | Create a post (text, image, or both) |
| `POST` | `/api/posts/:id/like` | Yes | Toggle like / unlike (saves username) |
| `POST` | `/api/posts/:id/comment` | Yes | Add a comment (saves username) |
| `DELETE` | `/api/posts/:id` | Yes (owner) | Delete your own post |

---

## Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/patildurgesh4455/Mini-Social-media-app.git
cd Mini-Social-media-app
```

### 2. Start the Backend
```bash
cd backend
cp .env.example .env
# Update .env with your MONGO_URI and JWT_SECRET
npm install
npm run dev
```
Runs at `http://localhost:5000`.

### 3. Start the Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## Deployment

- **MongoDB Atlas:** Create a free M0 cluster, add a DB user, and allow Network Access (`0.0.0.0/0`).
- **Backend (Render):** New Web Service → Root Directory: `backend` → Build: `npm install` → Start: `npm start` → Env vars: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
- **Frontend (Vercel / Netlify):** Import repo → Root Directory: `frontend` → Build: `npm run build` → Output: `dist` → Env var: `VITE_API_URL` (your Render URL).

---

## Author

**Durgesh Patil** — [@patildurgesh4455](https://github.com/patildurgesh4455)
