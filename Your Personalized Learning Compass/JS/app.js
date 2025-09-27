// Application Data
const coursesData = [
    {
        id: 1,
        title: "Machine Learning Fundamentals",
        provider: "TechEdu",
        rating: 4.8,
        price: 299,
        difficulty: "Beginner",
        duration: "8 weeks",
        category: "Data Science",
        description: "Comprehensive introduction to machine learning concepts and algorithms",
        tags: ["Python", "Algorithms", "Statistics"],
        sentiment_score: 0.85,
        reviews_count: 2547,
        ai_confidence: 0.92
    },
    {
        id: 2,
        title: "Full Stack Web Development",
        provider: "CodeAcademy",
        rating: 4.6,
        price: 399,
        difficulty: "Intermediate",
        duration: "12 weeks",
        category: "Web Development",
        description: "Complete full-stack development using modern frameworks",
        tags: ["React", "Node.js", "MongoDB"],
        sentiment_score: 0.78,
        reviews_count: 1832,
        ai_confidence: 0.88
    },
    {
        id: 3,
        title: "Data Science with Python",
        provider: "DataLearn",
        rating: 4.9,
        price: 349,
        difficulty: "Intermediate",
        duration: "10 weeks",
        category: "Data Science",
        description: "Advanced data analysis and visualization techniques",
        tags: ["Python", "Pandas", "Matplotlib"],
        sentiment_score: 0.91,
        reviews_count: 3021,
        ai_confidence: 0.95
    },
    {
        id: 4,
        title: "AI Ethics and Governance",
        provider: "EthicsFirst",
        rating: 4.4,
        price: 199,
        difficulty: "Beginner",
        duration: "6 weeks",
        category: "Artificial Intelligence",
        description: "Understanding ethical implications of AI systems",
        tags: ["Ethics", "Policy", "Governance"],
        sentiment_score: 0.73,
        reviews_count: 945,
        ai_confidence: 0.76
    },
    {
        id: 5,
        title: "Advanced React Development",
        provider: "ReactMasters",
        rating: 4.7,
        price: 459,
        difficulty: "Advanced",
        duration: "14 weeks",
        category: "Web Development",
        description: "Master advanced React patterns and performance optimization",
        tags: ["React", "Performance", "Hooks"],
        sentiment_score: 0.82,
        reviews_count: 1654,
        ai_confidence: 0.89
    },
    {
        id: 6,
        title: "Deep Learning Specialization",
        provider: "DeepMind Institute",
        rating: 4.9,
        price: 599,
        difficulty: "Advanced",
        duration: "16 weeks",
        category: "Artificial Intelligence",
        description: "Comprehensive deep learning with neural networks",
        tags: ["TensorFlow", "Neural Networks", "Computer Vision"],
        sentiment_score: 0.93,
        reviews_count: 2876,
        ai_confidence: 0.97
    }
];

const sentimentData = {
    overall: { positive: 72, neutral: 20, negative: 8 },
    aspects: {
        content_quality: 0.85,
        instructor: 0.78,
        value_for_money: 0.69,
        difficulty_level: 0.81
    }
};

const trendingTopics = [
    { topic: "Machine Learning", growth: 45, confidence: 0.89 },
    { topic: "Web Development", growth: 32, confidence: 0.84 },
    { topic: "Data Science", growth: 38, confidence: 0.91 },
    { topic: "Cloud Computing", growth: 29, confidence: 0.76 },
    { topic: "Cybersecurity", growth: 41, confidence: 0.82 }
];

const learningPaths = [
    {
        title: "Become a Data Scientist",
        courses: ["Python Basics", "Statistics", "Machine Learning", "Data Visualization"],
        duration: "6-8 months",
        difficulty: "Beginner to Advanced"
    },
    {
        title: "Full Stack Developer",
        courses: ["HTML/CSS", "JavaScript", "React", "Node.js", "Databases"],
        duration: "4-6 months",
        difficulty: "Beginner to Intermediate"
    },
    {
        title: "AI Specialist",
        courses: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision"],
        duration: "8-12 months",
        difficulty: "Intermediate to Advanced"
    }
];

