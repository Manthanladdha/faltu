# 🚀 Backend Setup Guide

## Quick Start

### 1. Install Node.js
- Download from: https://nodejs.org/
- Install LTS version (v18 or higher recommended)
- Verify installation: `node --version` and `npm --version`

### 2. Install Dependencies
Open terminal in project folder and run:
```bash
npm install
```

### 3. Configure Environment Variables
1. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```

2. Edit `.env` file with your email settings:
   ```
   PORT=3000
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-specific-password
   ADMIN_EMAIL=admin@cineevents.com
   ```

### 4. Gmail Configuration (Most Common)
1. Enable 2-Factor Authentication on your Google account
2. Go to: https://myaccount.google.com/apppasswords
3. Generate an "App Password" for "Mail"
4. Use that 16-character password in `.env` as `EMAIL_PASS`
5. Use your regular Gmail address as `EMAIL_USER`

### 5. Start the Server
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

### 6. Test the Server
Open browser: http://localhost:3000/api/health

You should see:
```json
{
  "status": "OK",
  "message": "CineEvents API is running",
  "timestamp": "2026-02-26T..."
}
```

## 📡 API Endpoints

### Health Check
- **URL**: `GET /api/health`
- **Response**: Server status

### Booking
- **URL**: `POST /api/booking`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "event": "premiere1",
    "tickets": "2",
    "message": "Optional message"
  }
  ```

### Contact
- **URL**: `POST /api/contact`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Question about events",
    "message": "Your message here"
  }
  ```

### Newsletter
- **URL**: `POST /api/newsletter`
- **Body**:
  ```json
  {
    "email": "john@example.com"
  }
  ```

### Events List
- **URL**: `GET /api/events`
- **Response**: List of all events

## 🔧 Configuration Options

### Other Email Providers

#### Outlook/Hotmail
```env
EMAIL_USER=your-email@outlook.com
EMAIL_PASS=your-password
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
```

#### Yahoo Mail
```env
EMAIL_USER=your-email@yahoo.com
EMAIL_PASS=your-app-password
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
```

#### Custom SMTP Server
```env
EMAIL_USER=your-email@yourdomain.com
EMAIL_PASS=your-password
SMTP_HOST=mail.yourdomain.com
SMTP_PORT=587
```

## 🐛 Troubleshooting

### Email Not Sending
1. Check `.env` file has correct credentials
2. Gmail: Use App Password, not regular password
3. Check console for error messages
4. Verify SMTP settings for your provider

### Port Already in Use
Change PORT in `.env` file:
```env
PORT=3001
```
Also update API_URL in `script.js`:
```javascript
const API_URL = 'http://localhost:3001/api';
```

### CORS Errors
- Server and website must run on same domain in production
- For development, CORS is already configured
- Update FRONTEND_URL in `.env` if needed

### Cannot Find Module Errors
Run:
```bash
npm install
```

## 🚀 Production Deployment

### Environment Variables
Set these in your hosting platform:
- `NODE_ENV=production`
- `PORT=3000` (or as required)
- `EMAIL_USER=your-email@domain.com`
- `EMAIL_PASS=your-password`
- `ADMIN_EMAIL=admin@domain.com`
- `FRONTEND_URL=https://yourdomain.com`

### Recommended Hosting Platforms
- **Heroku**: Easy deployment with free tier
- **Railway**: Modern platform with generous free tier
- **DigitalOcean App Platform**: Reliable and scalable
- **AWS EC2**: Full control, requires more setup
- **Vercel/Netlify**: Serverless functions option

### Deployment Steps (Heroku Example)
1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create cineevents-api`
4. Set env vars: `heroku config:set EMAIL_USER=your-email@gmail.com`
5. Deploy: `git push heroku main`

## 📊 Adding Database (Future Enhancement)

### MongoDB Example
```bash
npm install mongoose
```

```javascript
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI);

const BookingSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    event: String,
    tickets: Number,
    message: String,
    createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', BookingSchema);
```

### PostgreSQL Example
```bash
npm install pg
```

## 🔐 Security Best Practices

1. **Never commit `.env` file**
2. Use strong passwords
3. Enable rate limiting (already configured)
4. Use HTTPS in production
5. Validate all inputs (already implemented)
6. Keep dependencies updated
7. Use environment variables for sensitive data

## 📝 Testing

### Test with cURL
```bash
# Health check
curl http://localhost:3000/api/health

# Test booking
curl -X POST http://localhost:3000/api/booking \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","phone":"1234567890","event":"premiere1","tickets":"2"}'
```

### Test with Postman
1. Download Postman
2. Import API endpoints
3. Test each endpoint with sample data

## 📞 Support

For issues:
1. Check console logs in terminal
2. Verify `.env` configuration
3. Ensure Node.js and npm are installed
4. Check port availability
5. Review error messages carefully

## 🎯 Next Steps

- [ ] Add database integration
- [ ] Implement user authentication
- [ ] Add payment processing
- [ ] Create admin dashboard
- [ ] Add real-time notifications
- [ ] Implement event management system
- [ ] Add analytics tracking
- [ ] Create automated tests

---

**Built with ❤️ for CineEvents**
