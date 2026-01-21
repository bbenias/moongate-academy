// ================================
// STATE MANAGEMENT
// ================================
const AppState = {
    currentUser: null,
    isAuthenticated: false,
    currentSection: 'home',
    theme: 'light',
    courses: [],
    userProgress: {},
    certificates: []
};

// ================================
// COURSE DATA (Simulated Backend)
// ================================
const COURSES_DB = [
    {
        id: 'gis-101',
        title: 'Introduction to GIS Fundamentals',
        category: 'GIS',
        level: 'beginner',
        description: 'Master the core concepts of Geographic Information Systems, spatial data structures, and coordinate reference systems.',
        price: 299,
        duration: '8 weeks',
        lessons: 24,
        rating: 4.8,
        enrolled: 1240,
        instructor: 'Dr. Sarah Mitchell',
        lessons_detail: [
            { id: 1, title: 'Introduction to GIS', duration: '45 min', completed: false },
            { id: 2, title: 'Coordinate Systems and Projections', duration: '60 min', completed: false },
            { id: 3, title: 'Spatial Data Types', duration: '50 min', completed: false },
            { id: 4, title: 'Vector Data Analysis', duration: '75 min', completed: false },
            { id: 5, title: 'Raster Data Fundamentals', duration: '65 min', completed: false }
        ],
        datasets: [
            { name: 'Global Administrative Boundaries', size: '245 MB', format: 'Shapefile' },
            { name: 'Sample Raster Imagery', size: '512 MB', format: 'GeoTIFF' }
        ]
    },
    {
        id: 'rs-201',
        title: 'Advanced Remote Sensing Analysis',
        category: 'Remote Sensing',
        level: 'advanced',
        description: 'Deep dive into multispectral and hyperspectral image analysis, atmospheric correction, and change detection techniques.',
        price: 449,
        duration: '10 weeks',
        lessons: 32,
        rating: 4.9,
        enrolled: 856,
        instructor: 'Prof. James Chen',
        lessons_detail: [
            { id: 1, title: 'Remote Sensing Principles', duration: '55 min', completed: false },
            { id: 2, title: 'Spectral Signatures', duration: '70 min', completed: false },
            { id: 3, title: 'Image Classification Methods', duration: '80 min', completed: false },
            { id: 4, title: 'Change Detection Algorithms', duration: '65 min', completed: false }
        ],
        datasets: [
            { name: 'Landsat 8 Time Series', size: '1.2 GB', format: 'GeoTIFF' },
            { name: 'Sentinel-2 Multispectral', size: '890 MB', format: 'SAFE' }
        ]
    },
    {
        id: 'drone-301',
        title: 'Drone Photogrammetry & Mapping',
        category: 'Drone',
        level: 'intermediate',
        description: 'Learn professional UAV data acquisition, processing workflows, and 3D reconstruction techniques.',
        price: 399,
        duration: '6 weeks',
        lessons: 20,
        rating: 4.7,
        enrolled: 1053,
        instructor: 'Emily Rodriguez',
        lessons_detail: [
            { id: 1, title: 'UAV Flight Planning', duration: '40 min', completed: false },
            { id: 2, title: 'Image Acquisition Best Practices', duration: '50 min', completed: false },
            { id: 3, title: 'Structure from Motion', duration: '75 min', completed: false },
            { id: 4, title: 'Orthomosaic Generation', duration: '60 min', completed: false }
        ],
        datasets: [
            { name: 'Drone Flight Dataset', size: '3.4 GB', format: 'JPEG + Telemetry' },
            { name: 'Ground Control Points', size: '15 MB', format: 'CSV' }
        ]
    },
    {
        id: 'python-gis',
        title: 'Python for Geospatial Analysis',
        category: 'Advanced',
        level: 'intermediate',
        description: 'Automate GIS workflows with Python, GeoPandas, Rasterio, and spatial analysis libraries.',
        price: 349,
        duration: '7 weeks',
        lessons: 28,
        rating: 4.9,
        enrolled: 1567,
        instructor: 'Dr. Michael Kumar',
        lessons_detail: [
            { id: 1, title: 'Python GIS Environment Setup', duration: '35 min', completed: false },
            { id: 2, title: 'GeoPandas Fundamentals', duration: '55 min', completed: false },
            { id: 3, title: 'Spatial Joins and Overlays', duration: '60 min', completed: false },
            { id: 4, title: 'Raster Processing with Rasterio', duration: '70 min', completed: false }
        ],
        datasets: [
            { name: 'Python Code Examples', size: '45 MB', format: 'Jupyter Notebooks' },
            { name: 'Practice Datasets', size: '320 MB', format: 'Various' }
        ]
    },
    {
        id: 'lidar-analysis',
        title: 'LiDAR Point Cloud Analysis',
        category: 'Remote Sensing',
        level: 'advanced',
        description: 'Master point cloud processing, classification, and terrain modeling with LiDAR data.',
        price: 499,
        duration: '8 weeks',
        lessons: 26,
        rating: 4.8,
        enrolled: 742,
        instructor: 'Dr. Lisa Anderson',
        lessons_detail: [
            { id: 1, title: 'LiDAR Technology Overview', duration: '45 min', completed: false },
            { id: 2, title: 'Point Cloud Visualization', duration: '50 min', completed: false },
            { id: 3, title: 'Automatic Classification', duration: '75 min', completed: false },
            { id: 4, title: 'Digital Terrain Models', duration: '65 min', completed: false }
        ],
        datasets: [
            { name: 'Airborne LiDAR Dataset', size: '2.1 GB', format: 'LAS/LAZ' },
            { name: 'Classified Point Cloud', size: '1.8 GB', format: 'LAZ' }
        ]
    },
    {
        id: 'spatial-db',
        title: 'Spatial Database Management',
        category: 'GIS',
        level: 'intermediate',
        description: 'Design and manage spatial databases with PostGIS, optimize queries, and build web services.',
        price: 379,
        duration: '6 weeks',
        lessons: 22,
        rating: 4.6,
        enrolled: 923,
        instructor: 'Robert Thompson',
        lessons_detail: [
            { id: 1, title: 'Introduction to PostGIS', duration: '50 min', completed: false },
            { id: 2, title: 'Spatial Indexing', duration: '60 min', completed: false },
            { id: 3, title: 'Complex Spatial Queries', duration: '70 min', completed: false },
            { id: 4, title: 'Performance Optimization', duration: '55 min', completed: false }
        ],
        datasets: [
            { name: 'Sample Spatial Database', size: '180 MB', format: 'PostgreSQL Dump' },
            { name: 'Query Examples', size: '5 MB', format: 'SQL Scripts' }
        ]
    }
];

