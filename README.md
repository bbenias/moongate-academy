# Moongate Academy - E-Learning Platform (Phase 1)

**Advanced GIS & Remote Sensing Education Platform**

Moongate Academy is a modern, interactive web-based e-learning platform designed for students and professionals with tertiary education in GIS or related fields. The platform focuses on Geographic Information Systems (GIS), remote sensing, and drone data analytics.

---

## 🚀 Features (Phase 1)

### ✅ Core Functionality
- **Course Catalog** - Browse and filter 6+ professional courses
- **User Authentication** - Simulated sign-in/sign-out system
- **Lesson Tracking** - Track progress through course curricula
- **Progress Dashboard** - View completion stats and active courses
- **Certificates** - Generate completion certificates (placeholder)
- **Downloadable Datasets** - Course-specific geospatial datasets
- **Payment Integration** - Placeholder for future payment gateway
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Dark/Light Theme** - Toggle between themes

### 🎨 Design Highlights
- **Refined Academic-Futuristic Aesthetic**
- **Custom Typography** - Playfair Display + IBM Plex Sans
- **Smooth Animations** - Page transitions, hover effects, modals
- **Professional Color Palette** - Deep blues with golden accents
- **Modern UI Components** - Cards, modals, forms, notifications

---

## 📂 Project Structure

```
moongate-academy/
│
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # Complete styling with CSS variables
├── js/
│   └── app.js             # Core application logic
├── images/
│   └── moongate-academy.svg   # Platform logo (SVG)
├── data/
│   ├── global_admin_boundaries_README.txt
│   └── landsat8_timeseries_README.txt
└── README.md              # This file
```

---

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, Custom Properties, Animations
- **Vanilla JavaScript** - ES6+, LocalStorage, Dynamic rendering
- **Google Fonts** - Playfair Display, IBM Plex Sans

### No Dependencies Required
This is a **pure frontend application** with no build tools or frameworks needed. Simply open `index.html` in a modern browser.

---

## 🚦 Getting Started

### Quick Start
1. **Clone or download** this repository
2. **Open** `index.html` in a web browser
3. **Explore** the platform features

### Demo Mode
To quickly test all features with sample data:
1. Open the browser console (F12)
2. Run: `quickEnrollDemo()`
3. This will:
   - Auto-authenticate you
   - Enroll you in 3 courses with varying progress
   - Generate a certificate for one completed course

---

## 📚 Course Catalog

The platform includes 6 professional courses:

1. **Introduction to GIS Fundamentals** (Beginner)
   - 24 lessons, 8 weeks
   - $299

2. **Advanced Remote Sensing Analysis** (Advanced)
   - 32 lessons, 10 weeks
   - $449

3. **Drone Photogrammetry & Mapping** (Intermediate)
   - 20 lessons, 6 weeks
   - $399

4. **Python for Geospatial Analysis** (Intermediate)
   - 28 lessons, 7 weeks
   - $349

5. **LiDAR Point Cloud Analysis** (Advanced)
   - 26 lessons, 8 weeks
   - $499

6. **Spatial Database Management** (Intermediate)
   - 22 lessons, 6 weeks
   - $379

---

## 🔐 Authentication System

**Note:** This is a **simulated authentication system** for Phase 1.

- Click "Sign In" to authenticate
- Default credentials are accepted (no validation)
- User data is stored in `localStorage`
- Sign out to clear session

