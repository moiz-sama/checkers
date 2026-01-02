# Checkers Game

A fully functional checkers game built with HTML, CSS, and JavaScript using Object-Oriented Programming (OOP).

## 🎮 Features

- **Complete Gameplay** - Full checkers rules implementation
- **Piece Selection** - Click to select your pieces
- **Valid Move Highlighting** - Shows possible moves for selected piece
- **Piece Movement** - Move pieces diagonally on dark squares
- **Piece Capture** - Jump over opponent pieces to capture them
- **King Promotion** - Pieces become kings when reaching the opposite end
- **King Movement** - Kings can move both forwards and backwards
- **Score Tracking** - Real-time display of remaining pieces
- **Win Detection** - Game announces when a player wins
- **Turn System** - Alternates between White and Black players
- **Reset Game** - Start a new game anytime
- **Responsive Design** - Beautiful gradient UI with smooth animations

## 📋 How to Play

1. **Starting Position:**
   - White pieces start at the bottom (rows 5-7)
   - Black pieces start at the top (rows 0-2)
   - White goes first

2. **Moving Pieces:**
   - Click on your piece to select it
   - Selected piece square turns lighter color
   - Click on a highlighted square to move there

3. **Capturing Pieces:**
   - Jump over opponent pieces to capture them
   - The jumped piece is automatically removed
   - Longer sequences of captures are allowed

4. **King Promotion:**
   - When a piece reaches the opposite end, it becomes a king
   - Kings can move in all diagonal directions (forwards and backwards)

5. **Winning:**
   - First player to capture all opponent pieces wins
   - Game ends and displays the winner

## 🏗️ Project Structure

- `index.html` - Game layout and UI
- `style.css` - Styling with animations and gradients
- `script.js` - Game logic using OOP classes

## 💻 Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling, animations, and grid layout
- **JavaScript (ES6)** - Object-oriented game logic
  - `piece` class - Represents individual pieces
  - `board` class - Manages game state and logic
  - `checker` class - Main game controller

## 🎯 Game Rules

- **Regular Move:** Diagonal move to an adjacent empty dark square
- **Capture:** Jump over an opponent piece to an empty square beyond it
- **King:** Can move in all diagonal directions
- **Win Condition:** Eliminate all opponent pieces

## 🚀 How to Run

1. Open `index.html` in a modern web browser
2. The checkerboard will generate automatically
3. Start playing!

## 🎨 UI Elements

- **Game Info Display** - Shows whose turn it is
- **Score Container** - Shows remaining pieces for each player
- **Valid Move Highlights** - Shows where your selected piece can move
- **Selected Piece Highlight** - Shows which piece is currently selected
- **King Indicator** - Kings display with a special style

## 📝 Notes

This is an educational implementation of checkers with a complete feature set. Feel free to:
- Modify the styling
- Add new features (AI opponent, sound effects, etc.)
- Improve the game mechanics

Enjoy the game! ♟️