// ================================
// INITIALIZATION
// ================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    loadInitialData();
    checkAuthentication();
});

function initializeApp() {
    // Load theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    // Load user data if exists
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        AppState.currentUser = JSON.parse(savedUser);
        AppState.isAuthenticated = true;
        updateAuthUI();
    }
    
    // Load progress data
    const savedProgress = localStorage.getItem('userProgress');
    if (savedProgress) {
        AppState.userProgress = JSON.parse(savedProgress);
    }
    
    // Initialize courses
    AppState.courses = COURSES_DB;
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Auth button
    document.getElementById('authButton').addEventListener('click', handleAuthClick);
    
    // Mobile nav toggle
    document.getElementById('navToggle').addEventListener('click', toggleMobileNav);
    
    // Hero actions
    document.querySelectorAll('[data-action="explore-courses"]').forEach(btn => {
        btn.addEventListener('click', () => navigateToSection('courses'));
    });
    
    document.querySelectorAll('[data-action="view-all-courses"]').forEach(btn => {
        btn.addEventListener('click', () => navigateToSection('courses'));
    });
    
    // Course filters
    document.getElementById('categoryFilter')?.addEventListener('change', filterCourses);
    document.getElementById('levelFilter')?.addEventListener('change', filterCourses);
    document.getElementById('sortFilter')?.addEventListener('change', filterCourses);
    
    // Account tabs
    document.querySelectorAll('.account-nav-item').forEach(item => {
        item.addEventListener('click', switchAccountTab);
    });
    
    // Modal close
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', closeModal);
    });
    
    // Forms
    document.getElementById('profileForm')?.addEventListener('submit', handleProfileUpdate);
    document.getElementById('authForm')?.addEventListener('submit', handleAuth);
    
    // Scroll behavior
    window.addEventListener('scroll', handleScroll);
}

