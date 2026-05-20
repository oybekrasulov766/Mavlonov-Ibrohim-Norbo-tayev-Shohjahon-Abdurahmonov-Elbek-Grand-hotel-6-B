// 1. Pozitiv kayfiyatdagi 10 ta ajoyib xona
const rooms = [
    { id: 1, type: 'standard', title: 'Quyoshli Shavkatli Xona', price: '350,000 UZS', badge: 'Ommabop 🔥', img: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=500' },
    { id: 2, type: 'standard', title: 'Kamalak Tinchligi Standard', price: '480,000 UZS', badge: 'Shinam ☕', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500' },
    { id: 3, type: 'lux', title: 'Oltin Ufq Qirollik Lux', price: '850,000 UZS', badge: 'Premium 💎', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500' },
    { id: 4, type: 'family', title: 'Baxtli Oila Katta Kotteji', price: '1,300,000 UZS', badge: 'Katta oilalar uchun 👨‍‍👧‍👦', img: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=500' },
    { id: 5, type: 'standard', title: 'Yorqin Tong Superior', price: '520,000 UZS', badge: 'Ajoyib manzara 🌄', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=500' },
    { id: 6, type: 'lux', title: 'Yulduzli Kecha Super Lux', price: '1,600,000 UZS', badge: 'Eksklyuziv ✨', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=500' },
    { id: 7, type: 'family', title: 'Shodlik Va Kulgu Oilaviy Suite', price: '750,000 UZS', badge: 'Tavsiya etiladi 👍', img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=500' },
    { id: 8, type: 'lux', title: 'Orzular Osmoni Elegant Lux', price: '990,000 UZS', badge: 'Eng sevilgan ❤️', img: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=500' },
    { id: 9, type: 'standard', title: 'Erkin Qalblar Shinam Xonasi', price: '290,000 UZS', badge: 'Hamyonbop 🌱', img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=500' },
    { id: 10, type: 'family', title: 'Shaxanshoh Oilaviy Saroyi', price: '2,200,000 UZS', badge: 'VIP 👑', img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=500' }
];

const roomsContainer = document.getElementById('rooms-container');

// Xonalarni dinamik generatsiya qilish
function displayRooms(roomList) {
    roomsContainer.innerHTML = '';
    roomList.forEach(room => {
        const roomCard = document.createElement('div');
        roomCard.classList.add('room-card', 'show');

        roomCard.innerHTML = `
            <span class="room-badge">${room.badge}</span>
            <img src="${room.img}" alt="${room.title}" class="room-img">
            <div class="room-info">
                <h3 class="room-title">${room.title}</h3>
                <p class="room-price">${room.price} / kecha</p>
                <button class="book-btn" onclick="openModal('${room.title}')">Hoziroq Band Qilish 😍</button>
            </div>
        `;
        roomsContainer.appendChild(roomCard);
    });
}

// Boshlang'ich yuklash
displayRooms(rooms);

// Filtr Tizimi
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');
        if (filterValue === 'all') {
            displayRooms(rooms);
        } else {
            displayRooms(rooms.filter(room => room.type === filterValue));
        }
    });
});

// Qiziqarli va Jonli Dark/Light Mode
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    if (currentTheme === 'light') {
        html.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        themeToggle.style.background = '#fbc531';
    } else {
        html.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        themeToggle.style.background = '#ff9f43';
    }
});

// Modallarni boshqarish
const bookingModal = document.getElementById('booking-modal');
const successModal = document.getElementById('success-modal');
const modalRoomName = document.getElementById('modal-room-name');
const closeBtn = document.querySelector('.close-btn');
const bookingForm = document.getElementById('booking-form');
const successMessage = document.getElementById('success-message');
const successCloseBtn = document.getElementById('success-close-btn');

function openModal(roomTitle) {
    bookingModal.style.display = 'flex';
    modalRoomName.innerText = roomTitle;
}

closeBtn.addEventListener('click', () => bookingModal.style.display = 'none');
successCloseBtn.addEventListener('click', () => successModal.style.display = 'none');

window.addEventListener('click', (e) => {
    if (e.target === bookingModal) bookingModal.style.display = 'none';
    if (e.target === successModal) successModal.style.display = 'none';
});

// Forma topshirilganda konfetti otish va tabriklash effekti 🎉
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const guestName = document.getElementById('name').value;
    
    bookingModal.style.display = 'none';
    
    // Muvaffaqiyat xabari matni
    successMessage.innerHTML = `Hurmatli <b>${guestName}</b>, siz tanlagan <b>"${modalRoomName.innerText}"</b> muvaffaqiyatli band qilindi! <br>Sizni intiqlik bilan kutamiz! 😊✨`;
    successModal.style.display = 'flex';
    
    // Konfetti effekti (Salut)
    confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
    });

    bookingForm.reset();
});
