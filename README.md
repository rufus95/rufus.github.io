# Personal Calendar App

A beautiful, modern calendar application for managing your personal events, birthdays, anniversaries, and meetings. Built with vanilla HTML, CSS, and JavaScript with local storage persistence.

## Features

### 📅 Calendar View
- **Monthly calendar grid** with intuitive navigation
- **Today highlighting** - current date is prominently displayed
- **Event indicators** on calendar days with color-coded categories
- **Click any day** to quickly add an event for that date
- **Responsive design** that works on desktop, tablet, and mobile

### 🎯 Event Management
- **Add, edit, and delete events** with a user-friendly modal interface
- **Event categories** with distinct colors and emojis:
  - 🎂 Birthdays (red)
  - 💕 Anniversaries (pink)
  - 🤝 Meetings (teal)
  - 📝 Personal (blue)
  - 💼 Work (green)
  - 📌 Other (yellow)
- **Time support** - add specific times to your events
- **Descriptions** for additional event details
- **Event details view** - click on any event to see full information

### 📋 Upcoming Events Sidebar
- **Chronological list** of upcoming events
- **Quick access** to event details
- **Color-coded** by category for easy identification
- **Date and time formatting** for clarity

### 💾 Data Persistence
- **Local storage** - all events are saved in your browser
- **Sample events** included for first-time users
- **Export/Import functionality** (can be extended)

### ⌨️ Keyboard Shortcuts
- **Escape** - Close any open modal
- **Ctrl/Cmd + N** - Add new event
- **Ctrl/Cmd + Left Arrow** - Previous month
- **Ctrl/Cmd + Right Arrow** - Next month

### 📱 Mobile Support
- **Touch-friendly interface**
- **Swipe gestures** - swipe left/right to navigate months
- **Responsive layout** that adapts to screen size

## Getting Started

### Installation
1. Download or clone the files to your local machine
2. Open `index.html` in your web browser
3. Start using your calendar immediately!

### File Structure
```
calendar-app/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling and responsive design
├── script.js           # Full JavaScript functionality
└── README.md           # This file
```

## How to Use

### Adding Events
1. **Click the "+ Add Event" button** in the header, or
2. **Click on any calendar day** to add an event for that specific date
3. **Fill out the event form**:
   - Event title (required)
   - Date (auto-filled if you clicked a specific day)
   - Time (optional)
   - Category (required - choose from 6 options)
   - Description (optional)
4. **Click "Save Event"** to add it to your calendar

### Viewing Events
- **Calendar view**: Events appear as small colored indicators on calendar days
- **Sidebar**: Upcoming events are listed chronologically
- **Click any event indicator** to view full details

### Managing Events
- **View details**: Click on any event to see full information
- **Edit**: Click "Edit" in the event details modal
- **Delete**: Click "Delete" in the event details modal (with confirmation)

### Navigation
- **Month navigation**: Use the arrow buttons or keyboard shortcuts
- **Mobile**: Swipe left/right to change months
- **Today**: The current date is highlighted in gradient colors

## Customization

### Adding New Categories
To add new event categories, modify the following in `script.js`:

1. **HTML select options** in `index.html`:
```html
<option value="custom">🎨 Custom</option>
```

2. **CSS styling** in `styles.css`:
```css
.event-indicator.custom {
    background: #your-color;
}
```

3. **Category emoji** in the `showEventDetails()` method:
```javascript
const categoryEmojis = {
    // ... existing categories
    custom: '🎨'
};
```

### Styling Customization
The app uses CSS custom properties and can be easily customized:
- **Colors**: Modify the gradient backgrounds and color schemes
- **Fonts**: Change the font family in the body CSS rule
- **Spacing**: Adjust padding and margins throughout
- **Animations**: Modify or disable the CSS transitions

## Technical Details

### Browser Compatibility
- **Modern browsers** (Chrome, Firefox, Safari, Edge)
- **ES6+ features** used (classes, arrow functions, template literals)
- **CSS Grid and Flexbox** for layout
- **LocalStorage API** for data persistence

### Data Structure
Events are stored as JSON objects with the following structure:
```javascript
{
    id: "unique-id",
    title: "Event Title",
    date: "2024-01-15",
    time: "14:30",
    category: "meeting",
    description: "Optional description",
    created: "2024-01-01T12:00:00.000Z"
}
```

### Performance
- **Efficient rendering** - only re-renders when necessary
- **Event delegation** for handling clicks on dynamic content
- **Minimal DOM manipulation** for smooth performance
- **Responsive images and icons** via Font Awesome CDN

## Future Enhancements

Potential features that could be added:
- **Recurring events** (daily, weekly, monthly, yearly)
- **Event reminders/notifications**
- **Calendar sharing** and collaboration
- **Different calendar views** (week, day, agenda)
- **Event search and filtering**
- **Color themes** and customization options
- **Import/export** to other calendar formats (ICS, CSV)
- **Drag and drop** event rescheduling

## Troubleshooting

### Events Not Saving
- Check if your browser supports localStorage
- Ensure you're not in private/incognito mode
- Clear browser cache and try again

### Display Issues
- Ensure you have an internet connection (for Font Awesome icons)
- Try refreshing the page
- Check browser console for any JavaScript errors

### Mobile Issues
- Ensure JavaScript is enabled
- Try refreshing the page
- Check if touch events are supported

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork this project and submit pull requests for any improvements or bug fixes. Some areas where contributions would be welcome:
- Additional event categories
- New themes or color schemes
- Performance optimizations
- Accessibility improvements
- Additional keyboard shortcuts
- Bug fixes and testing

---

**Enjoy managing your events with this beautiful calendar app!** 🗓️✨