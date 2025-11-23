# Zenith Motors - Premium Electric Vehicle Landing Page

## Project Overview

A sophisticated, high-performance landing page for Zenith Motors, a luxury electric vehicle manufacturer. This project showcases cutting-edge web design with interactive features and premium aesthetics. The landing page is designed to capture the exclusive, fast, and technologically advanced essence of a premium electric vehicle brand.

## Features

### Design & Aesthetics
- **Premium Color Palette**: Sleek black (#000000) background with brushed aluminum (#E8E8E8) text
- **Electric Blue Accents**: #007BFF for interactive elements and highlights
- **Carbon Fiber Details**: #333333 for sophisticated accents
- **Modern Typography**: Inter font family for clean, professional appearance

### Interactive Features
- **360° Car Viewer**: Interactive car rotation with smooth animations
- **Real-time Configurator**: Change colors, wheels, and interior with live updates
- **Animated Performance Counters**: Smooth counting animations for 0-60 mph, range, and horsepower
- **Parallax Scrolling**: Dynamic scrolling effects for feature highlights
- **Responsive Design**: Optimized for all device sizes (Desktop, Tablet, Mobile)

### Page Sections
1. **Top Bar**: "First Deliveries Q4 2025" and "Reservation Holder Login"
2. **Header**: Minimalist chrome logo with navigation
3. **Hero Section**: Full-screen video background with compelling CTA
4. **Interactive Configurator**: Real-time car customization
5. **Performance Stats**: Animated specifications display
6. **Feature Highlights**: Parallax scrolling gallery
7. **Testimonials**: Industry expert quotes
8. **Reservation CTA**: Lead capture form
9. **Footer**: Company links and social media

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Advanced styling with custom properties and animations
- **Bootstrap 5**: Responsive framework integration
- **JavaScript (ES6+)**: Interactive functionality and animations
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Inter font family

## Project Structure

```
Zenith Motors/
│
├── index.html          # Main landing page
├── styles.css          # Premium styling with color palette
├── script.js           # Interactive features and animations
├── svg/                # SVG assets folder
│   ├── favicon.svg     # Company emblem favicon
│   ├── logo.svg        # Zenith Motors logo
│   ├── car-default.svg # Default car placeholder
│   ├── wheels-standard.svg    # Standard wheels placeholder
│   ├── wheels-sport.svg       # Sport wheels placeholder
│   └── wheels-performance.svg # Performance wheels placeholder
└── README.md           # Project documentation
```

### Required Media Assets (Optional)

**Note**: The project includes SVG placeholder images for the car and wheels in the `svg/` folder. You can replace these with your own high-quality images.

#### Car Images (for configurator)
- `svg/car-default.svg` - Default car placeholder (included)
- `car-midnight-black.jpg` - Black exterior (optional)
- `car-arctic-white.jpg` - White exterior (optional)
- `car-electric-blue.jpg` - Blue exterior (optional)
- `car-carbon-gray.jpg` - Gray exterior (optional)

#### Wheel Images (for configurator)
- `svg/wheels-standard.svg` - Standard wheels placeholder (included)
- `svg/wheels-sport.svg` - Sport wheels placeholder (included)
- `svg/wheels-performance.svg` - Performance wheels placeholder (included)

#### Feature Images
- `feature-aerodynamic.jpg` - Aerodynamic design showcase
- `feature-interior.jpg` - Sustainable interior materials
- `feature-autonomous.jpg` - Autonomous driving technology

#### Hero Video
- `hero-video.mp4` - High-quality video of car driving through landscapes

## Setup Instructions

1. **Download or Clone** the project files to your local machine

2. **Open the Project**
   - Simply open `index.html` in a modern web browser
   - No build process or server setup required

3. **Add Media Assets (Optional)**
   - Replace `hero-video.mp4` with your hero video
   - Replace SVG placeholders in the `svg/` folder with your own car and wheel images
   - Add car images for different color configurations (optional)
   - Include feature images for the gallery section
   - Place all media files in the same directory as `index.html` (or update paths accordingly)

4. **Customize Content**
   - Update text content in `index.html`
   - Modify colors in `styles.css` CSS variables
   - Adjust performance stats and car configurations in `script.js`

5. **Test Responsiveness**
   - Test on desktop (1200px+)
   - Test on tablet (768px - 1199px)
   - Test on mobile (below 768px)

## Intended Use

This landing page template is designed for:

- **Demo Purposes**: Showcase the design and functionality of a premium electric vehicle landing page
- **Instructional Use**: Learn modern web development techniques including interactive features, animations, and responsive design
- **Personal Projects**: Use as a starting point for personal portfolio projects or learning exercises
- **Template Reference**: Reference the code structure and styling approaches for similar projects

**Note**: For production deployments, commercial use, or advanced customizations, a Pro license from RiverTheme is required. See the License section below for details.

## Customization Guide

### Color Scheme
The color palette is defined in CSS custom properties in `styles.css`:
```css
:root {
    --primary-black: #000000;
    --brushed-aluminum: #E8E8E8;
    --electric-blue: #007BFF;
    --carbon-fiber: #333333;
}
```

### Performance Stats
Update the animated counters in `index.html`:
```html
<div class="stat-number" data-target="2.1">0</div>
<div class="stat-number" data-target="450">0</div>
<div class="stat-number" data-target="1200">0</div>
```

### Car Configuration
Modify the `carConfigs` object in `script.js` to add new options:
```javascript
const carConfigs = {
    colors: {
        'new-color': {
            name: 'New Color Name',
            image: 'car-new-color.jpg'  // or 'svg/car-new-color.svg' for SVG images
        }
    }
};
```

**Note**: SVG assets are located in the `svg/` folder. When referencing SVG files, use the `svg/` path prefix (e.g., `svg/logo.svg`).

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Performance Features

- **Optimized Images**: Placeholder system for smooth loading
- **Throttled Scroll Events**: 60fps performance
- **Intersection Observer**: Efficient scroll-based animations
- **CSS Transitions**: Hardware-accelerated animations

## 📄 License

**License for RiverTheme**

RiverTheme makes this project available for demo, instructional, and personal use. You can ask for or buy a license from [RiverTheme.com](https://rivertheme.com) if you want a pro website, sophisticated features, or expert setup and assistance. A Pro license is needed for production deployments, customizations, and commercial use.

---

© 2025 Zenith Motors. Developed by [RiverTheme](https://rivertheme.com).
