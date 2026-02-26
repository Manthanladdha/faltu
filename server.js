// ===========================
// CineEvents Backend Server
// ===========================

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
require('dotenv').config();

// Initialize Express App
const app = express();
const PORT = process.env.PORT || 3000;

// ===========================
// Middleware Configuration
// ===========================

// Security headers
app.use(helmet());

// CORS Configuration
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true
}));

// Body Parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Serve static files
app.use(express.static(__dirname));

// ===========================
// Email Configuration
// ===========================

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASS || 'your-app-password'
    }
});

// Verify email configuration
transporter.verify((error, success) => {
    if (error) {
        console.log('❌ Email configuration error:', error.message);
        console.log('⚠️  Email notifications will not work. Please configure .env file.');
    } else {
        console.log('✅ Email server is ready to send messages');
    }
});

// ===========================
// Helper Functions
// ===========================

// Send email helper
async function sendEmail(to, subject, html) {
    try {
        const info = await transporter.sendMail({
            from: `"CineEvents" <${process.env.EMAIL_USER}>`,
            to: to,
            subject: subject,
            html: html
        });
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('Email send error:', error);
        return { success: false, error: error.message };
    }
}

// Format booking email
function formatBookingEmail(data) {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: #1a1a1a; color: #d4af37; padding: 20px; text-align: center; }
                .content { background: #f8f8f8; padding: 30px; }
                .detail { margin: 10px 0; padding: 10px; background: white; border-left: 4px solid #d4af37; }
                .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎬 CineEvents Booking Confirmation</h1>
                </div>
                <div class="content">
                    <h2>Thank you for your booking, ${data.name}!</h2>
                    <p>We have received your booking request. Here are the details:</p>
                    
                    <div class="detail"><strong>Name:</strong> ${data.name}</div>
                    <div class="detail"><strong>Email:</strong> ${data.email}</div>
                    <div class="detail"><strong>Phone:</strong> ${data.phone}</div>
                    <div class="detail"><strong>Event:</strong> ${data.event}</div>
                    <div class="detail"><strong>Number of Tickets:</strong> ${data.tickets}</div>
                    ${data.message ? `<div class="detail"><strong>Special Requests:</strong> ${data.message}</div>` : ''}
                    
                    <p style="margin-top: 20px;">Our team will contact you within 24 hours to confirm your reservation and process the payment.</p>
                </div>
                <div class="footer">
                    <p>CineEvents - Premium Cinematic Experiences<br>
                    123 Cinema Boulevard, Hollywood, CA 90028<br>
                    Phone: +1 (555) 123-4567</p>
                </div>
            </div>
        </body>
        </html>
    `;
}

// Format contact email
function formatContactEmail(data) {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: #1a1a1a; color: #d4af37; padding: 20px; text-align: center; }
                .content { background: #f8f8f8; padding: 30px; }
                .detail { margin: 10px 0; padding: 10px; background: white; border-left: 4px solid #d4af37; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>📧 New Contact Message</h1>
                </div>
                <div class="content">
                    <div class="detail"><strong>From:</strong> ${data.name}</div>
                    <div class="detail"><strong>Email:</strong> ${data.email}</div>
                    <div class="detail"><strong>Subject:</strong> ${data.subject}</div>
                    <div class="detail"><strong>Message:</strong><br>${data.message}</div>
                </div>
            </div>
        </body>
        </html>
    `;
}

// ===========================
// API Routes
// ===========================

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'CineEvents API is running',
        timestamp: new Date().toISOString()
    });
});

// Booking Form Submission
app.post('/api/booking', [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('phone').trim().isLength({ min: 10, max: 20 }).withMessage('Valid phone number is required'),
    body('event').notEmpty().withMessage('Please select an event'),
    body('tickets').isInt({ min: 1, max: 20 }).withMessage('Number of tickets must be between 1 and 20'),
    body('message').optional().trim().isLength({ max: 500 })
], async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false, 
            errors: errors.array() 
        });
    }

    const bookingData = {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        event: req.body.event,
        tickets: req.body.tickets,
        message: req.body.message || '',
        timestamp: new Date().toISOString()
    };

    try {
        // Send confirmation email to customer
        const customerEmail = await sendEmail(
            bookingData.email,
            'Booking Confirmation - CineEvents',
            formatBookingEmail(bookingData)
        );

        // Send notification to admin
        const adminEmail = await sendEmail(
            process.env.ADMIN_EMAIL || 'admin@cineevents.com',
            `New Booking: ${bookingData.event}`,
            formatBookingEmail(bookingData)
        );

        // Log booking (in production, save to database)
        console.log('📝 New Booking:', bookingData);

        res.json({
            success: true,
            message: 'Booking received successfully! Check your email for confirmation.',
            bookingId: Date.now().toString(36) + Math.random().toString(36).substr(2)
        });
    } catch (error) {
        console.error('Booking error:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your booking. Please try again.'
        });
    }
});

