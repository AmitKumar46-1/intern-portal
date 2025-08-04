# INTERN Portal

A modern, responsive web application built with React and Tailwind CSS for managing internship programs and tracking user performance through donations and referrals.

## Features

- **Modern UI/UX**: Dark theme with glassmorphism design elements
- **User Authentication**: Secure login system with form validation
- **Interactive Dashboard**: Real-time stats, activity tracking, and quick actions
- **Leaderboard System**: Competitive ranking based on donations raised
- **Referral Program**: Built-in referral code generation and sharing
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## Tech Stack

- **Frontend**: React 18, JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Notifications**: React Toastify

## Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation component
│   ├── HomePage.js        # Landing page
│   ├── Login.js           # Authentication form
│   ├── Dashboard.js       # User dashboard
│   └── Leaderboard.js     # Rankings display
├── App.js                 # Main application component
└── index.js              # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/intern-portal.git
cd intern-portal
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Removes the single build dependency

## Key Components

### Navbar
- Responsive navigation with glassmorphism effects
- Smooth hover animations and transitions
- Mobile-friendly design

### Dashboard
- Performance metrics and statistics
- Recent activity timeline
- Referral code management
- Quick action buttons

### Leaderboard
- Real-time ranking system
- User position highlighting
- Donation amount tracking

### Login
- Form validation and error handling
- Loading states and user feedback
- Secure authentication flow

## Design System

The application uses a consistent design language featuring:

- **Colors**: Dark theme with gray-900 primary, white text, and colored accents
- **Typography**: Bold headings, medium body text, clean hierarchy
- **Effects**: Backdrop blur, subtle shadows, smooth transitions
- **Layout**: Grid-based responsive design with proper spacing

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## Performance Features

- Optimized component rendering
- Lazy loading for better performance
- Responsive images and assets
- Minimal bundle size

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For questions or support, please contact:
- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)

## Acknowledgments

- Built with Create React App
- Styled with Tailwind CSS
- Icons provided by Lucide React
- Toast notifications by React Toastify

---

Made with ❤️ for internship management