let userPreferences = {
    interests: ["Data Science", "Machine Learning", "Web Development"],
    skill_level: "Intermediate",
    career_goal: "Data Scientist",
    time_commitment: "10-15 hours/week"
};

let filteredCourses = [...coursesData];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    renderRecommendations();
    renderCourses();
    renderLearningPaths();
    renderUserInsights();
    initializeCharts();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Search and filter listeners
    document.getElementById('searchInput').addEventListener('input', debounce(filterCourses, 300));
    document.getElementById('categoryFilter').addEventListener('change', filterCourses);
    document.getElementById('difficultyFilter').addEventListener('change', filterCourses);
    document.getElementById('priceFilter').addEventListener('change', filterCourses);
    
    // Chat input listener
    document.getElementById('chatInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Profile update listeners
    document.getElementById('careerGoal').addEventListener('change', updateUserPreferences);
    document.getElementById('skillLevel').addEventListener('change', updateUserPreferences);
    document.getElementById('timeCommitment').addEventListener('change', updateUserPreferences);
}

// Utility Functions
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

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Course Rendering
function renderRecommendations() {
    const grid = document.getElementById('recommendationsGrid');
    const recommendations = getAIRecommendations();
    
    grid.innerHTML = recommendations.map(course => `
        <div class="recommendation-card">
            <div class="recommendation-card__header">
                <div>
                    <h3 class="recommendation-card__title">${course.title}</h3>
                    <div class="recommendation-card__provider">${course.provider}</div>
                </div>
                <div class="course-card__rating">
                    ⭐ ${course.rating}
                </div>
            </div>
            
            <div class="recommendation-card__meta">
                <span><strong>$${course.price}</strong></span>
                <span>${course.difficulty}</span>
                <span>${course.duration}</span>
                <span>${course.reviews_count} reviews</span>
            </div>
            
            <div class="recommendation-card__tags">
                ${course.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            
            <div class="ai-confidence">
                <span>🤖 AI Confidence:</span>
                <span class="confidence-score">${Math.round(course.ai_confidence * 100)}%</span>
                <button class="btn btn--sm btn--outline" onclick="explainRecommendation(${course.id})">
                    Why?
                </button>
            </div>
        </div>
    `).join('');
}

function renderCourses() {
    const grid = document.getElementById('courseGrid');
    
    grid.innerHTML = filteredCourses.map(course => `
        <div class="course-card">
            <div class="course-card__body">
                <div class="course-card__header">
                    <div>
                        <h3 class="course-card__title">${course.title}</h3>
                        <div class="course-card__provider">${course.provider}</div>
                    </div>
                    <div class="course-card__rating">
                        ⭐ ${course.rating}
                    </div>
                </div>
                
                <div class="course-card__meta">
                    <div><strong>Price:</strong> $${course.price}</div>
                    <div><strong>Level:</strong> ${course.difficulty}</div>
                    <div><strong>Duration:</strong> ${course.duration}</div>
                    <div><strong>Reviews:</strong> ${course.reviews_count}</div>
                </div>
                
                <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin: var(--space-12) 0;">
                    ${course.description}
                </p>
                
                <div class="recommendation-card__tags">
                    ${course.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                
                <div class="course-card__actions">
                    <button class="btn btn--primary">Enroll Now</button>
                    <button class="btn btn--outline" onclick="explainRecommendation(${course.id})">
                        AI Analysis
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderLearningPaths() {
    const container = document.getElementById('learningPaths');
    
    container.innerHTML = learningPaths.map(path => `
        <div class="learning-path">
            <div class="learning-path__title">${path.title}</div>
            <div class="learning-path__courses">
                <strong>Courses:</strong> ${path.courses.join(' → ')}
            </div>
            <div class="learning-path__meta">
                <strong>Duration:</strong> ${path.duration} | 
                <strong>Level:</strong> ${path.difficulty}
            </div>
        </div>
    `).join('');
}

function renderUserInsights() {
    const container = document.getElementById('userInsights');
    const insights = generateUserInsights();
    
    container.innerHTML = insights.map(insight => `
        <div class="insight">
            <div class="insight__title">${insight.title}</div>
            <div class="insight__text">${insight.text}</div>
        </div>
    `).join('');
}

// AI Recommendation Engine
function getAIRecommendations() {
    return coursesData
        .filter(course => userPreferences.interests.includes(course.category))
        .sort((a, b) => b.ai_confidence - a.ai_confidence)
        .slice(0, 3);
}

function generateUserInsights() {
    const careerGoal = document.getElementById('careerGoal')?.value || userPreferences.career_goal;
    const skillLevel = document.getElementById('skillLevel')?.value || userPreferences.skill_level;
    
    const insights = [
        {
            title: "🎯 Career Match",
            text: `Based on your goal to become a ${careerGoal}, we recommend focusing on ${getCareerRelevantSkills(careerGoal).join(', ')}.`
        },
        {
            title: "📊 Learning Progress",
            text: `As an ${skillLevel} learner, you're ready for courses with 75-85% complexity. Consider advancing to intermediate-level projects.`
        },
        {
            title: "⭐ Top Pick",
            text: "Machine Learning Fundamentals has a 92% AI confidence match with your profile and career aspirations."
        },
        {
            title: "📈 Market Trend",
            text: `${careerGoal} roles are growing 45% year-over-year. Now is an excellent time to invest in related skills.`
        }
    ];
    
    return insights;
}

