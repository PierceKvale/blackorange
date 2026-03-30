# SafeWebsite - Customization Snippets & Templates

This document provides copy-paste ready code snippets for common customization tasks.

## 🎨 Color Theme Variations

### Light Mode Theme
Paste this in `style.css` to replace the `:root` section (lines 5-20):

```css
:root {
    /* Colors - Light Mode */
    --bg-primary: #ffffff;
    --bg-secondary: #f8f8f8;
    --bg-tertiary: #f0f0f0;
    --text-primary: #1a1a1a;
    --text-secondary: #333333;
    --text-tertiary: #666666;
    --accent-primary: #1a1a1a;
    --accent-secondary: #4a4a4a;
    --border-color: #e0e0e0;
    
    /* Keep all other variables the same */
    --spacing-xs: 0.5rem;
    --spacing-sm: 1rem;
    /* ... rest of variables ... */
}
```

### Ocean Blue Theme
```css
:root {
    --bg-primary: #0f1419;
    --bg-secondary: #1a2332;
    --bg-tertiary: #2a3a52;
    --text-primary: #ffffff;
    --text-secondary: #d4e4f7;
    --text-tertiary: #8aa8c0;
    --accent-primary: #4dabf7;
    --accent-secondary: #339af0;
    --border-color: #2a4a6a;
}
```

### Luxury Gold Theme
```css
:root {
    --bg-primary: #0a0804;
    --bg-secondary: #1a1408;
    --bg-tertiary: #2a2410;
    --text-primary: #ffffff;
    --text-secondary: #f5f5dc;
    --text-tertiary: #d4af37;
    --accent-primary: #ffd700;
    --accent-secondary: #daa520;
    --border-color: #654321;
}
```

---

## ✏️ Text & Typography Customization

### Change Hero Title Text
**Location:** `index.html`, lines 67-72

```html
<!-- BEFORE -->
<h1 class="hero-title fade-in">
    <span class="line-break">Excellence</span>
    <span class="line-break">In Every</span>
    <span class="line-break">Detail</span>
</h1>

<!-- AFTER - Your Custom Title -->
<h1 class="hero-title fade-in">
    <span class="line-break">Transform</span>
    <span class="line-break">Your Vehicle</span>
    <span class="line-break">Today</span>
</h1>
```

### Add Google Fonts
Add this line in `index.html` `<head>` (after line 6):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Space+Mono:wght@700&display=swap" rel="stylesheet">
```

Then update `:root` in `style.css`:
```css
:root {
    --font-primary: 'Poppins', sans-serif;
    /* Add a display font for headings */
    --font-display: 'Space Mono', monospace;
}
```

And apply to headings:
```css
h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-display);
}
```

---

## 🖼️ Gallery Customization

### Add Real Images (Replace Placeholders)
In `index.html`, find gallery items (lines 322-396) and modify:

```html
<!-- BEFORE - Placeholder -->
<div class="gallery-item fade-in-scroll">
    <div class="gallery-image before-after">
        <div class="before">
            <span class="label">Before</span>
            <div class="image-placeholder"></div>
        </div>
        <div class="after">
            <span class="label">After</span>
            <div class="image-placeholder"></div>
        </div>
    </div>
    <p class="gallery-description">Premium Ceramic Coating - Range Rover</p>
</div>

<!-- AFTER - With Real Images -->
<div class="gallery-item fade-in-scroll">
    <div class="gallery-image before-after">
        <div class="before">
            <span class="label">Before</span>
            <img src="images/ceramic-before.jpg" alt="Before ceramic coating">
        </div>
        <div class="after">
            <span class="label">After</span>
            <img src="images/ceramic-after.jpg" alt="After ceramic coating">
        </div>
    </div>
    <p class="gallery-description">Premium Ceramic Coating - Range Rover</p>
