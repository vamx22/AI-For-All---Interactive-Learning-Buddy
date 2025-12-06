// AI For All - Enhanced Interactive Learning Platform
// Core functionality with social features and AI integration

class AILearningEcosystem {
    constructor() {
        this.userData = {
            name: '', points: 0, tokens: 0, streak: 0, questionsAsked: 0, submissionsMade: 0,
            badges: [], lastActiveDate: null, joinedClubs: [], joinedProjects: [], registeredEvents: [], certificates: []
        };
        
        this.notebook = [];
        this.appliedLearningSubmissions = [];
        this.offlineMode = false;
        this.clubs = [];
        this.projects = [];
        this.events = [];
        this.leaderboard = [];
        
        this.aiIntegration = new OpenAIIntegration();
        this.init();
    }

    init() {
        this.loadUserData();
        this.setupEventListeners();
        this.checkOnboarding();
        this.updateStreak();
        this.loadPreviewQuestions();
        this.setupOfflineDetection();
        this.initializeDemoData();
        this.loadSidebarContent();
    }

    // === CORE DATA MANAGEMENT ===
    loadUserData() {
        const savedData = localStorage.getItem('aiForAllUserData');
        if (savedData) {
            this.userData = { ...this.userData, ...JSON.parse(savedData) };
            this.updateDashboard();
            this.updateUserGreeting();
            this.updateHeaderStats();
        }

        const savedNotebook = localStorage.getItem('aiForAllNotebook');
        if (savedNotebook) {
            this.notebook = JSON.parse(savedNotebook);
            this.updateNotebook();
        }
    }

    saveUserData() {
        localStorage.setItem('aiForAllUserData', JSON.stringify(this.userData));
        localStorage.setItem('aiForAllNotebook', JSON.stringify(this.notebook));
    }

    // === EVENT LISTENERS ===
    setupEventListeners() {
        // Core functionality
        document.getElementById('start-learning')?.addEventListener('click', () => this.completeOnboarding());
        document.getElementById('ask-btn').addEventListener('click', () => this.handleQuestion());
        document.getElementById('question-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleQuestion();
        });
        document.getElementById('submit-work').addEventListener('click', () => this.handleAppliedLearningSubmission());
        document.getElementById('complete-exercise').addEventListener('click', () => this.completeExercise());
        