function getCareerRelevantSkills(career) {
    const skillMap = {
        "Data Scientist": ["Python", "Statistics", "Machine Learning", "Data Visualization"],
        "Web Developer": ["JavaScript", "React", "Node.js", "HTML/CSS"],
        "AI Engineer": ["TensorFlow", "Deep Learning", "Python", "Neural Networks"],
        "Software Engineer": ["Programming", "Algorithms", "System Design", "Databases"]
    };
    
    return skillMap[career] || ["Programming", "Problem Solving", "Analytics"];
}

// Search and Filtering
function performAISearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const aiEnhancedResults = coursesData.filter(course => {
        // AI-powered semantic search simulation
        const relevanceScore = calculateRelevanceScore(course, query);
        return relevanceScore > 0.3;
    }).sort((a, b) => calculateRelevanceScore(b, query) - calculateRelevanceScore(a, query));
    
    filteredCourses = aiEnhancedResults;
    renderCourses();
    
    // Show AI search feedback
    showSearchFeedback(query, aiEnhancedResults.length);
}

function calculateRelevanceScore(course, query) {
    let score = 0;
    
    // Title match
    if (course.title.toLowerCase().includes(query)) score += 0.5;
    
    // Description match
    if (course.description.toLowerCase().includes(query)) score += 0.3;
    
    // Tags match
    course.tags.forEach(tag => {
        if (tag.toLowerCase().includes(query)) score += 0.2;
    });
    
    // Category match
    if (course.category.toLowerCase().includes(query)) score += 0.4;
    
    // AI confidence boost
    score *= (0.5 + course.ai_confidence * 0.5);
    
    return score;
}

function showSearchFeedback(query, resultsCount) {
    // Create temporary feedback element
    const feedback = document.createElement('div');
    feedback.className = 'search-feedback';
    feedback.style.cssText = `
        background: var(--color-bg-1);
        padding: var(--space-12);
        border-radius: var(--radius-sm);
        margin: var(--space-16) 0;
        font-size: var(--font-size-sm);
        border: 1px solid var(--color-border);
    `;
    feedback.innerHTML = `
        🤖 AI Search Results: Found ${resultsCount} courses matching "${query}" 
        <span style="color: var(--color-text-secondary);">(Powered by semantic analysis)</span>
    `;
    
    const courseGrid = document.getElementById('courseGrid');
    courseGrid.parentNode.insertBefore(feedback, courseGrid);
    
    // Remove feedback after 3 seconds
    setTimeout(() => feedback.remove(), 3000);
}