</div>
```

And add CSS for images in `style.css`:
```css
.before img,
.after img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}
```

### Gallery Grid Layouts

**3-Column Grid (Tablet-Friendly):**
```css
.gallery-grid {
    grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 1024px) {
    .gallery-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
```

**Masonry Layout (Advanced):**
```css
.gallery-grid {
    column-count: 3;
    column-gap: var(--spacing-lg);
}

.gallery-item {
    break-inside: avoid;
    margin-bottom: var(--spacing-lg);
}

@media (max-width: 768px) {
    .gallery-grid {
        column-count: 2;
    }
}
```

---

## 📋 Form Customization

### Add More Form Fields
**1. Add field to HTML** (in `form.quote-form`):

```html
<div class="form-group">
    <input 
        type="text" 
        id="year" 
        name="year" 
        placeholder="Vehicle Year (e.g., 2023)" 
        class="form-input"
    >
    <span class="error-message" id="yearError"></span>
</div>
```

**2. Add validation in JavaScript** (in `script.js`):

```javascript
// Add to formInputs object (line 123)
formInputs.year = document.getElementById('year'),

// Add to formErrors object (line 131)
formErrors.year = document.getElementById('yearError'),

// Add validator function (in validators object)
year: (value) => {
    if (!value.trim()) return 'Year is required';
    const yearNum = parseInt(value);
    const currentYear = new Date().getFullYear();
    if (yearNum < 1950 || yearNum > currentYear + 1) return 'Please enter a valid year';
    return '';
},
```

### Change Service Dropdown Options
**Location:** `index.html`, lines 502-508

```html
<!-- BEFORE -->
<select id="service" name="service" required class="form-input">
    <option value="">Select Service</option>
    <option value="window-tinting">Window Tinting</option>
    <option value="ceramic-coating">Ceramic Coating</option>
    <option value="complete-package">Complete Package (Both)</option>
</select>

<!-- AFTER - Custom Services -->
<select id="service" name="service" required class="form-input">
    <option value="">Select Service</option>
    <option value="tinting-basic">Basic Window Tinting</option>
    <option value="tinting-premium">Premium Window Tinting</option>
    <option value="coating-standard">Standard Ceramic Coat</option>
    <option value="coating-premium">Premium Ceramic Coat</option>
    <option value="full-detail">Full Detail Package</option>
    <option value="ppf">Paint Protection Film</option>
</select>
```

### Custom Submit Button Text
**Location:** `index.html`, line 519

```html
<!-- BEFORE -->
<button type="submit" class="submit-button">Get Free Quote</button>

<!-- AFTER -->
<button type="submit" class="submit-button">Request Quote Now</button>
```

---

## 🔗 Links & Navigation

### Change Navigation Links
**Location:** `index.html`, lines 28-40

```html
<!-- To add a new nav link, add before </ul>: -->
<li class="nav-item">
    <a href="#portfolio" class="nav-link">Portfolio</a>
</li>

<!-- Updating existing text: -->
<a href="#home" class="nav-link">Home</a>
```

### Add Social Media Links
Add this to footer section (`index.html`, lines 571-595):

```html
<div class="footer-section">
    <h4>Follow Us</h4>
    <div class="social-links">
        <a href="https://facebook.com/safewebsite" target="_blank">Facebook</a>
        <a href="https://instagram.com/safewebsite" target="_blank">Instagram</a>
        <a href="https://google.com/maps/safewebsite" target="_blank">Google Reviews</a>
    </div>
</div>
```

And add CSS styling:
```css
.social-links {
    display: flex;
    gap: var(--spacing-md);
}

.social-links a {
    color: var(--text-secondary);
    transition: color var(--transition-smooth);
}

.social-links a:hover {
    color: var(--text-primary);
}
```

---

## 📞 Contact Information Updates

### Complete Contact Info Replacement
**Location:** `index.html`, lines 467-485

```html
<!-- Replace entire contact-details section: -->
<div class="contact-details">
    <div class="detail-item">
        <h4>Phone</h4>
        <p><a href="tel:+14155552671">+1 (415) 555-2671</a></p>
    </div>
    <div class="detail-item">
        <h4>Email</h4>
        <p><a href="mailto:hello@safewebsite.com">hello@safewebsite.com</a></p>
    </div>
    <div class="detail-item">
        <h4>Hours</h4>
        <p>Monday - Thursday: 9:00 AM - 7:00 PM<br>
           Friday & Saturday: 8:00 AM - 8:00 PM<br>
           Sunday: 10:00 AM - 5:00 PM</p>
    </div>
    <div class="detail-item">
        <h4>Location</h4>
        <p>456 Luxury Blvd, Suite 200<br>
           Beverly Hills, CA 90210<br>
           USA</p>
    </div>
</div>
```

---

## 🎯 Service Cards Customization

### Add Price Information to Services
Update service cards in `index.html` (lines 197-246):

```html
<div class="service-card fade-in-scroll">
    <div class="service-header">
        <div class="service-icon">
            <div class="icon-placeholder">🔍</div>
        </div>
        <div class="service-price">Starting at $299</div>
    </div>
    <!-- Rest of card content... -->
</div>
```

Add CSS:
```css
.service-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: var(--spacing-lg);
}

.service-price {
    font-size: var(--font-size-lg);
    font-weight: 700;
    color: var(--text-primary);
}
```

### Add Rating/Review
```html
<div class="service-card fade-in-scroll">
    <div class="service-rating">
        <span class="stars">★★★★★</span>
        <span class="review-count">4.9/5 (324 reviews)</span>
    </div>
    <!-- Rest of content... -->
</div>
```

CSS:
```css
.service-rating {
    display: flex;
    gap: var(--spacing-md);
    align-items: center;
    margin-bottom: var(--spacing-lg);
    padding-bottom: var(--spacing-md);
    border-bottom: 1px solid var(--border-color);
}

