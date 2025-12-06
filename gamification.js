// AI For All - Gamification Module
// Handles points, tokens, badges, streaks, and rewards

class Gamification {
    constructor(app) {
        this.app = app;
    }

    updatePoints(points) {
        this.app.userData.points += points;
        this.app.saveUserData();
    }

    updateTokens(tokens) {
        this.app.userData.tokens += tokens;
        this.app.saveUserData();
    }

    completeExercise() {
        this.updatePoints(15);
        this.updateTokens(3);
        this.app.uiManager.updateAllUI();
        this.checkBadges();
        
        const exerciseEl = document.getElementById('mini-exercise');
        if (exerciseEl) exerciseEl.style.display = 'none';
        
        this.app.showToast('Exercise completed! +15 points, +3 tokens', 'success');
    }

    awardBadge(badgeName) {
        if (!this.app.userData.badges.includes(badgeName)) {
            this.app.userData.badges.push(badgeName);
            this.updateBadgesDisplay();
            this.app.showToast(`🏆 New Badge Earned: ${badgeName}!`, 'success');
            this.app.saveUserData();
        }
    }

    checkBadges() {
        const badges = [
            { name: 'First Question', condition: this.app.userData.questionsAsked >= 1 },
            { name: 'Curious Learner', condition: this.app.userData.questionsAsked >= 10 },
            { name: 'Knowledge Seeker', condition: this.app.userData.questionsAsked >= 25 },
            { name: 'AI Explorer', condition: this.app.userData.questionsAsked >= 50 },
            { name: 'First Submission', condition: this.app.userData.submissionsMade >= 1 },
            { name: 'Code Warrior', condition: this.app.userData.submissionsMade >= 5 },
            { name: 'Implementation Master', condition: this.app.userData.submissionsMade >= 15 },
            { name: 'AI Developer', condition: this.app.userData.submissionsMade >= 30 },
            { name: 'Point Collector', condition: this.app.userData.points >= 100 },
            { name: 'Score Champion', condition: this.app.userData.points >= 500 },
            { name: 'Elite Learner', condition: this.app.userData.points >= 1000 },
            { name: 'AI Master', condition: this.app.userData.points >= 2500 },
            { name: 'Token Gatherer', condition: this.app.userData.tokens >= 25 },
            { name: 'Token Master', condition: this.app.userData.tokens >= 100 },
            { name: 'Token Legend', condition: this.app.userData.tokens >= 250 },
            { name: 'Social Butterfly', condition: this.app.userData.joinedClubs.length >= 3 },
            { name: 'Community Builder', condition: this.app.userData.joinedClubs.length >= 5 },
            { name: 'Project Collaborator', condition: this.app.userData.joinedProjects.length >= 2 },
            { name: 'Team Player', condition: this.app.userData.joinedProjects.length >= 5 },
            { name: 'Event Enthusiast', condition: this.app.userData.registeredEvents.length >= 3 },
            { name: 'Networking Pro', condition: this.app.userData.registeredEvents.length >= 7 },
            { name: 'Streak Starter', condition: this.app.userData.streak >= 3 },
            { name: 'Consistent Learner', condition: this.app.userData.streak >= 7 },
            { name: 'Dedication Master', condition: this.app.userData.streak >= 15 },
            { name: 'Learning Legend', condition: this.app.userData.streak >= 30 }
        ];

        badges.forEach(badge => {
            if (badge.condition && !this.app.userData.badges.includes(badge.name)) {
                this.awardBadge(badge.name);
            }
        });

        // Special combination badges
        this.checkSpecialBadges();
    }

