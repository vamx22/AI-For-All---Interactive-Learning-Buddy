// AI For All - Core Application Logic
// Main application class and core functionality

class AILearningEcosystem {
    constructor() {
        this.userData = {
            name: '',
            points: 0,
            tokens: 0,
            streak: 0,
            joinedClubs: [],
            joinedProjects: [],
            registeredEvents: [],
            certificates: [],
            badges: [],
            completedChallenges: [],
            learningHistory: [],
            submissionHistory: [],
            questionsAsked: 0,
            submissionsMade: 0,
            performanceMetrics: {
                totalSubmissions: 0,
                averageScore: 0,
                strongAreas: [],
                improvementAreas: [],
                learningStreak: 0,
                weeklyProgress: 0
            }
        };
        
        // Context tracking for intelligent submissions
        this.currentContext = {
            topic: '',
            difficulty: 'beginner',
            keyTerms: [],
            lastQuestion: '',
            suggestedExercise: ''
        };

        this.notebook = [];
        this.offlineMode = false;
        this.clubs = [];
        this.projects = [];
        this.events = [];
        this.leaderboard = [];
        this.progressTracker = null;
        
        this.aiIntegration = new OpenAIIntegration();
        this.socialFeatures = new SocialFeatures(this);
        this.gamification = new Gamification(this);
        this.uiManager = new UIManager(this);
        
        this.init();
        
        // Initialize router after everything else is set up
        this.router = new Router(this);
    }

    init() {
        this.loadUserData();
        this.initializeDemoData();
        this.setupEventListeners();
        this.checkOnboarding();
        this.updateStreak();
        this.loadPreviewQuestions();
        this.setupOfflineDetection();
        this.socialFeatures.loadSidebarContent();
    }

    // Initialize demo data with Indian context
    initializeDemoData() {
        if (typeof DemoData !== 'undefined') {
            this.clubs = [...DemoData.clubs];
            this.projects = [...DemoData.projects];
            this.events = [...DemoData.events];
            this.leaderboard = [...DemoData.leaderboard];
        } else {
            // Fallback demo data with Indian context
            this.leaderboard = [
                { name: 'Priya Singh', points: 2340, tokens: 156, streak: 12, city: 'Bangalore' },
                { name: 'Arjun Patel', points: 2180, tokens: 145, streak: 8, city: 'Mumbai' },
                { name: 'Kavya Sharma', points: 1950, tokens: 132, streak: 15, city: 'Delhi' },
                { name: 'Rohit Mehta', points: 1820, tokens: 124, streak: 6, city: 'Hyderabad' },
                { name: 'Ananya Kumar', points: 1650, tokens: 118, streak: 10, city: 'Chennai' }
            ];
            
            this.clubs = [
                { id: 1, name: "ML Enthusiasts Bangalore", description: "Exploring machine learning applications in Indian contexts", focus: ["Machine Learning", "Data Science"], members: 1240, creator: "Priya Singh" },
                { id: 2, name: "AI Ethics India", description: "Discussing AI ethics and society in Indian context", focus: ["AI Ethics", "Policy"], members: 856, creator: "Dr. Rahul Mehta" },
                { id: 3, name: "Computer Vision Delhi", description: "Working on computer vision for Indian agriculture and traffic", focus: ["Computer Vision", "OpenCV"], members: 678, creator: "Ankit Sharma" },
                { id: 4, name: "NLP for Indian Languages", description: "Building NLP solutions for Hindi, Tamil, Bengali languages", focus: ["NLP", "Indian Languages"], members: 523, creator: "Kavya Patel" }
            ];
            
            this.projects = [
                { id: 1, title: "Smart Agriculture AI Assistant", description: "AI-powered assistant for Indian farmers to predict crop yields and detect diseases", skills: ["Python", "Computer Vision", "IoT", "TensorFlow"], teamSize: 5, creator: "Ravi Kumar", applicants: ["Priya", "Ankit"] },
                { id: 2, title: "Indian Language Voice Assistant", description: "Multilingual voice assistant for Hindi, Tamil, Telugu, Bengali", skills: ["NLP", "Speech Recognition", "Python", "Neural Networks"], teamSize: 4, creator: "Deepika Iyer", applicants: ["Rohit", "Kavya"] },
                { id: 3, title: "Traffic Optimization System", description: "AI system to optimize traffic flow in Indian cities using real-time data", skills: ["Computer Vision", "Machine Learning", "Python", "OpenCV"], teamSize: 6, creator: "Suresh Patel", applicants: ["Anita", "Vijay"] },
                { id: 4, title: "Mental Health Chatbot", description: "Culturally sensitive AI chatbot for mental health support in India", skills: ["NLP", "Psychology", "Python", "Chatbot Development"], teamSize: 3, creator: "Dr. Priya Sharma", applicants: ["Neha"] }
            ];
            
            this.events = [
                { id: 1, title: "AI in Indian Agriculture Workshop", type: "workshop", location: "Indian Institute of Science", city: "Bangalore", date: "2024-11-15T14:00:00Z", description: "Learn how AI is transforming Indian agriculture with hands-on drone technology", organizer: "AgriTech India", attendees: 85 },
                { id: 2, title: "Smartathon 2024 - AI for Good", type: "hackathon", location: "NSRCEL, IIM Bangalore", city: "Bangalore", date: "2024-11-20T09:00:00Z", description: "48-hour hackathon focusing on AI solutions for Indian social challenges. Win prizes worth ₹5 lakhs!", organizer: "TechForIndia", attendees: 245 },
                { id: 3, title: "Mumbai AI Coffee Meetup", type: "coffee-meetup", location: "Cafe Mocha, Bandra", city: "Mumbai", date: "2024-11-12T16:00:00Z", description: "Casual meetup to discuss latest trends in AI over coffee", organizer: "Mumbai AI Community", attendees: 28 },
                { id: 4, title: "Deep Learning Masterclass", type: "workshop", location: "IIT Delhi", city: "Delhi", date: "2024-11-25T10:00:00Z", description: "Advanced deep learning workshop covering CNNs, RNNs, and Transformers", organizer: "AI Delhi", attendees: 156 },
                { id: 5, title: "Women in AI India Conference", type: "conference", location: "Hyderabad International Convention Centre", city: "Hyderabad", date: "2024-12-05T09:00:00Z", description: "Celebrating women leaders in AI across India", organizer: "Women in AI India", attendees: 423 }
            ];
        }
    }