// ================================
// NAVIGATION
// ================================
function handleNavigation(e) {
    e.preventDefault();
    const section = e.target.dataset.section;
    navigateToSection(section);
}

function navigateToSection(section) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === section) {
            link.classList.add('active');
        }
    });
    
    // Update sections
    document.querySelectorAll('.section').forEach(sec => {
        sec.classList.remove('active');
    });
    
    const targetSection = document.getElementById(section);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    AppState.currentSection = section;
    
    // Close mobile menu if open
    document.getElementById('navMenu').classList.remove('active');
}

function toggleMobileNav() {
    document.getElementById('navMenu').classList.toggle('active');
}

function handleScroll() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ================================
// THEME
// ================================
function toggleTheme() {
    const newTheme = AppState.theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function setTheme(theme) {
    AppState.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

// ================================
// AUTHENTICATION
// ================================
function handleAuthClick() {
    if (AppState.isAuthenticated) {
        logout();
    } else {
        openModal('authModal');
    }
}

function handleAuth(e) {
    e.preventDefault();
    
    // Simulate authentication
    const user = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        title: 'GIS Analyst',
        organization: 'Geospatial Solutions Inc.'
    };
    
    AppState.currentUser = user;
    AppState.isAuthenticated = true;
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    updateAuthUI();
    closeModal();
    showToast('Successfully signed in!');
    
    // Load user progress if available
    loadUserProgress();
}

function logout() {
    AppState.currentUser = null;
    AppState.isAuthenticated = false;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showToast('Successfully signed out');
    navigateToSection('home');
}

function updateAuthUI() {
    const authButton = document.getElementById('authButton');
    if (AppState.isAuthenticated) {
        authButton.textContent = 'Sign Out';
        // Update profile form if exists
        if (AppState.currentUser) {
            document.getElementById('firstName').value = AppState.currentUser.firstName || '';
            document.getElementById('lastName').value = AppState.currentUser.lastName || '';
            document.getElementById('email').value = AppState.currentUser.email || '';
            document.getElementById('title').value = AppState.currentUser.title || '';
            document.getElementById('organization').value = AppState.currentUser.organization || '';
        }
    } else {
        authButton.textContent = 'Sign In';
    }
}

function checkAuthentication() {
    // Check if user should be authenticated
    if (AppState.isAuthenticated) {
        loadUserProgress();
    }
}

// ================================
// DATA LOADING
// ================================
function loadInitialData() {
    renderFeaturedCourses();
    renderCourseCatalog();
    loadUserProgress();
    loadCertificates();
}

function renderFeaturedCourses() {
    const container = document.getElementById('featuredCourses');
    const featured = AppState.courses.slice(0, 3);
    
    container.innerHTML = featured.map(course => createCourseCard(course)).join('');
    
    // Add event listeners
    container.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', () => openCourseDetail(card.dataset.courseId));
    });
}

function renderCourseCatalog() {
    const container = document.getElementById('courseCatalog');
    container.innerHTML = AppState.courses.map(course => createCourseCard(course)).join('');
    
    // Add event listeners
    container.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', () => openCourseDetail(card.dataset.courseId));
    });
}

function createCourseCard(course) {
    const levelBadge = `badge-${course.level}`;
    return `
        <div class="course-card" data-course-id="${course.id}">
            <div class="course-image">
                <span class="course-icon">🗺️</span>
                <span class="course-badge ${levelBadge}">${course.level}</span>
            </div>
            <div class="course-content">
                <div class="course-category">${course.category}</div>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <span class="meta-item">
                        <span>⏱️</span>
                        <span>${course.duration}</span>
                    </span>
                    <span class="meta-item">
                        <span>📚</span>
                        <span>${course.lessons} lessons</span>
                    </span>
                    <span class="meta-item">
                        <span>⭐</span>
                        <span>${course.rating}</span>
                    </span>
                </div>
            </div>
            <div class="course-footer">
                <div class="course-price">$${course.price}</div>
                <button class="course-action" onclick="event.stopPropagation(); enrollCourse('${course.id}')">
                    ${isEnrolled(course.id) ? 'Continue' : 'Enroll Now'}
                </button>
            </div>
        </div>
    `;
}

