# CineEvents - Premium Cinematic Event Website

A modern, responsive website for premium cinematic events featuring stunning visuals, smooth animations, and an elegant user experience.

## 🎬 Features

### Design & User Experience
- **Cinematic Hero Section** - Full-screen hero with captivating animations
- **Smooth Scrolling** - Seamless navigation throughout the site
- **Responsive Design** - Perfect display on all devices (mobile, tablet, desktop)
- **Modern UI/UX** - Clean, professional interface with golden accent colors

### Pages & Sections
1. **Home** - Eye-catching hero section with call-to-action buttons
2. **Features** - Showcase of premium amenities (4K, Dolby Atmos, Luxury Seating, Gourmet Dining)
3. **Events** - Filterable event cards with categories (Premieres, Classics, Special Events)
4. **Gallery** - Image gallery with lightbox functionality
5. **About** - Company information with animated statistics
6. **Testimonials** - Auto-sliding customer reviews
7. **Booking** - Event booking form with validation
8. **Contact** - Contact information and message form
9. **Footer** - Newsletter subscription and social links

### Interactive Features
- **Mobile Navigation** - Hamburger menu for mobile devices
- **Event Filtering** - Filter events by category
- **Gallery Lightbox** - Click images for full-screen view
- **Testimonial Slider** - Auto-rotating customer testimonials
- **Animated Statistics** - Counter animation when scrolled into view
- **Back-to-Top Button** - Quick navigation to page top
- **Form Validation** - Client-side form validation
- **Scroll Animations** - Elements animate as you scroll

## 📁 File Structure

```
cineevents/
│
├── index.html          # Main HTML structure
├── styles.css          # Complete styling and animations
├── script.js           # All JavaScript functionality
└── README.md           # Documentation (this file)
```

## 🚀 Getting Started

### Quick Start
1. Open `index.html` in any modern web browser
2. No server setup required - runs directly in browser
3. Works offline after initial load

### For Development
1. Clone or download all files to your local machine
2. Open the project folder in your code editor
3. Use Live Server extension (VS Code) for auto-refresh during development
4. Edit HTML, CSS, or JS files as needed

## 🎨 Customization Guide

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #d4af37;      /* Gold accent */
    --secondary-color: #1a1a1a;    /* Dark background */
    --accent-color: #8b7355;       /* Brown accent */
    /* ... more colors */
}
```

### Content
- **Logo & Branding**: Update `.logo` in HTML and CSS
- **Events**: Modify event cards in the Events section
- **Images**: Replace Unsplash URLs with your own images
- **Contact Info**: Update contact details in Contact section
- **Social Links**: Add your social media URLs in footer

### Fonts
Currently using:
- **Headings**: Playfair Display (serif)
- **Body**: Montserrat (sans-serif)

Change in `index.html` `<head>` section and update CSS font-family.

### Images
Replace the Unsplash placeholder images with your own:
```html
<!-- Current -->
<img src="https://images.unsplash.com/photo-xxxxx?w=800" alt="Event">

<!-- Replace with -->
<img src="images/your-image.jpg" alt="Event">
```

## 🛠️ Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid, Flexbox, Animations
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Font Awesome** - Icon library
- **Google Fonts** - Typography

### Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance Optimizations
- Lazy loading for images
- CSS animations with GPU acceleration
- Intersection Observer API for scroll animations
- Efficient event delegation
- Debounced resize handlers

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

## 🔧 Customization Examples

### Adding a New Event
```html
<div class="event-card" data-category="premiere">
    <div class="event-image">
        <img src="your-image.jpg" alt="Event Name">
        <div class="event-badge">Premiere</div>
    </div>
    <div class="event-content">
        <div class="event-date">
            <i class="far fa-calendar"></i>
            <span>Your Date</span>
        </div>
        <h3>Your Event Title</h3>
        <p>Your event description...</p>
        <div class="event-footer">
            <span class="event-price">$XX</span>
            <a href="#book" class="btn-primary btn-small">Book Now</a>
        </div>
    </div>
</div>
```

### Adding a New Feature Card
```html
<div class="feature-card">
    <div class="feature-icon">
        <i class="fas fa-your-icon"></i>
    </div>
    <h3>Feature Title</h3>
    <p>Feature description</p>
</div>
```

## 📧 Form Integration

The forms currently log to console. To integrate with backend:

### Replace in `script.js`:
```javascript
// Current
console.log('Form Data:', formData);
alert('Thank you!');

// Replace with
fetch('/api/booking', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
})
.then(response => response.json())
.then(data => alert('Booking confirmed!'));
```

## 🎯 SEO Optimization

1. Update meta tags in `<head>`:
```html
<meta name="description" content="Your description">
<meta name="keywords" content="cinema, events, movies">
<meta property="og:title" content="CineEvents">
<meta property="og:image" content="your-image.jpg">
```

2. Add alt text to all images
3. Use semantic HTML tags
4. Create sitemap.xml and robots.txt
5. Ensure fast loading times

## 🔒 Security Notes

- Forms use client-side validation only
- Add server-side validation for production
- Sanitize all user inputs on backend
- Use HTTPS for production deployment
- Implement CSRF protection for forms

## 🚀 Deployment

### GitHub Pages
1. Create GitHub repository
2. Push files to main branch
3. Enable GitHub Pages in repository settings
4. Access at: `https://username.github.io/repository-name`

### Netlify/Vercel
1. Drag and drop project folder
2. Automatic deployment from Git
3. Free SSL certificate included

### Traditional Hosting
1. Upload all files via FTP
2. Ensure file permissions are correct
3. Configure .htaccess if using Apache

## 📝 License

This project is open source. Feel free to use and modify for your projects.

## 🤝 Support

For questions or issues:
- Check browser console for errors
- Ensure all files are in the same directory
- Verify internet connection for external resources (fonts, icons)

## 🌟 Credits

- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Playfair Display, Montserrat)
- **Images**: Unsplash (placeholder images)

## 📈 Future Enhancements

Potential additions:
- [ ] Online payment integration
- [ ] User authentication system
- [ ] Backend API for dynamic content
- [ ] Email notifications
- [ ] Social media integration
- [ ] Blog section
- [ ] Multi-language support
- [ ] Dark/Light mode toggle
- [ ] Advanced seat selection
- [ ] Virtual tour feature

---

**Built with ❤️ for cinema lovers**

Last Updated: February 26, 2026
