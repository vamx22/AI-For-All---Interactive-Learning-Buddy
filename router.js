// AI For All - Router Module
// Handles navigation between different pages/categories

class Router {
    constructor(app) {
        this.app = app;
        this.currentRoute = 'home';
        this.routes = {
            'home': { title: 'AI Learning Hub', component: 'home-page' },
            'dashboard': { title: 'Full Dashboard', component: 'dashboard-page' },
            'leaderboard': { title: 'Leadership Board', component: 'leaderboard-page' },
            'clubs': { title: 'Clubs & Groups', component: 'clubs-page' },
            'projects': { title: 'Collaborative Projects', component: 'projects-page' },
            'events': { title: 'Events & Meetups', component: 'events-page' },
            'certificates': { title: 'Certificates & Rewards', component: 'certificates-page' }
        };
        this.init();
    }

    init() {
        // Handle browser back/forward buttons
        window.addEventListener('popstate', (e) => {
            const route = e.state?.route || 'home';
            this.navigateTo(route, false);
        });

        // Set initial route from URL hash
        const hash = window.location.hash.substring(1);
        if (hash && this.routes[hash]) {
            this.navigateTo(hash, false);
        }
    }

    navigateTo(route, addToHistory = true) {
        console.log(`🧭 Navigating to: ${route}`);
        
        if (!this.routes[route]) {
            console.error(`❌ Route not found: ${route}`);
            return;
        }

        // Update URL and history
        if (addToHistory) {
            const url = route === 'home' ? '/' : `/#${route}`;
            history.pushState({ route }, '', url);
        }

        // Update current route
        this.currentRoute = route;

        // Update page title
        document.title = `${this.routes[route].title} - AI For All`;

        // Hide all pages
        this.hideAllPages();

        // Show target page
        this.showPage(route);

        // Close sidebar after navigation
        if (this.app.socialFeatures) {
            this.app.socialFeatures.closeSidebar();
        }

        // Show success message
        if (this.app.showToast) {
            this.app.showToast(`📄 Opened ${this.routes[route].title}`, 'success');
        }
    }

    hideAllPages() {
        // Hide all custom pages
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => {
            page.style.display = 'none';
            page.classList.remove('active');
        });
        