function filterCourses() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const difficulty = document.getElementById('difficultyFilter').value;
    const priceRange = document.getElementById('priceFilter').value;
    
    filteredCourses = coursesData.filter(course => {
        const matchesSearch = !searchQuery || 
            course.title.toLowerCase().includes(searchQuery) ||
            course.description.toLowerCase().includes(searchQuery) ||
            course.tags.some(tag => tag.toLowerCase().includes(searchQuery));
        
        const matchesCategory = !category || course.category === category;
        const matchesDifficulty = !difficulty || course.difficulty === difficulty;
        const matchesPrice = !priceRange || checkPriceRange(course.price, priceRange);
        
        return matchesSearch && matchesCategory && matchesDifficulty && matchesPrice;
    });
    
    renderCourses();
}

function checkPriceRange(price, range) {
    switch (range) {
        case '0-200': return price <= 200;
        case '200-400': return price > 200 && price <= 400;
        case '400+': return price > 400;
        default: return true;
    }
}

// Chatbot Functionality
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    addMessage(message, 'user');
    input.value = '';
    
    // Simulate AI processing
    setTimeout(() => {
        const response = generateAIResponse(message);
        addMessage(response, 'bot');
    }, 1000);
}

function addMessage(content, type) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message--${type}`;
    
    messageDiv.innerHTML = `
        <div class="message__content">${content}</div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // AI-powered response generation (simulated)
    if (lowerMessage.includes('python') && lowerMessage.includes('beginner')) {
        return `🤖 For Python beginners, I highly recommend "Machine Learning Fundamentals" by TechEdu. It has a 4.8/5 rating and 92% AI confidence match. The course covers Python basics alongside ML concepts, perfect for beginners. Would you like me to explain why this course matches your needs?`;
    }
    
    if (lowerMessage.includes('data analysis') || lowerMessage.includes('data science')) {
        return `📊 For data analysis, "Data Science with Python" by DataLearn is excellent! It has the highest rating (4.9/5) and covers Pandas, Matplotlib, and advanced visualization. The course has 95% AI confidence and 3,021 positive reviews. It's perfect for intermediate learners.`;
    }
    
    if (lowerMessage.includes('web development') || lowerMessage.includes('full stack')) {
        return `💻 For web development, I recommend the "Full Stack Web Development" path. Start with React basics, then progress to Node.js and databases. The complete journey takes 4-6 months with 84% success rate among our learners.`;
    }
    
    if (lowerMessage.includes('career') && lowerMessage.includes('change')) {
        return `🚀 Career transitions are exciting! Based on current market trends, Data Science and AI roles are growing 45% YoY. I'd suggest starting with "Machine Learning Fundamentals" - it's beginner-friendly and gives you a strong foundation. What's your current background?`;
    }
    
    if (lowerMessage.includes('best') || lowerMessage.includes('recommend')) {
        const topCourse = coursesData.sort((a, b) => b.ai_confidence - a.ai_confidence)[0];
        return `⭐ Our AI recommends "${topCourse.title}" by ${topCourse.provider}. It has ${Math.round(topCourse.ai_confidence * 100)}% confidence match, ${topCourse.rating}/5 rating, and ${topCourse.reviews_count} reviews. The course focuses on ${topCourse.tags.join(', ')}. Perfect for ${topCourse.difficulty} level learners!`;
    }
    
    // Default intelligent response
    return `🤖 I understand you're looking for course recommendations! I've analyzed 50,000+ courses and can help you find the perfect match. Try asking specific questions like:
    
    • "What's the best Python course for beginners?"
    • "I want to become a data scientist, what should I study?"
    • "Show me web development courses for career change"
    
    I'll provide personalized recommendations with confidence scores and explanations!`;
}

function askPredefinedQuestion(question) {
    document.getElementById('chatInput').value = question;
    sendMessage();
}

function openChatbot() {
    document.getElementById('advisor').scrollIntoView({ behavior: 'smooth' });
}

// Profile Management
function updateProfile() {
    updateUserPreferences();
    renderRecommendations();
    renderUserInsights();
    
    // Show success feedback
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = '✅ Updated!';
    button.style.background = 'var(--color-success)';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 2000);
}

