# 🎬 Movie Streaming & Booking Platform

A modern, feature-rich movie streaming website with an integrated booking system. Built with vanilla HTML, CSS, and JavaScript - no frameworks required!

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 🌟 Live Demo

Simply open `index.html` in your browser - no server setup required!

## 📸 Screenshots

![Movie Streaming Site](https://via.placeholder.com/800x400/020307/ffffff?text=Movie+Streaming+Platform)

## ✨ Features

### 🎬 **Movie Browsing**
- Dynamic movie catalog with 20+ movies
- Beautiful grid layout with hover effects
- Movie posters with ratings and genres
- Smooth Swiper carousel for featured movies
- Coming soon section with auto-scroll

### 🔍 **Search & Filter**
- Real-time search by movie title
- Filter by genre (Action, Adventure, Thriller)
- Instant results with smooth animations
- No results notification

### 🎥 **Interactive Movie Details**
- Click any movie for full details
- Star rating system (out of 5)
- Embedded YouTube trailers
- Full movie descriptions
- Release year and duration info
- Quick book now button

### 🎫 **Complete Booking System**
- **Book tickets** with a detailed form
- **Date selection** (tomorrow to 30 days ahead)
- **5 show times** to choose from
- **Multiple seats** booking (1-10 seats)
- **Real-time price calculation** ($12 per seat)
- **Form validation** (name, email, phone, date)
- **Booking confirmation** with unique ID
- **View all bookings** with status tracking
- **Cancel upcoming bookings**
- **Booking history** (upcoming vs completed)

### ❤️ **Favorites / Watchlist**
- Add movies to your watchlist
- Heart icon on every movie
- Persistent storage (saved in browser)
- View all favorites in dedicated modal
- Remove from favorites easily
- Counter badge in header

### 🌓 **Dark/Light Mode**
- Toggle between dark and light themes
- Smooth theme transitions
- Theme preference saved
- All components fully themed
- Easy-to-access theme switcher

### ✉️ **Newsletter Subscription**
- Email validation
- Duplicate prevention
- Success/error notifications
- Local storage tracking
- Form reset after submission

### 🔔 **Notification System**
- Toast notifications for all actions
- 3 types: Success, Error, Info
- Auto-dismiss after 3 seconds
- Slide-in animation
- Theme compatible

### ✨ **Animations & Effects**
- Fade-in on scroll
- Hover effects on all interactive elements
- Heart beat animation for favorites
- Smooth modal transitions
- Loading animations
- Scale and transform effects

### 📱 **Responsive Design**
- Fully responsive on all devices
- Mobile-friendly navigation
- Touch-optimized interactions
- Adaptive layouts
- Collapsible menu for mobile

### 💾 **Local Storage**
- All data persists across sessions
- Bookings saved automatically
- Theme preference remembered
- Favorites synchronized
- Newsletter subscriptions tracked

## 🚀 Quick Start

### Option 1: Direct Open
```bash
# Simply double-click index.html
# Or right-click → Open with → Your Browser
```

### Option 2: From Terminal
```bash
# Windows
start index.html

# Mac
open index.html

# Linux
xdg-open index.html
```

### Option 3: Live Server (VS Code)
```bash
# Install Live Server extension
# Right-click index.html → Open with Live Server
```

## 📁 Project Structure

```
Movie-Streaming-Site/
│
├── index.html              # Main HTML file
├── style.css               # All styles (1600+ lines)
├── script.js               # All JavaScript (840+ lines)
├── README.md               # This file
├── UPGRADES.md             # Feature upgrades documentation
├── BOOKING_SYSTEM.md       # Booking system guide
│
└── img/                    # Images folder
    ├── home1.jpg           # Hero images
    ├── m1.jpg              # Movie posters (10 movies)
    └── coming1.jpg         # Coming soon posters (10 movies)
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, Animations, Custom Properties
- **JavaScript ES6+** - Modern JS features
- **Swiper.js** - Touch slider library
- **Boxicons** - Icon library
- **Bootstrap Icons** - Social media icons
- **Local Storage API** - Data persistence

## 🎯 Key Features Breakdown

### Booking System
| Feature | Description |
|---------|-------------|
| Form Validation | Name, email, phone, date validation |
| Date Restrictions | Tomorrow to 30 days ahead |
| Show Times | 5 daily time slots |
| Price Calculator | Real-time total calculation |
| Unique Booking ID | Timestamp-based unique identifier |
| Status Tracking | Upcoming vs past bookings |
| Cancellation | Cancel upcoming bookings only |
| Local Storage | All bookings saved locally |

### Movie Data Structure
```javascript
{
  id: 1,
  title: "Movie Name",
  duration: "120 min",
  genre: "Action",
  image: "img/m1.jpg",
  rating: 4.5,
  year: 2018,
  description: "Movie description...",
  trailer: "https://www.youtube.com/embed/VIDEO_ID"
}
```

## 📖 Usage Guide

### How to Book a Movie
1. Click any movie poster
2. View details and trailer
3. Click "Book Now"
4. Fill out the form
5. Select date, time, and seats
6. Confirm booking
7. Get booking confirmation with ID

### How to View Bookings
1. Click the ticket icon (🎫) in header
2. See all your bookings
3. Click "View Details" for full info
4. Cancel upcoming bookings if needed

### How to Add to Watchlist
1. Hover over any movie
2. Click the heart icon ❤️
3. View all favorites via header heart icon
4. Remove by clicking heart again

### How to Toggle Theme
1. Click sun/moon icon in header
2. Theme switches instantly
3. Preference saved automatically

## 🎨 Customization

### Change Ticket Price
In `script.js`, line ~401:
```javascript
const pricePerSeat = 12; // Change this value
```

### Add More Movies
In `script.js`, add to `moviesData` array:
```javascript
{
  id: 21,
  title: "New Movie",
  duration: "130 min",
  genre: "Action",
  image: "img/new.jpg",
  rating: 4.7,
  year: 2024,
  description: "Description here",
  trailer: "https://www.youtube.com/embed/ID"
}
```

### Change Theme Colors
In `style.css`, modify CSS variables:
```css
:root {
    --main-color: #ff2c1f;      /* Primary color */
    --text-color: #020307;       /* Background */
    --bg-color: #fff;            /* Text color */
    --secondary-bg: #1a1a1a;     /* Cards background */
    --hover-color: #ff4838;      /* Hover state */
}
```

## 📊 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |

## 🔧 Development

### Prerequisites
- Any modern web browser
- Text editor (VS Code recommended)
- (Optional) Live Server extension

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/movie-streaming-site.git

# Navigate to project folder
cd movie-streaming-site

# Open in browser
open index.html
```

## 📝 Documentation

- [UPGRADES.md](UPGRADES.md) - Detailed feature upgrades
- [BOOKING_SYSTEM.md](BOOKING_SYSTEM.md) - Complete booking guide

## 🎯 Future Enhancements

Possible additions:
- [ ] Interactive seat selection map
- [ ] Payment gateway integration
- [ ] User authentication system
- [ ] Email confirmation service
- [ ] QR code ticket generation
- [ ] Movie reviews and ratings
- [ ] Social media sharing
- [ ] Multiple theater locations
- [ ] Promo code system
- [ ] Admin dashboard

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Website: [yourwebsite.com](https://yourwebsite.com)

## 🙏 Acknowledgments

- Movie data and images are for demonstration purposes
- Icons by [Boxicons](https://boxicons.com/)
- Slider by [Swiper](https://swiperjs.com/)
- Original design inspiration by Batuhan Güneri

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Email: your.email@example.com

## ⭐ Show Your Support

Give a ⭐️ if you like this project!

---

**Built with ❤️ using HTML, CSS, and JavaScript**

*No frameworks. No dependencies. Just pure web development.*
