// ===== MOVIE DATA =====
const moviesData = [
  { id: 1, title: "Venom", duration: "120 min", genre: "Action", image: "img/m1.jpg", rating: 4.5, year: 2018, description: "When Eddie Brock acquires the powers of a symbiote, he will have to release his alter-ego Venom to save his life.", trailer: "https://www.youtube.com/embed/u9Mv98Gr5pY" },
  { id: 2, title: "Dunkirk", duration: "120 min", genre: "Adventure", image: "img/m2.jpg", rating: 4.8, year: 2017, description: "Allied soldiers from Belgium, the British Commonwealth and Empire, and France are surrounded by the German Army and evacuated during a fierce battle in World War II.", trailer: "https://www.youtube.com/embed/F-eMt3SrfFU" },
  { id: 3, title: "Batman V Superman", duration: "120 min", genre: "Thriller", image: "img/m3.jpg", rating: 4.2, year: 2016, description: "Fearing that the actions of Superman are left unchecked, Batman takes on the Man of Steel, while the world wrestles with what kind of a hero it really needs.", trailer: "https://www.youtube.com/embed/0WWzgGyAH6Y" },
  { id: 4, title: "John Wick 2", duration: "120 min", genre: "Adventure", image: "img/m4.jpg", rating: 4.6, year: 2017, description: "After returning to the criminal underworld to repay a debt, John Wick discovers that a large bounty has been put on his life.", trailer: "https://www.youtube.com/embed/ChpLV9AMqm4" },
  { id: 5, title: "Aquaman", duration: "120 min", genre: "Action", image: "img/m5.jpg", rating: 4.3, year: 2018, description: "Arthur Curry, the human-born heir to the underwater kingdom of Atlantis, goes on a quest to prevent a war between the worlds of ocean and land.", trailer: "https://www.youtube.com/embed/WDkg3h8PCVU" },
  { id: 6, title: "Black Panther", duration: "120 min", genre: "Thriller", image: "img/m6.jpg", rating: 4.7, year: 2018, description: "T'Challa, heir to the hidden but advanced kingdom of Wakanda, must step forward to lead his people into a new future.", trailer: "https://www.youtube.com/embed/xjDjIWPwcPU" },
  { id: 7, title: "Thor", duration: "120 min", genre: "Adventure", image: "img/m7.jpg", rating: 4.4, year: 2011, description: "The powerful but arrogant god Thor is cast out of Asgard to live amongst humans in Midgard, where he soon becomes one of their finest defenders.", trailer: "https://www.youtube.com/embed/JOddp-nlNvQ" },
  { id: 8, title: "Bumblebee", duration: "120 min", genre: "Thriller", image: "img/m8.png", rating: 4.1, year: 2018, description: "On the run in the year 1987, Bumblebee finds refuge in a junkyard in a small California beach town.", trailer: "https://www.youtube.com/embed/lcwmDAYt22k" },
  { id: 9, title: "Mortal Engines", duration: "120 min", genre: "Action", image: "img/m9.jpg", rating: 3.9, year: 2018, description: "In a post-apocalyptic world where cities ride on wheels and consume each other to survive, two people meet in London and try to stop a conspiracy.", trailer: "https://www.youtube.com/embed/IRsFc2gguEg" },
  { id: 10, title: "Underworld Blood Wars", duration: "120 min", genre: "Action", image: "img/m10.jpg", rating: 4.0, year: 2016, description: "Vampire death dealer Selene continues her struggle against the Lycan clan and the Vampire faction that betrayed her.", trailer: "https://www.youtube.com/embed/5unconCm3pM" }
];

