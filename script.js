// 1. Xonalar haqida ma'lumotlar bazasi (10 ta xona)
const rooms = [
    { id: 1, type: 'standard', title: 'Standard Bir Kishilik Xona', price: '300,000 UZS', img: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=500' },
    { id: 2, type: 'standard', title: 'Standard Ikki Kishilik Xona', price: '450,000 UZS', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500' },
    { id: 3, type: 'lux', title: 'Premium Lux Studio', price: '800,000 UZS', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500' },
    { id: 4, type: 'family', title: 'Katta Oilaviy Kottej', price: '1,200,000 UZS', img: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=500' },
    { id: 5, type: 'standard', title: 'Standard Superior Xona', price: '500,000 UZS', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=500' },
    { id: 6, type: 'lux', title: 'Qirollik Lux Apartament', price: '1,500,000 UZS', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=500' },
    { id: 7, type: 'family', title: 'Ekonom Oilaviy Xona', price: '700,000 UZS', img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=500' },
    { id: 8, type: 'lux', title: 'Biznes Klass Lux', price: '950,000 UZS', img: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=500' },
    { id: 9, type: 'standard', title: 'Ekonom Bir Kishilik', price: '250,000 UZS', img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=500' },
    { id: 10, type: 'family', title: 'Prezident Oilaviy Suite', price: '2,000,000 UZS', img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=500' }
];

const roomsContainer = document.getElementById('rooms-container');

// 2. Xonalarni HTMLga dinamik chiqarish funksiyasi
function displayRooms(roomList) {
    roomsContainer.innerHTML = '';
    roomList.forEach(room => {
        const roomCard = document.createElement('div');
        roomCard.classList.add('room-card', 'show');
        roomCard.setAttribute('data-type', room.type);

        roomCard.innerHTML = `
            <img src="${room.img}" alt="${room.title}" class="room-img">
            <div class="room-info">
                <h3 class="room-title">${room.title}</h3>
                <p class="room-price">${room.price} / kun</p>
                <button class="book-btn" onclick="openModal('${room.title}')">Bron qilish</button>
            </div>
        `;
        roomsContainer.appendChild(roomCard);
    });
}

// Dastlab barcha xonalarni ko'rsatish
displayRooms(rooms);

// 3. Filtratsiya Tizimi
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Aktiv klassni yangilash
        document.querySelector('.filter-btn.active').classList.remove('active');
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');
        
        if (filterValue === 'all') {
            displayRooms(rooms);
        } else {
            const filteredRooms = rooms.filter(room => room.type === filterValue);
            displayRooms(filteredRooms);
        }
    });
});

// 4. Dark / Light Mode O'zgartirgich
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    if (currentTheme === 'light') {
        html.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>'; // Quyosh ikonkani qo'yish
    } else {
        html.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>'; // Oy ikonkani qo'yish
    }
});

// 5. Modal Oynani Boshqarish (Bron qilish)
const modal = document.getElementById('booking-modal');
const modalRoomName = document.getElementById('modal-room-name');
const closeBtn = document.querySelector('.close-btn');
const bookingForm = document.getElementById('booking-form');

function openModal(roomTitle) {
    modal.style.display = 'flex';
    modalRoomName.innerText = roomTitle;
}

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Form yuborilganda xabar chiqarish
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert(`Rahmat! "${modalRoomName.innerText}" muvaffaqiyatli bron qilindi. Tez orada aloqaga chiqamiz.`);
    modal.style.display = 'none';
    bookingForm.reset();
});