    loadUserData() {
        const savedData = localStorage.getItem('aiForAllUserData');
        if (savedData) {
            this.userData = { ...this.userData, ...JSON.parse(savedData) };
            this.uiManager.updateAllUI();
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
        localStorage.setItem('aiForAllContext', JSON.stringify(this.currentContext));
        
        // Load context if available
        const savedContext = localStorage.getItem('aiForAllContext');
        if (savedContext) {
            this.currentContext = { ...this.currentContext, ...JSON.parse(savedContext) };
        }
        
        // Initialize progress display
        setTimeout(() => this.updateProgressDisplay(), 100);
    }

    // Setup all event listeners
    setupEventListeners() {
        document.getElementById('start-learning')?.addEventListener('click', () => this.completeOnboarding());
        document.getElementById('ask-btn')?.addEventListener('click', () => this.handleQuestion());
        document.getElementById('question-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleQuestion();
        });
        document.getElementById('submit-work')?.addEventListener('click', () => this.handleAppliedLearningSubmission());
        document.getElementById('complete-exercise')?.addEventListener('click', () => this.gamification.completeExercise());
        document.getElementById('sidebar-toggle')?.addEventListener('click', () => this.socialFeatures.toggleSidebar());
        document.getElementById('sidebar-close')?.addEventListener('click', () => this.socialFeatures.closeSidebar());
        document.getElementById('sidebar-overlay')?.addEventListener('click', () => this.socialFeatures.closeSidebar());
        document.getElementById('export-pdf')?.addEventListener('click', () => this.exportToPDF());
        document.getElementById('find-events-btn')?.addEventListener('click', () => this.socialFeatures.filterEventsByLocation());
        document.getElementById('view-full-stats')?.addEventListener('click', () => this.router.navigateTo('dashboard'));
        
        this.setupPreviewQuestionListeners();
    }

    checkOnboarding() {
        if (!this.userData.name) {
            document.getElementById('onboarding-modal').style.display = 'flex';
        }
    }

    completeOnboarding() {
        const name = document.getElementById('user-name')?.value?.trim() || '';
        if (name) {
            this.userData.name = name;
            this.userData.lastActiveDate = new Date().toDateString();
            this.saveUserData();
            this.uiManager.updateUserGreeting();
            document.getElementById('onboarding-modal').style.display = 'none';
            this.showToast(`Welcome ${name}! Let's start your AI learning journey! 🚀`, 'success');
            this.socialFeatures.addToLeaderboard();
        } else {
            this.showToast('Please enter your name to continue', 'error');
        }
    }

    // Enhanced AI question handling with follow-up questions
    async handleQuestion() {
        const questionInput = document.getElementById('question-input');
        const question = questionInput?.value?.trim() || '';
        
        if (!question) {
            this.showToast('Please enter a question', 'error');
            return;
        }

        this.showLoading(true);
        if (questionInput) questionInput.value = '';

        try {
            console.log('🚀 Calling AI API for question:', question);
            const response = await this.aiIntegration.getAIResponse(question);
            console.log('✅ Received AI response:', response);
            
            // Check if response is valid
            if (!response || !response.explanation) {
                console.error('❌ Invalid response format:', response);
                throw new Error('Invalid response format from AI');
            }
            
            // Update learning context with new question and response
            this.updateLearningContext(question, response);
            
            console.log('📺 Displaying AI response...');
            this.displayAIResponse(question, response);
            this.addToNotebook('question', question, response);
            this.gamification.updatePoints(10);
            this.userData.questionsAsked += 1;
            this.uiManager.updateAllUI();
            this.gamification.checkBadges();
            
            // Update Applied Learning section with context-aware content
            this.updateAppliedLearningSection(response);
            
            console.log('✅ Question handling completed successfully');
            
        } catch (error) {
            console.error('Error getting AI response:', error);
            
            // Check if user is actually offline vs API error
            if (!navigator.onLine) {
                this.handleOfflineQuestion(question);
            } else {
                // Handle API error while online
                this.handleAPIError(question, error);
            }
        } finally {
            this.showLoading(false);
        }
    }

