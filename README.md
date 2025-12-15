# Internship Application Tracker

A modern web application for tracking your internship applications. Built with React, TypeScript, and Vite.

## Features

- ✅ Add, edit, and delete internship applications
- 📊 Track application status (Not Applied, Applied, Interviewing, Offer, Rejected, Withdrawn)
- 🔍 Search and filter applications
- 💾 Local storage persistence (data saved in browser)
- 📱 Responsive design for mobile and desktop
- 🎨 Modern, clean UI

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Add a new application**: Click the "Add New Application" button and fill in the details
2. **Edit an application**: Click the edit icon on any application card
3. **Delete an application**: Click the delete icon on any application card
4. **Search**: Use the search box to filter by company, position, or location
5. **Filter by status**: Use the status dropdown to filter applications by their current status

## Data Storage

All data is stored locally in your browser's localStorage. This means:
- Your data stays private on your device
- No account or internet connection required
- Data persists between sessions

## Technologies Used

- React 18
- TypeScript
- Vite
- Lucide React (icons)
- CSS3 (custom styling)

## License

MIT