        // Sidebar
        document.getElementById('sidebar-toggle').addEventListener('click', () => this.toggleSidebar());
        document.getElementById('sidebar-close').addEventListener('click', () => this.closeSidebar());
        document.getElementById('sidebar-overlay').addEventListener('click', () => this.closeSidebar());
    }

    // === ONBOARDING ===
    checkOnboarding() {
        if (!this.userData.name) {
            document.getElementById('onboarding-modal').style.display = 'flex';
        }
    }

    completeOnboarding() {
        const name = document.getElementById('user-name').value.trim();
        if (name) {
            this.userData.name = name;
            this.userData.lastActiveDate = new Date().toDateString();
            this.saveUserData();
            this.updateUserGreeting();
            document.getElementById('onboarding-modal').style.display = 'none';
            this.showToast(`Welcome ${name}! Let's start your AI learning journey! 🚀`, 'success');
            this.addToLeaderboard();
        } else {
            this.showToast('Please enter your name to continue', 'error');
        }
    }

    updateUserGreeting() {
        const greeting = document.getElementById('user-greeting');
        if (this.userData.name) greeting.textContent = `Hello, ${this.userData.name}!`;
    }

    // === AI INTEGRATION ===
    async handleQuestion() {
        const questionInput = document.getElementById('question-input');
        const question = questionInput.value.trim();
        
        if (!question) {
            this.showToast('Please enter a question', 'error');
            return;
        }

        this.showLoading(true);
        questionInput.value = '';

        try {
            const response = await this.aiIntegration.getAIResponse(question);
            this.displayEnhancedAIResponse(question, response);
            this.addToNotebook('question', question, response);
            this.updatePoints(10);
            this.userData.questionsAsked += 1;
            this.updateAllUI();
            this.checkBadges();
        } catch (error) {
            console.error('Error getting AI response:', error);
            this.handleOfflineQuestion(question);
        } finally {
            this.showLoading(false);
        }
    }

    displayEnhancedAIResponse(question, response) {
        const responseCard = document.getElementById('ai-response');
        const responseContent = document.getElementById('response-content');

        responseContent.innerHTML = `
            <div class="question-recap"><strong>Your Question:</strong> ${question}</div>
            <div class="ai-explanation">
                <h4>📚 Explanation</h4>
                <p>${response.explanation}</p>
            </div>
            ${response.realWorldExample ? `<div class="real-world-example">
                <h5>🌍 Real-World Example</h5><p>${response.realWorldExample}</p></div>` : ''}
            ${response.keyTerms?.length > 0 ? `<div class="key-terms">
                <h5>🔑 Key Terms</h5>
                <div class="terms-tags">${response.keyTerms.map(term => `<span class="term-tag">${term}</span>`).join('')}</div>
            </div>` : ''}
            <div class="difficulty-indicator">
                <span class="difficulty-badge ${response.difficulty}">${response.difficulty?.toUpperCase()}</span>
            </div>
        `;

        // Follow-up questions
        if (response.followupQuestions?.length > 0) {
            const followupSection = document.getElementById('followup-questions');
            const followupChips = document.getElementById('followup-chips');
            
            followupChips.innerHTML = response.followupQuestions.map(q => 
                `<div class="followup-chip" data-question="${q}">${q}</div>`
            ).join('');
            followupSection.style.display = 'block';
            
            followupChips.querySelectorAll('.followup-chip').forEach(chip => {
                chip.addEventListener('click', () => {
                    document.getElementById('question-input').value = chip.dataset.question;
                    this.handleQuestion();
                });
            });
        }

        // Exercise
        if (response.exercise) {
            document.getElementById('exercise-content').innerHTML = response.exercise;
            document.getElementById('mini-exercise').style.display = 'block';
        }

        responseCard.style.display = 'block';
        responseCard.classList.add('fade-in');
    }

    // === APPLIED LEARNING ===
    async handleAppliedLearningSubmission() {
        const submissionType = document.getElementById('submission-type').value;
        const submissionContent = document.getElementById('submission-content').value.trim();
        const difficulty = document.getElementById('difficulty-level').value;

        if (!submissionContent || submissionContent.length < 50) {
            this.showToast('Please provide a detailed submission (at least 50 characters)', 'error');
            return;
        }

        this.showLoading(true);

        try {
            const submissionData = { type: submissionType, content: submissionContent, difficulty: difficulty };
            const analysis = await this.aiIntegration.analyzeSubmission(submissionData);
            this.displayEnhancedFeedback(analysis);
            
            const reward = analysis.recommendedReward;
            this.updatePoints(reward.points);
            this.updateTokens(reward.tokens);
            this.userData.submissionsMade += 1;
            
            if (reward.badge) this.awardBadge(reward.badge);
            
            this.updateAllUI();
            this.checkBadges();
            document.getElementById('submission-content').value = '';
            
        } catch (error) {
            this.handleOfflineSubmission(submissionType, submissionContent, difficulty);
        } finally {
            this.showLoading(false);
        }
    }

    displayEnhancedFeedback(analysis) {
        const feedbackSection = document.getElementById('submission-feedback');
        
        feedbackSection.innerHTML = `
            <h4><i class="fas fa-brain"></i> AI Analysis Complete</h4>
            <div class="ai-analysis">
                <div class="analysis-score">
                    <span class="score-badge">${analysis.overallScore}/10</span>
                    <span>Overall Score</span>
                </div>
                <div class="detailed-feedback">
                    <h5>🎯 Detailed Feedback</h5>
                    <p>${analysis.feedback}</p>
                </div>
                <div class="improvement-suggestions">
                    <h5>🚀 Improvement Suggestions</h5>
                    <ul class="suggestion-list">
                        ${analysis.improvements.map(improvement => `<li>${improvement}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div class="reward-notification">
                🎉 Earned ${analysis.recommendedReward.points} points and ${analysis.recommendedReward.tokens} tokens!
                ${analysis.recommendedReward.badge ? `<br>🏆 New Badge: ${analysis.recommendedReward.badge}` : ''}
            </div>
        `;

        feedbackSection.style.display = 'block';
        feedbackSection.classList.add('bounce-in');
    }

    // === SIDEBAR FUNCTIONALITY ===
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        if (sidebar.classList.contains('active')) this.updateSidebarContent();
    }

    closeSidebar() {
        document.getElementById('sidebar').classList.remove('active');
        document.getElementById('sidebar-overlay').classList.remove('active');
    }

    loadSidebarContent() {
        this.updateLeaderboard();
    }

    updateSidebarContent() {
        this.updateLeaderboard();
    }

    // === LEADERBOARD ===
    updateLeaderboard() {
        const container = document.getElementById('leaderboard-list');
        this.addToLeaderboard();
        
        const sortedLeaderboard = [...this.leaderboard].sort((a, b) => b.points - a.points);
        
        container.innerHTML = sortedLeaderboard.slice(0, 10).map((user, index) => {
            const rank = index + 1;
            const isCurrentUser = user.name === this.userData.name;
            const topClass = rank <= 3 ? `top-${rank}` : '';
            
            let reward = '';
            if (rank === 1) reward = 'AI Workshop Free';
            else if (rank === 2) reward = '50% Tool Discount';
            else if (rank === 3) reward = 'Course Coupon';
            
            return `
                <div class="leaderboard-item ${topClass} ${isCurrentUser ? 'current-user' : ''}">
                    <div class="leaderboard-rank">${rank}</div>
                    <div class="leaderboard-info">
                        <div class="leaderboard-name">${user.name}${isCurrentUser ? ' (You)' : ''}</div>
                        <div class="leaderboard-points">${user.points} points • ${user.tokens} tokens</div>
                    </div>
                    ${reward ? `<div class="leaderboard-reward">${reward}</div>` : ''}
                </div>
            `;
        }).join('');
    }

    addToLeaderboard() {
        const existingUser = this.leaderboard.find(user => user.name === this.userData.name);
        if (existingUser) {
            existingUser.points = this.userData.points;
            existingUser.tokens = this.userData.tokens;
        } else if (this.userData.name) {
            this.leaderboard.push({
                name: this.userData.name,
                points: this.userData.points,
                tokens: this.userData.tokens,
                streak: this.userData.streak
            });
        }
    }

    // === GAMIFICATION ===
    updatePoints(points) {
        this.userData.points += points;
        this.saveUserData();
    }

    updateTokens(tokens) {
        this.userData.tokens += tokens;
        this.saveUserData();
    }

    completeExercise() {
        this.updatePoints(15);
        this.updateTokens(3);
        this.updateAllUI();
        this.checkBadges();
        document.getElementById('mini-exercise').style.display = 'none';
        this.showToast('Exercise completed! +15 points, +3 tokens', 'success');
    }

    awardBadge(badgeName) {
        if (!this.userData.badges.includes(badgeName)) {
            this.userData.badges.push(badgeName);
            this.updateBadgesDisplay();
            this.showToast(`🏆 New Badge Earned: ${badgeName}!`, 'success');
            this.saveUserData();
        }
    }

    checkBadges() {
        const badges = [
            { name: 'First Question', condition: this.userData.questionsAsked >= 1 },
            { name: 'Curious Learner', condition: this.userData.questionsAsked >= 10 },
            { name: 'First Submission', condition: this.userData.submissionsMade >= 1 },
            { name: 'Code Warrior', condition: this.userData.submissionsMade >= 5 },
            { name: 'Point Collector', condition: this.userData.points >= 100 },
            { name: 'Token Master', condition: this.userData.tokens >= 50 }
        ];

        badges.forEach(badge => {
            if (badge.condition && !this.userData.badges.includes(badge.name)) {
                this.awardBadge(badge.name);
            }
        });
    }

    updateBadgesDisplay() {
        const container = document.getElementById('badges-mini');
        if (this.userData.badges.length === 0) {
            container.innerHTML = '<div class="badge-placeholder">Start learning to earn badges!</div>';
        } else {
            container.innerHTML = this.userData.badges.slice(-3).map(badge => 
                `<div class="badge"><i class="fas fa-trophy"></i> ${badge}</div>`
            ).join('');
        }
    }

    // === UI UPDATES ===
    updateAllUI() {
        this.updateDashboard();
        this.updateHeaderStats();
        this.updateBadgesDisplay();
    }

    updateDashboard() {
        document.getElementById('total-points').textContent = this.userData.points;
        document.getElementById('total-tokens').textContent = this.userData.tokens;
        document.getElementById('questions-asked').textContent = this.userData.questionsAsked;
        document.getElementById('submissions-made').textContent = this.userData.submissionsMade;
        this.updateBadgesDisplay();
    }

    updateHeaderStats() {
        document.getElementById('header-points').textContent = this.userData.points;
        document.getElementById('header-tokens').textContent = this.userData.tokens;
    }

    // === STREAK MANAGEMENT ===
    updateStreak() {
        const today = new Date().toDateString();
        if (this.userData.lastActiveDate !== today) {
            this.userData.streak += 1;
            this.userData.lastActiveDate = today;
            document.getElementById('streak-count').textContent = this.userData.streak;
            this.saveUserData();
        }
    }

    // === PREVIEW QUESTIONS ===
    loadPreviewQuestions() {
        const questions = [
            'What is machine learning?', 'How do neural networks work?',
            'What is deep learning?', 'What are the types of machine learning?',
            'How does AI ethics matter?', 'What is natural language processing?'
        ];

        const container = document.getElementById('preview-questions');
        const selectedQuestions = questions.sort(() => 0.5 - Math.random()).slice(0, 4);
        
        container.innerHTML = selectedQuestions.map(question => 
            `<div class="question-chip" data-question="${question}">${question}</div>`
        ).join('');

        this.setupPreviewQuestionListeners();
    }

    setupPreviewQuestionListeners() {
        document.querySelectorAll('.question-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                document.getElementById('question-input').value = chip.dataset.question;
                this.handleQuestion();
            });
        });
    }

    // === DEMO DATA ===
    initializeDemoData() {
        // Initialize with demo leaderboard
        if (this.leaderboard.length === 0) {
            this.leaderboard = [
                { name: 'Priya Singh', points: 2340, tokens: 156, streak: 12 },
                { name: 'Arjun Patel', points: 1890, tokens: 134, streak: 8 },
                { name: 'Kavya Sharma', points: 1650, tokens: 112, streak: 15 },
                { name: 'Rohit Mehta', points: 1420, tokens: 98, streak: 6 },
                { name: 'Ananya Kumar', points: 1200, tokens: 89, streak: 10 }
            ];
        }
    }

    // === UTILITY FUNCTIONS ===
    addToNotebook(type, content, response) {
        const entry = {
            id: Date.now(), type, content, response,
            timestamp: new Date().toISOString()
        };
        this.notebook.unshift(entry);
        this.updateNotebook();
        this.saveUserData();
    }

    updateNotebook() {
        const container = document.getElementById('notebook-content');
        if (this.notebook.length === 0) {
            container.innerHTML = '<div class="notebook-placeholder">Your Q&A history will appear here...</div>';
            return;
        }

        container.innerHTML = this.notebook.slice(0, 5).map(entry => {
            const date = new Date(entry.timestamp).toLocaleString();
            return `
                <div class="notebook-entry">
                    <div class="notebook-entry-header">
                        <strong>${entry.type.charAt(0).toUpperCase() + entry.type.slice(1)}</strong>
                        <div class="notebook-entry-time">${date}</div>
                    </div>
                    <div><strong>Input:</strong> ${entry.content.substring(0, 100)}...</div>
                    <div><strong>Response:</strong> ${(entry.response.explanation || entry.response.feedback || 'Analysis completed').substring(0, 100)}...</div>
                </div>
            `;
        }).join('');
    }

    handleOfflineQuestion(question) {
        const response = {
            explanation: 'I\'m currently offline, but your question has been saved! I\'ll provide a detailed response once we\'re back online.',
            exercise: 'While offline, try researching this topic and write down what you learn.',
            followupQuestions: []
        };
        this.displayEnhancedAIResponse(question, response);
        this.addToNotebook('question', question, response);
        this.showToast('Response cached for offline viewing', 'success');
    }

    handleOfflineSubmission(type, content, difficulty) {
        const feedback = {
            feedback: 'Your submission has been saved offline! I\'ll provide detailed analysis once we\'re back online.',
            recommendedReward: { points: 10, tokens: 2, badge: null }
        };
        this.displayEnhancedFeedback(feedback);
        this.updatePoints(10);
        this.updateTokens(2);
        this.userData.submissionsMade += 1;
        this.updateAllUI();
    }

    setupOfflineDetection() {
        window.addEventListener('online', () => {
            this.offlineMode = false;
            this.showToast('Back online! 🌐', 'success');
        });

        window.addEventListener('offline', () => {
            this.offlineMode = true;
            this.showToast('You\'re offline. Responses will be cached. 📱', 'error');
        });
    }

    showModal(modalId) {
        document.getElementById(modalId).style.display = 'flex';
    }

    closeModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    showLoading(show) {
        document.getElementById('loading-overlay').style.display = show ? 'flex' : 'none';
    }

    showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    }

    exportToPDF() {
        const content = this.notebook.map(entry => {
            const date = new Date(entry.timestamp).toLocaleString();
            return `${entry.type.toUpperCase()} - ${date}\nInput: ${entry.content}\nResponse: ${entry.response.explanation || entry.response.feedback}\n\n`;
        }).join('');

        const blob = new Blob([`AI For All - Learning History\n\nStudent: ${this.userData.name}\n\n${content}`], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ai-learning-history-${this.userData.name}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        this.showToast('Learning history exported!', 'success');
    }
}

// Global function for modal closing
window.closeModal = function(modalId) {
    document.getElementById(modalId).style.display = 'none';
};

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    window.aiLearningApp = new AILearningEcosystem();
});
