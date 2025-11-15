# 🎫 Movie Booking System - Complete Guide

## ✅ Features Implemented

### 1. **Book Movie Tickets**
- Complete booking form with user details
- Date and time selection
- Multiple seats booking (up to 10)
- Real-time price calculation
- Form validation

### 2. **View All Bookings**
- List of all your bookings
- Separate upcoming and past bookings
- Visual status indicators
- Sortable by date

### 3. **Booking Details**
- Full booking information
- Unique booking ID
- Customer details
- Movie information
- Date, time, and seat count
- Total price

### 4. **Cancel Bookings**
- Cancel upcoming bookings
- Confirmation dialog
- Automatic count update

### 5. **Local Storage**
- All bookings saved automatically
- Persist across browser sessions
- No database required

---

## 🎬 How to Use

### **Booking a Movie:**

1. **Click any movie** poster or "Book Now" button
2. **View movie details** in the modal
3. **Click "Book Now"** button
4. **Fill out the booking form:**
   - Full Name (required)
   - Email (required)
   - Phone Number (required)
   - Date (required - must be tomorrow or later)
   - Show Time (required - select from 5 time slots)
   - Number of Seats (1-10)
5. **See total price** update automatically
6. **Click "Confirm Booking"**
7. **View confirmation** with all details

### **Viewing Your Bookings:**

1. **Click the ticket icon** 🎫 in the header
   - Shows a badge count of upcoming bookings
2. **See all your bookings** listed:
   - **Red border** = Upcoming bookings
   - **Faded** = Past bookings
3. **Click "View Details"** to see full booking info
4. **Click "Cancel"** to cancel upcoming bookings

---

## 💾 Data Structure

### Booking Object:
```javascript
{
  id: 1731648000000,              // Unique timestamp ID
  movieId: 1,                     // Reference to movie
  movieTitle: "Venom",            // Movie name
  movieImage: "img/m1.jpg",       // Movie poster
  movieGenre: "Action",           // Genre
  movieDuration: "120 min",       // Duration
  customerName: "John Doe",       // Customer name
  customerEmail: "john@example.com", // Email
  customerPhone: "+1 555 000 0000",  // Phone
  date: "2024-11-20",            // Show date
  time: "07:00 PM",              // Show time
  seats: 2,                       // Number of seats
  pricePerSeat: 12,              // Price per seat ($12)
  totalPrice: 24,                 // Total amount
  bookingDate: "2024-11-15T...", // When booking was made
  status: "confirmed"             // Booking status
}
```

---

## 🎨 UI Components

### **Booking Form Fields:**
- ✅ Full Name - Text input (required)
- ✅ Email - Email input with validation (required)
- ✅ Phone Number - Tel input (required)
- ✅ Date - Date picker (tomorrow to 30 days ahead)
- ✅ Show Time - Dropdown with 5 time slots
- ✅ Number of Seats - Number input (1-10)
- ✅ Price per Seat - Read-only display ($12.00)
- ✅ Total Amount - Auto-calculated display

### **Show Times Available:**
- 10:00 AM (Morning Show)
- 01:00 PM (Afternoon Show)
- 04:00 PM (Evening Show)
- 07:00 PM (Prime Time)
- 10:00 PM (Late Night)

### **Pricing:**
- **Base Price:** $12.00 per seat
- **Total:** Automatically calculated (seats × $12)
- Example: 3 seats = $36.00

---

## 📊 Booking Status

### **Upcoming Bookings:**
- Show date is today or in the future
- Highlighted with red border
- Can be cancelled
- Badge shows count in header

### **Past Bookings:**
- Show date has passed
- Slightly faded appearance
- Cannot be cancelled (history only)
- Marked with green "Completed" badge

---

## 🛠️ Technical Details

### **Local Storage Keys:**
```javascript
bookings         // Array of all booking objects
theme            // User's theme preference
favorites        // Array of favorite movie IDs
subscribedEmails // Array of newsletter emails
```

### **Functions Available:**