function filterCourses() {
    const category = document.getElementById('categoryFilter').value;
    const level = document.getElementById('levelFilter').value;
    const sort = document.getElementById('sortFilter').value;
    
    let filtered = [...AppState.courses];
    
    // Apply filters
    if (category !== 'all') {
        filtered = filtered.filter(c => c.category.toLowerCase().includes(category));
    }
    
    if (level !== 'all') {
        filtered = filtered.filter(c => c.level === level);
    }
    
    // Apply sorting
    if (sort === 'popular') {
        filtered.sort((a, b) => b.enrolled - a.enrolled);
    } else if (sort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'newest') {
        // Assuming newest is based on array order
        filtered.reverse();
    }
    
    // Render filtered courses
    const container = document.getElementById('courseCatalog');
    container.innerHTML = filtered.map(course => createCourseCard(course)).join('');
    
    // Re-attach event listeners
    container.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', () => openCourseDetail(card.dataset.courseId));
    });
}

// ================================
// COURSE DETAILS
// ================================
function openCourseDetail(courseId) {
    const course = AppState.courses.find(c => c.id === courseId);
    if (!course) return;
    
    const modalBody = document.getElementById('courseModalBody');
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2 class="modal-title">${course.title}</h2>
            <p class="modal-subtitle">with ${course.instructor}</p>
        </div>
        
        <div class="course-detail-grid">
            <div class="detail-section">
                <h3>Course Overview</h3>
                <p>${course.description}</p>
                <div class="course-meta" style="margin-top: 1rem;">
                    <span class="meta-item"><strong>Duration:</strong> ${course.duration}</span>
                    <span class="meta-item"><strong>Level:</strong> ${course.level}</span>
                    <span class="meta-item"><strong>Students:</strong> ${course.enrolled.toLocaleString()}</span>
                    <span class="meta-item"><strong>Rating:</strong> ⭐ ${course.rating}/5.0</span>
                </div>
            </div>
            
            <div class="detail-section">
                <h3>Course Curriculum</h3>
                <div class="lesson-list">
                    ${course.lessons_detail.map(lesson => createLessonItem(lesson, courseId)).join('')}
                </div>
            </div>
            
            <div class="detail-section">
                <h3>Downloadable Datasets</h3>
                ${course.datasets.map(dataset => `
                    <div class="dataset-info">
                        <div class="dataset-icon">📦</div>
                        <div class="dataset-details">
                            <div class="dataset-name">${dataset.name}</div>
                            <div class="dataset-size">${dataset.size} • ${dataset.format}</div>
                        </div>
                        <button class="download-button" onclick="downloadDataset('${courseId}', '${dataset.name}')">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                        </button>
                    </div>
                `).join('')}
            </div>
            
            <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                <button class="btn-primary" style="flex: 1;" onclick="enrollCourse('${courseId}')">
                    ${isEnrolled(courseId) ? 'Continue Learning' : 'Enroll Now - $' + course.price}
                </button>
                <button class="btn-secondary" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;
    
    openModal('courseModal');
}

function createLessonItem(lesson, courseId) {
    const progress = AppState.userProgress[courseId];
    const isCompleted = progress?.completedLessons?.includes(lesson.id);
    
    return `
        <div class="lesson-item ${isCompleted ? 'completed' : ''}" data-lesson-id="${lesson.id}">
            <div class="lesson-checkbox"></div>
            <div class="lesson-info">
                <div class="lesson-title">${lesson.title}</div>
                <div class="lesson-duration">${lesson.duration}</div>
            </div>
        </div>
    `;
}

// ================================
// ENROLLMENT & PROGRESS
// ================================
function isEnrolled(courseId) {
    return AppState.userProgress.hasOwnProperty(courseId);
}

function enrollCourse(courseId) {
    if (!AppState.isAuthenticated) {
        showToast('Please sign in to enroll in courses');
        openModal('authModal');
        return;
    }
    
    if (!isEnrolled(courseId)) {
        AppState.userProgress[courseId] = {
            enrolledDate: new Date().toISOString(),
            progress: 0,
            completedLessons: [],
            lastAccessed: new Date().toISOString()
        };
        
        saveProgress();
        showToast('Successfully enrolled in course!');
        closeModal();
        
        // Refresh displays
        loadUserProgress();
    } else {
        navigateToSection('progress');
        closeModal();
    }
}

