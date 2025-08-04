class CalendarApp {
    constructor() {
        this.currentDate = new Date();
        this.events = this.loadEvents();
        this.editingEventId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.renderCalendar();
        this.renderUpcomingEvents();
    }
    
    initializeElements() {
        // Calendar elements
        this.currentMonthElement = document.getElementById('currentMonth');
        this.calendarDaysElement = document.getElementById('calendarDays');
        this.prevMonthBtn = document.getElementById('prevMonth');
        this.nextMonthBtn = document.getElementById('nextMonth');
        
        // Modal elements
        this.eventModal = document.getElementById('eventModal');
        this.eventDetailsModal = document.getElementById('eventDetailsModal');
        this.addEventBtn = document.getElementById('addEventBtn');
        this.closeModal = document.getElementById('closeModal');
        this.closeDetailsModal = document.getElementById('closeDetailsModal');
        
        // Form elements
        this.eventForm = document.getElementById('eventForm');
        this.eventTitle = document.getElementById('eventTitle');
        this.eventDate = document.getElementById('eventDate');
        this.eventTime = document.getElementById('eventTime');
        this.eventCategory = document.getElementById('eventCategory');
        this.eventDescription = document.getElementById('eventDescription');
        
        // Button elements
        this.cancelBtn = document.getElementById('cancelBtn');
        this.saveBtn = document.getElementById('saveBtn');
        this.editEventBtn = document.getElementById('editEventBtn');
        this.deleteEventBtn = document.getElementById('deleteEventBtn');
        this.closeDetailsBtn = document.getElementById('closeDetailsBtn');
        
        // Other elements
        this.eventsListElement = document.getElementById('eventsList');
        this.eventDetailsElement = document.getElementById('eventDetails');
        this.modalTitle = document.getElementById('modalTitle');
    }
    
    bindEvents() {
        // Calendar navigation
        this.prevMonthBtn.addEventListener('click', () => this.previousMonth());
        this.nextMonthBtn.addEventListener('click', () => this.nextMonth());
        
        // Modal controls
        this.addEventBtn.addEventListener('click', () => this.openEventModal());
        this.closeModal.addEventListener('click', () => this.closeEventModal());
        this.closeDetailsModal.addEventListener('click', () => this.closeEventDetailsModal());
        this.cancelBtn.addEventListener('click', () => this.closeEventModal());
        this.closeDetailsBtn.addEventListener('click', () => this.closeEventDetailsModal());
        
        // Form submission
        this.eventForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        
        // Event details modal buttons
        this.editEventBtn.addEventListener('click', () => this.editCurrentEvent());
        this.deleteEventBtn.addEventListener('click', () => this.deleteCurrentEvent());
        
        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === this.eventModal) {
                this.closeEventModal();
            }
            if (e.target === this.eventDetailsModal) {
                this.closeEventDetailsModal();
            }
        });
    }
    
    renderCalendar() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        // Update month/year display
        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        this.currentMonthElement.textContent = `${monthNames[month]} ${year}`;
        
        // Clear previous calendar days
        this.calendarDaysElement.innerHTML = '';
        
        // Get first day of month and number of days
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();
        
        // Add previous month's trailing days
        const prevMonth = new Date(year, month - 1, 0);
        const daysInPrevMonth = prevMonth.getDate();
        
        for (let i = startingDayOfWeek - 1; i >= 0; i--) {
            const dayElement = this.createDayElement(
                daysInPrevMonth - i,
                new Date(year, month - 1, daysInPrevMonth - i),
                true
            );
            this.calendarDaysElement.appendChild(dayElement);
        }
        
        // Add current month's days
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = this.createDayElement(
                day,
                new Date(year, month, day),
                false
            );
            this.calendarDaysElement.appendChild(dayElement);
        }
        
        // Add next month's leading days
        const totalCells = this.calendarDaysElement.children.length;
        const remainingCells = 42 - totalCells; // 6 rows × 7 days
        
        for (let day = 1; day <= remainingCells; day++) {
            const dayElement = this.createDayElement(
                day,
                new Date(year, month + 1, day),
                true
            );
            this.calendarDaysElement.appendChild(dayElement);
        }
    }
    
    createDayElement(dayNumber, date, isOtherMonth) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        
        if (isOtherMonth) {
            dayElement.classList.add('other-month');
        }
        
        // Check if it's today
        const today = new Date();
        if (date.toDateString() === today.toDateString()) {
            dayElement.classList.add('today');
        }
        
        // Create day number element
        const dayNumberElement = document.createElement('div');
        dayNumberElement.className = 'day-number';
        dayNumberElement.textContent = dayNumber;
        dayElement.appendChild(dayNumberElement);
        
        // Create events container
        const eventsContainer = document.createElement('div');
        eventsContainer.className = 'day-events';
        dayElement.appendChild(eventsContainer);
        
        // Add events for this day
        const dayEvents = this.getEventsForDate(date);
        if (dayEvents.length > 0) {
            dayElement.classList.add('has-events');
            
            dayEvents.slice(0, 3).forEach(event => {
                const eventElement = document.createElement('div');
                eventElement.className = `event-indicator ${event.category}`;
                eventElement.textContent = event.title;
                eventElement.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.showEventDetails(event);
                });
                eventsContainer.appendChild(eventElement);
            });
            
            if (dayEvents.length > 3) {
                const moreElement = document.createElement('div');
                moreElement.className = 'event-indicator';
                moreElement.textContent = `+${dayEvents.length - 3} more`;
                moreElement.style.background = '#718096';
                eventsContainer.appendChild(moreElement);
            }
        }
        
        // Add click handler for adding events
        dayElement.addEventListener('click', () => {
            this.openEventModal(date);
        });
        
        return dayElement;
    }
    
    getEventsForDate(date) {
        const dateString = this.formatDate(date);
        return this.events.filter(event => event.date === dateString);
    }
    
    formatDate(date) {
        return date.toISOString().split('T')[0];
    }
    
    formatDateTime(date, time) {
        if (!time) return date;
        return `${date} ${time}`;
    }
    
    formatDisplayDate(dateString, timeString) {
        const date = new Date(dateString);
        const options = { 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        };
        let formatted = date.toLocaleDateString('en-US', options);
        
        if (timeString) {
            const [hours, minutes] = timeString.split(':');
            const time = new Date();
            time.setHours(parseInt(hours), parseInt(minutes));
            formatted += ` at ${time.toLocaleTimeString('en-US', { 
                hour: 'numeric', 
                minute: '2-digit',
                hour12: true 
            })}`;
        }
        
        return formatted;
    }
    
    previousMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.renderCalendar();
    }
    
    nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.renderCalendar();
    }
    
    openEventModal(selectedDate = null) {
        this.editingEventId = null;
        this.modalTitle.textContent = 'Add New Event';
        this.eventForm.reset();
        
        if (selectedDate) {
            this.eventDate.value = this.formatDate(selectedDate);
        }
        
        this.eventModal.style.display = 'block';
        this.eventTitle.focus();
    }
    
    closeEventModal() {
        this.eventModal.style.display = 'none';
        this.eventForm.reset();
        this.editingEventId = null;
    }
    
    showEventDetails(event) {
        this.currentEventId = event.id;
        
        const categoryEmojis = {
            birthday: '🎂',
            anniversary: '💕',
            meeting: '🤝',
            personal: '📝',
            work: '💼',
            other: '📌'
        };
        
        this.eventDetailsElement.innerHTML = `
            <div class="event-detail-item">
                <div class="event-detail-label">Title</div>
                <div class="event-detail-value">${categoryEmojis[event.category] || '📌'} ${event.title}</div>
            </div>
            <div class="event-detail-item">
                <div class="event-detail-label">Date & Time</div>
                <div class="event-detail-value">${this.formatDisplayDate(event.date, event.time)}</div>
            </div>
            <div class="event-detail-item">
                <div class="event-detail-label">Category</div>
                <div class="event-detail-value">${event.category.charAt(0).toUpperCase() + event.category.slice(1)}</div>
            </div>
            ${event.description ? `
                <div class="event-detail-item">
                    <div class="event-detail-label">Description</div>
                    <div class="event-detail-value">${event.description}</div>
                </div>
            ` : ''}
        `;
        
        this.eventDetailsModal.style.display = 'block';
    }
    
    closeEventDetailsModal() {
        this.eventDetailsModal.style.display = 'none';
        this.currentEventId = null;
    }
    
    editCurrentEvent() {
        const event = this.events.find(e => e.id === this.currentEventId);
        if (!event) return;
        
        this.editingEventId = event.id;
        this.modalTitle.textContent = 'Edit Event';
        
        this.eventTitle.value = event.title;
        this.eventDate.value = event.date;
        this.eventTime.value = event.time || '';
        this.eventCategory.value = event.category;
        this.eventDescription.value = event.description || '';
        
        this.closeEventDetailsModal();
        this.eventModal.style.display = 'block';
        this.eventTitle.focus();
    }
    
    deleteCurrentEvent() {
        if (!this.currentEventId) return;
        
        if (confirm('Are you sure you want to delete this event?')) {
            this.events = this.events.filter(event => event.id !== this.currentEventId);
            this.saveEvents();
            this.renderCalendar();
            this.renderUpcomingEvents();
            this.closeEventDetailsModal();
        }
    }
    
    handleFormSubmit(e) {
        e.preventDefault();
        
        const eventData = {
            id: this.editingEventId || this.generateId(),
            title: this.eventTitle.value.trim(),
            date: this.eventDate.value,
            time: this.eventTime.value,
            category: this.eventCategory.value,
            description: this.eventDescription.value.trim(),
            created: this.editingEventId ? 
                this.events.find(e => e.id === this.editingEventId)?.created : 
                new Date().toISOString()
        };
        
        if (this.editingEventId) {
            // Update existing event
            const index = this.events.findIndex(e => e.id === this.editingEventId);
            if (index !== -1) {
                this.events[index] = eventData;
            }
        } else {
            // Add new event
            this.events.push(eventData);
        }
        
        this.saveEvents();
        this.renderCalendar();
        this.renderUpcomingEvents();
        this.closeEventModal();
    }
    
    renderUpcomingEvents() {
        const today = new Date();
        const upcomingEvents = this.events
            .filter(event => new Date(event.date) >= today)
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .slice(0, 10);
        
        if (upcomingEvents.length === 0) {
            this.eventsListElement.innerHTML = `
                <div style="text-align: center; color: #718096; padding: 20px;">
                    <i class="fas fa-calendar-check" style="font-size: 2rem; margin-bottom: 10px;"></i>
                    <p>No upcoming events</p>
                </div>
            `;
            return;
        }
        
        this.eventsListElement.innerHTML = upcomingEvents.map(event => `
            <div class="event-item ${event.category}" onclick="calendarApp.showEventDetails(${JSON.stringify(event).replace(/"/g, '&quot;')})">
                <div class="event-title">${event.title}</div>
                <div class="event-date-time">${this.formatDisplayDate(event.date, event.time)}</div>
            </div>
        `).join('');
    }
    
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    saveEvents() {
        localStorage.setItem('calendarEvents', JSON.stringify(this.events));
    }
    
    loadEvents() {
        const stored = localStorage.getItem('calendarEvents');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Error loading events:', e);
                return [];
            }
        }
        
        // Return sample events for first-time users
        return [
            {
                id: 'sample1',
                title: 'John\'s Birthday',
                date: this.formatDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)), // 7 days from now
                time: '',
                category: 'birthday',
                description: 'Don\'t forget to call John!',
                created: new Date().toISOString()
            },
            {
                id: 'sample2',
                title: 'Team Meeting',
                date: this.formatDate(new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)), // 2 days from now
                time: '14:00',
                category: 'meeting',
                description: 'Weekly team sync meeting',
                created: new Date().toISOString()
            },
            {
                id: 'sample3',
                title: 'Wedding Anniversary',
                date: this.formatDate(new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)), // 14 days from now
                time: '19:00',
                category: 'anniversary',
                description: 'Dinner reservation at 7 PM',
                created: new Date().toISOString()
            }
        ];
    }
    
    // Export events to JSON file
    exportEvents() {
        const dataStr = JSON.stringify(this.events, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'calendar-events.json';
        link.click();
        URL.revokeObjectURL(url);
    }
    
    // Import events from JSON file
    importEvents(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedEvents = JSON.parse(e.target.result);
                if (Array.isArray(importedEvents)) {
                    this.events = [...this.events, ...importedEvents];
                    this.saveEvents();
                    this.renderCalendar();
                    this.renderUpcomingEvents();
                    alert('Events imported successfully!');
                }
            } catch (error) {
                alert('Error importing events. Please check the file format.');
            }
        };
        reader.readAsText(file);
    }
}

// Initialize the calendar app when the page loads
let calendarApp;
document.addEventListener('DOMContentLoaded', () => {
    calendarApp = new CalendarApp();
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (calendarApp.eventModal.style.display === 'block') {
            calendarApp.closeEventModal();
        }
        if (calendarApp.eventDetailsModal.style.display === 'block') {
            calendarApp.closeEventDetailsModal();
        }
    }
    
    if (e.key === 'n' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        calendarApp.openEventModal();
    }
    
    if (e.key === 'ArrowLeft' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        calendarApp.previousMonth();
    }
    
    if (e.key === 'ArrowRight' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        calendarApp.nextMonth();
    }
});

// Add touch support for mobile devices
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next month
            calendarApp.nextMonth();
        } else {
            // Swipe right - previous month
            calendarApp.previousMonth();
        }
    }
}