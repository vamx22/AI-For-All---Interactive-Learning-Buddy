// AI For All - Utility Functions
// Common utility functions used across modules

// Global modal management functions for HTML onclick handlers
function openModal(modalId) {
    if (window.aiApp && window.aiApp.uiManager) {
        window.aiApp.uiManager.openModal(modalId);
    } else {
        const modal = document.getElementById(modalId);
        if (modal) modal.style.display = 'flex';
    }
}

function closeModal(modalId) {
    if (window.aiApp && window.aiApp.uiManager) {
        window.aiApp.uiManager.closeModal(modalId);
    } else {
        const modal = document.getElementById(modalId);
        if (modal) modal.style.display = 'none';
    }
}

// Service Worker Registration for Offline Support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Voice recognition setup
function setupVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        
        const voiceBtn = document.getElementById('voice-btn');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => {
                recognition.start();
                voiceBtn.classList.add('listening');
            });
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                const questionInput = document.getElementById('question-input');
                if (questionInput) {
                    questionInput.value = transcript;
                }
                voiceBtn.classList.remove('listening');
            };
            
            recognition.onerror = () => {
                voiceBtn.classList.remove('listening');
            };
            
            recognition.onend = () => {
                voiceBtn.classList.remove('listening');
            };
        }
    }
}

// Initialize voice recognition when DOM is loaded
document.addEventListener('DOMContentLoaded', setupVoiceRecognition);

// Utility functions for formatting
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// Animation utilities
function animateValue(element, start, end, duration) {
    const startTime = performance.now();
    const change = end - start;
    
    function updateValue(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = start + (change * progress);
        element.textContent = Math.round(current);
        
        if (progress < 1) {
            requestAnimationFrame(updateValue);
        }
    }
    
    requestAnimationFrame(updateValue);
}

// Local storage utilities
function safeLocalStorage() {
    try {
        const test = '__localStorage_test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    } catch (e) {
        return false;
    }
}

function getFromStorage(key, defaultValue = null) {
    if (!safeLocalStorage()) return defaultValue;
    
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
        return defaultValue;
    }
}

function setToStorage(key, value) {
    if (!safeLocalStorage()) return false;
    
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (e) {
        return false;
    }
}

// Network utilities
function isOnline() {
    return navigator.onLine;
}

function waitForConnection(callback, timeout = 5000) {
    if (isOnline()) {
        callback();
        return;
    }
    
    const startTime = Date.now();
    const checkConnection = () => {
        if (isOnline()) {
            callback();
        } else if (Date.now() - startTime < timeout) {
            setTimeout(checkConnection, 1000);
        }
    };
    
    checkConnection();
}

// Debounce utility for search/filter functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Theme utilities
function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
}

// Accessibility utilities
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.style.width = '1px';
    announcement.style.height = '1px';
    announcement.style.overflow = 'hidden';
    
    document.body.appendChild(announcement);
    announcement.textContent = message;
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Export utilities for use in other modules
if (typeof window !== 'undefined') {
    window.Utils = {
        formatNumber,
        formatDate,
        truncateText,
        animateValue,
        getFromStorage,
        setToStorage,
        isOnline,
        waitForConnection,
        debounce,
        getSystemTheme,
        applyTheme,
        announceToScreenReader
    };
}