### Default User Profile:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "title": "GIS Analyst",
  "organization": "Geospatial Solutions Inc."
}
```

---

## 💾 Data Storage

All user data is stored in browser `localStorage`:

- **currentUser** - User profile information
- **userProgress** - Course enrollment and completion data
- **theme** - Theme preference (light/dark)

**Note:** LocalStorage persists between sessions but is cleared when browser data is cleared.

---

## 📊 Progress Tracking

Track your learning journey:
- **Courses Completed** - Fully completed courses
- **In Progress** - Currently enrolled courses
- **Lessons Completed** - Individual lesson count
- **Learning Time** - Estimated study hours

Progress is calculated dynamically based on completed lessons vs. total lessons per course.

---

## 🎓 Certificates

Certificates are automatically generated when you complete a course (100% progress).

**Certificate Features:**
- Unique certificate ID
- Issue date
- Course name
- Download as PDF (placeholder)
- Share functionality (placeholder)

---

## 📦 Downloadable Datasets

Each course includes downloadable datasets:

### Example Datasets:
- **Global Administrative Boundaries** (Shapefile, 245 MB)
- **Landsat 8 Time Series** (GeoTIFF, 1.2 GB)
- **Drone Flight Dataset** (JPEG + Telemetry, 3.4 GB)
- **Python Code Examples** (Jupyter Notebooks, 45 MB)
- **LiDAR Point Cloud** (LAS/LAZ, 2.1 GB)

**Access Requirements:**
- Must be authenticated
- Must be enrolled in the course

---

## 💳 Payment Integration (Placeholder)

The billing section includes a **placeholder** for future payment integration:

**Planned Integrations:**
- Stripe for card payments
- PayPal for alternative payments
- Bank transfers for enterprise clients

**Current Plan:**
- Professional Plan: $49.99/month
- Access to all courses
- Downloadable datasets
- Certificates upon completion

---

## 🎨 Theming

Toggle between light and dark themes using the sun/moon icon in the navigation bar.

**Theme Features:**
- Automatic color adjustments
- Smooth transitions
- Preserved preference in localStorage
- Optimized contrast for readability

---

## 📱 Responsive Design

The platform is fully responsive:

- **Desktop** (1200px+) - Full layout with sidebar navigation
- **Tablet** (768px - 1024px) - Adapted grid layouts
- **Mobile** (< 768px) - Stacked layouts, hamburger menu

---

## 🧪 Testing Features

### Console Commands:
```javascript
// Load demo data
quickEnrollDemo()

// Manually enroll in a course
enrollCourse('gis-101')

// Complete a lesson
completeLesson('gis-101', 1)

// Navigate to section
navigateToSection('courses')

// Open course details
openCourseDetail('python-gis')
```

---

## 🔮 Future Enhancements (Phase 2+)

- **Real Backend API** - Node.js/Express or Python/Flask
- **Database Integration** - PostgreSQL with PostGIS
- **Video Content** - Embedded course videos
- **Live Coding Environment** - Interactive Python/GIS exercises
- **Discussion Forums** - Student collaboration
- **Instructor Messaging** - Direct communication
- **Assignment Submissions** - Upload and grade assignments
- **Real Payment Processing** - Stripe/PayPal integration
- **Email Notifications** - Course updates and reminders
- **Advanced Analytics** - Learning patterns and insights
- **Social Features** - Share progress, leaderboards
- **Mobile Apps** - iOS and Android native apps

---

## 🐛 Known Limitations (Phase 1)

- No real authentication (simulated only)
- No backend database (uses localStorage)
- No actual file downloads (placeholders)
- No real payment processing
- No video content
- Limited to browser localStorage capacity
- No multi-device sync

---

## 🔧 Customization

### Modify Color Palette:
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-600: #2d5280;  /* Main brand color */
    --accent-500: #e8963e;   /* Accent color */
    /* ... more variables ... */
}
```

### Add New Courses:
Edit the `COURSES_DB` array in `js/app.js`:
```javascript
{
    id: 'new-course-id',
    title: 'Your Course Title',
    category: 'Category',
    level: 'beginner|intermediate|advanced',
    // ... more properties
}
```

---

## 📄 License

**Educational Use Only**  
© 2026 Moongate Academy - All Rights Reserved

This is a demonstration project for educational purposes.

---

## 🤝 Support

For questions or feedback about this platform:
- Check browser console for debug information
- Use browser DevTools to inspect elements
- Review code comments in source files

---

## 🎯 Target Audience

**Primary Users:**
- GIS Students (undergraduate/graduate level)
- Geospatial Professionals seeking upskilling
- Remote Sensing Analysts
- Drone Operators and Surveyors
- Environmental Scientists
- Urban Planners
- Research Scientists

**Prerequisites:**
- Tertiary education or equivalent experience
- Basic understanding of geographic concepts
- Computer literacy
- Interest in spatial data analysis

---

## 🏆 Course Quality Standards

All courses are designed with:
- **Expert Instructors** - Industry professionals and academics
- **Practical Projects** - Real-world datasets and scenarios
- **Step-by-Step Learning** - Progressive difficulty
- **Hands-On Exercises** - Apply concepts immediately
- **Certification** - Professional credentials upon completion

---

## 📈 Platform Statistics (Demo Data)

- **12+ Expert Courses** available
- **2,400+ Active Learners** enrolled
- **98% Satisfaction Rate** from students
- **Industry-Recognized Certificates**

---

**Built with ❤️ for the geospatial community**

*Master the Art of Geospatial Intelligence*