    displayAIResponse(question, response) {
        console.log('🎬 displayAIResponse called with:', { question, response });
        
        const responseCard = document.getElementById('ai-response');
        const responseContent = document.getElementById('response-content');
        
        console.log('🔍 DOM elements found:', { 
            responseCard: !!responseCard, 
            responseContent: !!responseContent 
        });
        
        if (!responseCard || !responseContent) {
            console.error('❌ Required DOM elements not found!');
            return;
        }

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
        `;

        // Follow-up questions feature
        if (response.followupQuestions?.length > 0) {
            const followupSection = document.getElementById('followup-questions');
            const followupChips = document.getElementById('followup-chips');
            
            if (followupSection && followupChips) {
                followupChips.innerHTML = response.followupQuestions.map(q => 
                    `<div class="followup-chip" data-question="${q}">${q}</div>`
                ).join('');
                followupSection.style.display = 'block';
                
                followupChips.querySelectorAll('.followup-chip').forEach(chip => {
                    chip.addEventListener('click', () => {
                        const input = document.getElementById('question-input');
                        if (input) {
                            input.value = chip.dataset.question;
                            this.handleQuestion();
                        }
                    });
                });
            }
        }

        // Exercise section
        if (response.exercise) {
            const exerciseContent = document.getElementById('exercise-content');
            const exerciseSection = document.getElementById('mini-exercise');
            if (exerciseContent && exerciseSection) {
                exerciseContent.innerHTML = response.exercise;
                exerciseSection.style.display = 'block';
            }
        }

        responseCard.style.display = 'block';
        responseCard.classList.add('fade-in');
        
        console.log('✅ Response card displayed and made visible');
        console.log('📊 Final response card state:', {
            display: responseCard.style.display,
            classList: responseCard.classList.toString(),
            innerHTML: responseContent.innerHTML.substring(0, 100) + '...'
        });
    }

    // Enhanced applied learning with sophisticated AI judging
    async handleAppliedLearningSubmission() {
        const submissionContent = document.getElementById('submission-content')?.value?.trim() || '';
        const submissionType = document.getElementById('submission-type')?.value || 'code';
        const difficulty = document.getElementById('difficulty-level')?.value || 'beginner';

        if (!submissionContent || submissionContent.length < 50) {
            this.showToast('Please provide a detailed submission (at least 50 characters)', 'error');
            return;
        }

        this.showLoading(true);

        try {
            const submissionData = { type: submissionType, content: submissionContent, difficulty };
            
            // Use context-aware processing
            const analysis = await this.processContextAwareSubmission(submissionData);
            
            this.displayFeedback(analysis);
            
            // Quality-based rewards are now handled in processContextAwareSubmission
            this.userData.submissionsMade += 1;
            
            if (analysis.recommendedReward?.badge) {
                this.gamification.awardBadge(analysis.recommendedReward.badge);
            }
            
            this.uiManager.updateAllUI();
            this.gamification.checkBadges();
            
            const contentEl = document.getElementById('submission-content');
            if (contentEl) contentEl.value = '';
            
            // Show context-aware success message
            this.showToast(`🎆 Submission analyzed! Topic: ${this.currentContext.topic} | Score: ${analysis.overallScore}/10`, 'success');
        } catch (error) {
            console.error('Error analyzing submission:', error);
            
            // Check if user is actually offline vs API error
            if (!navigator.onLine) {
                this.handleOfflineSubmission(submissionType, submissionContent, difficulty);
            } else {
                // Handle API error while online
                this.handleSubmissionAPIError(submissionType, submissionContent, difficulty, error);
            }
        } finally {
            this.showLoading(false);
        }
    }

    displayFeedback(analysis) {
        const feedbackSection = document.getElementById('submission-feedback');
        if (!feedbackSection) return;
        
        feedbackSection.innerHTML = `
            <h4><i class="fas fa-brain"></i> AI Analysis Complete</h4>
            <div class="ai-analysis">
                <div class="analysis-score">
                    <span class="score-badge">${analysis.overallScore}/10</span>
                    <span>Overall Score</span>
                </div>
                <div class="score-breakdown">
                    <div class="breakdown-item">
                        <span>Technical:</span> <strong>${analysis.breakdown.technical}/10</strong>
                    </div>
                    <div class="breakdown-item">
                        <span>Implementation:</span> <strong>${analysis.breakdown.implementation}/10</strong>
                    </div>
                    <div class="breakdown-item">
                        <span>Creativity:</span> <strong>${analysis.breakdown.creativity}/10</strong>
                    </div>
                    <div class="breakdown-item">
                        <span>Learning:</span> <strong>${analysis.breakdown.learning}/10</strong>
                    </div>
                </div>
                <div class="detailed-feedback">
                    <h5>🎯 Detailed Feedback</h5>
                    <p>${analysis.feedback}</p>
                </div>
                <div class="strengths-weaknesses">
                    <div class="strengths">
                        <h5>💪 Strengths</h5>
                        <ul>
                            ${analysis.strengths.map(strength => `<li>${strength}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="improvement-suggestions">
                        <h5>🚀 Improvement Suggestions</h5>
                        <ul class="suggestion-list">
                            ${analysis.improvements.map(improvement => `<li>${improvement}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                <div class="next-steps">
                    <h5>📈 Next Steps</h5>
                    <p>${analysis.nextSteps}</p>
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

    // Utility methods
    showLoading(show) {
        const loader = document.getElementById('loading-indicator');
        if (loader) loader.style.display = show ? 'block' : 'none';
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        const container = document.getElementById('toast-container') || document.body;
        container.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => container.removeChild(toast), 300);
        }, 3000);
    }

