// js/data.js

const mockRooms = [
    { id: 1, number: '101', type: 'Deluxe King', name: 'Deluxe King Room', capacity: 2, beds: '1 King Bed', size: 32, price: 4500, status: 'available', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80', amenities: ['Free Wi-Fi', 'City View', 'Smart TV'] },
    { id: 2, number: '102', type: 'Deluxe Twin', name: 'Deluxe Twin Room', capacity: 2, beds: '2 Twin Beds', size: 32, price: 4500, status: 'available', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80', amenities: ['Free Wi-Fi', 'City View', 'Smart TV'] },
    { id: 3, number: '201', type: 'Executive Suite', name: 'Executive Suite', capacity: 3, beds: '1 King Bed, 1 Sofa Bed', size: 55, price: 8500, status: 'available', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80', amenities: ['Free Wi-Fi', 'Ocean View', 'Lounge Area', 'Mini Bar'] },
    { id: 4, number: '301', type: 'Presidential Suite', name: 'Presidential Suite', capacity: 4, beds: '2 King Beds', size: 120, price: 25000, status: 'occupied', image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80', amenities: ['Free Wi-Fi', 'Panoramic View', 'Private Kitchen', 'Butler Service'] }
];

// Initialize storage if empty
function initData() {
    if (!sessionStorage.getItem('rooms')) {
        sessionStorage.setItem('rooms', JSON.stringify(mockRooms));
    }
    if (!sessionStorage.getItem('reservations')) {
        sessionStorage.setItem('reservations', JSON.stringify([]));
    }
}

// Simulated API Calls
const api = {
    getRooms: () => JSON.parse(sessionStorage.getItem('rooms')),
    getRoom: (id) => api.getRooms().find(r => r.id === parseInt(id)),
    updateRoomStatus: (id, status) => {
        const rooms = api.getRooms();
        const index = rooms.findIndex(r => r.id === id);
        if(index > -1) {
            rooms[index].status = status;
            sessionStorage.setItem('rooms', JSON.stringify(rooms));
        }
    },
    getReservations: () => JSON.parse(sessionStorage.getItem('reservations')),
    createReservation: (data) => {
        const reservations = api.getReservations();
        const newRes = {
            ...data,
            id: 'AZH-' + new Date().toISOString().slice(0,10).replace(/-/g,'') + '-' + Math.floor(Math.random()*1000).toString().padStart(3, '0'),
            status: 'Confirmed',
            createdAt: new Date().toISOString()
        };
        reservations.push(newRes);
        sessionStorage.setItem('reservations', JSON.stringify(reservations));
        return newRes;
    },
    login: (email, password) => {
        if (email === 'admin@azurehaven.test' && password === 'password') {
            const user = { name: 'Hotel Administrator', email, role: 'admin' };
            sessionStorage.setItem('authenticated', 'true');
            sessionStorage.setItem('user', JSON.stringify(user));
            return true;
        }
        return false;
    },
    logout: () => {
        sessionStorage.removeItem('authenticated');
        sessionStorage.removeItem('user');
        window.location.href = 'index.html';
    },
    isAuthenticated: () => sessionStorage.getItem('authenticated') === 'true'
};

initData();