
/* ==================================
   CINEVERSE - JAVASCRIPT
================================== */

// Movie information
const movies = [
    {
        id: 1,
        title: "Interstellar",
        genre: "Sci-Fi",
        duration: "2h 49m",
        rating: "8.7",
        price: 180,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        id: 2,
        title: "The Dark Knight",
        genre: "Action",
        duration: "2h 32m",
        rating: "9.0",
        price: 200,
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
        id: 3,
        title: "Dune: Part Two",
        genre: "Sci-Fi",
        duration: "2h 46m",
        rating: "8.5",
        price: 220,
        image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"
    },
    {
        id: 4,
        title: "Avengers: Endgame",
        genre: "Action",
        duration: "3h 01m",
        rating: "8.4",
        price: 250,
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    },
    {
        id: 5,
        title: "The Batman",
        genre: "Drama",
        duration: "2h 56m",
        rating: "7.8",
        price: 190,
        image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
    },
    {
        id: 6,
        title: "Spider-Man: No Way Home",
        genre: "Adventure",
        duration: "2h 28m",
        rating: "8.2",
        price: 210,
        image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"
    },
    {
        id: 7,
        title: "Inception",
        genre: "Sci-Fi",
        duration: "2h 28m",
        rating: "8.8",
        price: 180,
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
    },
    {
        id: 8,
        title: "Jurassic World",
        genre: "Adventure",
        duration: "2h 04m",
        rating: "7.0",
        price: 170,
        image: "https://image.tmdb.org/t/p/w500/9dF8q5X4kM2F4qV9j9n6x8w2x8.jpg"
    }
];

// Booking information
let selectedMovie = null;
let selectedSeats = [];
let selectedTime = "10:30 AM";
let currentGenre = "All";
let currentBooking = null;

const occupiedSeats = ["A4", "B5", "C3", "C6", "D2", "D7", "E4", "F6"];

const seatPrice = 180;