function loadUserProgress() {
    if (!AppState.isAuthenticated) return;
    
    // Update stats
    const enrolledCourses = Object.keys(AppState.userProgress);
    const completedCourses = enrolledCourses.filter(courseId => {
        const progress = AppState.userProgress[courseId];
        return progress.progress === 100;
    });
    
    let totalLessons = 0;
    let totalHours = 0;
    
    enrolledCourses.forEach(courseId => {
        const course = AppState.courses.find(c => c.id === courseId);
        if (course) {
            const progress = AppState.userProgress[courseId];
            totalLessons += progress.completedLessons?.length || 0;
            // Rough calculation: assume 1 hour per lesson
            totalHours += (progress.completedLessons?.length || 0);
        }
    });
    
    document.getElementById('completedCourses').textContent = completedCourses.length;
    document.getElementById('inProgressCourses').textContent = enrolledCourses.length - completedCourses.length;
    document.getElementById('totalLessons').textContent = totalLessons;
    document.getElementById('totalHours').textContent = totalHours + 'h';
    
    // Render active courses
    renderActiveCourses();
}

function renderActiveCourses() {
    const container = document.getElementById('activeCoursesList');
    const enrolledCourseIds = Object.keys(AppState.userProgress);
    
    if (enrolledCourseIds.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No courses in progress yet</p>
                <button class="btn-primary" onclick="navigateToSection('courses')">Browse Courses</button>
            </div>
        `;
        return;
    }
    
    const activeCourses = enrolledCourseIds
        .map(courseId => {
            const course = AppState.courses.find(c => c.id === courseId);
            const progress = AppState.userProgress[courseId];
            return { course, progress };
        })
        .filter(item => item.course && item.progress.progress < 100);
    
    container.innerHTML = activeCourses.map(({ course, progress }) => `
        <div class="active-course-card">
            <div class="active-course-header">
                <div class="active-course-info">
                    <h4>${course.title}</h4>
                    <p>${course.category} • ${course.level}</p>
                </div>
                <div class="progress-percentage">${progress.progress}%</div>
            </div>
            <div class="progress-bar-container">
                <div class="progress-bar" style="width: ${progress.progress}%"></div>
            </div>
            <div class="active-course-actions">
                <button class="btn-primary" onclick="openCourseDetail('${course.id}')">Continue Learning</button>
                <button class="btn-secondary" onclick="viewCourseProgress('${course.id}')">View Details</button>
            </div>
        </div>
    `).join('');
}

function viewCourseProgress(courseId) {
    openCourseDetail(courseId);
}

function saveProgress() {
    localStorage.setItem('userProgress', JSON.stringify(AppState.userProgress));
}

// ================================
// CERTIFICATES
// ================================
function loadCertificates() {
    const container = document.getElementById('certificatesGrid');
    const emptyState = document.getElementById('certificatesEmpty');
    
    // Generate certificates for completed courses
    const completedCourseIds = Object.keys(AppState.userProgress).filter(courseId => {
        const progress = AppState.userProgress[courseId];
        return progress.progress === 100;
    });
    
    if (completedCourseIds.length === 0) {
        container.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    container.style.display = 'grid';
    emptyState.style.display = 'none';
    
    const certificates = completedCourseIds.map(courseId => {
        const course = AppState.courses.find(c => c.id === courseId);
        const progress = AppState.userProgress[courseId];
        return {
            id: `cert-${courseId}`,
            courseTitle: course.title,
            courseName: course.title,
            issueDate: new Date(progress.enrolledDate).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            }),
            certificateId: `MGA-${Date.now()}-${courseId.toUpperCase()}`
        };
    });
    
    container.innerHTML = certificates.map(cert => `
        <div class="certificate-card">
            <div class="certificate-preview">
                <div class="certificate-icon">🏆</div>
                <h3>Certificate of Completion</h3>
                <p>${cert.courseName}</p>
            </div>
            <div class="certificate-details">
                <div class="certificate-meta">
                    <div class="certificate-meta-item">
                        <span class="certificate-meta-label">Issue Date</span>
                        <span class="certificate-meta-value">${cert.issueDate}</span>
                    </div>
                    <div class="certificate-meta-item">
                        <span class="certificate-meta-label">Certificate ID</span>
                        <span class="certificate-meta-value">${cert.certificateId}</span>
                    </div>
                </div>
                <div class="certificate-actions">
                    <button class="btn-primary" onclick="downloadCertificate('${cert.id}')">Download PDF</button>
                    <button class="btn-secondary" onclick="shareCertificate('${cert.id}')">Share</button>
                </div>
            </div>
        </div>
    `).join('');
}

function downloadCertificate(certId) {
    showToast('Certificate download started (placeholder)');
    // Placeholder for actual PDF generation
}

function shareCertificate(certId) {
    showToast('Share functionality coming soon!');
}

// ================================
// DATASETS
// ================================
function downloadDataset(courseId, datasetName) {
    if (!AppState.isAuthenticated) {
        showToast('Please sign in to download datasets');
        return;
    }
    
    if (!isEnrolled(courseId)) {
        showToast('Please enroll in this course to access datasets');
        return;
    }
    
    // Simulate download
    showToast(`Downloading ${datasetName}... (placeholder)`);
    
    // In production, this would trigger actual file download:
    // window.location.href = `/api/datasets/download?course=${courseId}&file=${datasetName}`;
}

// ================================
// ACCOUNT MANAGEMENT
// ================================
function switchAccountTab(e) {
    const tabName = e.currentTarget.dataset.tab;
    
    // Update nav items
    document.querySelectorAll('.account-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    e.currentTarget.classList.add('active');
    
    // Update tabs
    document.querySelectorAll('.account-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    document.getElementById(`${tabName}Tab`).classList.add('active');
}

function handleProfileUpdate(e) {
    e.preventDefault();
    
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        title: document.getElementById('title').value,
        organization: document.getElementById('organization').value,
        bio: document.getElementById('bio').value
    };
    
    // Update state
    AppState.currentUser = { ...AppState.currentUser, ...formData };
    localStorage.setItem('currentUser', JSON.stringify(AppState.currentUser));
    
    showToast('Profile updated successfully!');
}

// ================================
// MODAL MANAGEMENT
// ================================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = '';
}

// ================================
// NOTIFICATIONS
// ================================
function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('active');
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, duration);
}

// ================================
// UTILITY FUNCTIONS
// ================================
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function calculateProgress(completedLessons, totalLessons) {
    if (totalLessons === 0) return 0;
    return Math.round((completedLessons / totalLessons) * 100);
}

// ================================
// DEMO HELPERS (for development)
// ================================

// Simulate completing a lesson
window.completeLesson = function(courseId, lessonId) {
    if (!AppState.userProgress[courseId]) {
        showToast('Please enroll in this course first');
        return;
    }
    
    const progress = AppState.userProgress[courseId];
    if (!progress.completedLessons.includes(lessonId)) {
        progress.completedLessons.push(lessonId);
        
        const course = AppState.courses.find(c => c.id === courseId);
        const totalLessons = course.lessons_detail.length;
        progress.progress = calculateProgress(progress.completedLessons.length, totalLessons);
        
        saveProgress();
        showToast('Lesson completed!');
        loadUserProgress();
        loadCertificates();
    }
};

// Quick demo enrollment for testing
window.quickEnrollDemo = function() {
    if (!AppState.isAuthenticated) {
        // Auto authenticate
        handleAuth(new Event('submit'));
    }
    
    // Enroll in first 3 courses with varying progress
    enrollCourse('gis-101');
    AppState.userProgress['gis-101'].completedLessons = [1, 2];
    AppState.userProgress['gis-101'].progress = 40;
    
    enrollCourse('python-gis');
    AppState.userProgress['python-gis'].completedLessons = [1, 2, 3, 4];
    AppState.userProgress['python-gis'].progress = 100;
    
    enrollCourse('drone-301');
    AppState.userProgress['drone-301'].completedLessons = [1];
    AppState.userProgress['drone-301'].progress = 25;
    
    saveProgress();
    loadUserProgress();
    loadCertificates();
    showToast('Demo data loaded!');
};

// Expose functions globally for inline event handlers
window.enrollCourse = enrollCourse;
window.downloadDataset = downloadDataset;
window.downloadCertificate = downloadCertificate;
window.shareCertificate = shareCertificate;
window.navigateToSection = navigateToSection;
window.openCourseDetail = openCourseDetail;
window.viewCourseProgress = viewCourseProgress;
window.closeModal = closeModal;

// Log helper for testing
console.log('Moongate Academy initialized');
console.log('Run quickEnrollDemo() in console to load demo data');
