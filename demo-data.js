// Demo Data for AI For All Platform
// Indian context with realistic clubs, projects, events and hackathons

const DemoData = {
    // Indian AI Clubs and Communities
    clubs: [
        {
            id: 1,
            name: "ML Enthusiasts Bangalore",
            description: "Exploring machine learning applications in real-world Indian contexts. Weekly discussions on AI in fintech, healthcare, and agriculture.",
            focus: ["Machine Learning", "Data Science"],
            members: 1240,
            creator: "Priya Singh",
            createdAt: "2024-01-15T10:00:00Z",
            city: "Bangalore"
        },
        {
            id: 2,
            name: "AI Ethics & Society India",
            description: "Discussing ethical implications of AI in Indian society, governance, and healthcare. Focus on responsible AI development.",
            focus: ["AI Ethics", "Policy"],
            members: 856,
            creator: "Dr. Rahul Mehta",
            createdAt: "2024-02-01T14:00:00Z",
            city: "Delhi"
        },
        {
            id: 3,
            name: "Computer Vision Delhi NCR",
            description: "Working on computer vision projects for Indian agriculture, traffic management, and smart cities.",
            focus: ["Computer Vision", "OpenCV"],
            members: 678,
            creator: "Ankit Sharma",
            createdAt: "2024-02-20T09:00:00Z",
            city: "Delhi"
        },
        {
            id: 4,
            name: "NLP for Indian Languages",
            description: "Building NLP solutions for Hindi, Tamil, Bengali, and other Indian languages. Making AI accessible to all.",
            focus: ["NLP", "Indian Languages"],
            members: 523,
            creator: "Kavya Patel",
            createdAt: "2024-03-05T11:00:00Z",
            city: "Chennai"
        },
        {
            id: 5,
            name: "Robotics & IoT Mumbai",
            description: "Creating smart city solutions with robotics and IoT for Mumbai's urban challenges.",
            focus: ["Robotics", "IoT"],
            members: 434,
            creator: "Arjun Desai",
            createdAt: "2024-03-15T16:00:00Z",
            city: "Mumbai"
        },
        {
            id: 6,
            name: "AI in Healthcare Hyderabad",
            description: "Leveraging AI for healthcare innovations in India. Working on diagnostic tools and telemedicine solutions.",
            focus: ["Healthcare AI", "Medical Tech"],
            members: 389,
            creator: "Dr. Sneha Reddy",
            createdAt: "2024-04-01T12:00:00Z",
            city: "Hyderabad"
        }
    ],

    // Collaborative Projects
    projects: [
        {
            id: 1,
            title: "Smart Agriculture AI Assistant",
            description: "Building an AI-powered assistant for Indian farmers to predict crop yields, detect diseases, and optimize irrigation using satellite data and weather patterns.",
            skills: ["Python", "Computer Vision", "IoT", "TensorFlow"],
            teamSize: 5,
            creator: "Ravi Kumar",
            createdAt: "2024-09-01T10:00:00Z",
            applicants: ["Priya", "Ankit", "Meera"],
            status: "Active",
            difficulty: "Intermediate"
        },
        {
            id: 2,
            title: "Indian Language Voice Assistant",
            description: "Creating a multilingual voice assistant that understands and responds in Hindi, Tamil, Telugu, and Bengali with cultural context awareness.",
            skills: ["NLP", "Speech Recognition", "Python", "Neural Networks"],
            teamSize: 4,
            creator: "Deepika Iyer",
            createdAt: "2024-09-15T14:00:00Z",
            applicants: ["Rohit", "Kavya"],
            status: "Active",
            difficulty: "Advanced"
        },
        {
            id: 3,
            title: "Traffic Optimization System",
            description: "AI system to optimize traffic flow in Indian cities using real-time data from cameras and sensors. Focus on reducing congestion in Bangalore.",
            skills: ["Computer Vision", "Machine Learning", "Python", "OpenCV"],
            teamSize: 6,
            creator: "Suresh Patel",
            createdAt: "2024-10-01T09:00:00Z",
            applicants: ["Anita", "Vijay", "Pooja", "Karan"],
            status: "Active",
            difficulty: "Advanced"
        },
        {
            id: 4,
            title: "Mental Health Chatbot",
            description: "Developing a culturally sensitive AI chatbot for mental health support in India, with awareness of Indian social contexts and languages.",
            skills: ["NLP", "Psychology", "Python", "Chatbot Development"],
            teamSize: 3,
            creator: "Dr. Priya Sharma",
            createdAt: "2024-10-10T11:00:00Z",
            applicants: ["Neha", "Ramesh"],
            status: "Active",
            difficulty: "Intermediate"
        },
        {
            id: 5,
            title: "Fintech Fraud Detection",
            description: "Building an AI system to detect fraudulent transactions in Indian digital payment systems like UPI, with real-time analysis capabilities.",
            skills: ["Machine Learning", "Python", "Data Analysis", "Security"],
            teamSize: 4,
            creator: "Aditya Jain",
            createdAt: "2024-10-05T15:00:00Z",
            applicants: ["Shreya", "Manish", "Tanya"],
            status: "Active",
            difficulty: "Advanced"
        }
    ],

    // Events and Meetups (Indian Context)
    events: [
        {
            id: 1,
            title: "AI in Indian Agriculture Workshop",
            type: "workshop",
            location: "Indian Institute of Science",
            city: "Bangalore",
            date: "2024-11-15T14:00:00Z",
            description: "Learn how AI is transforming Indian agriculture. Hands-on session with drone technology and crop prediction models.",
            organizer: "AgriTech India",
            attendees: 85,
            maxAttendees: 100,
            tags: ["Agriculture", "Computer Vision", "IoT"]
        },
        {
            id: 2,
            title: "Smartathon 2024 - AI for Good",
            type: "hackathon",
            location: "NSRCEL, IIM Bangalore",
            city: "Bangalore",
            date: "2024-11-20T09:00:00Z",
            description: "48-hour hackathon focusing on AI solutions for Indian social challenges. Win prizes worth ₹5 lakhs and mentorship opportunities!",
            organizer: "TechForIndia",
            attendees: 245,
            maxAttendees: 300,
            tags: ["Hackathon", "Social Impact", "AI"],
            prizes: ["₹2L First Prize", "₹1L Second Prize", "₹50K Third Prize"]
        },
        {
            id: 3,
            title: "Mumbai AI Coffee Meetup",
            type: "coffee-meetup",
            location: "Cafe Mocha, Bandra",
            city: "Mumbai",
            date: "2024-11-12T16:00:00Z",
            description: "Casual meetup to discuss latest trends in AI. Network with fellow AI enthusiasts over coffee and snacks.",
            organizer: "Mumbai AI Community",
            attendees: 28,
            maxAttendees: 35,
            tags: ["Networking", "Discussion"]
        },
        {
            id: 4,
            title: "Deep Learning Masterclass",
            type: "workshop",
            location: "IIT Delhi",
            city: "Delhi",
            date: "2024-11-25T10:00:00Z",
            description: "Advanced deep learning workshop by industry experts. Cover CNNs, RNNs, and Transformers with practical implementations.",
            organizer: "AI Delhi",
            attendees: 156,
            maxAttendees: 200,
            tags: ["Deep Learning", "Neural Networks", "Hands-on"]
        },
        {
            id: 5,
            title: "Women in AI India Conference",
            type: "conference",
            location: "Hyderabad International Convention Centre",
            city: "Hyderabad",
            date: "2024-12-05T09:00:00Z",
            description: "Celebrating women leaders in AI across India. Inspiring talks, panel discussions, and networking opportunities.",
            organizer: "Women in AI India",
            attendees: 423,
            maxAttendees: 500,
            tags: ["Women in Tech", "Leadership", "Networking"]
        },
        {
            id: 6,
            title: "AI Ethics Symposium",
            type: "tech-talk",
            location: "Indian Statistical Institute",
            city: "Kolkata",
            date: "2024-11-30T14:00:00Z",
            description: "Discussing ethical implications of AI in Indian context. Focus on privacy, bias, and responsible AI development.",
            organizer: "Ethics in AI Foundation",
            attendees: 67,
            maxAttendees: 80,
            tags: ["Ethics", "Policy", "Discussion"]
        },
        {
            id: 7,
            title: "Chennai AI Study Group",
            type: "study-group",
            location: "Anna University",
            city: "Chennai",
            date: "2024-11-18T18:00:00Z",
            description: "Weekly study group focusing on research papers in AI. This week: Attention mechanisms and Transformers.",
            organizer: "Chennai AI Research",
            attendees: 34,
            maxAttendees: 40,
            tags: ["Research", "Papers", "Study"]
        },
        {
            id: 8,
            title: "Pune Robotics Showcase",
            type: "workshop",
            location: "College of Engineering Pune",
            city: "Pune",
            date: "2024-12-08T11:00:00Z",
            description: "Showcase of latest robotics projects by students and professionals. Interactive demos and hands-on sessions.",
            organizer: "Pune Robotics Club",
            attendees: 92,
            maxAttendees: 120,
            tags: ["Robotics", "Demo", "Interactive"]
        }
    ],

    // Leaderboard with Indian names and realistic scores
    leaderboard: [
        { name: 'Priya Singh', points: 2340, tokens: 156, streak: 12, city: 'Bangalore', badges: ['ML Expert', 'Top Contributor'] },
        { name: 'Arjun Patel', points: 2180, tokens: 145, streak: 8, city: 'Mumbai', badges: ['Code Warrior', 'Project Lead'] },
        { name: 'Kavya Sharma', points: 1950, tokens: 132, streak: 15, city: 'Delhi', badges: ['NLP Specialist', 'Community Builder'] },
        { name: 'Rohit Mehta', points: 1820, tokens: 124, streak: 6, city: 'Hyderabad', badges: ['AI Researcher', 'Mentor'] },
        { name: 'Ananya Kumar', points: 1650, tokens: 118, streak: 10, city: 'Chennai', badges: ['Rising Star', 'Collaborator'] },
        { name: 'Vikram Singh', points: 1420, tokens: 98, streak: 7, city: 'Pune', badges: ['Tech Enthusiast'] },
        { name: 'Sneha Reddy', points: 1320, tokens: 89, streak: 9, city: 'Bangalore', badges: ['Healthcare AI'] },
        { name: 'Karan Joshi', points: 1180, tokens: 82, streak: 5, city: 'Jaipur', badges: ['Innovator'] },
        { name: 'Meera Patel', points: 1050, tokens: 76, streak: 11, city: 'Ahmedabad', badges: ['Problem Solver'] },
        { name: 'Raj Kumar', points: 980, tokens: 71, streak: 4, city: 'Kolkata', badges: ['Beginner Champion'] }
    ],

    // Certificate templates and rewards
    certificates: [
        {
            id: 'ai-fundamentals',
            title: 'AI Fundamentals Mastery',
            description: 'Comprehensive understanding of AI basics',
            requirement: 'Complete 20 questions and 5 submissions',
            reward: 'Certificate + ₹500 course voucher'
        },
        {
            id: 'ml-practitioner',
            title: 'Machine Learning Practitioner',
            description: 'Practical ML implementation skills',
            requirement: 'Complete 10 ML projects with score > 8',
            reward: 'Certificate + AWS credits worth ₹2000'
        },
        {
            id: 'community-leader',
            title: 'AI Community Leader',
            description: 'Active community participation and leadership',
            requirement: 'Create 3 projects, join 5 events, mentor 2 people',
            reward: 'Certificate + Free AI conference pass'
        }
    ],

    // Indian hackathons and competitions
    competitions: [
        {
            id: 'smartathon-2024',
            name: 'Smartathon 2024',
            description: 'India\'s largest AI hackathon for social good',
            startDate: '2024-11-20T09:00:00Z',
            endDate: '2024-11-22T18:00:00Z',
            location: 'Bangalore',
            prizes: ['₹2L + Mentorship', '₹1L + Internship', '₹50K + Goodies'],
            participants: 1200,
            organizer: 'TechForIndia Foundation'
        },
        {
            id: 'ai-for-agriculture',
            name: 'AI for Agriculture Challenge',
            description: 'Solve real farming problems using AI',
            startDate: '2024-12-01T10:00:00Z',
            endDate: '2024-12-15T23:59:00Z',
            location: 'Virtual + On-ground in Punjab',
            prizes: ['₹1.5L + Farmer Connect Program', '₹75K + Agri-tech Mentorship'],
            participants: 450,
            organizer: 'Indian Council of Agricultural Research'
        }
    ],

    // Sample rewards and coupons
    rewards: [
        {
            type: 'coupon',
            title: '50% Off on Coursera AI Course',
            description: 'Valid for any AI/ML specialization course',
            code: 'AI4ALL50',
            value: '₹2500',
            requirement: 'Top 3 in monthly leaderboard'
        },
        {
            type: 'voucher',
            title: 'AWS Credits',
            description: '₹3000 worth AWS credits for cloud computing',
            code: 'AWSAI3K',
            value: '₹3000',
            requirement: 'Complete advanced AI project'
        },
        {
            type: 'pass',
            title: 'Free Conference Entry',
            description: 'Access to any AI conference in India',
            value: '₹5000',
            requirement: 'Organize successful community event'
        }
    ],

    // Indian AI companies and opportunities
    opportunities: [
        {
            type: 'internship',
            company: 'Flipkart',
            role: 'AI/ML Intern',
            location: 'Bangalore',
            description: 'Work on recommendation systems and search algorithms',
            requirements: ['Python', 'Machine Learning', 'Statistics'],
            application: 'Apply through campus recruitment'
        },
        {
            type: 'job',
            company: 'Ola',
            role: 'Computer Vision Engineer',
            location: 'Bangalore',
            description: 'Develop computer vision solutions for autonomous vehicles',
            requirements: ['Computer Vision', 'Deep Learning', 'OpenCV'],
            experience: '2-4 years'
        },
        {
            type: 'internship',
            company: 'Paytm',
            role: 'Data Science Intern',
            location: 'Noida',
            description: 'Fraud detection and risk assessment using ML',
            requirements: ['Python', 'SQL', 'Machine Learning'],
            application: 'Online application portal'
        }
    ]
};

// Helper functions to get demo data
const getDemoClubs = () => DemoData.clubs;
const getDemoProjects = () => DemoData.projects;
const getDemoEvents = () => DemoData.events;
const getDemoLeaderboard = () => DemoData.leaderboard;
const getDemoCertificates = () => DemoData.certificates;
const getDemoRewards = () => DemoData.rewards;

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DemoData;
} else {
    window.DemoData = DemoData;
}