1. **`bookMovie(movieId)`** - Opens booking form
2. **`submitBooking(movie)`** - Processes booking
3. **`showBookingConfirmation(booking)`** - Shows success page
4. **`viewAllBookings()`** - Opens bookings list
5. **`viewBookingDetails(bookingId)`** - Shows specific booking
6. **`cancelBooking(bookingId)`** - Cancels a booking
7. **`updateBookingsCount()`** - Updates header badge

### **Validation Rules:**

✅ **Name:** Must not be empty  
✅ **Email:** Must be valid email format  
✅ **Phone:** Must not be empty  
✅ **Date:** Must be tomorrow or later (max 30 days ahead)  
✅ **Time:** Must select from available slots  
✅ **Seats:** Must be between 1 and 10

---

## 📱 Responsive Design

### **Desktop (> 768px):**
- Form fields in 2 columns
- Booking cards horizontal layout
- Full-width modal

### **Mobile (≤ 768px):**
- Form fields stack vertically
- Booking cards stack vertically
- Compact modal design
- Full-width buttons

---

## 💡 Usage Examples

### **Example 1: Book a Single Ticket**
```
Movie: Venom
Name: John Doe
Email: john@example.com
Phone: +1 555 000 0000
Date: November 20, 2024
Time: 07:00 PM
Seats: 1
Total: $12.00
```

### **Example 2: Book Multiple Tickets**
```
Movie: Black Panther
Name: Jane Smith
Email: jane@example.com
Phone: +1 555 111 2222
Date: November 22, 2024
Time: 01:00 PM
Seats: 4
Total: $48.00
```

---

## 🔧 Customization

### **Change Ticket Price:**
In `script.js`, find and modify:
```javascript
const pricePerSeat = 12; // Change this value
```

### **Add More Time Slots:**
In `script.js`, add to the time dropdown:
```html
<option value="11:30 PM">11:30 PM</option>
```

### **Change Date Range:**
Modify minimum and maximum booking dates:
```javascript
// Change "1" to number of days ahead for minimum
tomorrow.setDate(tomorrow.getDate() + 1);

// Change "30" to number of days ahead for maximum
maxDate.setDate(maxDate.getDate() + 30);
```

---

## 🎯 Features Summary

| Feature | Status | Description |
|---------|--------|-------------|
| Book Tickets | ✅ | Full booking form with validation |
| View Bookings | ✅ | List all bookings with status |
| Cancel Bookings | ✅ | Cancel upcoming bookings only |
| Booking Details | ✅ | View full booking information |
| Price Calculator | ✅ | Real-time total calculation |
| Date Validation | ✅ | Prevent past date bookings |
| Email Validation | ✅ | Verify email format |
| Local Storage | ✅ | Persist all booking data |
| Badge Counter | ✅ | Show upcoming bookings count |
| Confirmation Page | ✅ | Beautiful success screen |
| Booking ID | ✅ | Unique ID for each booking |
| Status Tracking | ✅ | Upcoming vs Past bookings |
| Mobile Responsive | ✅ | Works on all devices |
| Theme Support | ✅ | Dark and light mode |

---

## 🚀 Future Enhancements (Optional)

Want to add more features? Here are some ideas:

- 🎟️ **Seat Selection:** Interactive seat map
- 💳 **Payment Gateway:** Integrate payment processing
- 📧 **Email Confirmation:** Send booking emails
- 🎫 **QR Code:** Generate ticket QR codes
- 📊 **Analytics:** Booking statistics and reports
- 👤 **User Accounts:** Login and profile system
- 🎬 **Theater Selection:** Multiple theater locations
- ⭐ **Reviews:** Rate movies after watching
- 🎁 **Promo Codes:** Discount code system
- 📱 **SMS Reminders:** Send SMS before showtime

---

## 📞 Support

All bookings are stored locally in your browser. To clear all bookings:

1. Open browser console (F12)
2. Run: `localStorage.removeItem('bookings')`
3. Refresh the page

Or simply:
```javascript
// In console
localStorage.clear(); // Clears everything
```

---

**Your booking system is now fully functional and ready to use!** 🎉

