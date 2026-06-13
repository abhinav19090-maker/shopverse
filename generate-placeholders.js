// This script generates simple SVG placeholder images for all products
// Run with: node generate-placeholders.js

import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const imgDir = join(__dirname, 'public', 'images');

if (!existsSync(imgDir)) {
  mkdirSync(imgDir, { recursive: true });
}

const products = [
  { file: 'headphones.jpg', label: '🎧', bg: '#1a237e', text: 'Headphones' },
  { file: 'smartwatch.jpg', label: '⌚', bg: '#0d47a1', text: 'Smart Watch' },
  { file: 'webcam.jpg', label: '📷', bg: '#1565c0', text: '4K Webcam' },
  { file: 'speaker.jpg', label: '🔊', bg: '#1976d2', text: 'Speaker' },
  { file: 'keyboard.jpg', label: '⌨️', bg: '#1e88e5', text: 'Keyboard' },
  { file: 'charger.jpg', label: '🔌', bg: '#2196f3', text: 'Charger' },
  { file: 'shirt.jpg', label: '👔', bg: '#880e4f', text: 'Shirt' },
  { file: 'jacket.jpg', label: '🧥', bg: '#ad1457', text: 'Jacket' },
  { file: 'shoes.jpg', label: '👟', bg: '#c62828', text: 'Shoes' },
  { file: 'pants.jpg', label: '👖', bg: '#d32f2f', text: 'Pants' },
  { file: 'sweater.jpg', label: '🧶', bg: '#e91e63', text: 'Sweater' },
  { file: 'tshirt.jpg', label: '👕', bg: '#f06292', text: 'T-Shirt' },
  { file: 'honey.jpg', label: '🍯', bg: '#2e7d32', text: 'Honey' },
  { file: 'rice.jpg', label: '🍚', bg: '#388e3c', text: 'Rice' },
  { file: 'oliveoil.jpg', label: '🫒', bg: '#43a047', text: 'Olive Oil' },
  { file: 'dryfruit.jpg', label: '🥜', bg: '#4caf50', text: 'Dry Fruits' },
  { file: 'greentea.jpg', label: '🍵', bg: '#66bb6a', text: 'Green Tea' },
  { file: 'chocolate.jpg', label: '🍫', bg: '#3e2723', text: 'Chocolate' },
  { file: 'cookware.jpg', label: '🍳', bg: '#e65100', text: 'Cookware' },
  { file: 'coffeemaker.jpg', label: '☕', bg: '#ef6c00', text: 'Coffee Maker' },
  { file: 'pillow.jpg', label: '🛏️', bg: '#f57c00', text: 'Pillows' },
  { file: 'desklamp.jpg', label: '💡', bg: '#fb8c00', text: 'Desk Lamp' },
  { file: 'bakingset.jpg', label: '🧁', bg: '#ffa000', text: 'Baking Set' },
  { file: 'airpurifier.jpg', label: '🌬️', bg: '#ffb300', text: 'Air Purifier' },
  { file: 'faceserum.jpg', label: '✨', bg: '#6a1b9a', text: 'Face Serum' },
  { file: 'hairdryer.jpg', label: '💇', bg: '#7b1fa2', text: 'Hair Dryer' },
  { file: 'perfume.jpg', label: '🌸', bg: '#8e24aa', text: 'Perfume' },
  { file: 'bodylotion.jpg', label: '🧴', bg: '#9c27b0', text: 'Body Lotion' },
  { file: 'sunscreen.jpg', label: '☀️', bg: '#ab47bc', text: 'Sunscreen' },
  { file: 'facialbrush.jpg', label: '🪥', bg: '#ba68c8', text: 'Facial Brush' },
  { file: 'book1.jpg', label: '📕', bg: '#4e342e', text: 'Problem Solving' },
  { file: 'book2.jpg', label: '📗', bg: '#5d4037', text: 'DSA Book' },
  { file: 'book3.jpg', label: '📘', bg: '#6d4c41', text: 'Novel' },
  { file: 'book4.jpg', label: '📙', bg: '#795548', text: 'Cookbook' },
  { file: 'book5.jpg', label: '📔', bg: '#8d6e63', text: 'Finance Book' },
  { file: 'book6.jpg', label: '📚', bg: '#a1887f', text: 'Encyclopedia' },
  { file: 'blocks.jpg', label: '🧱', bg: '#b71c1c', text: 'Blocks' },
  { file: 'rccar.jpg', label: '🏎️', bg: '#c62828', text: 'RC Car' },
  { file: 'artkit.jpg', label: '🎨', bg: '#d32f2f', text: 'Art Kit' },
  { file: 'teddybear.jpg', label: '🧸', bg: '#e53935', text: 'Teddy Bear' },
  { file: 'puzzle.jpg', label: '🧩', bg: '#f44336', text: 'Puzzle' },
  { file: 'boardgame.jpg', label: '🎲', bg: '#ef5350', text: 'Board Game' },
  { file: 'yogamat.jpg', label: '🧘', bg: '#00695c', text: 'Yoga Mat' },
  { file: 'dumbbell.jpg', label: '🏋️', bg: '#00796b', text: 'Dumbbell' },
  { file: 'badminton.jpg', label: '🏸', bg: '#00897b', text: 'Badminton' },
  { file: 'football.jpg', label: '⚽', bg: '#009688', text: 'Football' },
  { file: 'resistancebands.jpg', label: '💪', bg: '#26a69a', text: 'Bands' },
  { file: 'helmet.jpg', label: '⛑️', bg: '#4db6ac', text: 'Helmet' },
];

products.forEach(({ file, label, bg, text }) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${bg};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${bg}dd;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="400" height="400" rx="16" fill="url(#bg)"/>
  <text x="200" y="170" text-anchor="middle" font-size="80">${label}</text>
  <text x="200" y="250" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" font-weight="bold" fill="white">${text}</text>
  <rect x="100" y="280" width="200" height="3" rx="1.5" fill="rgba(255,255,255,0.3)"/>
</svg>`;

  // Save as SVG with jpg extension (browsers handle this fine in img tags)
  // For a real app, you'd use actual product photos
  writeFileSync(join(imgDir, file.replace('.jpg', '.svg')), svg);
});

console.log(`Generated ${products.length} product image placeholders in ${imgDir}`);