    checkSpecialBadges() {
        // Well-Rounded Learner: Active in all areas
        if (this.app.userData.questionsAsked >= 20 && 
            this.app.userData.submissionsMade >= 10 && 
            this.app.userData.joinedClubs.length >= 2 && 
            this.app.userData.registeredEvents.length >= 3 &&
            !this.app.userData.badges.includes('Well-Rounded Learner')) {
            this.awardBadge('Well-Rounded Learner');
        }

        // Community Leader: High engagement across social features
        if (this.app.userData.joinedClubs.length >= 5 && 
            this.app.userData.joinedProjects.length >= 3 && 
            this.app.userData.registeredEvents.length >= 5 &&
            !this.app.userData.badges.includes('Community Leader')) {
            this.awardBadge('Community Leader');
        }

        // AI Innovator: High-quality submissions and learning
        if (this.app.userData.submissionsMade >= 20 && 
            this.app.userData.points >= 1500 && 
            this.app.userData.tokens >= 200 &&
            !this.app.userData.badges.includes('AI Innovator')) {
            this.awardBadge('AI Innovator');
        }

        // Platform Champion: Master of all features
        if (this.app.userData.questionsAsked >= 50 && 
            this.app.userData.submissionsMade >= 25 && 
            this.app.userData.points >= 2000 && 
            this.app.userData.joinedClubs.length >= 4 && 
            this.app.userData.joinedProjects.length >= 4 && 
            this.app.userData.registeredEvents.length >= 6 &&
            !this.app.userData.badges.includes('Platform Champion')) {
            this.awardBadge('Platform Champion');
        }
    }

    updateBadgesDisplay() {
        const container = document.getElementById('badges-mini');
        if (!container) return;
        
        if (this.app.userData.badges.length === 0) {
            container.innerHTML = '<div class="badge-placeholder">Start learning to earn badges!</div>';
        } else {
            // Show latest 3 badges
            const latestBadges = this.app.userData.badges.slice(-3);
            container.innerHTML = latestBadges.map(badge => 
                `<div class="badge" title="${badge}">
                    <i class="fas fa-trophy"></i> 
                    <span>${badge}</span>
                </div>`
            ).join('');
        }

        // Update full badges list in sidebar if it exists
        this.updateFullBadgesList();
    }