const comingMoviesData = [
  { id: 11, title: "Johnny English", duration: "120 min", genre: "Action", image: "img/coming1.jpg", rating: 4.2, year: 2024, description: "After a cyber-attack reveals the identity of all active undercover agents in Britain, Johnny English is forced to come out of retirement." },
  { id: 12, title: "Warcraft", duration: "120 min", genre: "Adventure", image: "img/coming2.jpg", rating: 4.4, year: 2024, description: "As an Orc horde invades the planet Azeroth using a magic portal, a few human heroes and dissenting Orcs must attempt to stop the true evil behind this war." },
  { id: 13, title: "Rampage", duration: "120 min", genre: "Thriller", image: "img/coming3.jpg", rating: 4.3, year: 2024, description: "When three different animals become infected with a dangerous pathogen, a primatologist and a geneticist team up to stop them." },
  { id: 14, title: "Iron Lady", duration: "120 min", genre: "Adventure", image: "img/coming4.jpg", rating: 4.5, year: 2024, description: "An elderly Margaret Thatcher talks to the imagined presence of her recently deceased husband as she struggles to come to terms with his death." },
  { id: 15, title: "Justice League", duration: "120 min", genre: "Action", image: "img/coming5.jpg", rating: 4.6, year: 2024, description: "Fueled by his restored faith in humanity and inspired by Superman's selfless act, Bruce Wayne enlists newfound ally Diana Prince to face an even greater threat." },
  { id: 16, title: "Doctor Strange", duration: "120 min", genre: "Thriller", image: "img/coming6.jpeg", rating: 4.7, year: 2024, description: "While on a journey of physical and spiritual healing, a brilliant neurosurgeon is drawn into the world of the mystic arts." },
  { id: 17, title: "Captain Marvel", duration: "120 min", genre: "Adventure", image: "img/coming7.jpg", rating: 4.5, year: 2024, description: "Carol Danvers becomes one of the universe's most powerful heroes when Earth is caught in the middle of a galactic war." },
  { id: 18, title: "Black Widow", duration: "120 min", genre: "Thriller", image: "img/coming8.jpg", rating: 4.4, year: 2024, description: "Natasha Romanoff confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises." },
  { id: 19, title: "Ant-Man", duration: "120 min", genre: "Action", image: "img/coming9.jpg", rating: 4.3, year: 2024, description: "Armed with a super-suit with the astonishing ability to shrink in scale but increase in strength, cat burglar Scott Lang must embrace his inner hero." },
  { id: 20, title: "Guardians of the Galaxy", duration: "120 min", genre: "Thriller", image: "img/coming10.jpg", rating: 4.8, year: 2024, description: "A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe." }
];

// ===== STATE MANAGEMENT =====
let currentTheme = localStorage.getItem('theme') || 'dark';
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let subscribedEmails = JSON.parse(localStorage.getItem('subscribedEmails')) || [];
let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
let currentFilter = 'all';
let currentSearch = '';

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function () {
  initializeTheme();
  renderMovies();
  renderComingMovies();
  initializeEventListeners();
  initializeSwipers();
  updateFavoritesCount();
  updateBookingsCount();
});

// ===== THEME MANAGEMENT =====
function initializeTheme() {
  document.body.setAttribute('data-theme', currentTheme);
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.className = currentTheme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
  }
}

function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.className = currentTheme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
  }
}

// ===== MOVIE RENDERING =====
function renderMovies(movies = moviesData) {
  const container = document.querySelector('.movies-container');
  if (!container) return;
  
  // Filter and search
  let filteredMovies = movies;
  
  if (currentFilter !== 'all') {
    filteredMovies = filteredMovies.filter(m => m.genre.toLowerCase() === currentFilter.toLowerCase());
  }
  
  if (currentSearch) {
    filteredMovies = filteredMovies.filter(m => 
      m.title.toLowerCase().includes(currentSearch.toLowerCase())
    );
  }
  
  container.innerHTML = filteredMovies.map(movie => `
    <div class="box" data-movie-id="${movie.id}">
      <div class="box-img">
        <img src="${movie.image}" alt="${movie.title}" loading="lazy">
        <i class='bx bx-play' id="box-play" onclick="openModal(${movie.id})"></i>
      </div>
      <h3>${movie.title} <br>
        <span>${movie.duration} | ${movie.genre}</span>
      </h3>
      <button class="favorite-btn ${isFavorite(movie.id) ? 'active' : ''}" onclick="toggleFavorite(${movie.id})" title="${isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'}">
        <i class='bx ${isFavorite(movie.id) ? 'bxs-heart' : 'bx-heart'}'></i>
      </button>
    </div>
  `).join('');
}

function renderComingMovies(movies = comingMoviesData) {
  const container = document.querySelector('.coming-container .swiper-wrapper');
  if (!container) return;
  
  container.innerHTML = movies.map(movie => `
    <div class="swiper-slide box" data-movie-id="${movie.id}">
      <div class="box-img" onclick="openModal(${movie.id})">
        <img src="${movie.image}" alt="${movie.title}" loading="lazy">
      </div>
      <h3>${movie.title} <br>
        <span>${movie.duration} | ${movie.genre}</span>
      </h3>
      <button class="favorite-btn ${isFavorite(movie.id) ? 'active' : ''}" onclick="toggleFavorite(${movie.id})" title="${isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'}">
        <i class='bx ${isFavorite(movie.id) ? 'bxs-heart' : 'bx-heart'}'></i>
      </button>
    </div>
  `).join('');
}

