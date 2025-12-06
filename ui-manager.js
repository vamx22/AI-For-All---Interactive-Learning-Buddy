// AI For All - UI Manager Module
// Handles all UI updates and display management

class UIManager {
    constructor(app) {
        this.app = app;
    }

    updateAllUI() {
        this.updateDashboard();
        this.updateHeaderStats();
        this.updateUserGreeting();
        this.app.gamification.updateBadgesDisplay();
        this.app.gamification.updateStatisticsDisplay();
        this.app.gamification.updateProgressDisplay();
    }

    updateUserGreeting() {
        const greeting = document.getElementById('user-greeting');
        if (greeting && this.app.userData.name) {
            const timeOfDay = this.getTimeOfDay();
            greeting.textContent = `${timeOfDay}, ${this.app.userData.name}!`;
        }
    }

    getTimeOfDay() {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    }

    updateDashboard() {
        const elements = {
            'total-points': this.app.userData.points || 0,
            'total-tokens': this.app.userData.tokens || 0,
            'questions-asked': this.app.userData.questionsAsked || 0,
            'submissions-made': this.app.userData.submissionsMade || 0,
            'streak-count': this.app.userData.streak || 0,
            'header-points': this.app.userData.points || 0,
            'header-tokens': this.app.userData.tokens || 0,
            'badges-count': (this.app.userData.badges || []).length,
            'clubs-joined': (this.app.userData.joinedClubs || []).length,
            'projects-applied': (this.app.userData.joinedProjects || []).length,
            'events-registered': (this.app.userData.registeredEvents || []).length
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
                this.animateNumberChange(element, value);
            }
        });

        this.updateProgressBars();
    }

    updateHeaderStats() {
        const quickStats = document.getElementById('quick-stats');
        if (quickStats) {
            quickStats.innerHTML = `
                <div class="quick-stat">
                    <i class="fas fa-star"></i>
                    <span>${this.app.userData.points}</span>
                </div>
                <div class="quick-stat">
                    <i class="fas fa-coins"></i>
                    <span>${this.app.userData.tokens}</span>
                </div>
                <div class="quick-stat">
                    <i class="fas fa-fire"></i>
                    <span>${this.app.userData.streak}</span>
                </div>
            `;
        }
    }

    animateNumberChange(element, newValue) {
        const oldValue = parseInt(element.dataset.oldValue || '0');
        if (oldValue !== newValue) {
            element.classList.add('number-change');
            setTimeout(() => element.classList.remove('number-change'), 500);
            element.dataset.oldValue = newValue;
        }
    }

    updateProgressBars() {
        // Update various progress indicators
        this.updateLearningProgress();
        this.updateSocialProgress();
        this.updateSkillProgress();
    }

    updateLearningProgress() {
        const progressContainer = document.getElementById('learning-progress');
        if (!progressContainer) return;

        const questionsProgress = Math.min((this.app.userData.questionsAsked / 50) * 100, 100);
        const submissionsProgress = Math.min((this.app.userData.submissionsMade / 25) * 100, 100);
        
        progressContainer.innerHTML = `
            <div class="progress-item">
                <div class="progress-label">Questions Asked (${this.app.userData.questionsAsked}/50)</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${questionsProgress}%"></div>
                </div>
            </div>
            <div class="progress-item">
                <div class="progress-label">Submissions Made (${this.app.userData.submissionsMade}/25)</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${submissionsProgress}%"></div>
                </div>
            </div>
        `;
    }

    updateSocialProgress() {
        const progressContainer = document.getElementById('social-progress');
        if (!progressContainer) return;

        const clubsProgress = Math.min((this.app.userData.joinedClubs.length / 5) * 100, 100);
        const projectsProgress = Math.min((this.app.userData.joinedProjects.length / 3) * 100, 100);
        const eventsProgress = Math.min((this.app.userData.registeredEvents.length / 5) * 100, 100);
        
        progressContainer.innerHTML = `
            <div class="progress-item">
                <div class="progress-label">Clubs Joined (${this.app.userData.joinedClubs.length}/5)</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${clubsProgress}%"></div>
                </div>
            </div>
            <div class="progress-item">
                <div class="progress-label">Projects Applied (${this.app.userData.joinedProjects.length}/3)</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${projectsProgress}%"></div>
                </div>
            </div>
            <div class="progress-item">
                <div class="progress-label">Events Registered (${this.app.userData.registeredEvents.length}/5)</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${eventsProgress}%"></div>
                </div>
            </div>
        `;
    }

    updateSkillProgress() {
        const progressContainer = document.getElementById('skill-progress');
        if (!progressContainer) return;

        // Calculate skill levels based on activity
        const skills = {
            'AI Fundamentals': Math.min((this.app.userData.questionsAsked / 20) * 100, 100),
            'Practical Implementation': Math.min((this.app.userData.submissionsMade / 15) * 100, 100),
            'Community Engagement': Math.min(((this.app.userData.joinedClubs.length + this.app.userData.registeredEvents.length) / 8) * 100, 100),
            'Project Collaboration': Math.min((this.app.userData.joinedProjects.length / 4) * 100, 100)
        };
        
        progressContainer.innerHTML = Object.entries(skills).map(([skill, progress]) => `
            <div class="skill-item">
                <div class="skill-label">${skill}</div>
                <div class="skill-bar">
                    <div class="skill-fill" style="width: ${progress}%"></div>
                    <span class="skill-percentage">${Math.round(progress)}%</span>
                </div>
            </div>
        `).join('');
    }

    // Achievement notifications
    showAchievementNotification(title, description, icon = '🏆') {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-icon">${icon}</div>
            <div class="achievement-content">
                <div class="achievement-title">${title}</div>
                <div class="achievement-description">${description}</div>
            </div>
        `;

        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => document.body.removeChild(notification), 500);
        }, 4000);
    }

    // Modal management
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
            modal.classList.add('fade-in');
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('fade-out');
            setTimeout(() => {
                modal.style.display = 'none';
                modal.classList.remove('fade-in', 'fade-out');
            }, 300);
        }
    }

    // Loading states
    setLoadingState(elementId, isLoading) {
        const element = document.getElementById(elementId);
        if (!element) return;

        if (isLoading) {
            element.classList.add('loading');
            element.disabled = true;
        } else {
            element.classList.remove('loading');
            element.disabled = false;
        }
    }

    // Dynamic content updates
    updateRecentActivity() {
        const container = document.getElementById('recent-activity');
        if (!container) return;

        const activities = [];
        
        // Add recent questions
        if (this.app.notebook.length > 0) {
            const recentQuestions = this.app.notebook
                .filter(entry => entry.type === 'question')
                .slice(0, 3);
            
            activities.push(...recentQuestions.map(entry => ({
                type: 'question',
                content: entry.content,
                time: new Date(entry.timestamp).toLocaleTimeString(),
                icon: '❓'
            })));
        }

        // Add recent social activities
        if (this.app.userData.joinedClubs.length > 0) {
            activities.push({
                type: 'social',
                content: `Joined ${this.app.userData.joinedClubs.length} clubs`,
                time: 'Recently',
                icon: '👥'
            });
        }

        if (this.app.userData.joinedProjects.length > 0) {
            activities.push({
                type: 'social',
                content: `Applied to ${this.app.userData.joinedProjects.length} projects`,
                time: 'Recently',
                icon: '🚀'
            });
        }

        if (activities.length === 0) {
            container.innerHTML = '<div class="no-activity">Start learning to see your activity!</div>';
            return;
        }

        container.innerHTML = activities.slice(0, 5).map(activity => `
            <div class="activity-item">
                <div class="activity-icon">${activity.icon}</div>
                <div class="activity-content">
                    <div class="activity-text">${activity.content}</div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            </div>
        `).join('');
    }

    // Responsive UI adjustments
    adjustForMobile() {
        const isMobile = window.innerWidth <= 768;
        const sidebar = document.getElementById('sidebar');
        
        if (sidebar) {
            if (isMobile) {
                sidebar.style.width = '100vw';
            } else {
                sidebar.style.width = '400px';
            }
        }
    }

    // Theme management
    setTheme(theme) {
        document.body.className = document.body.className.replace(/theme-\w+/, '');
        document.body.classList.add(`theme-${theme}`);
        localStorage.setItem('aiForAllTheme', theme);
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('aiForAllTheme') || 'default';
        this.setTheme(savedTheme);
    }

    // Accessibility features
    updateAccessibility() {
        // Add ARIA labels and roles
        const buttons = document.querySelectorAll('button');
        buttons.forEach(button => {
            if (!button.getAttribute('aria-label') && button.textContent) {
                button.setAttribute('aria-label', button.textContent.trim());
            }
        });

        // Update progress bars with ARIA attributes
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            const fill = bar.querySelector('.progress-fill');
            if (fill) {
                const percentage = parseInt(fill.style.width) || 0;
                bar.setAttribute('role', 'progressbar');
                bar.setAttribute('aria-valuenow', percentage);
                bar.setAttribute('aria-valuemin', '0');
                bar.setAttribute('aria-valuemax', '100');
            }
        });
    }

    // Initialize UI
    initialize() {
        this.loadTheme();
        this.adjustForMobile();
        this.updateAccessibility();
        
        // Set up responsive listeners
        window.addEventListener('resize', () => this.adjustForMobile());
        
        // Update UI periodically
        setInterval(() => {
            this.updateRecentActivity();
            this.updateAccessibility();
        }, 30000); // Every 30 seconds
    }
}