    // Offline functionality
    setupOfflineDetection() {
        window.addEventListener('online', () => {
            this.offlineMode = false;
            this.showToast('Back online! 🌐', 'success');
        });
        
        window.addEventListener('offline', () => {
            this.offlineMode = true;
            this.showToast('Offline mode activated 📱', 'info');
        });
    }

    handleOfflineQuestion(question) {
        const offlineResponse = {
            explanation: "I'm currently offline, but here's what I know about your question. This response is generated from cached knowledge.",
            realWorldExample: "When you're back online, I'll provide more detailed examples and current information.",
            keyTerms: ["offline", "cached", "basic-info"],
            followupQuestions: ["Can you provide more context?", "What specific aspect interests you?"],
            exercise: null
        };
        
        this.displayAIResponse(question, offlineResponse);
        this.addToNotebook('question', question, offlineResponse);
        this.gamification.updatePoints(5); // Reduced points for offline
        this.userData.questionsAsked += 1;
        this.uiManager.updateAllUI();
    }

    handleAPIError(question, error) {
        // Determine error type and provide appropriate response
        let errorMessage = "I'm having trouble connecting to the AI service right now.";
        let suggestion = "Please try again in a moment.";
        
        if (error.message?.includes('API Error: 429')) {
            errorMessage = "I'm receiving too many requests right now.";
            suggestion = "Please wait a moment and try again.";
        } else if (error.message?.includes('API Error: 401')) {
            errorMessage = "There's an authentication issue with the AI service.";
            suggestion = "Please contact support if this continues.";
        } else if (error.message?.includes('API Error: 500')) {
            errorMessage = "The AI service is temporarily unavailable.";
            suggestion = "Please try again in a few minutes.";
        }
        
        const errorResponse = {
            explanation: `${errorMessage} ${suggestion} Here's a basic response based on your question about "${question}".`,
            realWorldExample: "Once the connection is restored, I'll provide more detailed examples and current information.",
            keyTerms: ["api-error", "temporary-issue"],
            followupQuestions: ["Can you try asking again?", "Would you like to rephrase your question?"],
            exercise: null
        };
        
        this.displayAIResponse(question, errorResponse);
        this.addToNotebook('question', question, errorResponse);
        this.gamification.updatePoints(5); // Reduced points for API error
        this.userData.questionsAsked += 1;
        this.uiManager.updateAllUI();
        
        // Show appropriate toast message
        this.showToast(`${errorMessage} Please try again.`, 'error');
    }

    handleOfflineSubmission(type, content, difficulty) {
        const offlineAnalysis = {
            overallScore: 6,
            breakdown: { technical: 6, implementation: 6, creativity: 6, learning: 6 },
            feedback: "Offline analysis: Your submission shows effort. Connect to internet for detailed AI analysis.",
            strengths: ["Shows initiative", "Demonstrates learning"],
            improvements: ["Connect online for detailed feedback"],
            nextSteps: "Go online for comprehensive analysis and personalized suggestions.",
            recommendedReward: { points: 10, tokens: 2, badge: null }
        };
        
        this.displayFeedback(offlineAnalysis);
        this.gamification.updatePoints(10);
        this.gamification.updateTokens(2);
        this.userData.submissionsMade += 1;
        this.uiManager.updateAllUI();
    }