// ===== FAVORITES MANAGEMENT =====
function isFavorite(movieId) {
  return favorites.includes(movieId);
}

function toggleFavorite(movieId) {
  event.stopPropagation();
  
  if (isFavorite(movieId)) {
    favorites = favorites.filter(id => id !== movieId);
    showNotification('Removed from favorites!');
  } else {
    favorites.push(movieId);
    showNotification('Added to favorites!');
  }
  
  localStorage.setItem('favorites', JSON.stringify(favorites));
  renderMovies();
  renderComingMovies();
  updateFavoritesCount();
  
  // Re-initialize swiper for coming section
  if (window.comingSwiperInstance) {
    window.comingSwiperInstance.update();
  }
}

function updateFavoritesCount() {
  const favCount = document.querySelector('.favorites-count');
  if (favCount) {
    favCount.textContent = favorites.length;
    favCount.style.display = favorites.length > 0 ? 'flex' : 'none';
  }
}

function showFavorites() {
  const allMovies = [...moviesData, ...comingMoviesData];
  const favoriteMovies = allMovies.filter(m => isFavorite(m.id));
  
  if (favoriteMovies.length === 0) {
    showNotification('No favorites yet! Add some movies to your watchlist.');
    return;
  }
  
  // Create a temporary modal to show favorites
  const modal = document.getElementById('movie-modal');
  if (modal) {
    modal.innerHTML = `
      <div class="modal-content favorites-modal">
        <span class="close-modal" onclick="closeModal()">&times;</span>
        <h2><i class='bx bxs-heart'></i> My Watchlist</h2>
        <div class="favorites-grid">
          ${favoriteMovies.map(movie => `
            <div class="favorite-item" onclick="openModal(${movie.id})">
              <img src="${movie.image}" alt="${movie.title}">
              <div class="favorite-info">
                <h4>${movie.title}</h4>
                <p>${movie.genre} • ${movie.year}</p>
              </div>
              <button class="remove-favorite" onclick="event.stopPropagation(); toggleFavorite(${movie.id})">
                <i class='bx bx-x'></i>
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    modal.style.display = 'flex';
  }
}

