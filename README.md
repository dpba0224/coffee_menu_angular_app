# Coffee Menu App

A beautiful Angular 18 application that displays a menu of hot coffee drinks fetched from the Sample APIs Coffee API.

## Features

- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI** - Clean and user-friendly interface with smooth animations
- ⚡ **Loading States** - Visual feedback while data is being fetched
- 🛡️ **Error Handling** - Graceful error handling with retry functionality
- ☕ **Coffee Details** - Displays title, description, ingredients, and images for each coffee

## Technologies Used

- Angular 18
- TypeScript
- RxJS
- CSS3 (with modern features like Grid and Flexbox)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Install dependencies:
```bash
npm install
```

### Development Server

Run the development server:
```bash
npm start
```

Navigate to `http://localhost:4200/` in your browser. The app will automatically reload if you change any source files.

### Build

Build the project for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── coffee-menu/
│   │       ├── coffee-menu.component.ts
│   │       ├── coffee-menu.component.html
│   │       └── coffee-menu.component.css
│   ├── models/
│   │   └── coffee.interface.ts
│   ├── services/
│   │   └── coffee.service.ts
│   ├── app.component.ts
│   ├── app.component.html
│   ├── app.component.css
│   └── app.config.ts
├── index.html
├── main.ts
└── styles.css
```

## API

This application fetches data from:
- **API Endpoint**: `https://api.sampleapis.com/coffee/hot`
- **API Documentation**: [Sample APIs](https://sampleapis.com/api-list/coffee)

## Features Breakdown

### Coffee Service
- Fetches coffee data from the API
- Uses Angular's HttpClient for HTTP requests
- Returns Observable for reactive data handling

### Coffee Menu Component
- Displays coffee list in a responsive grid layout
- Shows loading spinner during data fetch
- Displays error message with retry button on failure
- Each coffee card shows:
  - Coffee image
  - Title
  - Description
  - List of ingredients

### Styling
- Gradient background for visual appeal
- Card-based layout with hover effects
- Smooth transitions and animations
- Mobile-first responsive design

## License

This project is open source and available for learning purposes.