.stars {
    font-size: var(--font-size-lg);
    color: #ffd700;
}

.review-count {
    color: var(--text-secondary);
    font-size: var(--font-size-sm);
}
```

---

## 🎬 Animation Customization

### Change Animation Speed
**Location:** `style.css`, line 12-14

```css
/* Slower animations */
--transition-fast: 0.4s ease;      /* was 0.2s */
--transition-smooth: 0.6s ease;    /* was 0.4s */
--transition-slow: 1s ease;        /* was 0.6s */

/* Faster animations */
--transition-fast: 0.1s ease;
--transition-smooth: 0.2s ease;
--transition-slow: 0.3s ease;
```

### Add Slide-In Animation
Add to `style.css`:

```css
@keyframes slideInLeft {
    from {
        opacity: 0;
        transform: translateX(-50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.service-card {
    animation: slideInLeft 0.6s ease forwards;
}

.service-card:nth-child(2) {
    animation-delay: 0.1s;
}

.service-card:nth-child(3) {
    animation-delay: 0.2s;
}
```

### Add Parallax Effect
Add to `script.js`:

```javascript
window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('.hero-image');
    
    parallaxElements.forEach(element => {
        let scrollPosition = window.pageYOffset;
        element.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    });
});
```

---

## 🔐 Security & Performance

### Add CSRF Protection (if using backend)
```html
<!-- Add in form -->
<input type="hidden" name="_csrf_token" value="{{ csrf_token }}">
```

### Optimize Images
```bash
# Reduce image file size
imagemin *.jpg *.png --out-dir=./optimized

# Or use online tool: tinypng.com
```

### Enable Lazy Loading
```html
<!-- Add to images -->
<img src="image.jpg" alt="Description" loading="lazy">
```

---

## 📊 Analytics Integration

### Google Analytics (GA4)
Add before `</head>` in `index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Track Form Submissions
Add to `script.js` after successful form submission:

```javascript
// Track in GA4
gtag('event', 'form_submission', {
    'form_name': 'quote_request',
    'service_type': formInputs.service.value
});
```

---

## 🚀 Advanced Features

### Add Testimonials Section
Create a new section in `index.html` after Services:

```html
<section id="testimonials" class="testimonials">
    <div class="container">
        <h2 class="section-title fade-in-scroll">What Our Clients Say</h2>
        
        <div class="testimonials-grid">
            <div class="testimonial-card fade-in-scroll">
                <div class="stars">★★★★★</div>
                <p class="testimonial-text">"Absolutely the best detailing service I've ever experienced!"</p>
                <p class="testimonial-author">— John Smith, BMW Owner</p>
            </div>
            <div class="testimonial-card fade-in-scroll">
                <div class="stars">★★★★★</div>
                <p class="testimonial-text">"Professional, efficient, and their results are incredible."</p>
                <p class="testimonial-author">— Sarah Johnson, Mercedes Owner</p>
            </div>
        </div>
    </div>
</section>
```

Add navigation link:
```html
<li class="nav-item">
    <a href="#testimonials" class="nav-link">Testimonials</a>
</li>
```

### Add FAQ Section
```html
<section id="faq" class="faq">
    <div class="container">
        <h2 class="section-title">Frequently Asked Questions</h2>
        
        <div class="faq-grid">
            <div class="faq-item fade-in-scroll">
                <h3>How long does ceramic coating last?</h3>
                <p>With proper maintenance, ceramic coating can last 3-5 years or longer depending on vehicle usage and environmental conditions.</p>
            </div>
            <div class="faq-item fade-in-scroll">
                <h3>Is window tinting legal?</h3>
                <p>Tinting regulations vary by state and country. We ensure all our installations comply with local laws and regulations.</p>
            </div>
        </div>
    </div>
</section>
```

### Add Video Section
```html
<section id="about" class="about">
    <div class="container">
        <h2 class="section-title">Our Process</h2>
        <div class="video-container">
            <iframe width="100%" height="500" src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                    title="Our Detailing Process" frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen></iframe>
        </div>
    </div>
</section>
```

Add CSS for video:
```css
.video-container {
    position: relative;
    overflow: hidden;
    padding-bottom: 56.25%;
    height: 0;
    border-radius: 8px;
    overflow: hidden;
}

.video-container iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}
```

---

## 🎓 Common Issues & Solutions

### Form Won't Submit
Check browser console (F12) for errors. Ensure all field IDs match between HTML and JavaScript.

### Images Look Blurry
Use images at 2x resolution (retina). Optimize with tools like TinyPNG before uploading.

### Mobile Menu Doesn't Close
Clear browser cache. Verify JavaScript file is linked correctly.

### Animations Stutter
Reduce animation duration. Use `transform` and `opacity` for smooth 60fps animations.

---

**Happy customizing! Mix and match these snippets to create your perfect car detailing website.** 🚗✨
