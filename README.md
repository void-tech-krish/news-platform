# API Gateway - NewsNexus Integration

This is the API Gateway and Frontend for the NewsNexus news platform. It serves as the single entry point for all frontend requests and routes them to appropriate microservices.

## Project Structure

```
api-gateway/
├── frontend/
│   └── frontend/           # React + Vite frontend
│       ├── src/
│       │   ├── components/ # Reusable UI components
│       │   ├── pages/      # Page components (Login, Register, Home, etc.)
│       │   ├── services/   # API service layer
│       │   ├── context/    # React contexts (Auth, Theme, Bookmarks)
│       │   └── utils/      # Utility functions and API tests
│       ├── .env            # Environment variables
│       └── package.json
│
└── backend/
    ├── gateway/            # FastAPI Gateway
    │   ├── main.py         # Gateway main application
    │   └── requirements.txt # Python dependencies
    └── SETUP_GUIDE.md      # Complete setup instructions
```

## Quick Start

### Frontend Only (for development)

```bash
cd frontend/frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

### Full Stack (All Services)

**Option 1: Run services manually** (see SETUP_GUIDE.md)

**Option 2: Run batch script** (Windows)
```bash
cd <project-root>
run-all-services.bat
```

This automatically starts:
- Frontend (port 5173)
- API Gateway (port 8000)
- Java Auth Service (port 8081)
- Node News Service (port 5000)

## Frontend Features

### Authentication
- ✅ User Registration with validation
- ✅ User Login with JWT tokens
- ✅ Automatic token storage in localStorage
- ✅ Logout functionality
- ✅ Protected routes

### News Management
- ✅ View all news articles
- ✅ Filter by category
- ✅ Search functionality
- ✅ Bookmark articles
- ✅ View article details

### UI Features
- ✅ Dark/Light theme toggle
- ✅ Responsive design (mobile-friendly)
- ✅ Smooth animations with Framer Motion
- ✅ Professional styling with Tailwind CSS

### Components

| Component | Purpose |
|-----------|---------|
| `Navbar` | Navigation bar with auth controls |
| `NewsCard` | Individual news article card |
| `HeroSection` | Hero banner for homepage |
| `Footer` | Footer with links |
| `SidebarWidget` | Sidebar widget for additional info |

### Pages

| Page | Route | Features |
|------|-------|----------|
| `Home` | `/` | Homepage with trending news |
| `CategoryNews` | `/category/:category` | News filtered by category |
| `NewsDetails` | `/news/:id` | Full article view |
| `Login` | `/login` | User login form |
| `Register` | `/register` | User registration form |
| `Bookmarks` | `/bookmarks` | Saved articles |
| `Profile` | `/profile` | User profile page |

### Contexts

| Context | Purpose |
|---------|---------|
| `AuthContext` | User authentication state |
| `ThemeContext` | Dark/light theme state |
| `BookmarkContext` | Bookmarked articles state |

## API Integration

### Authentication Flow

```
1. User fills login form
   ↓
2. Frontend sends: POST /login
   ↓
3. Gateway receives request
   ↓
4. Gateway forwards to Java Service: POST /auth/login
   ↓
5. Java Service authenticates & returns JWT token
   ↓
6. Gateway returns token to frontend
   ↓
7. Frontend stores token & sets authorization header
```

### News Fetching Flow

```
1. Frontend requests articles
   ↓
2. Frontend sends: GET /articles (with auth token in header)
   ↓
3. Gateway receives request
   ↓
4. Gateway forwards to Node Service: GET /articles
   ↓
5. Node Service returns articles array
   ↓
6. Gateway returns to frontend
   ↓
7. Frontend displays articles (or fallback to mock data)
```

## Environment Configuration

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000
```

Change `VITE_API_URL` to your production API gateway URL when deploying.

### Gateway (api-gateway/backend/gateway/main.py)
```python
SPRING_BOOT_URL = "http://localhost:8081"      # Java Service
NODE_SERVICE_URL = "http://localhost:5000"     # Node Service
```

## Testing API Connections

### Browser Console Method

1. Open frontend in browser: `http://localhost:5173`
2. Open DevTools console (F12)
3. Run: `apiTests.runAllTests()`

### Individual Test Commands

```javascript
// Test gateway connection
apiTests.testGatewayConnection()

// Test registration
apiTests.testRegister('user@example.com', 'password123')

// Test login
apiTests.testLogin('user@example.com', 'password123')

// Test fetching articles
apiTests.testFetchArticles()

// Test fetching users
apiTests.testFetchUsers(token)
```

## API Endpoints

### Authentication Endpoints
- `POST /register` - User registration
- `POST /login` - User login

### Article Endpoints
- `GET /articles` - Get all articles
- `GET /articles?category=Technology` - Get articles by category
- `POST /articles` - Create new article (authenticated)

### User Endpoints
- `GET /users` - Get all users (admin)

## Authentication Headers

After login, include JWT token in all requests:

```javascript
headers: {
  'Authorization': 'Bearer <your-jwt-token>',
  'Content-Type': 'application/json'
}
```

The `src/services/api.js` automatically includes this header in all API requests.

## Error Handling

The frontend implements graceful error handling:
- **Connection errors**: Falls back to mock data
- **Auth errors**: Clears token and redirects to login
- **Validation errors**: Displays user-friendly messages
- **Network errors**: Shows error notifications

## Deployment

### Frontend Deployment
```bash
npm run build
# Creates dist/ folder with production build
# Deploy dist/ folder to hosting service
```

### Gateway Deployment
```bash
pip install -r requirements.txt
# Production: Use Gunicorn or similar
gunicorn -w 4 -b 0.0.0.0:8000 main:app
```

## Troubleshooting

### Frontend can't connect to Gateway
- Check if Gateway is running on port 8000
- Verify `VITE_API_URL` in .env file
- Check browser console for CORS errors

### Login fails
- Ensure Java Auth Service is running on port 8081
- Check Java Service logs for authentication errors
- Verify database connection in Java Service

### Articles don't load
- Check if Node Service is running on port 5000
- Verify Gateway can reach Node Service
- Check Node Service logs for errors

### Port already in use
```bash
# Find process using port (Windows PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess

# Kill process (Windows)
taskkill /PID <process-id> /F
```

## Development Tips

1. **Hot Reload**: Frontend automatically reloads on file changes
2. **DevTools**: Use React DevTools extension for debugging
3. **API Testing**: Use browser console `apiTests` for quick testing
4. **Network Tab**: Check Network tab in DevTools for API requests
5. **Local Storage**: Check localStorage for stored tokens and user data

## Performance Optimization

- ✅ Code splitting with React Router
- ✅ Image optimization with Unsplash
- ✅ Lazy loading of components
- ✅ CSS-in-JS for optimized styling
- ✅ Framer Motion for smooth animations

## Security Considerations

1. **JWT Tokens**: Stored in localStorage (consider sessionStorage for higher security)
2. **CORS**: Configured in gateway for local development
3. **HTTPS**: Enable in production
4. **API Keys**: Implement rate limiting
5. **Input Validation**: Validate on both frontend and backend

## License

This project is part of the NewsNexus platform.

## Support

For issues or questions:
1. Check SETUP_GUIDE.md for detailed instructions
2. Review browser console for error messages
3. Check service logs for detailed errors
4. Use `apiTests` for connection diagnosis
