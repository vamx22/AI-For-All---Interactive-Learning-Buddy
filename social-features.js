// AI For All - Social Features Module
// Handles clubs, projects, events, and leaderboard functionality

class SocialFeatures {
    constructor(app) {
        this.app = app;
        this.currentCategory = 'leaderboard';
        this.setupCategoryNavigation();
    }

    setupCategoryNavigation() {
        // Set up immediately and also wait for DOM
        this.initCategoryListeners();
        document.addEventListener('DOMContentLoaded', () => {
            this.initCategoryListeners();
        });
    }

    initCategoryListeners() {
        const categoryBtns = document.querySelectorAll('.category-btn');
        categoryBtns.forEach(btn => {
            // Remove existing listeners to prevent duplicates
            btn.removeEventListener('click', this.handleCategoryClick);
            // Add new listener
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const category = e.currentTarget.dataset.category;
                console.log(`🔄 Navigating to page: ${category}`);
                // Use router to navigate to new page instead of switching content
                if (window.router) {
                    window.router.navigateTo(category);
                } else {
                    this.switchCategory(category);
                }
            });
        });
    }

    switchCategory(category) {
        console.log(`🔄 Switching to category: ${category}`);
        
        try {
            // Update active button
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            const activeBtn = document.querySelector(`[data-category="${category}"]`);
            if (activeBtn) {
                activeBtn.classList.add('active');
            } else {
                console.error(`❌ Button not found for category: ${category}`);
            }

            // Update active content
            document.querySelectorAll('.category-content').forEach(content => {
                content.classList.remove('active');
            });
            
            const contentEl = document.getElementById(`${category}-content`);
            if (contentEl) {
                contentEl.classList.add('active');
                console.log(`✅ Content shown for: ${category}`);
            } else {
                console.error(`❌ Content element not found: ${category}-content`);
            }

            this.currentCategory = category;
            
            // Load content for the selected category
            this.loadCategoryContent(category);
            
            // Show success message
            if (this.app && this.app.showToast) {
                const categoryNames = {
                    'leaderboard': 'Leadership Board',
                    'clubs': 'Clubs & Groups',
                    'projects': 'Collaborative Projects', 
                    'events': 'Events & Meetups',
                    'certificates': 'Certificates & Rewards'
                };
                this.app.showToast(`💫 Switched to ${categoryNames[category]}`, 'success');
            }
            
        } catch (error) {
            console.error(`❌ Error switching category:`, error);
        }
    }

    loadCategoryContent(category) {
        switch(category) {
            case 'leaderboard':
                this.updateLeaderboard();
                break;
            case 'clubs':
                this.updateClubsList();
                break;
            case 'projects':
                this.updateProjectsList();
                break;
            case 'events':
                this.updateEventsList();
                break;
            case 'certificates':
                this.updateCertificatesList();
                break;
        }
    }

    // Sidebar functionality for social features
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        sidebar?.classList.toggle('active');
        overlay?.classList.toggle('active');
        
        if (sidebar?.classList.contains('active')) {
            console.log('📱 Sidebar opened - initializing content');
            // Re-initialize category listeners when sidebar opens
            setTimeout(() => {
                this.initCategoryListeners();
                this.updateSidebarContent();
                // Ensure current category is loaded
                this.loadCategoryContent(this.currentCategory);
            }, 100);
        }
    }

    closeSidebar() {
        document.getElementById('sidebar')?.classList.remove('active');
        document.getElementById('sidebar-overlay')?.classList.remove('active');
    }

    loadSidebarContent() {
        this.updateLeaderboard();
        this.updateClubsList();
        this.updateProjectsList();
        this.updateEventsList();
        this.updateCertificatesList();
    }

    updateSidebarContent() {
        this.updateLeaderboard();
        this.updateClubsList();
        this.updateProjectsList();
        this.updateEventsList();
    }

    // Leadership Board with rewards for top performers
    updateLeaderboard() {
        const container = document.getElementById('leaderboard-list');
        if (!container) return;
        
        this.addToLeaderboard();
        const sortedLeaderboard = [...this.app.leaderboard].sort((a, b) => b.points - a.points);
        
        container.innerHTML = sortedLeaderboard.slice(0, 10).map((user, index) => {
            const rank = index + 1;
            const isCurrentUser = user.name === this.app.userData.name;
            const topClass = rank <= 3 ? `top-${rank}` : '';
            
            let reward = '';
            if (rank === 1) reward = 'AI Workshop Free Entry';
            else if (rank === 2) reward = '50% AI Tools Discount';
            else if (rank === 3) reward = 'Course Coupon ₹2000';
            
            return `
                <div class="leaderboard-item ${topClass} ${isCurrentUser ? 'current-user' : ''}">
                    <div class="leaderboard-rank">${rank}</div>
                    <div class="leaderboard-info">
                        <div class="leaderboard-name">${user.name}${isCurrentUser ? ' (You)' : ''}</div>
                        <div class="leaderboard-points">${user.points} points • ${user.tokens || 0} tokens</div>
                    </div>
                    ${reward ? `<div class="leaderboard-reward">${reward}</div>` : ''}
                </div>
            `;
        }).join('');
    }

    addToLeaderboard() {
        const existingUser = this.app.leaderboard.find(user => user.name === this.app.userData.name);
        if (existingUser) {
            existingUser.points = this.app.userData.points;
            existingUser.tokens = this.app.userData.tokens;
        } else if (this.app.userData.name) {
            this.app.leaderboard.push({
                name: this.app.userData.name,
                points: this.app.userData.points,
                tokens: this.app.userData.tokens,
                streak: this.app.userData.streak
            });
        }
    }

    // Full page methods for displaying content on dedicated pages
    updateFullLeaderboard() {
        const container = document.getElementById('leaderboard-full-list');
        if (!container) return;
        
        this.addToLeaderboard();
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

    updateFullClubsList() {
        const container = document.getElementById('clubs-full-list');
        if (!container) return;
        
        container.innerHTML = this.app.clubs.map(club => {
            const isMember = this.app.userData.joinedClubs.includes(club.id);
            const memberText = isMember ? 'Joined' : 'Join Club';
            const memberClass = isMember ? 'joined' : '';
            
            return `
                <div class="club-item-full">
                    <div class="club-header-full">
                        <div class="club-name-full">${club.name}</div>
                        <div class="club-members-full">${club.members} members</div>
                    </div>
                    <div class="club-description-full">${club.description}</div>
                    <div class="club-creator">Created by ${club.creator}</div>
                    <div class="club-focus-full">
                        ${club.focus.map(tag => `<span class="focus-tag-full">${tag}</span>`).join('')}
                    </div>
                    <button class="join-btn-full ${memberClass}" data-club-id="${club.id}">
                        <i class="fas ${isMember ? 'fa-check' : 'fa-plus'}"></i> ${memberText}
                    </button>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.join-btn-full').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const clubId = e.target.dataset.clubId;
                this.handleJoinClub(clubId);
                this.updateFullClubsList(); // Refresh the display
            });
        });
    }

    updateFullProjectsList() {
        const container = document.getElementById('projects-full-list');
        if (!container) return;
        
        container.innerHTML = this.app.projects.map(project => {
            const hasApplied = this.app.userData.joinedProjects.includes(project.id);
            const buttonText = hasApplied ? 'Applied' : 'Apply to Join';
            const buttonClass = hasApplied ? 'applied' : '';
            
            return `
                <div class="project-item-full">
                    <div class="project-header-full">
                        <div class="project-title-full">${project.title}</div>
                        <div class="project-team-full">${project.teamSize} members needed</div>
                    </div>
                    <div class="project-description-full">${project.description}</div>
                    <div class="project-creator">By ${project.creator}</div>
                    <div class="project-skills-full">
                        ${project.skills.map(skill => `<span class="skill-tag-full">${skill}</span>`).join('')}
                    </div>
                    <div class="project-applicants">
                        ${project.applicants?.length || 0} people applied
                        ${project.applicants?.length > 0 ? `<br><small>Recent: ${project.applicants.slice(-3).join(', ')}</small>` : ''}
                    </div>
                    <button class="apply-btn-full ${buttonClass}" data-project-id="${project.id}">
                        <i class="fas ${hasApplied ? 'fa-check' : 'fa-code-branch'}"></i> ${buttonText}
                    </button>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.apply-btn-full').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const projectId = e.target.dataset.projectId;
                this.handleApplyProject(projectId);
                this.updateFullProjectsList(); // Refresh the display
            });
        });
    }

    updateFullEventsList() {
        const container = document.getElementById('events-full-list');
        if (!container) return;
        
        container.innerHTML = this.app.events.map(event => {
            const hasRegistered = this.app.userData.registeredEvents.includes(event.id);
            const buttonText = hasRegistered ? 'Registered' : 'Register';
            const buttonClass = hasRegistered ? 'registered' : '';
            const eventDate = new Date(event.date);
            const isUpcoming = eventDate > new Date();
            
            return `
                <div class="event-item-full ${!isUpcoming ? 'past-event' : ''}">
                    <div class="event-type-full">${event.type}</div>
                    <div class="event-header-full">
                        <div class="event-title-full">${event.title}</div>
                        <div class="event-date-full">${eventDate.toLocaleDateString()} at ${eventDate.toLocaleTimeString()}</div>
                    </div>
                    <div class="event-description-full">${event.description}</div>
                    <div class="event-location-full">
                        <i class="fas fa-map-marker-alt"></i> ${event.location}, ${event.city}
                    </div>
                    <div class="event-organizer">Organized by ${event.organizer}</div>
                    <div class="event-attendees">${event.attendees} people attending</div>
                    ${isUpcoming ? `
                        <button class="attend-btn-full ${buttonClass}" data-event-id="${event.id}">
                            <i class="fas ${hasRegistered ? 'fa-check' : 'fa-calendar-plus'}"></i> ${buttonText}
                        </button>
                    ` : '<div class="past-indicator-full">Event Completed</div>'}
                </div>
            `;
        }).join('');

        container.querySelectorAll('.attend-btn-full').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const eventId = e.target.dataset.eventId;
                this.handleRegisterEvent(eventId);
                this.updateFullEventsList(); // Refresh the display
            });
        });
    }

    filterFullEventsList(location = '', type = '') {
        let filteredEvents = this.app.events;
        
        if (location) {
            filteredEvents = filteredEvents.filter(event => 
                event.location.toLowerCase().includes(location.toLowerCase()) ||
                event.city.toLowerCase().includes(location.toLowerCase())
            );
        }
        
        if (type) {
            filteredEvents = filteredEvents.filter(event => event.type === type);
        }
        
        const container = document.getElementById('events-full-list');
        if (!container) return;
        
        container.innerHTML = filteredEvents.map(event => {
            const hasRegistered = this.app.userData.registeredEvents.includes(event.id);
            const buttonText = hasRegistered ? 'Registered' : 'Register';
            const buttonClass = hasRegistered ? 'registered' : '';
            const eventDate = new Date(event.date);
            const isUpcoming = eventDate > new Date();
            
            return `
                <div class="event-item-full ${!isUpcoming ? 'past-event' : ''}">
                    <div class="event-type-full">${event.type}</div>
                    <div class="event-header-full">
                        <div class="event-title-full">${event.title}</div>
                        <div class="event-date-full">${eventDate.toLocaleDateString()}</div>
                    </div>
                    <div class="event-description-full">${event.description}</div>
                    <div class="event-location-full">
                        <i class="fas fa-map-marker-alt"></i> ${event.location}, ${event.city}
                    </div>
                    <div class="event-organizer">Organized by ${event.organizer}</div>
                    <div class="event-attendees">${event.attendees} people attending</div>
                    ${isUpcoming ? `
                        <button class="attend-btn-full ${buttonClass}" data-event-id="${event.id}">
                            <i class="fas ${hasRegistered ? 'fa-check' : 'fa-calendar-plus'}"></i> ${buttonText}
                        </button>
                    ` : '<div class="past-indicator-full">Event Completed</div>'}
                </div>
            `;
        }).join('');

        container.querySelectorAll('.attend-btn-full').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const eventId = e.target.dataset.eventId;
                this.handleRegisterEvent(eventId);
                this.filterFullEventsList(location, type); // Refresh with same filters
            });
        });
    }

    updateFullCertificatesList() {
        const container = document.getElementById('certificates-earned-list');
        if (!container) return;
        
        if (this.app.userData.certificates.length === 0) {
            container.innerHTML = `
                <div class="no-certificates">
                    <i class="fas fa-certificate" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                    <h3>No Certificates Earned Yet</h3>
                    <p>Complete challenges to earn your first certificate!</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = this.app.userData.certificates.map(cert => `
            <div class="certificate-item-full">
                <div class="certificate-icon">
                    <i class="fas fa-certificate"></i>
                </div>
                <div class="certificate-info">
                    <div class="certificate-title-full">${cert.title}</div>
                    <div class="certificate-description">${cert.description}</div>
                    <div class="certificate-date-full">Earned on ${new Date(cert.date).toLocaleDateString()}</div>
                </div>
                <button class="download-cert-btn-full">
                    <i class="fas fa-download"></i> Download
                </button>
            </div>
        `).join('');
    }

    // Clubs & Groups System
    updateClubsList() {
        const container = document.getElementById('clubs-list');
        if (!container) {
            console.error('❌ Clubs list container not found');
            return;
        }
        
        console.log(`👥 Updating clubs list with ${this.app.clubs.length} clubs`);
        
        container.innerHTML = this.app.clubs.slice(0, 6).map(club => {
            const isMember = this.app.userData.joinedClubs.includes(club.id);
            const memberText = isMember ? 'Joined' : 'Join Club';
            const memberClass = isMember ? 'joined' : '';
            
            return `
                <div class="club-item">
                    <div class="club-header">
                        <div class="club-name">${club.name}</div>
                        <div class="club-members">${club.members} members</div>
                    </div>
                    <div class="club-description">${club.description}</div>
                    <div class="club-focus">
                        ${club.focus.map(tag => `<span class="focus-tag">${tag}</span>`).join('')}
                    </div>
                    <button class="join-btn ${memberClass}" data-club-id="${club.id}">
                        <i class="fas ${isMember ? 'fa-check' : 'fa-plus'}"></i> ${memberText}
                    </button>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.join-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const clubId = e.target.dataset.clubId;
                console.log(`🎯 Joining club: ${clubId}`);
                this.handleJoinClub(clubId);
            });
        });
        
        console.log(`✅ Clubs list updated with ${container.children.length} items`);
    }

    handleJoinClub(clubId) {
        const club = this.app.clubs.find(c => c.id == clubId);
        if (!club) return;

        if (this.app.userData.joinedClubs.includes(clubId)) {
            this.app.userData.joinedClubs = this.app.userData.joinedClubs.filter(id => id != clubId);
            club.members -= 1;
            this.app.showToast(`Left ${club.name}`, 'success');
        } else {
            this.app.userData.joinedClubs.push(clubId);
            club.members += 1;
            this.app.showToast(`Joined ${club.name}! 🎉`, 'success');
            this.app.gamification.updatePoints(5);
        }

        this.app.saveUserData();
        this.updateClubsList();
        this.app.uiManager.updateAllUI();
    }

    // Projects Collaboration System
    updateProjectsList() {
        const container = document.getElementById('projects-list');
        if (!container) return;
        
        container.innerHTML = this.app.projects.slice(0, 5).map(project => {
            const hasApplied = this.app.userData.joinedProjects.includes(project.id);
            const buttonText = hasApplied ? 'Applied' : 'Apply to Join';
            const buttonClass = hasApplied ? 'applied' : '';
            
            return `
                <div class="project-item">
                    <div class="project-header">
                        <div class="project-title">${project.title}</div>
                        <div class="project-team">${project.teamSize} members needed</div>
                    </div>
                    <div class="project-description">${project.description}</div>
                    <div class="project-skills">
                        ${project.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                    <div class="project-meta">
                        <small>By ${project.creator} • ${project.applicants?.length || 0} applied</small>
                    </div>
                    <button class="apply-btn ${buttonClass}" data-project-id="${project.id}">
                        <i class="fas ${hasApplied ? 'fa-check' : 'fa-code-branch'}"></i> ${buttonText}
                    </button>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.apply-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleApplyProject(e.target.dataset.projectId));
        });
    }

    handleApplyProject(projectId) {
        const project = this.app.projects.find(p => p.id == projectId);
        if (!project) return;

        if (this.app.userData.joinedProjects.includes(projectId)) {
            this.app.showToast('You have already applied to this project', 'error');
            return;
        }

        this.app.userData.joinedProjects.push(projectId);
        project.applicants = project.applicants || [];
        project.applicants.push(this.app.userData.name);
        
        this.app.saveUserData();
        this.updateProjectsList();
        this.app.showToast(`Applied to ${project.title}! 🎯`, 'success');
        this.app.gamification.updatePoints(10);
        this.app.uiManager.updateAllUI();
    }

    // Events & Meetups System with Location Filter
    updateEventsList() {
        const container = document.getElementById('events-list');
        if (!container) return;
        
        const locationFilter = document.getElementById('location-input')?.value?.toLowerCase() || '';
        
        let filteredEvents = this.app.events;
        if (locationFilter) {
            filteredEvents = this.app.events.filter(event => 
                event.location.toLowerCase().includes(locationFilter) ||
                event.city.toLowerCase().includes(locationFilter)
            );
        }
        
        container.innerHTML = filteredEvents.slice(0, 6).map(event => {
            const hasRegistered = this.app.userData.registeredEvents.includes(event.id);
            const buttonText = hasRegistered ? 'Registered' : 'Register';
            const buttonClass = hasRegistered ? 'registered' : '';
            const eventDate = new Date(event.date);
            const isUpcoming = eventDate > new Date();
            
            return `
                <div class="event-item ${!isUpcoming ? 'past-event' : ''}">
                    <div class="event-type">${event.type}</div>
                    <div class="event-header">
                        <div class="event-title">${event.title}</div>
                        <div class="event-date">${eventDate.toLocaleDateString()}</div>
                    </div>
                    <div class="event-description">${event.description}</div>
                    <div class="event-location">
                        <i class="fas fa-map-marker-alt"></i> ${event.location}, ${event.city}
                    </div>
                    <div class="event-meta">
                        <small>By ${event.organizer} • ${event.attendees} attending</small>
                    </div>
                    ${isUpcoming ? `
                        <button class="attend-btn ${buttonClass}" data-event-id="${event.id}">
                            <i class="fas ${hasRegistered ? 'fa-check' : 'fa-calendar-plus'}"></i> ${buttonText}
                        </button>
                    ` : '<div class="past-indicator">Event Completed</div>'}
                </div>
            `;
        }).join('');

        container.querySelectorAll('.attend-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleRegisterEvent(e.target.dataset.eventId));
        });
    }

    filterEventsByLocation() {
        this.updateEventsList();
    }

    handleRegisterEvent(eventId) {
        const event = this.app.events.find(e => e.id == eventId);
        if (!event) return;

        if (this.app.userData.registeredEvents.includes(eventId)) {
            this.app.showToast('You are already registered for this event', 'error');
            return;
        }

        this.app.userData.registeredEvents.push(eventId);
        event.attendees += 1;
        
        this.app.saveUserData();
        this.updateEventsList();
        this.app.showToast(`Registered for ${event.title}! 🎉`, 'success');
        this.app.gamification.updatePoints(5);
        this.app.uiManager.updateAllUI();
    }

    // Certificates System
    updateCertificatesList() {
        const container = document.getElementById('certificates-list');
        if (!container) return;
        
        // Check for certificate eligibility
        this.checkCertificateEligibility();
        
        if (this.app.userData.certificates.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; color: #a0aec0; font-style: italic; padding: 20px;">
                    Complete challenges to earn certificates!
                    <br><br>
                    <small>• Complete 20+ questions for AI Fundamentals</small><br>
                    <small>• Submit 10+ projects for ML Practitioner</small><br>
                    <small>• Join events & mentor others for Community Leader</small>
                </div>
            `;
            return;
        }
        
        container.innerHTML = this.app.userData.certificates.map(cert => `
            <div class="certificate-item">
                <div class="certificate-title">${cert.title}</div>
                <div class="certificate-date">${new Date(cert.date).toLocaleDateString()}</div>
                <button class="download-cert-btn">
                    <i class="fas fa-download"></i> Download
                </button>
            </div>
        `).join('');
    }

    checkCertificateEligibility() {
        // AI Fundamentals Certificate
        if (this.app.userData.questionsAsked >= 20 && this.app.userData.submissionsMade >= 5 && 
            !this.app.userData.certificates.some(cert => cert.title === 'AI Fundamentals Mastery')) {
            this.app.userData.certificates.push({
                title: 'AI Fundamentals Mastery',
                date: new Date().toISOString(),
                description: 'Comprehensive understanding of AI basics'
            });
            this.app.showToast('🏆 Certificate Earned: AI Fundamentals Mastery!', 'success');
        }

        // ML Practitioner Certificate
        if (this.app.userData.submissionsMade >= 10 && this.app.userData.points >= 500 && 
            !this.app.userData.certificates.some(cert => cert.title === 'Machine Learning Practitioner')) {
            this.app.userData.certificates.push({
                title: 'Machine Learning Practitioner',
                date: new Date().toISOString(),
                description: 'Practical ML implementation skills'
            });
            this.app.showToast('🏆 Certificate Earned: Machine Learning Practitioner!', 'success');
        }

        // Community Leader Certificate
        if (this.app.userData.joinedClubs.length >= 3 && this.app.userData.registeredEvents.length >= 5 && 
            !this.app.userData.certificates.some(cert => cert.title === 'AI Community Leader')) {
            this.app.userData.certificates.push({
                title: 'AI Community Leader',
                date: new Date().toISOString(),
                description: 'Active community participation and leadership'
            });
            this.app.showToast('🏆 Certificate Earned: AI Community Leader!', 'success');
        }
    }
}