function updateUserPreferences() {
    const careerGoal = document.getElementById('careerGoal').value;
    const skillLevel = document.getElementById('skillLevel').value;
    const timeCommitment = document.getElementById('timeCommitment').value;
    
    userPreferences.career_goal = careerGoal;
    userPreferences.skill_level = skillLevel;
    userPreferences.time_commitment = timeCommitment;
    
    // Update interests based on career goal
    const interestMap = {
        "Data Scientist": ["Data Science", "Machine Learning"],
        "Web Developer": ["Web Development"],
        "AI Engineer": ["Artificial Intelligence", "Machine Learning"],
        "Software Engineer": ["Web Development", "Data Science"]
    };
    
    userPreferences.interests = interestMap[careerGoal] || ["Data Science"];
    renderUserInsights();
}

// Explainable AI
function explainRecommendation(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    const explanation = generateExplanation(course);
    
    document.getElementById('explanationContent').innerHTML = explanation;
    document.getElementById('explainModal').classList.remove('hidden');
}

function generateExplanation(course) {
    const factors = [
        { icon: '🎯', text: 'Matches your career goal perfectly', score: '95%' },
        { icon: '⭐', text: `High student rating (${course.rating}/5)`, score: '92%' },
        { icon: '📊', text: `Positive sentiment analysis (${Math.round(course.sentiment_score * 100)}%)`, score: '88%' },
        { icon: '🔗', text: 'Relevant to your skill level and interests', score: '85%' },
        { icon: '👥', text: `Strong peer reviews (${course.reviews_count} reviews)`, score: '82%' }
    ];
    
    return `
        <div class="explanation-section">
            <h4>🤖 AI Confidence Score: ${Math.round(course.ai_confidence * 100)}%</h4>
            <p style="color: var(--color-text-secondary); margin-bottom: var(--space-16);">
                Our AI analyzed multiple factors to recommend "${course.title}". Here's why it's perfect for you:
            </p>
        </div>
        
        <div class="explanation-section">
            <h4>Key Matching Factors:</h4>
            <div class="explanation-factors">
                ${factors.map(factor => `
                    <div class="factor">
                        <div class="factor__icon">${factor.icon}</div>
                        <div class="factor__text">${factor.text}</div>
                        <div class="factor__score">${factor.score}</div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="explanation-section">
            <h4>Course Highlights:</h4>
            <ul style="margin: var(--space-12) 0; padding-left: var(--space-20);">
                <li>Duration: ${course.duration} (fits your ${userPreferences.time_commitment} schedule)</li>
                <li>Difficulty: ${course.difficulty} (matches your ${userPreferences.skill_level} level)</li>
                <li>Skills: ${course.tags.join(', ')}</li>
                <li>Provider: ${course.provider} (verified institution)</li>
            </ul>
        </div>
    `;
}

function closeModal() {
    document.getElementById('explainModal').classList.add('hidden');
}

// Chart Initialization
function initializeCharts() {
    initializeSentimentChart();
    initializeAspectChart();
    initializeTrendsChart();
}

function initializeSentimentChart() {
    const ctx = document.getElementById('sentimentChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Positive', 'Neutral', 'Negative'],
            datasets: [{
                data: [sentimentData.overall.positive, sentimentData.overall.neutral, sentimentData.overall.negative],
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Review Sentiment Distribution'
                }
            }
        }
    });
}

function initializeAspectChart() {
    const ctx = document.getElementById('aspectChart').getContext('2d');
    const aspects = sentimentData.aspects;
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Content Quality', 'Instructor', 'Value for Money', 'Difficulty Level'],
            datasets: [{
                label: 'Aspect Ratings',
                data: [aspects.content_quality * 100, aspects.instructor * 100, aspects.value_for_money * 100, aspects.difficulty_level * 100],
                backgroundColor: 'rgba(31, 184, 205, 0.2)',
                borderColor: '#1FB8CD',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

function initializeTrendsChart() {
    const ctx = document.getElementById('trendsChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: trendingTopics.map(topic => topic.topic),
            datasets: [{
                label: 'Growth %',
                data: trendingTopics.map(topic => topic.growth),
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Trending Course Topics (YoY Growth)'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Growth Percentage'
                    }
                }
            }
        }
    });
}