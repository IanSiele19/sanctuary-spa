# Sanctuary Spa - Website

A premium, faith-rooted holistic wellness spa website built with static HTML, CSS, and JavaScript.

## Project Overview

Sanctuary Spa is a wellness sanctuary designed for women seeking holistic restoration—body, mind, and spirit. This website showcases the spa's services, mission, and values with a serene, organic minimalist design.

## Design Philosophy

**Organic Minimalism with Spiritual Warmth**

- **Color Palette:** Warm cream (#F5F1ED), sage green (#A8B8A8), taupe (#9B8B7E), warm gold (#D4A574)
- **Typography:** Playfair Display (headings), Lato (body text)
- **Spacing:** Generous whitespace reflecting the sanctuary concept
- **Animations:** Contemplative, smooth transitions
- **Imagery:** High-quality, serene spa and wellness imagery

## Project Structure

```
sanctuary-spa-static/
├── index.html              # Home page
├── pages/
│   ├── about.html         # About page
│   └── contact.html       # Contact page
├── css/
│   ├── style.css          # Global styles
│   ├── home.css           # Home page styles
│   ├── about.css          # About page styles
│   └── contact.css        # Contact page styles
├── js/
│   ├── carousel.js        # Image carousel functionality
│   └── contact.js         # Contact form functionality
└── README.md              # This file
```

## Features

### Home Page (index.html)
- Interactive hero section with premium background image
- Auto-playing image carousel with manual controls
- Mission section with 3 value pillars
- 4 service cards with KES pricing
- Client testimonials section
- Call-to-action section
- Professional footer

### About Page (pages/about.html)
- Detailed story and mission/vision statements
- 6 core values cards
- Spa design philosophy
- Key spaces overview
- Responsive layout

### Contact Page (pages/contact.html)
- Contact information (location, phone, email)
- Contact form with validation
- Hours of operation
- Call-to-action section
- Responsive layout

## Services & Pricing (KES)

1. **Massage Therapy** - KES 4,500 (60 minutes)
2. **Facial Treatments** - KES 3,500 (45 minutes)
3. **Soaking Therapy** - KES 5,500 (90 minutes)
4. **Body Treatments** - KES 4,000 (60 minutes)

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required

### Installation

1. Clone the repository:
```bash
git clone https://github.com/IanSiele19/sanctuary-spa.git
cd sanctuary-spa
```

2. Open in your browser:
```bash
# Simply open index.html in your browser
open index.html

# Or use a local server (Python)
python -m http.server 8000
# Then visit http://localhost:8000
```

## File Descriptions

### CSS Files

**css/style.css** - Global styles
- Root variables (colors, typography, spacing)
- Base HTML element styles
- Typography system
- Layout utilities
- Button styles
- Card styles
- Grid layouts
- Footer styles

**css/home.css** - Home page specific styles
- Hero section
- Mission section
- Carousel section
- Services section
- Testimonials section
- CTA section

**css/about.css** - About page specific styles
- Hero section
- Story section
- Mission & vision cards
- Core values cards
- Design philosophy section
- Key spaces section

**css/contact.css** - Contact page specific styles
- Hero section
- Contact info cards
- Contact form styles
- Hours section
- CTA section

### JavaScript Files

**js/carousel.js** - Image carousel functionality
- Auto-play carousel
- Manual navigation (previous/next)
- Dot navigation
- Slide data management

**js/contact.js** - Contact form functionality
- Form validation
- Success/error messages
- Form reset

## Customization

### Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
  --color-cream: #F5F1ED;
  --color-sage: #A8B8A8;
  --color-gold: #D4A574;
  /* ... more colors */
}
```

### Typography
Update font imports in `css/style.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Lato:wght@300;400;500;700&display=swap');
```

### Services & Pricing
Edit the service cards in `index.html` or create a data structure in JavaScript.

### Images
Replace image URLs in HTML files with your own images:
```html
<img src="your-image-url" alt="Description">
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktops (1024px and up)

## Performance

- Lightweight HTML/CSS/JavaScript
- No external dependencies
- Fast loading times
- Optimized images
- Smooth animations

## Accessibility

- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Color contrast compliance
- Mobile-friendly touch targets

## Future Enhancements

- [ ] Online booking system integration
- [ ] WhatsApp integration for direct messaging
- [ ] Blog/wellness resources section
- [ ] Client testimonials slider
- [ ] Email newsletter signup
- [ ] Social media integration
- [ ] Google Maps integration
- [ ] Multi-language support

## Contact & Support

**Sanctuary Spa**
- Location: Nairobi, Kenya
- Phone: +254 (0) 123 456 789
- Email: hello@sanctuaryspa.ke
- Website: [Your domain]

## License

This project is proprietary and belongs to Sanctuary Spa. All rights reserved.

## Credits

- Design: Organic Minimalism with Spiritual Warmth aesthetic
- Typography: Playfair Display, Lato (Google Fonts)
- Icons: SVG icons
- Images: Premium spa and wellness imagery

---

**Version:** 1.0.0  
**Last Updated:** May 2026