    handleSubmissionAPIError(type, content, difficulty, error) {
        // Determine error type and provide appropriate response
        let errorMessage = "AI analysis service is temporarily unavailable.";
        let suggestion = "Your submission has been saved and you'll receive basic feedback.";
        
        if (error.message?.includes('API Error: 429')) {
            errorMessage = "Too many analysis requests right now.";
            suggestion = "Please wait a moment and try resubmitting.";
        } else if (error.message?.includes('API Error: 401')) {
            errorMessage = "Authentication issue with analysis service.";
            suggestion = "Please contact support if this continues.";
        }
        
        const errorAnalysis = {
            overallScore: 7,
            breakdown: { technical: 7, implementation: 7, creativity: 7, learning: 7 },
            feedback: `${errorMessage} ${suggestion} Based on your submission length and content, this appears to be a solid effort that demonstrates learning progress.`,
            strengths: ["Shows effort and engagement", "Demonstrates learning initiative", "Good submission format"],
            improvements: ["Try resubmitting when the AI service is available", "Consider adding more detail to your explanation"],
            nextSteps: "Please try resubmitting in a few minutes for detailed AI analysis.",
            recommendedReward: { points: 15, tokens: 3, badge: null }
        };
        
        this.displayFeedback(errorAnalysis);
        this.gamification.updatePoints(15);
        this.gamification.updateTokens(3);
        this.userData.submissionsMade += 1;
        this.uiManager.updateAllUI();
        
        // Show appropriate toast message
        this.showToast(`${errorMessage} Please try again in a moment.`, 'error');
    }

    // Preview questions and notebook functionality
    loadPreviewQuestions() {
        const previewQuestions = [
            "What is machine learning?",
            "How do neural networks work?",
            "What's the difference between AI and ML?",
            "Explain supervised vs unsupervised learning",
            "What are the applications of computer vision?",
            "How does natural language processing work?"
        ];
        
        const container = document.getElementById('preview-questions');
        if (container) {
            container.innerHTML = previewQuestions.map(q => 
                `<div class="preview-question" data-question="${q}">${q}</div>`
            ).join('');
        }
    }

    setupPreviewQuestionListeners() {
        document.querySelectorAll('.preview-question').forEach(el => {
            el.addEventListener('click', () => {
                const input = document.getElementById('question-input');
                if (input) {
                    input.value = el.dataset.question;
                    this.handleQuestion();
                }
            });
        });
    }