// ===== MODAL MANAGEMENT =====
function openModal(movieId) {
  const allMovies = [...moviesData, ...comingMoviesData];
  const movie = allMovies.find(m => m.id === movieId);
  
  if (!movie) return;
  
  const modal = document.getElementById('movie-modal');
  if (!modal) return;
  
  const stars = generateStars(movie.rating);
  const trailerEmbed = movie.trailer ? `
    <div class="trailer-container">
      <iframe src="${movie.trailer}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
  ` : '<p class="no-trailer">Trailer coming soon...</p>';
  
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close-modal" onclick="closeModal()">&times;</span>
      <div class="modal-header">
        <img src="${movie.image}" alt="${movie.title}" class="modal-poster">
        <div class="modal-info">
          <h2>${movie.title}</h2>
          <div class="movie-meta">
            <span class="year"><i class='bx bx-calendar'></i> ${movie.year}</span>
            <span class="duration"><i class='bx bx-time'></i> ${movie.duration}</span>
            <span class="genre"><i class='bx bx-category'></i> ${movie.genre}</span>
          </div>
          <div class="rating">
            ${stars}
            <span class="rating-number">${movie.rating}/5</span>
          </div>
          <p class="description">${movie.description}</p>
          <div class="modal-actions">
            <button class="btn" onclick="bookMovie(${movie.id})">
              <i class='bx bx-purchase-tag'></i> Book Now
            </button>
            <button class="btn-secondary ${isFavorite(movie.id) ? 'active' : ''}" onclick="toggleFavorite(${movie.id})">
              <i class='bx ${isFavorite(movie.id) ? 'bxs-heart' : 'bx-heart'}'></i> 
              ${isFavorite(movie.id) ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
          </div>
        </div>
      </div>
      ${trailerEmbed}
    </div>
  `;
  
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('movie-modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  let stars = '';
  for (let i = 0; i < fullStars; i++) stars += '<i class="bx bxs-star"></i>';
  if (hasHalfStar) stars += '<i class="bx bxs-star-half"></i>';
  for (let i = 0; i < emptyStars; i++) stars += '<i class="bx bx-star"></i>';
  
  return stars;
}

function bookMovie(movieId) {
  event.stopPropagation();
  
  const allMovies = [...moviesData, ...comingMoviesData];
  const movie = allMovies.find(m => m.id === movieId);
  
  if (!movie) return;
  
  const modal = document.getElementById('movie-modal');
  if (!modal) return;
  
  // Get tomorrow's date as minimum booking date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];
  
  // Get max date (30 days from now)
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  const maxDateStr = maxDate.toISOString().split('T')[0];
  
  modal.innerHTML = `
    <div class="modal-content booking-modal">
      <span class="close-modal" onclick="closeModal()">&times;</span>
      <h2><i class='bx bx-purchase-tag'></i> Book Your Tickets</h2>
      
      <div class="booking-movie-info">
        <img src="${movie.image}" alt="${movie.title}" class="booking-poster">
        <div>
          <h3>${movie.title}</h3>
          <p>${movie.genre} • ${movie.duration}</p>
        </div>
      </div>
      
      <form id="booking-form" class="booking-form">
        <div class="form-group">
          <label for="booking-name">
            <i class='bx bx-user'></i> Full Name *
          </label>
          <input type="text" id="booking-name" required placeholder="Enter your full name">
        </div>
        
        <div class="form-group">
          <label for="booking-email">
            <i class='bx bx-envelope'></i> Email *
          </label>
          <input type="email" id="booking-email" required placeholder="your.email@example.com">
        </div>
        
        <div class="form-group">
          <label for="booking-phone">
            <i class='bx bx-phone'></i> Phone Number *
          </label>
          <input type="tel" id="booking-phone" required placeholder="+1 (555) 000-0000">
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label for="booking-date">
              <i class='bx bx-calendar'></i> Date *
            </label>
            <input type="date" id="booking-date" required min="${minDate}" max="${maxDateStr}">
          </div>
          
          <div class="form-group">
            <label for="booking-time">
              <i class='bx bx-time'></i> Show Time *
            </label>
            <select id="booking-time" required>
              <option value="">Select time</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="01:00 PM">01:00 PM</option>
              <option value="04:00 PM">04:00 PM</option>
              <option value="07:00 PM">07:00 PM</option>
              <option value="10:00 PM">10:00 PM</option>
            </select>
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label for="booking-seats">
              <i class='bx bx-chair'></i> Number of Seats *
            </label>
            <input type="number" id="booking-seats" required min="1" max="10" value="1">
          </div>
          
          <div class="form-group">
            <label for="booking-price">
              <i class='bx bx-dollar'></i> Price per Seat
            </label>
            <input type="text" id="booking-price" value="$12.00" readonly>
          </div>
        </div>
        
        <div class="booking-total">
          <span>Total Amount:</span>
          <span id="total-amount" class="total-price">$12.00</span>
        </div>
        
        <div class="form-actions">
          <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
          <button type="submit" class="btn">
            <i class='bx bx-check-circle'></i> Confirm Booking
          </button>
        </div>
      </form>
    </div>
  `;
  
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  
  // Add event listener for seats change to update total
  const seatsInput = document.getElementById('booking-seats');
  const totalAmount = document.getElementById('total-amount');
  
  seatsInput.addEventListener('input', () => {
    const seats = parseInt(seatsInput.value) || 1;
    const price = 12;
    totalAmount.textContent = `$${(seats * price).toFixed(2)}`;
  });
  
  // Handle form submission
  document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    submitBooking(movie);
  });
}

function submitBooking(movie) {
  const name = document.getElementById('booking-name').value.trim();
  const email = document.getElementById('booking-email').value.trim();
  const phone = document.getElementById('booking-phone').value.trim();
  const date = document.getElementById('booking-date').value;
  const time = document.getElementById('booking-time').value;
  const seats = parseInt(document.getElementById('booking-seats').value);
  const pricePerSeat = 12;
  const totalPrice = seats * pricePerSeat;
  
  // Create booking object
  const booking = {
    id: Date.now(),
    movieId: movie.id,
    movieTitle: movie.title,
    movieImage: movie.image,
    movieGenre: movie.genre,
    movieDuration: movie.duration,
    customerName: name,
    customerEmail: email,
    customerPhone: phone,
    date: date,
    time: time,
    seats: seats,
    pricePerSeat: pricePerSeat,
    totalPrice: totalPrice,
    bookingDate: new Date().toISOString(),
    status: 'confirmed'
  };
  
  // Add to bookings array
  bookings.push(booking);
  localStorage.setItem('bookings', JSON.stringify(bookings));
  
  // Update bookings count
  updateBookingsCount();
  
  // Show confirmation
  showBookingConfirmation(booking);
}

function showBookingConfirmation(booking) {
  const modal = document.getElementById('movie-modal');
  if (!modal) return;
  
  const formattedDate = new Date(booking.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  modal.innerHTML = `
    <div class="modal-content booking-confirmation">
      <span class="close-modal" onclick="closeModal()">&times;</span>
      
      <div class="confirmation-icon">
        <i class='bx bx-check-circle'></i>
      </div>
      
      <h2>Booking Confirmed!</h2>
      <p class="confirmation-text">Your tickets have been successfully booked. Check your email for details.</p>
      
      <div class="booking-details">
        <h3>Booking Details</h3>
        
        <div class="detail-row">
          <span class="detail-label"><i class='bx bx-movie'></i> Movie:</span>
          <span class="detail-value">${booking.movieTitle}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label"><i class='bx bx-user'></i> Name:</span>
          <span class="detail-value">${booking.customerName}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label"><i class='bx bx-envelope'></i> Email:</span>
          <span class="detail-value">${booking.customerEmail}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label"><i class='bx bx-phone'></i> Phone:</span>
          <span class="detail-value">${booking.customerPhone}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label"><i class='bx bx-calendar'></i> Date:</span>
          <span class="detail-value">${formattedDate}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label"><i class='bx bx-time'></i> Time:</span>
          <span class="detail-value">${booking.time}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label"><i class='bx bx-chair'></i> Seats:</span>
          <span class="detail-value">${booking.seats} seat(s)</span>
        </div>
        
        <div class="detail-row total-row">
          <span class="detail-label"><i class='bx bx-dollar'></i> Total:</span>
          <span class="detail-value">$${booking.totalPrice.toFixed(2)}</span>
        </div>
        
        <div class="booking-id">
          <small>Booking ID: #${booking.id}</small>
        </div>
      </div>
      
      <div class="confirmation-actions">
        <button class="btn" onclick="closeModal()">Done</button>
        <button class="btn-secondary" onclick="viewAllBookings()">View My Bookings</button>
      </div>
    </div>
  `;
  
  showNotification('Booking confirmed successfully! 🎉', 'success');
}

function viewAllBookings() {
  if (bookings.length === 0) {
    showNotification('No bookings yet! Book your first movie now.', 'info');
    return;
  }
  
  const modal = document.getElementById('movie-modal');
  if (!modal) return;
  
  // Sort bookings by date (newest first)
  const sortedBookings = [...bookings].sort((a, b) => 
    new Date(b.bookingDate) - new Date(a.bookingDate)
  );
  
  modal.innerHTML = `
    <div class="modal-content bookings-modal">
      <span class="close-modal" onclick="closeModal()">&times;</span>
      <h2><i class='bx bx-list-ul'></i> My Bookings</h2>
      
      <div class="bookings-list">
        ${sortedBookings.map(booking => {
          const bookingDate = new Date(booking.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          });
          
          const isUpcoming = new Date(booking.date) >= new Date();
          const statusClass = isUpcoming ? 'upcoming' : 'past';
          
          return `
            <div class="booking-card ${statusClass}">
              <img src="${booking.movieImage}" alt="${booking.movieTitle}" class="booking-card-poster">
              
              <div class="booking-card-content">
                <div class="booking-card-header">
                  <h3>${booking.movieTitle}</h3>
                  <span class="booking-status ${statusClass}">
                    ${isUpcoming ? '🎬 Upcoming' : '✓ Completed'}
                  </span>
                </div>
                
                <div class="booking-card-details">
                  <div class="booking-info">
                    <i class='bx bx-calendar'></i>
                    <span>${bookingDate} at ${booking.time}</span>
                  </div>
                  
                  <div class="booking-info">
                    <i class='bx bx-chair'></i>
                    <span>${booking.seats} seat(s)</span>
                  </div>
                  
                  <div class="booking-info">
                    <i class='bx bx-user'></i>
                    <span>${booking.customerName}</span>
                  </div>
                  
                  <div class="booking-info price">
                    <i class='bx bx-dollar'></i>
                    <span>$${booking.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                
                <div class="booking-card-actions">
                  <button class="btn-small" onclick="viewBookingDetails(${booking.id})">
                    <i class='bx bx-show'></i> View Details
                  </button>
                  ${isUpcoming ? `
                    <button class="btn-small btn-danger" onclick="cancelBooking(${booking.id})">
                      <i class='bx bx-x'></i> Cancel
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function viewBookingDetails(bookingId) {
  const booking = bookings.find(b => b.id === bookingId);
  if (!booking) return;
  
  showBookingConfirmation(booking);
}

function cancelBooking(bookingId) {
  if (!confirm('Are you sure you want to cancel this booking?')) {
    return;
  }
  
  // Remove booking
  bookings = bookings.filter(b => b.id !== bookingId);
  localStorage.setItem('bookings', JSON.stringify(bookings));
  
  // Update count
  updateBookingsCount();
  
  showNotification('Booking cancelled successfully.', 'success');
  
  // Refresh bookings view
  if (bookings.length > 0) {
    viewAllBookings();
  } else {
    closeModal();
  }
}

function updateBookingsCount() {
  const bookingCount = document.querySelector('.bookings-count');
  if (bookingCount) {
    const upcomingBookings = bookings.filter(b => 
      new Date(b.date) >= new Date()
    ).length;
    
    bookingCount.textContent = upcomingBookings;
    bookingCount.style.display = upcomingBookings > 0 ? 'flex' : 'none';
  }
}

// ===== SEARCH & FILTER =====
function handleSearch(value) {
  currentSearch = value.trim();
  renderMovies();
  
  if (currentSearch && moviesData.filter(m => 
    m.title.toLowerCase().includes(currentSearch.toLowerCase())
  ).length === 0) {
    showNotification('No movies found matching your search.');
  }
}

function filterByGenre(genre) {
  currentFilter = genre;
  renderMovies();
  
  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
}

// ===== NEWSLETTER =====
function handleNewsletterSubmit(event) {
  event.preventDefault();
  
  const emailInput = document.querySelector('.newsletter .email');
  const email = emailInput.value.trim();
  
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showNotification('Please enter a valid email address!', 'error');
    return;
  }
  
  // Check if already subscribed
  if (subscribedEmails.includes(email)) {
    showNotification('This email is already subscribed!', 'error');
    return;
  }
  
  // Add to subscribed list
  subscribedEmails.push(email);
  localStorage.setItem('subscribedEmails', JSON.stringify(subscribedEmails));
  
  showNotification('Successfully subscribed to newsletter! 🎉', 'success');
  emailInput.value = '';
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <i class='bx ${type === 'success' ? 'bx-check-circle' : type === 'error' ? 'bx-error-circle' : 'bx-info-circle'}'></i>
    <span>${message}</span>
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ===== HEADER & NAVIGATION =====
let header = document.querySelector("header");
let menu = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  header.classList.toggle("shadow", window.scrollY > 0);
  
  // Scroll reveal animation
  revealOnScroll();
});

menu.onclick = () => {
  menu.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

window.onscroll = () => {
  menu.classList.remove("bx-x");
  navbar.classList.remove("active");
};

// ===== SCROLL REVEAL ANIMATION =====
function revealOnScroll() {
  const reveals = document.querySelectorAll('.box, .heading');
  
  reveals.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('revealed');
    }
  });
}

// ===== SWIPER INITIALIZATION =====
function initializeSwipers() {
  // Home Swiper
  let swiper = new Swiper(".home", {
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    effect: 'fade',
    fadeEffect: {
      crossFade: true
    },
  });

  // Coming Soon Swiper
  window.comingSwiperInstance = new Swiper(".coming-container", {
    spaceBetween: 20,
    centeredSlides: false,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    breakpoints: {
      0: {
        slidesPerView: 2,
      },
      568: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 4,
      },
      968: {
        slidesPerView: 5,
      },
    },
  });
}

// ===== EVENT LISTENERS =====
function initializeEventListeners() {
  // Navbar active links
  let links = document.querySelectorAll('.navbar a');
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      links.forEach(function (l) {
        l.classList.remove('home-active');
      });
      link.classList.add('home-active');
    });
  });
  
  // Newsletter form
  const newsletterForm = document.querySelector('.newsletter form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', handleNewsletterSubmit);
  }
  
  // Search input
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
  }
  
  // Close modal on outside click
  const modal = document.getElementById('movie-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }
  
  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
  
  // Initial scroll reveal
  revealOnScroll();
}