    updateFullBadgesList() {
        const container = document.getElementById('all-badges-list');
        if (!container) return;

        if (this.app.userData.badges.length === 0) {
            container.innerHTML = '<div class="no-badges">No badges earned yet. Keep learning!</div>';
            return;
        }

        // Group badges by category
        const badgeCategories = {
            'Learning': ['First Question', 'Curious Learner', 'Knowledge Seeker', 'AI Explorer'],
            'Implementation': ['First Submission', 'Code Warrior', 'Implementation Master', 'AI Developer'],
            'Achievement': ['Point Collector', 'Score Champion', 'Elite Learner', 'AI Master'],
            'Rewards': ['Token Gatherer', 'Token Master', 'Token Legend'],
            'Social': ['Social Butterfly', 'Community Builder', 'Project Collaborator', 'Team Player', 'Event Enthusiast', 'Networking Pro'],
            'Consistency': ['Streak Starter', 'Consistent Learner', 'Dedication Master', 'Learning Legend'],
            'Special': ['Well-Rounded Learner', 'Community Leader', 'AI Innovator', 'Platform Champion']
        };

        let badgesHTML = '';
        Object.entries(badgeCategories).forEach(([category, categoryBadges]) => {
            const earnedInCategory = categoryBadges.filter(badge => this.app.userData.badges.includes(badge));
            if (earnedInCategory.length > 0) {
                badgesHTML += `
                    <div class="badge-category">
                        <h4>${category} Badges</h4>
                        <div class="category-badges">
                            ${earnedInCategory.map(badge => `
                                <div class="full-badge">
                                    <i class="fas fa-trophy"></i>
                                    <span>${badge}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
        });

        container.innerHTML = badgesHTML || '<div class="no-badges">No badges earned yet. Keep learning!</div>';
    }

    // Calculate and display learning statistics
    getStatistics() {
        const stats = {
            totalInteractions: this.app.userData.questionsAsked + this.app.userData.submissionsMade,
            averagePointsPerQuestion: this.app.userData.questionsAsked > 0 ? 
                Math.round(this.app.userData.points / this.app.userData.questionsAsked) : 0,
            socialEngagement: this.app.userData.joinedClubs.length + 
                           this.app.userData.joinedProjects.length + 
                           this.app.userData.registeredEvents.length,
            learningStreak: this.app.userData.streak,
            badgeCount: this.app.userData.badges.length,
            certificateCount: this.app.userData.certificates.length
        };

        return stats;
    }

    updateStatisticsDisplay() {
        const stats = this.getStatistics();
        const container = document.getElementById('learning-stats');
        
        if (container) {
            container.innerHTML = `
                <div class="stat-item">
                    <div class="stat-number">${stats.totalInteractions}</div>
                    <div class="stat-label">Total Interactions</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">${stats.socialEngagement}</div>
                    <div class="stat-label">Social Engagement</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">${stats.learningStreak}</div>
                    <div class="stat-label">Day Streak</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">${stats.badgeCount}</div>
                    <div class="stat-label">Badges Earned</div>
                </div>
            `;
        }
    }

    // Reward system for quality submissions
    calculateQualityReward(score, difficulty = 'beginner') {
        let basePoints = 20;
        let baseTokens = 5;

        // Difficulty multiplier
        const difficultyMultipliers = {
            'beginner': 1.0,
            'intermediate': 1.5,
            'advanced': 2.0,
            'expert': 2.5
        };

        const multiplier = difficultyMultipliers[difficulty] || 1.0;

        // Score-based rewards (1-10 scale)
        const scoreMultiplier = score / 10;
        
        const points = Math.round(basePoints * multiplier * scoreMultiplier);
        const tokens = Math.round(baseTokens * multiplier * scoreMultiplier);

        // Bonus for high-quality work
        let bonus = '';
        if (score >= 9) {
            bonus = 'Exceptional Work';
        } else if (score >= 8) {
            bonus = 'Outstanding Quality';
        } else if (score >= 7) {
            bonus = 'Great Effort';
        }

        return {
            points,
            tokens,
            badge: bonus,
            multiplier: multiplier * scoreMultiplier
        };
    }

    // Progress tracking
    getProgressToNextLevel() {
        const currentPoints = this.app.userData.points;
        const levels = [
            { name: 'Beginner', points: 0 },
            { name: 'Learner', points: 100 },
            { name: 'Explorer', points: 300 },
            { name: 'Practitioner', points: 600 },
            { name: 'Expert', points: 1000 },
            { name: 'Master', points: 1500 },
            { name: 'Champion', points: 2500 },
            { name: 'Legend', points: 5000 }
        ];

        let currentLevel = levels[0];
        let nextLevel = levels[1];

        for (let i = 0; i < levels.length - 1; i++) {
            if (currentPoints >= levels[i].points && currentPoints < levels[i + 1].points) {
                currentLevel = levels[i];
                nextLevel = levels[i + 1];
                break;
            } else if (currentPoints >= levels[levels.length - 1].points) {
                currentLevel = levels[levels.length - 1];
                nextLevel = null;
                break;
            }
        }

        const progress = nextLevel ? 
            ((currentPoints - currentLevel.points) / (nextLevel.points - currentLevel.points)) * 100 : 100;

        return {
            currentLevel: currentLevel.name,
            nextLevel: nextLevel?.name || 'Max Level',
            progress: Math.round(progress),
            pointsToNext: nextLevel ? nextLevel.points - currentPoints : 0
        };
    }

    updateProgressDisplay() {
        const progress = this.getProgressToNextLevel();
        const container = document.getElementById('level-progress');
        
        if (container) {
            container.innerHTML = `
                <div class="level-info">
                    <div class="current-level">${progress.currentLevel}</div>
                    <div class="next-level">→ ${progress.nextLevel}</div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress.progress}%"></div>
                </div>
                <div class="progress-text">
                    ${progress.pointsToNext > 0 ? 
                        `${progress.pointsToNext} points to ${progress.nextLevel}` : 
                        'Maximum level reached!'}
                </div>
            `;
        }
    }
}