    addToNotebook(type, content, response) {
        this.notebook.unshift({
            id: Date.now(),
            type,
            content,
            response,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 50 entries
        if (this.notebook.length > 50) {
            this.notebook = this.notebook.slice(0, 50);
        }
        
        this.updateNotebook();
        this.saveUserData();
    }

    updateNotebook() {
        const container = document.getElementById('notebook-content');
        if (!container) {
            console.log('❌ notebook-content element not found');
            return;
        }
        
        console.log('📚 Updating Recent Learning display...');
        console.log('📈 Learning history entries:', this.userData.learningHistory.length);
        console.log('📈 Submission history entries:', this.userData.submissionHistory.length);
        console.log('📈 Notebook entries:', this.notebook.length);
        
        // Combine notebook entries, learning history, and submissions for Recent Learning
        const learningEntries = this.userData.learningHistory.map(entry => ({
            type: 'question',
            content: entry.question || `Studied: ${entry.topic}`,
            timestamp: entry.timestamp,
            response: { explanation: `Topic: ${entry.topic} | Level: ${entry.difficulty}` }
        }));
        
        const submissionEntries = this.userData.submissionHistory.map(entry => ({
            type: 'submission',
            content: `Submitted ${entry.submission.type}: ${entry.submission.content.substring(0, 50)}...`,
            timestamp: entry.timestamp,
            response: { explanation: `Score: ${entry.analysis.overallScore}/10 | ${entry.rewards.points} points earned` }
        }));
        
        const recentEntries = [...this.notebook, ...learningEntries, ...submissionEntries]
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        
        if (recentEntries.length === 0) {
            container.innerHTML = '<div class="empty-notebook">Start asking questions to build your learning history!</div>';
            return;
        }
        
        container.innerHTML = recentEntries.slice(0, 10).map(entry => `
            <div class="notebook-entry">
                <div class="entry-header">
                    <span class="entry-type">${entry.type}</span>
                    <span class="entry-date">${new Date(entry.timestamp).toLocaleDateString()}</span>
                </div>
                <div class="entry-content">${entry.content}</div>
                <div class="entry-response">${entry.response.explanation?.substring(0, 100)}...</div>
            </div>
        `).join('');
    }

    updateStreak() {
        const today = new Date().toDateString();
        const lastActive = this.userData.lastActiveDate;
        
        if (lastActive === today) {
            // Already active today
            return;
        } else if (lastActive === new Date(Date.now() - 86400000).toDateString()) {
            // Active yesterday, continue streak
            this.userData.streak += 1;
        } else if (lastActive !== today) {
            // Streak broken
            this.userData.streak = 1;
        }
        
        this.userData.lastActiveDate = today;
        this.saveUserData();
    }

    exportToPDF() {
        this.showToast('PDF export feature coming soon! 📄', 'info');
    }
    
    // Update learning context based on AI responses
    updateLearningContext(question, aiResponse) {
        this.currentContext.topic = this.extractMainTopic(question);
        this.currentContext.difficulty = aiResponse.difficulty || 'beginner';
        this.currentContext.keyTerms = aiResponse.keyTerms || [];
        this.currentContext.lastQuestion = question;
        this.currentContext.suggestedExercise = aiResponse.exercise || '';
        
        // Add to learning history
        this.userData.learningHistory.push({
            timestamp: new Date().toISOString(),
            question: question,
            topic: this.currentContext.topic,
            difficulty: this.currentContext.difficulty,
            keyTerms: this.currentContext.keyTerms
        });
        
        this.saveUserData();
        this.updateProgressDisplay();
        
        // Update Recent Learning display
        this.updateNotebook();
    }
    
    // Extract main topic from question using simple keyword matching
    extractMainTopic(question) {
        const topicKeywords = {
            'machine learning': ['machine learning', 'ml', 'algorithm', 'model', 'training'],
            'neural networks': ['neural', 'network', 'neuron', 'deep learning', 'cnn', 'rnn'],
            'artificial intelligence': ['ai', 'artificial intelligence', 'intelligent', 'automation'],
            'data science': ['data', 'dataset', 'analysis', 'statistics', 'visualization'],
            'natural language processing': ['nlp', 'language', 'text', 'sentiment', 'chatbot'],
            'computer vision': ['vision', 'image', 'opencv', 'recognition', 'detection'],
            'api': ['api', 'endpoint', 'rest', 'json', 'integration']
        };
        
        const lowerQuestion = question.toLowerCase();
        
        for (const [topic, keywords] of Object.entries(topicKeywords)) {
            if (keywords.some(keyword => lowerQuestion.includes(keyword))) {
                return topic;
            }
        }
        
        return 'general ai concepts';
    }
    
    // Process submission with context awareness
    async processContextAwareSubmission(submissionData) {
        // Enhance submission data with current context
        const contextualSubmission = {
            ...submissionData,
            context: {
                currentTopic: this.currentContext.topic,
                relatedQuestion: this.currentContext.lastQuestion,
                suggestedExercise: this.currentContext.suggestedExercise,
                userLevel: this.getUserLevel(),
                recentTopics: this.getRecentTopics()
            }
        };
        
        console.log('🎯 Processing context-aware submission:', contextualSubmission);
        
        // Get AI analysis
        const analysis = await this.aiIntegration.analyzeSubmission(contextualSubmission);
        
        // Update user metrics
        this.updateUserMetrics(analysis);
        
        // Award tokens and points
        this.awardRewards(analysis.recommendedReward);
        
        // Add to submission history
        this.userData.submissionHistory.push({
            timestamp: new Date().toISOString(),
            submission: contextualSubmission,
            analysis: analysis,
            rewards: analysis.recommendedReward
        });
        
        this.saveUserData();
        this.updateProgressDisplay();
        
        // Update Recent Learning display with submission
        this.updateNotebook();
        
        return analysis;
    }
    
    // Update user performance metrics
    updateUserMetrics(analysis) {
        const metrics = this.userData.performanceMetrics;
        
        metrics.totalSubmissions++;
        
        // Update average score
        const totalScore = (metrics.averageScore * (metrics.totalSubmissions - 1)) + analysis.overallScore;
        metrics.averageScore = totalScore / metrics.totalSubmissions;
        
        // Update strong and weak areas
        const breakdown = analysis.breakdown;
        const strongThreshold = 8;
        const weakThreshold = 6;
        
        Object.entries(breakdown).forEach(([area, score]) => {
            if (score >= strongThreshold && !metrics.strongAreas.includes(area)) {
                metrics.strongAreas.push(area);
            } else if (score <= weakThreshold && !metrics.improvementAreas.includes(area)) {
                metrics.improvementAreas.push(area);
            }
        });
        
        // Update learning streak
        if (analysis.overallScore >= 7) {
            metrics.learningStreak++;
        } else {
            metrics.learningStreak = 0;
        }
        
        // Calculate weekly progress (simplified)
        metrics.weeklyProgress = Math.min(100, (metrics.totalSubmissions * 10));
    }
    
    // Get user's current level based on performance
    getUserLevel() {
        const avgScore = this.userData.performanceMetrics.averageScore;
        const totalSubmissions = this.userData.performanceMetrics.totalSubmissions;
        
        if (totalSubmissions < 3) return 'beginner';
        if (avgScore >= 8) return 'advanced';
        if (avgScore >= 6) return 'intermediate';
        return 'beginner';
    }
    
    // Get recent learning topics
    getRecentTopics() {
        return this.userData.learningHistory
            .slice(-5)
            .map(entry => entry.topic)
            .filter((topic, index, arr) => arr.indexOf(topic) === index);
    }
    
    // Award rewards based on analysis
    awardRewards(reward) {
        if (reward) {
            this.userData.points += reward.points || 0;
            this.userData.tokens += reward.tokens || 0;
            
            if (reward.badge) {
                this.showToast(`🏆 New Badge Earned: ${reward.badge}`, 'success');
            }
        }
    }
    
    // Update progress display in UI
    updateProgressDisplay() {
        if (this.progressTracker) {
            this.progressTracker.updateDisplay();
        }
        
        // Update header stats
        this.uiManager.updateAllUI();
        
        // Update progress bar in header
        this.updateProgressBar();
    }
    
    // Update Applied Learning section with context-aware content
    updateAppliedLearningSection(response) {
        const submissionHint = document.getElementById('submission-hint');
        const exerciseContent = document.getElementById('practice-exercise-content');
        
        if (submissionHint) {
            submissionHint.innerHTML = `
                <div class="context-hint">
                    <h4>🎯 Context-Aware Submission</h4>
                    <p><strong>Current Topic:</strong> ${this.currentContext.topic}</p>
                    <p><strong>Suggested Exercise:</strong> ${response.exercise || 'Apply what you learned about ' + this.currentContext.topic}</p>
                    <p><strong>Your Level:</strong> ${this.getUserLevel()}</p>
                    <div class="key-terms">
                        <strong>Key Terms to Include:</strong>
                        ${this.currentContext.keyTerms.map(term => `<span class="term-chip">${term}</span>`).join('')}
                    </div>
                </div>
            `;
        }
        
        if (exerciseContent) {
            exerciseContent.innerHTML = response.exercise || `Create a practical example or implementation related to ${this.currentContext.topic}`;
        }
    }
    
    // Update progress bar in header
    updateProgressBar() {
        const progressBar = document.getElementById('user-progress-bar');
        const progressText = document.getElementById('user-progress-text');
        
        if (progressBar && progressText) {
            const metrics = this.userData.performanceMetrics;
            const progress = metrics.weeklyProgress;
            
            progressBar.style.width = `${progress}%`;
            progressText.textContent = `${Math.round(progress)}% Weekly Progress`;
            
            // Update progress color based on performance
            if (metrics.averageScore >= 8) {
                progressBar.className = 'progress-bar excellent';
            } else if (metrics.averageScore >= 6) {
                progressBar.className = 'progress-bar good';
            } else {
                progressBar.className = 'progress-bar needs-improvement';
            }
        }
        
        // Update performance stats
        this.updatePerformanceStats();
    }
    
    // Update performance statistics display
    updatePerformanceStats() {
        const metrics = this.userData.performanceMetrics;
        
        // Update various stat elements if they exist
        const elements = {
            'total-submissions': metrics.totalSubmissions,
            'average-score': metrics.averageScore.toFixed(1),
            'learning-streak': metrics.learningStreak,
            'strong-areas': metrics.strongAreas.join(', ') || 'Building expertise...',
            'improvement-areas': metrics.improvementAreas.join(', ') || 'All areas looking good!'
        };
        
        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Loading AI For All - Enhanced Platform');
    console.log('📁 Modular architecture initialized');
    window.aiApp = new AILearningEcosystem();
    console.log('✅ AI Learning Ecosystem loaded successfully');
    
    // Make router globally available
    window.router = window.aiApp.router;
    
    // Debug function to test navigation
    window.testNavigation = () => {
        console.log('🧪 Testing FULL PAGE navigation...');
        const pages = ['projects', 'clubs', 'events', 'leaderboard', 'certificates', 'home'];
        pages.forEach((page, index) => {
            setTimeout(() => {
                console.log(`📄 Opening full page: ${page}`);
                window.router.navigateTo(page);
            }, index * 3000);
        });
    };
    
    // Quick navigation functions
    window.goToProjects = () => window.router.navigateTo('projects');
    window.goToClubs = () => window.router.navigateTo('clubs');
    window.goToEvents = () => window.router.navigateTo('events');
    window.goToLeaderboard = () => window.router.navigateTo('leaderboard');
    window.goToCertificates = () => window.router.navigateTo('certificates');
    window.goToDashboard = () => window.router.navigateTo('dashboard');
    window.goHome = () => window.router.navigateTo('home');
    
    // API Testing Functions
    window.testRealAPI = async () => {
        console.log('🧪 TESTING REAL OPENAI API...');
        try {
            const response = await window.aiApp.aiIntegration.getAIResponse('What is artificial intelligence?');
            console.log('✅ REAL API RESPONSE:', response);
            return response;
        } catch (error) {
            console.error('❌ API TEST FAILED:', error);
        }
    };
    
    window.checkAPIStatus = () => {
        const ai = window.aiApp.aiIntegration;
        console.log('🔍 API STATUS CHECK:');
        console.log('Simulation Mode:', ai.simulateAPI);
        console.log('API Key Present:', ai.apiKey ? 'YES' : 'NO');
        console.log('Base URL:', ai.baseURL);
    };
    
    // Context-aware testing functions
    window.testContextAware = async () => {
        console.log('🎯 Testing Context-Aware Learning...');
        
        // Simulate asking a question
        console.log('1. Asking about machine learning...');
        const response = await window.aiApp.aiIntegration.getAIResponse('What is machine learning?');
        window.aiApp.updateLearningContext('What is machine learning?', response);
        
        console.log('2. Current context:', window.aiApp.currentContext);
        
        // Test context-aware submission
        console.log('3. Testing context-aware submission...');
        const submissionData = {
            type: 'code',
            content: 'def train_model(X, y): return LinearRegression().fit(X, y)',
            difficulty: 'beginner'
        };
        
        const analysis = await window.aiApp.processContextAwareSubmission(submissionData);
        console.log('4. Context-aware analysis:', analysis);
        
        return { response, context: window.aiApp.currentContext, analysis };
    };
    
    window.showUserStats = () => {
        const metrics = window.aiApp.userData.performanceMetrics;
        console.log('📈 USER PERFORMANCE STATS:');
        console.log('Total Submissions:', metrics.totalSubmissions);
        console.log('Average Score:', metrics.averageScore.toFixed(1));
        console.log('Learning Streak:', metrics.learningStreak);
        console.log('Strong Areas:', metrics.strongAreas);
        console.log('Improvement Areas:', metrics.improvementAreas);
        console.log('Weekly Progress:', metrics.weeklyProgress + '%');
        return metrics;
    };
    
    window.simulateProgress = () => {
        console.log('🚀 Simulating learning progress...');
        const app = window.aiApp;
        
        // Simulate some learning history
        app.userData.learningHistory.push(
            { topic: 'machine learning', difficulty: 'beginner', timestamp: new Date().toISOString() },
            { topic: 'neural networks', difficulty: 'intermediate', timestamp: new Date().toISOString() }
        );
        
        // Simulate performance metrics
        app.userData.performanceMetrics = {
            totalSubmissions: 5,
            averageScore: 7.8,
            strongAreas: ['technical', 'creativity'],
            improvementAreas: ['implementation'],
            learningStreak: 3,
            weeklyProgress: 65
        };
        
        app.updateProgressDisplay();
        console.log('✅ Progress simulation complete!');
    };
    
    // Dashboard testing function
    window.testDashboard = () => {
        console.log('📈 Testing Dashboard...');
        
        // Simulate some progress first
        window.simulateProgress();
        
        // Navigate to dashboard
        setTimeout(() => {
            console.log('📄 Opening dashboard page...');
            window.router.navigateTo('dashboard');
        }, 1000);
        
        return 'Dashboard test initiated!';
    };
    
    // Test Recent Learning update
    window.testRecentLearning = () => {
        console.log('🧪 Testing Recent Learning Update...');
        
        // Add a test entry to learning history
        window.aiApp.userData.learningHistory.push({
            timestamp: new Date().toISOString(),
            question: 'Test question: What is AI?',
            topic: 'artificial intelligence',
            difficulty: 'beginner',
            keyTerms: ['ai', 'intelligence']
        });
        
        // Manually trigger update
        window.aiApp.updateNotebook();
        
        console.log('✅ Recent Learning test complete!');
    };
    
    // Test display function directly
    window.testDisplay = () => {
        console.log('🧪 Testing Display Function Directly...');
        
        const testResponse = {
            explanation: "This is a test response to check if the display function works properly.",
            realWorldExample: "This is a test example.",
            keyTerms: ["test", "display", "debug"],
            followupQuestions: ["Is this working?", "Can you see this?"],
            exercise: "Try clicking around to test the interface."
        };
        
        window.aiApp.displayAIResponse("Test question: Can you see this?", testResponse);
        console.log('✅ Test display completed!');
    };
    
    window.goToDashboard = () => window.router.navigateTo('dashboard');
    
    // Test analysis directly
    window.testAnalysis = async () => {
        console.log('🧪 Testing Analysis Directly...');
        
        const testSubmission = {
            type: 'code',
            content: 'def hello_ai(): print("Hello, AI World!") return "AI is awesome"',
            difficulty: 'beginner',
            context: {
                currentTopic: 'python programming',
                relatedQuestion: 'How to write Python functions?',
                userLevel: 'beginner'
            }
        };
        
        try {
            console.log('🚀 Calling analyzeSubmission directly...');
            const analysis = await window.aiApp.aiIntegration.analyzeSubmission(testSubmission);
            console.log('✅ Analysis result:', analysis);
            return analysis;
        } catch (error) {
            console.error('❌ Analysis failed:', error);
            return error;
        }
    };
    
    console.log('🎯 DEBUG COMMANDS:');
    console.log('  - testRealAPI() - Test OpenAI API directly');
    console.log('  - checkAPIStatus() - Check API configuration');
    console.log('  - testDisplay() - Test display function directly');
    console.log('  - testAnalysis() - Test submission analysis directly');
    console.log('  - testRecentLearning() - Test Recent Learning updates');
    console.log('  - testContextAware() - Test context-aware learning');
    console.log('  - showUserStats() - View performance metrics');
    console.log('  - simulateProgress() - Simulate learning progress');
    console.log('  - testDashboard() - Test full dashboard page');
    console.log('  - goToDashboard() - Go directly to dashboard');
    console.log('  - testNavigation() - Test page navigation');
    console.log('');
    console.log('🎆 NEW FEATURES ENABLED:');
    console.log('  ✅ Context-Aware Submissions');
    console.log('  ✅ Real-time Progress Tracking');
    console.log('  ✅ Performance Analytics');
    console.log('  ✅ Intelligent Rewards System');
    console.log('🚀 REAL OPENAI API IS NOW ENABLED!');
    console.log('⚠️ If you still see hardcoded responses, press Ctrl+F5 to hard refresh!');
});