// Display movies
function displayMovies(movieList) {

    const movieGrid = document.getElementById("movieGrid");

    movieGrid.innerHTML = "";

    if (movieList.length === 0) {
        movieGrid.innerHTML = `
            <div class="no-results">
                <i class="fa-solid fa-film"></i>
                <h3>No movies found</h3>
                <p>Try searching with another movie name.</p>
            </div>
        `;
        return;
    }

    movieList.forEach(movie => {

        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <div class="movie-poster">
                <img src="${movie.image}"
                     alt="${movie.title}"
                     loading="lazy"
                     onerror="this.src='https://placehold.co/500x750/111522/00e5ff?text=Movie+Poster'">

                <div class="movie-rating">
                    <i class="fa-solid fa-star"></i> ${movie.rating}
                </div>
            </div>

            <div class="movie-info">
                <h3>${movie.title}</h3>

                <div class="movie-meta">
                    <span>${movie.genre}</span>
                    <span>${movie.duration}</span>
                </div>

                <div class="movie-bottom">
                    <span class="movie-price">From ₹${movie.price}</span>

                    <button class="book-btn" onclick="openBooking(${movie.id})">
                        Book Now
                    </button>
                </div>
            </div>
        `;

        movieGrid.appendChild(card);
    });
}


// Search movies
document.getElementById("searchInput").addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const filteredMovies = movies.filter(movie => {

        const matchesName = movie.title.toLowerCase().includes(searchValue);
        const matchesGenre = currentGenre === "All" || movie.genre === currentGenre;

        return matchesName && matchesGenre;
    });

    displayMovies(filteredMovies);
});


// Genre filtering
document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentGenre = this.dataset.genre;

        const searchValue = document.getElementById("searchInput").value.toLowerCase();

        const filteredMovies = movies.filter(movie => {

            const matchesName = movie.title.toLowerCase().includes(searchValue);
            const matchesGenre = currentGenre === "All" || movie.genre === currentGenre;

            return matchesName && matchesGenre;
        });

        displayMovies(filteredMovies);
    });
});


// Open booking modal
function openBooking(movieId) {

    selectedMovie = movies.find(movie => movie.id === movieId);
    selectedSeats = [];
    selectedTime = "10:30 AM";

    document.getElementById("selectedMovieTitle").textContent = selectedMovie.title;

    // Set today's date as the minimum booking date
    const dateInput = document.getElementById("bookingDate");
    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;
    dateInput.value = localToday;

    document.querySelectorAll(".time-btn").forEach(button => {
        button.classList.toggle("active", button.dataset.time === selectedTime);
    });

    createSeats();
    updateBookingSummary();

    document.getElementById("bookingModal").classList.add("show");
}


// Close booking modal
function closeBooking() {
    document.getElementById("bookingModal").classList.remove("show");
}


// Create cinema seats
function createSeats() {

    const seatLayout = document.getElementById("seatLayout");

    seatLayout.innerHTML = "";

    const rows = ["A", "B", "C", "D", "E", "F"];
    const seatsPerRow = 8;

    rows.forEach(row => {

        const rowElement = document.createElement("div");
        rowElement.className = "seat-row";

        for (let number = 1; number <= seatsPerRow; number++) {

            const seatName = row + number;

            const seat = document.createElement("button");

            seat.className = "seat";
            seat.textContent = number;
            seat.setAttribute("aria-label", "Seat " + seatName);

            if (occupiedSeats.includes(seatName)) {

                seat.classList.add("occupied");
                seat.disabled = true;

            } else {

                seat.addEventListener("click", function () {
                    toggleSeat(seatName, seat);
                });

            }

            rowElement.appendChild(seat);
        }

        seatLayout.appendChild(rowElement);
    });
}


// Select or unselect a seat
function toggleSeat(seatName, seatElement) {

    if (selectedSeats.includes(seatName)) {

        selectedSeats = selectedSeats.filter(seat => seat !== seatName);
        seatElement.classList.remove("selected");

    } else {

        if (selectedSeats.length >= 8) {
            showToast("You can select a maximum of 8 seats.");
            return;
        }

        selectedSeats.push(seatName);
        seatElement.classList.add("selected");
    }

    updateBookingSummary();
}


// Update price and seat information
function updateBookingSummary() {

    const total = selectedSeats.length * seatPrice;

    document.getElementById("selectedSeatText").textContent =
        selectedSeats.length ? selectedSeats.join(", ") : "None";

    document.getElementById("totalPrice").textContent = "₹" + total;
}


// Select showtime
document.querySelectorAll(".time-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".time-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedTime = this.dataset.time;
    });
});


// Continue to payment
document.getElementById("continueBtn").addEventListener("click", function () {

    if (!selectedSeats.length) {
        showToast("Please select at least one seat.");
        return;
    }

    const selectedDate = document.getElementById("bookingDate").value;

    if (!selectedDate) {
        showToast("Please select a booking date.");
        return;
    }

    const total = selectedSeats.length * seatPrice;

    document.getElementById("paymentSummary").innerHTML = `
        Movie: <strong>${selectedMovie.title}</strong><br>
        Date: <strong>${selectedDate}</strong><br>
        Showtime: <strong>${selectedTime}</strong><br>
        Seats: <strong>${selectedSeats.join(", ")}</strong><br>
        Theatre: <strong>${document.getElementById("theatre").value}</strong><br>
        Total: <strong>₹${total}</strong>
    `;

    closeBooking();

    document.getElementById("paymentModal").classList.add("show");
});


// Close payment modal
function closePayment() {
    document.getElementById("paymentModal").classList.remove("show");
}


// Confirm booking
document.getElementById("paymentForm").addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const paymentMethod = document.getElementById("paymentMethod").value;

    if (!name || !email) {
        showToast("Please complete all required fields.");
        return;
    }

    const total = selectedSeats.length * seatPrice;

    const booking = {
        id: "CV" + Date.now().toString().slice(-8),
        movie: selectedMovie.title,
        image: selectedMovie.image,
        date: document.getElementById("bookingDate").value,
        time: selectedTime,
        theatre: document.getElementById("theatre").value,
        seats: [...selectedSeats],
        amount: total,
        customer: name,
        email: email,
        payment: paymentMethod,
        status: "Confirmed"
    };

    // Save the booking in local storage
    const bookings = getBookings();

    bookings.push(booking);

    localStorage.setItem("cineverseBookings", JSON.stringify(bookings));

    currentBooking = booking;

    closePayment();

    displayTicket(booking);
    displayBookings();

    document.getElementById("paymentForm").reset();

    document.getElementById("ticketModal").classList.add("show");

    showToast("Your booking has been confirmed!");
});


// Display ticket
function displayTicket(booking) {

    document.getElementById("ticketDetails").innerHTML = `
        <p>Booking ID: <strong>${booking.id}</strong></p>
        <p>Movie: <strong>${booking.movie}</strong></p>
        <p>Name: <strong>${booking.customer}</strong></p>
        <p>Date: <strong>${booking.date}</strong></p>
        <p>Time: <strong>${booking.time}</strong></p>
        <p>Theatre: <strong>${booking.theatre}</strong></p>
        <p>Seats: <strong>${booking.seats.join(", ")}</strong></p>
        <p>Payment: <strong>${booking.payment}</strong></p>
        <p>Total Amount: <strong>₹${booking.amount}</strong></p>
        <p>Status: <strong>${booking.status}</strong></p>
    `;
}


// Close ticket
function closeTicket() {
    document.getElementById("ticketModal").classList.remove("show");
}


// Read saved bookings
function getBookings() {

    try {
        return JSON.parse(localStorage.getItem("cineverseBookings")) || [];
    } catch (error) {
        return [];
    }
}


// Display previous bookings
function displayBookings() {

    const bookingList = document.getElementById("bookingList");
    const bookings = getBookings();

    if (bookings.length === 0) {

        bookingList.innerHTML = `
            <div class="empty-bookings">
                <i class="fa-solid fa-ticket"></i>
                <h3>No bookings yet</h3>
                <p>Your movie tickets will appear here after booking.</p>
            </div>
        `;

        return;
    }

    bookingList.innerHTML = "";

    bookings.slice().reverse().forEach(booking => {

        const card = document.createElement("div");

        card.className = "booking-card";

        card.innerHTML = `
            <h3>${booking.movie}</h3>

            <p><strong>Booking ID:</strong> ${booking.id}</p>
            <p><strong>Date:</strong> ${booking.date}</p>
            <p><strong>Showtime:</strong> ${booking.time}</p>
            <p><strong>Theatre:</strong> ${booking.theatre}</p>
            <p><strong>Seats:</strong> ${booking.seats.join(", ")}</p>
            <p><strong>Amount:</strong> ₹${booking.amount}</p>
            <p><strong>Status:</strong> ${booking.status}</p>

            <button onclick="printSavedTicket('${booking.id}')">
                <i class="fa-solid fa-print"></i> View / Print Ticket
            </button>
        `;

        bookingList.appendChild(card);
    });
}


// Print a saved ticket
function printSavedTicket(bookingId) {

    const booking = getBookings().find(item => item.id === bookingId);

    if (!booking) {
        showToast("Booking not found.");
        return;
    }

    currentBooking = booking;
    displayTicket(booking);

    document.getElementById("ticketModal").classList.add("show");
}


// Copy offer code
function copyCoupon() {

    if (!navigator.clipboard) {
        showToast("Your coupon code is CINE10.");
        return;
    }

    navigator.clipboard.writeText("CINE10")
        .then(() => showToast("Coupon code copied!"))
        .catch(() => showToast("Your coupon code is CINE10."));
}


// Login modal
function openLogin() {
    document.getElementById("loginModal").classList.add("show");
}

function closeLogin() {
    document.getElementById("loginModal").classList.remove("show");
}


// Demo login
document.getElementById("loginForm").addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("loginName").value.trim();
    const email = document.getElementById("loginEmail").value.trim();

    if (!name || !email) {
        showToast("Please enter your details.");
        return;
    }

    localStorage.setItem("cineverseUser", JSON.stringify({
        name: name,
        email: email
    }));

    document.querySelector(".login-btn").innerHTML =
        `<i class="fa-regular fa-user"></i> ${name.split(" ")[0]}`;

    closeLogin();
    this.reset();

    showToast("Welcome to CINEVERSE, " + name + "!");
});


// Display saved user name when page loads
function loadUser() {

    try {
        const user = JSON.parse(localStorage.getItem("cineverseUser"));

        if (user && user.name) {
            document.querySelector(".login-btn").innerHTML =
                `<i class="fa-regular fa-user"></i> ${user.name.split(" ")[0]}`;
        }
    } catch (error) {
        console.log("No saved user found.");
    }
}


// Toast message
let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    document.getElementById("toastMessage").textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}


// Mobile navigation
document.getElementById("menuBtn").addEventListener("click", function () {

    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("open");

    this.innerHTML = navLinks.classList.contains("open")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});


// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navLinks").classList.remove("open");

        document.getElementById("menuBtn").innerHTML =
            '<i class="fa-solid fa-bars"></i>';
    });
});


// Close modal when clicking outside the modal box
document.querySelectorAll(".modal").forEach(modal => {

    modal.addEventListener("click", function (event) {

        if (event.target === this) {
            this.classList.remove("show");
        }
    });
});


// Initial page setup
displayMovies(movies);
displayBookings();
loadUser();
