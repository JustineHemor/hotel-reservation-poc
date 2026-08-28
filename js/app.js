// js/app.js

document.addEventListener('alpine:init', () => {

    // Booking Flow Component
    Alpine.data('bookingApp', () => ({
        step: 1,
        rooms: api.getRooms(),
        selectedRoom: null,
        booking: { checkIn: '', checkOut: '', guests: 1, nights: 1 },
        guest: { firstName: '', lastName: '', email: '', phone: '' },
        payment: { method: 'hotel' },
        confirmedRes: null,

        selectRoom(roomId) {
            this.selectedRoom = api.getRoom(roomId);
            if(this.booking.checkIn && this.booking.checkOut) {
                const inDate = new Date(this.booking.checkIn);
                const outDate = new Date(this.booking.checkOut);
                this.booking.nights = Math.max(1, Math.ceil((outDate - inDate) / (1000 * 60 * 60 * 24)));
            }
            this.step = 2;
        },

        get subtotal() { return (this.selectedRoom?.price || 0) * this.booking.nights; },
        get taxes() { return this.subtotal * 0.12; },
        get total() { return this.subtotal + this.taxes; },

        confirmBooking() {
            const resData = {
                room: this.selectedRoom,
                booking: this.booking,
                guest: this.guest,
                total: this.total
            };
            this.confirmedRes = api.createReservation(resData);
            api.updateRoomStatus(this.selectedRoom.id, 'reserved');
            this.step = 5; // Confirmation Step
        }
    }));

    // Admin Dashboard Component
    Alpine.data('adminApp', () => ({
        reservations: [],
        rooms: [],
        init() {
            if (!api.isAuthenticated()) {
                window.location.href = 'login.html';
                return;
            }
            this.reservations = api.getReservations();
            this.rooms = api.getRooms();
        },
        get todayArrivals() { return this.reservations.length; }, // simplified for POC
        get occupiedRooms() { return this.rooms.filter(r => r.status === 'occupied').length; }
    }));

    // Auth Component
    Alpine.data('authApp', () => ({
        email: 'admin@azurehaven.test',
        password: 'password',
        error: false,
        handleLogin() {
            if(api.login(this.email, this.password)) {
                window.location.href = 'dashboard.html';
            } else {
                this.error = true;
            }
        }
    }));
});