        // Hide main content when not on home page
        const mainContent = document.querySelector('.container');
        if (mainContent && this.currentRoute !== 'home') {
            mainContent.style.display = 'none';
        }
    }

    showPage(route) {
        if (route === 'home') {
            // Show main content for home page
            const mainContent = document.querySelector('.container');
            if (mainContent) {
                mainContent.style.display = 'block';
            }
            return;
        }
        
        const pageId = this.routes[route].component;
        let page = document.getElementById(pageId);

        // Create page if it doesn't exist
        if (!page) {
            page = this.createPage(route);
        }

        // Show and activate page
        page.style.display = 'block';
        page.classList.add('active');

        // Load page content
        this.loadPageContent(route);

        // Add page transition animation
        page.classList.add('page-enter');
        setTimeout(() => {
            page.classList.remove('page-enter');
        }, 300);
    }

    createPage(route) {
        const pageId = this.routes[route].component;
        const page = document.createElement('div');
        page.id = pageId;
        page.className = 'page';
        
        // Add page structure based on route
        page.innerHTML = this.getPageTemplate(route);
        
        // Insert page into body (not inside main container)
        document.body.appendChild(page);

        return page;
    }

    getPageTemplate(route) {
        const routeInfo = this.routes[route];
        
        switch(route) {
            case 'home':
                return `
                    <div class="page-header">
                        <h1><i class="fas fa-home"></i> AI Learning Hub</h1>
                        <p>Your interactive learning companion for AI concepts</p>
                    </div>
                    <div class="home-content">
                        <!-- This will show the original main content -->
                    </div>
                `;

            case 'dashboard':
                return `
                    <div class="page-header dashboard-header">
                        <h1><i class="fas fa-chart-line"></i> Full Dashboard</h1>
                        <p>Complete overview of your learning progress and achievements</p>
                        <button class="back-btn" onclick="router.navigateTo('home')">
                            <i class="fas fa-arrow-left"></i> Back to Hub
                        </button>
                    </div>
                    <div class="page-content dashboard-content">
                        <!-- Interactive Progress Section -->
                        <div class="dashboard-progress-section">
                            <div class="progress-stats-grid">
                                <div class="stat-card-large points-card">
                                    <div class="stat-icon"><i class="fas fa-coins"></i></div>
                                    <div class="stat-info">
                                        <div class="stat-value" id="dashboard-points">0</div>
                                        <div class="stat-label">Points</div>
                                        <div class="stat-progress">
                                            <div class="progress-bar" id="points-progress"></div>
                                        </div>
                                    </div>
                                </div>
                                <div class="stat-card-large tokens-card">
                                    <div class="stat-icon"><i class="fas fa-gem"></i></div>
                                    <div class="stat-info">
                                        <div class="stat-value" id="dashboard-tokens">0</div>
                                        <div class="stat-label">Tokens</div>
                                        <div class="stat-progress">
                                            <div class="progress-bar" id="tokens-progress"></div>
                                        </div>
                                    </div>
                                </div>
                                <div class="stat-card-large questions-card">
                                    <div class="stat-icon"><i class="fas fa-question-circle"></i></div>
                                    <div class="stat-info">
                                        <div class="stat-value" id="dashboard-questions">0</div>
                                        <div class="stat-label">Questions</div>
                                        <div class="stat-progress">
                                            <div class="progress-bar" id="questions-progress"></div>
                                        </div>
                                    </div>
                                </div>
                                <div class="stat-card-large submissions-card">
                                    <div class="stat-icon"><i class="fas fa-code"></i></div>
                                    <div class="stat-info">
                                        <div class="stat-value" id="dashboard-submissions">0</div>
                                        <div class="stat-label">Submissions</div>
                                        <div class="stat-progress">
                                            <div class="progress-bar" id="submissions-progress"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Performance Overview -->
                            <div class="performance-overview">
                                <div class="performance-card">
                                    <h3><i class="fas fa-chart-bar"></i> Performance Analytics</h3>
                                    <div class="performance-metrics">
                                        <div class="metric">
                                            <span class="metric-label">Average Score:</span>
                                            <span class="metric-value" id="dashboard-avg-score">0.0</span>
                                        </div>
                                        <div class="metric">
                                            <span class="metric-label">Learning Streak:</span>
                                            <span class="metric-value" id="dashboard-streak">0 days</span>
                                        </div>
                                        <div class="metric">
                                            <span class="metric-label">Strong Areas:</span>
                                            <span class="metric-value" id="dashboard-strong-areas">Building expertise...</span>
                                        </div>
                                        <div class="metric">
                                            <span class="metric-label">Focus Areas:</span>
                                            <span class="metric-value" id="dashboard-improvement-areas">All areas looking good!</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="weekly-progress-card">
                                    <h3><i class="fas fa-calendar-week"></i> Weekly Progress</h3>
                                    <div class="weekly-progress-bar">
                                        <div class="progress-track-large">
                                            <div class="progress-bar-large" id="dashboard-weekly-progress"></div>
                                        </div>
                                        <span class="progress-percentage" id="dashboard-weekly-text">0%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Leaderboard Section -->
                        <div class="dashboard-leaderboard-section">
                            <h2><i class="fas fa-trophy"></i> Leadership Board</h2>
                            <p>See how you rank among top learners</p>
                            <div id="dashboard-leaderboard-list" class="leaderboard-full"></div>
                            <div class="rewards-info">
                                <h3>🏆 Rewards for Top Performers</h3>
                                <div class="reward-cards">
                                    <div class="reward-card gold">
                                        <h4>🥇 1st Place</h4>
                                        <p>Free AI Workshop Entry</p>
                                        <small>Worth ₹15,000</small>
                                    </div>
                                    <div class="reward-card silver">
                                        <h4>🥈 2nd Place</h4>
                                        <p>50% AI Tools Discount</p>
                                        <small>Save up to ₹10,000</small>
                                    </div>
                                    <div class="reward-card bronze">
                                        <h4>🥉 3rd Place</h4>
                                        <p>Course Coupon ₹2,000</p>
                                        <small>Any AI course</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

            case 'leaderboard':
                return `
                    <div class="page-header">
                        <h1><i class="fas fa-trophy"></i> Leadership Board</h1>
                        <p>Top learners with real rewards: AI workshops, tool discounts, and course coupons!</p>
                        <button class="back-btn" onclick="router.navigateTo('home')">
                            <i class="fas fa-arrow-left"></i> Back to Hub
                        </button>
                    </div>
                    <div class="page-content">
                        <div id="leaderboard-full-list" class="leaderboard-full"></div>
                        <div class="rewards-info">
                            <h3>🏆 Rewards for Top Performers</h3>
                            <div class="reward-cards">
                                <div class="reward-card gold">
                                    <h4>🥇 1st Place</h4>
                                    <p>Free AI Workshop Entry</p>
                                    <small>Worth ₹15,000</small>
                                </div>
                                <div class="reward-card silver">
                                    <h4>🥈 2nd Place</h4>
                                    <p>50% AI Tools Discount</p>
                                    <small>Save up to ₹10,000</small>
                                </div>
                                <div class="reward-card bronze">
                                    <h4>🥉 3rd Place</h4>
                                    <p>Course Coupon ₹2,000</p>
                                    <small>Any AI course</small>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

            case 'clubs':
                return `
                    <div class="page-header">
                        <h1><i class="fas fa-users"></i> AI Communities</h1>
                        <p>Join clubs focused on Indian AI applications and connect with like-minded learners</p>
                        <button class="back-btn" onclick="router.navigateTo('home')">
                            <i class="fas fa-arrow-left"></i> Back to Hub
                        </button>
                    </div>
                    <div class="page-content">
                        <div class="clubs-grid" id="clubs-full-list"></div>
                        <div class="create-club-section">
                            <button class="create-new-btn" onclick="openModal('create-club-modal')">
                                <i class="fas fa-plus"></i> Create New Club
                            </button>
                        </div>
                    </div>
                `;

            case 'projects':
                return `
                    <div class="page-header">
                        <h1><i class="fas fa-code-branch"></i> Collaborative Projects</h1>
                        <p>Apply to work on practical AI projects solving Indian challenges</p>
                        <button class="back-btn" onclick="router.navigateTo('home')">
                            <i class="fas fa-arrow-left"></i> Back to Hub
                        </button>
                    </div>
                    <div class="page-content">
                        <div class="projects-grid" id="projects-full-list"></div>
                        <div class="create-project-section">
                            <button class="create-new-btn" onclick="openModal('create-project-modal')">
                                <i class="fas fa-plus"></i> Host New Project
                            </button>
                        </div>
                    </div>
                `;

            case 'events':
                return `
                    <div class="page-header">
                        <h1><i class="fas fa-calendar-alt"></i> Events & Meetups</h1>
                        <p>Join hackathons, workshops, and coffee meetups across India</p>
                        <button class="back-btn" onclick="router.navigateTo('home')">
                            <i class="fas fa-arrow-left"></i> Back to Hub
                        </button>
                    </div>
                    <div class="page-content">
                        <div class="events-filters">
                            <input type="text" id="events-location-filter" placeholder="Filter by city (Bangalore, Mumbai, Delhi...)">
                            <select id="events-type-filter">
                                <option value="">All Event Types</option>
                                <option value="hackathon">Hackathons</option>
                                <option value="workshop">Workshops</option>
                                <option value="coffee-meetup">Coffee Meetups</option>
                                <option value="conference">Conferences</option>
                            </select>
                            <button id="apply-events-filter" class="filter-btn">Apply Filters</button>
                        </div>
                        <div class="events-grid" id="events-full-list"></div>
                        <div class="create-event-section">
                            <button class="create-new-btn" onclick="openModal('create-event-modal')">
                                <i class="fas fa-plus"></i> Host New Event
                            </button>
                        </div>
                    </div>
                `;

            case 'certificates':
                return `
                    <div class="page-header">
                        <h1><i class="fas fa-certificate"></i> Certificates & Rewards</h1>
                        <p>Earn certificates by completing challenges and contributing to the community</p>
                        <button class="back-btn" onclick="router.navigateTo('home')">
                            <i class="fas fa-arrow-left"></i> Back to Hub
                        </button>
                    </div>
                    <div class="page-content">
                        <div class="certificates-earned" id="certificates-earned-list"></div>
                        <div class="certificates-available">
                            <h3>🎯 Available Certificates</h3>
                            <div class="cert-requirements">
                                <div class="cert-req-item">
                                    <h4>🎓 AI Fundamentals Mastery</h4>
                                    <p>Complete 20+ questions and 5+ submissions</p>
                                    <div class="progress-bar">
                                        <div class="progress-fill" id="fundamentals-progress"></div>
                                    </div>
                                </div>
                                <div class="cert-req-item">
                                    <h4>🤖 Machine Learning Practitioner</h4>
                                    <p>Submit 10+ projects and earn 500+ points</p>
                                    <div class="progress-bar">
                                        <div class="progress-fill" id="ml-progress"></div>
                                    </div>
                                </div>
                                <div class="cert-req-item">
                                    <h4>👥 AI Community Leader</h4>
                                    <p>Join 3+ clubs and register for 5+ events</p>
                                    <div class="progress-bar">
                                        <div class="progress-fill" id="community-progress"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

            default:
                return `<div class="page-header"><h1>Page Not Found</h1></div>`;
        }
    }

    loadPageContent(route) {
        switch(route) {
            case 'home':
                // Keep original home content
                break;
            case 'dashboard':
                this.updateDashboardContent();
                break;
            case 'leaderboard':
                this.app.socialFeatures.updateFullLeaderboard();
                break;
            case 'events':
                this.app.socialFeatures.updateFullEventsList();
                this.setupEventsFilters();
                break;
            case 'clubs':
                this.app.socialFeatures.updateFullClubsList();
                break;
            case 'projects':
                this.app.socialFeatures.updateFullProjectsList();
                break;
            case 'certificates':
                this.app.socialFeatures.updateFullCertificatesList();
                this.updateCertificateProgress();
                break;
        }
    }
    
    setupEventsFilters() {
        const locationFilter = document.getElementById('events-location-filter');
        const typeFilter = document.getElementById('events-type-filter');
        const applyBtn = document.getElementById('apply-events-filter');

        if (applyBtn) {
            applyBtn.addEventListener('click', () => {
                this.app.socialFeatures.filterFullEventsList(
                    locationFilter?.value || '',
                    typeFilter?.value || ''
                );
            });
        }
    }

    updateCertificateProgress() {
        const userData = this.app.userData;
        
        // AI Fundamentals progress
        const fundamentalsProgress = Math.min(
            ((userData.questionsAsked + userData.submissionsMade) / 25) * 100, 100
        );
        const fundamentalsBar = document.getElementById('fundamentals-progress');
        if (fundamentalsBar) fundamentalsBar.style.width = `${fundamentalsProgress}%`;

        // ML Practitioner progress
        const mlProgress = Math.min(
            ((userData.submissionsMade * 10 + userData.points) / 1000) * 100, 100
        );
        const mlBar = document.getElementById('ml-progress');
        if (mlBar) mlBar.style.width = `${mlProgress}%`;

        // Community Leader progress
        const communityProgress = Math.min(
            ((userData.joinedClubs.length + userData.registeredEvents.length) / 8) * 100, 100
        );
        const communityBar = document.getElementById('community-progress');
        if (communityBar) communityBar.style.width = `${communityProgress}%`;
    }

    updateDashboardContent() {
        const userData = this.app.userData;
        const metrics = userData.performanceMetrics;
        
        // Update stat cards
        document.getElementById('dashboard-points').textContent = userData.points || 0;
        document.getElementById('dashboard-tokens').textContent = userData.tokens || 0;
        document.getElementById('dashboard-questions').textContent = userData.questionsAsked || 0;
        document.getElementById('dashboard-submissions').textContent = metrics.totalSubmissions || 0;
        
        // Update progress bars
        const pointsProgress = Math.min((userData.points / 1000) * 100, 100);
        const tokensProgress = Math.min((userData.tokens / 100) * 100, 100);
        const questionsProgress = Math.min((userData.questionsAsked / 50) * 100, 100);
        const submissionsProgress = Math.min((metrics.totalSubmissions / 20) * 100, 100);
        
        document.getElementById('points-progress').style.width = `${pointsProgress}%`;
        document.getElementById('tokens-progress').style.width = `${tokensProgress}%`;
        document.getElementById('questions-progress').style.width = `${questionsProgress}%`;
        document.getElementById('submissions-progress').style.width = `${submissionsProgress}%`;
        
        // Update performance metrics
        document.getElementById('dashboard-avg-score').textContent = metrics.averageScore.toFixed(1);
        document.getElementById('dashboard-streak').textContent = `${metrics.learningStreak} days`;
        document.getElementById('dashboard-strong-areas').textContent = metrics.strongAreas.join(', ') || 'Building expertise...';
        document.getElementById('dashboard-improvement-areas').textContent = metrics.improvementAreas.join(', ') || 'All areas looking good!';
        
        // Update weekly progress
        const weeklyProgress = metrics.weeklyProgress || 0;
        document.getElementById('dashboard-weekly-progress').style.width = `${weeklyProgress}%`;
        document.getElementById('dashboard-weekly-text').textContent = `${Math.round(weeklyProgress)}%`;
        
        // Update dashboard leaderboard
        this.updateDashboardLeaderboard();
    }
    
    updateDashboardLeaderboard() {
        const container = document.getElementById('dashboard-leaderboard-list');
        if (!container) return;
        
        this.app.socialFeatures.addToLeaderboard();
        const sortedLeaderboard = [...this.app.leaderboard].sort((a, b) => b.points - a.points);
        
        container.innerHTML = sortedLeaderboard.map((user, index) => {
            const rank = index + 1;
            const isCurrentUser = user.name === this.app.userData.name;
            const topClass = rank <= 3 ? `top-${rank}` : '';
            
            let reward = '';
            if (rank === 1) reward = 'AI Workshop Free Entry';
            else if (rank === 2) reward = '50% AI Tools Discount';
            else if (rank === 3) reward = 'Course Coupon ₹2000';
            
            return `
                <div class="leaderboard-item-full ${topClass} ${isCurrentUser ? 'current-user' : ''}">
                    <div class="leaderboard-rank-full">${rank}</div>
                    <div class="leaderboard-info-full">
                        <div class="leaderboard-name-full">${user.name}${isCurrentUser ? ' (You)' : ''}</div>
                        <div class="leaderboard-points-full">${user.points} points • ${user.tokens || 0} tokens</div>
                        <div class="leaderboard-streak">🔥 ${user.streak || 0} day streak</div>
                    </div>
                    ${reward ? `<div class="leaderboard-reward-full">${reward}</div>` : ''}
                </div>
            `;
        }).join('');
    }

    getCurrentRoute() {
        return this.currentRoute;
    }
}
