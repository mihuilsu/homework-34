// Import external library (lodash) - demonstrates vendor splitting
import _ from 'lodash';

// Import styles
import './styles/main.css';

// Import image
import logoImage from './images/logo.png';

// Initialize application
function initApp() {
  console.log('Application initialized');

  // Use lodash to demonstrate external library usage
  const numbers = [1, 2, 3, 4, 5];
  const doubled = _.map(numbers, n => n * 2);
  console.log('Lodash example - doubled numbers:', doubled);

  // Set image source
  const logoElement = document.getElementById('logo');
  if (logoElement) {
    logoElement.src = logoImage;
  }

  // Add dynamic content
  const content = document.querySelector('.content');
  const timestamp = document.createElement('p');
  timestamp.className = 'timestamp';
  timestamp.textContent = `Built at: ${new Date().toLocaleString()}`;
  content.appendChild(timestamp);
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}