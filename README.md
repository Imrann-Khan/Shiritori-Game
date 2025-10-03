# Shiritori Game 🎮

A modern, interactive implementation of the classic Japanese word game Shiritori built with React and Vite.

## 📖 About the Game

Shiritori is a Japanese word game where players take turns saying words that begin with the last letter of the previous word. In this digital version, two players compete against each other with a time limit and scoring system.

### Game Rules
- Each word must be at least 4 letters long
- Words must start with the last letter of the previous word
- Players have 20 seconds to input their word
- Score decreases based on the time taken to input a word
- Words are validated using a dictionary API to ensure they exist

## 🎯 Features

- **Two-Player Mode**: Competitive gameplay between two players
- **Real-time Validation**: Words are checked against an online dictionary API
- **Scoring System**: Dynamic scoring based on response time
- **Timer**: 20-second countdown for each turn
- **Word History**: Track all words played during the game
- **Turn-based Gameplay**: Alternating turns between players
- **Responsive Design**: Built with Tailwind CSS for a modern UI

## 🛠️ Technologies Used

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Styling**: Tailwind CSS 4.1.14
- **Routing**: React Router 7.9.3
- **Language**: JavaScript (ES6+)
- **API**: Dictionary API for word validation

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/shiritori-game.git
cd shiritori-game
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint for code linting

## 🎮 How to Play

1. **Start the Game**: The application loads with two player cards
2. **Player 1 Begins**: Enter a word (minimum 4 letters) in the input field
3. **Submit Word**: Click "Next" or press Enter to submit your word
4. **Turn Switch**: The game switches to Player 2
5. **Continue Chain**: Player 2 must enter a word starting with the last letter of Player 1's word
6. **Scoring**: Your score decreases based on how long you take to enter a word
7. **Validation**: All words are checked against a dictionary API
8. **Win Condition**: The player with the higher score wins!

## 📁 Project Structure

```
shiritori-game/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── PlayerCard.jsx    # Main player interface component
│   │   └── UserCard.jsx      # Player name display component
│   ├── Home/
│   │   └── Home.jsx          # Main game container
│   ├── assets/
│   │   └── react.svg
│   ├── App.jsx               # Root component
│   ├── App.css               # Global styles
│   ├── index.css             # Base styles
│   └── main.jsx              # Entry point
├── eslint.config.js          # ESLint configuration
├── index.html                # HTML template
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
└── README.md                 # Project documentation
```

## 🎨 UI Components

### PlayerCard
- Displays player information and score
- Input field for word entry with placeholder showing required starting letter
- Timer countdown display
- Word validation and error messages
- History of words played by the player

### UserCard
- Simple component showing player number

### Home
- Main game controller managing state for both players
- Handles turn switching and game flow

## 🌐 API Integration

The game uses the [Dictionary API](https://dictionaryapi.dev/) to validate words:
- **Endpoint**: `https://api.dictionaryapi.dev/api/v2/entries/en/{word}`
- **Purpose**: Ensures all submitted words are valid English words
- **Response Handling**: 
  - 200: Word is valid and accepted
  - 404: Word not found, player must try again

## 🔧 Configuration

### Vite Configuration
The project uses Vite for fast development and building. Configuration can be found in `vite.config.js`.

### Tailwind CSS
Styling is handled by Tailwind CSS with configuration in the main CSS files.

### ESLint
Code quality is maintained using ESLint with React-specific rules.

## 🚀 Deployment

To deploy the application:

1. Build the project:
```bash
npm run build
```

2. The built files will be in the `dist` directory, ready for deployment to any static hosting service like:
   - Vercel
   - Netlify
   - GitHub Pages
   - Firebase Hosting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Add difficulty levels
- [ ] Implement word categories/themes
- [ ] Add multiplayer support for more than 2 players
- [ ] Include sound effects and animations
- [ ] Add game statistics and history
- [ ] Implement user accounts and leaderboards
- [ ] Add mobile app version
- [ ] Support for multiple languages

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ by [Your Name]

## 🐛 Bug Reports

If you find any bugs or have suggestions for improvements, please create an issue on GitHub.

---

**Enjoy playing Shiritori! 🎉**
