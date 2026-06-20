# Admin Authentication Credentials

## ⚠️ IMPORTANT: This file is for development reference only

### Admin Login Credentials

**Username:** `admin`
**Password:** `AqSwDeFrGtHyJuKiLop@123`

### Security Implementation

The admin authentication system now uses:
- **Backend JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Passwords stored as bcrypt hashes (not plaintext)
- **Environment Variables**: Credentials stored in backend .env file
- **Token Storage**: JWT tokens stored in browser localStorage
- **Token Expiration**: Tokens expire after 24 hours (1440 minutes)

### How It Works

1. **Login**: User submits username/password to `/api/auth/login`
2. **Verification**: Backend verifies credentials against hashed password
3. **Token Generation**: Backend creates JWT token with 24-hour expiration
4. **Storage**: Frontend stores token in localStorage
5. **Authentication**: Token is validated on each protected request

### Backend Configuration

The following environment variables are set in `/app/backend/.env`:

```
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=$2b$12$RKj9/o5L0K6LXi/xe/vWZeQJBpak50GumH315UUmPjzQk2LeNVO6a
JWT_SECRET_KEY=statzen_super_secret_jwt_key_change_in_production_2024
JWT_ALGORITHM=HS256
JWT_EXPIRATION_MINUTES=1440
```

### Important Notes

- **Never expose these credentials in frontend code**
- **Change JWT_SECRET_KEY in production** to a randomly generated secure key
- **Password hash** corresponds to the password: `AqSwDeFrGtHyJuKiLop@123`
- All authentication logic is on the backend (not in frontend)

### Accessing Admin Dashboard

1. Navigate to: `https://statzenanalytics.com/admin`
2. Enter username: `admin`
3. Enter password: `AqSwDeFrGtHyJuKiLop@123`
4. Click "Login"

The system will authenticate via the backend API and provide access to view contact form submissions.