// Contact Form Submission
app.post('/api/contact', [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('subject').trim().isLength({ min: 5, max: 200 }).withMessage('Subject must be between 5 and 200 characters'),
    body('message').trim().isLength({ min: 10, max: 1000 }).withMessage('Message must be between 10 and 1000 characters')
], async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false, 
            errors: errors.array() 
        });
    }

    const contactData = {
        name: req.body.name,
        email: req.body.email,
        subject: req.body.subject,
        message: req.body.message,
        timestamp: new Date().toISOString()
    };

    try {
        // Send email to admin
        const adminEmail = await sendEmail(
            process.env.ADMIN_EMAIL || 'admin@cineevents.com',
            `Contact Form: ${contactData.subject}`,
            formatContactEmail(contactData)
        );

        // Send confirmation to customer
        const confirmationHtml = `
            <h2>Thank you for contacting CineEvents!</h2>
            <p>Dear ${contactData.name},</p>
            <p>We have received your message and will respond as soon as possible.</p>
            <p><strong>Your message:</strong><br>${contactData.message}</p>
            <p>Best regards,<br>CineEvents Team</p>
        `;
        
        await sendEmail(
            contactData.email,
            'We received your message - CineEvents',
            confirmationHtml
        );

        // Log contact (in production, save to database)
        console.log('📧 New Contact:', contactData);

        res.json({
            success: true,
            message: 'Thank you for your message! We will get back to you soon.'
        });
    } catch (error) {
        console.error('Contact error:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while sending your message. Please try again.'
        });
    }
});

// Newsletter Subscription
app.post('/api/newsletter', [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false, 
            errors: errors.array() 
        });
    }

    const email = req.body.email;

    try {
        // Send welcome email
        const welcomeHtml = `
            <h2>Welcome to CineEvents Newsletter! 🎬</h2>
            <p>Thank you for subscribing to our newsletter!</p>
            <p>You'll now receive exclusive updates about upcoming events, special offers, and cinema news.</p>
            <p>Best regards,<br>CineEvents Team</p>
        `;

        await sendEmail(
            email,
            'Welcome to CineEvents Newsletter',
            welcomeHtml
        );

        // Log subscription (in production, save to database)
        console.log('📰 New Newsletter Subscription:', email);

        res.json({
            success: true,
            message: 'Successfully subscribed to newsletter!'
        });
    } catch (error) {
        console.error('Newsletter error:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred. Please try again.'
        });
    }
});

// Get Events (Future enhancement - for now returns static data)
app.get('/api/events', (req, res) => {
    const events = [
        {
            id: 1,
            title: 'The Grand Premiere',
            date: 'March 15, 2026',
            category: 'premiere',
            price: 85,
            description: 'Experience the most anticipated film of the year in an exclusive premiere event with red carpet experience.',
            image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800'
        },
        {
            id: 2,
            title: 'Classic Cinema Night',
            date: 'March 22, 2026',
            category: 'classic',
            price: 65,
            description: 'Revisit timeless masterpieces with restored 4K quality and live orchestra accompaniment.',
            image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800'
        },
        // Add more events as needed
    ];

    res.json({
        success: true,
        events: events
    });
});

// ===========================
// Error Handling
// ===========================

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API endpoint not found'
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// ===========================
// Start Server
// ===========================

app.listen(PORT, () => {
    console.log('');
    console.log('🎬 ========================================');
    console.log('   CineEvents Backend Server Started');
    console.log('========================================== 🎬');
    console.log('');
    console.log(`🚀 Server running on: http://localhost:${PORT}`);
    console.log(`📡 API Health Check: http://localhost:${PORT}/api/health`);
    console.log(`📝 Booking API: http://localhost:${PORT}/api/booking`);
    console.log(`📧 Contact API: http://localhost:${PORT}/api/contact`);
    console.log(`📰 Newsletter API: http://localhost:${PORT}/api/newsletter`);
    console.log('');
    console.log('⚙️  Environment:', process.env.NODE_ENV || 'development');
    console.log('');
    console.log('Press Ctrl+C to stop the server');
    console.log('');
});

// Graceful Shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
    });
});
