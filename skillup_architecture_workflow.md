# 🎓 SkillUp Technical Architecture & End-to-End Workflow

This document provides a comprehensive, production-grade architectural and workflow specification for the **SkillUp E-Learning Platform**, covering the **Dual-Frontend Architecture (Student/Instructor Website & Admin Dashboard)**, the **Backend Tier (Spring Boot & Spring Security)**, and the **Database Tier (PostgreSQL Relational Schema)**.

---

## 1. High-Level System Architecture

```mermaid
flowchart TB
    subgraph ClientTier["Client Tier (Dual React 19 Frontend)"]
        subgraph WebClient["SkillUp Public Website (:5173)"]
            WebUI["React 19 Component Tree<br/>(Navbar, CourseCatalog, Player, Forms)"]
            WebRedux["Redux Toolkit Store<br/>(authSlice, courseSlice)"]
            WebAxios["Axios Client Interceptor<br/>(Bearer Token Injection & 401 Handler)"]
        end
        
        subgraph AdminClient["SkillUp Admin Dashboard (:5174)"]
            AdminUI["React 19 Dashboard Layout<br/>(Sidebar, Recharts, Modals, Tables)"]
            AdminAuth["Auth Context & Hook<br/>(admin_token in localStorage)"]
            AdminFetch["API Service Layer<br/>(Validation, Analytics, Course/User Ops)"]
        end
    end

    subgraph ServerTier["Server Tier (Spring Boot 3.5.4 / Java 17 - Port 8888)"]
        CORS["CORS Filter Configuration<br/>(Allowed Origins: :5173, :5174, Render, Vercel)"]
        SecurityChain["Spring Security Filter Chain<br/>(Stateless Session, CSRF Disabled)"]
        JwtFilter["JwtAuthenticationFilter<br/>(Bearer Token Validation & SecurityContext Setup)"]
        
        subgraph Controllers["REST Controller Layer (/api)"]
            AuthCtrl["UserController / AuthController<br/>(login, register, validate, stats)"]
            CourseCtrl["CourseController<br/>(public catalog, categories, search, CRUD)"]
            StudentCtrl["StudentController<br/>(enroll, progress, complete lesson, dashboard)"]
            InstructorCtrl["InstructorController<br/>(courses, modules, lessons, stats)"]
            AdminCtrl["AdminController<br/>(users CRUD, moderation, analytics)"]
        end

        subgraph ServiceLayer["Business Logic & Service Layer"]
            UserService["UserService<br/>(BCrypt hashing, role query)"]
            CourseService["CourseService<br/>(Catalog management, filtering)"]
            ModuleService["ModuleService<br/>(Hierarchical curriculum)"]
            LessonService["LessonService<br/>(Video & duration tracking)"]
            EnrollmentService["EnrollmentService<br/>(Progress calculation & audit)"]
            CertService["CertificateService<br/>(UUID generation & auto-issuance)"]
        end

        subgraph RepoLayer["Spring Data JPA Repositories"]
            UserRepo[("UserRepository")]
            CourseRepo[("CourseRepository")]
            ModuleRepo[("ModuleRepository")]
            LessonRepo[("LessonRepository")]
            EnrollRepo[("EnrollmentRepository")]
            ProgRepo[("ProgressRepository")]
            CertRepo[("CertificateRepository")]
            QuizRepo[("QuizRepository")]
        end
    end

    subgraph DataTier["Data Tier (Neon Serverless PostgreSQL 17 Cloud)"]
        Hikari["HikariCP Connection Pooler"]
        PGDB[("neondb PostgreSQL Database<br/>(Tables: user, course, module, lesson,<br/>enrollment, progress, certificate, quiz)")]
    end

    WebUI --> WebRedux
    WebRedux --> WebAxios
    WebAxios -->|HTTP Requests with JWT| CORS

    AdminUI --> AdminAuth
    AdminAuth --> AdminFetch
    AdminFetch -->|HTTP Requests with Admin JWT| CORS

    CORS --> SecurityChain
    SecurityChain --> JwtFilter
    JwtFilter --> Controllers

    AuthCtrl --> UserService
    CourseCtrl --> CourseService
    CourseCtrl --> ModuleService
    CourseCtrl --> LessonService
    StudentCtrl --> EnrollmentService
    StudentCtrl --> LessonService
    StudentCtrl --> CertService
    InstructorCtrl --> CourseService
    InstructorCtrl --> ModuleService
    InstructorCtrl --> LessonService
    AdminCtrl --> UserService
    AdminCtrl --> CourseService
    AdminCtrl --> EnrollmentService
    AdminCtrl --> CertService

    UserService --> UserRepo
    CourseService --> CourseRepo
    ModuleService --> ModuleRepo
    LessonService --> LessonRepo
    EnrollmentService --> EnrollRepo
    EnrollmentService --> ProgRepo
    CertService --> CertRepo

    UserRepo --> Hikari
    CourseRepo --> Hikari
    ModuleRepo --> Hikari
    LessonRepo --> Hikari
    EnrollRepo --> Hikari
    ProgRepo --> Hikari
    CertRepo --> Hikari
    QuizRepo --> Hikari

    Hikari --> PGDB
```

---

## 2. Tier Breakdown & Core Responsibilities

### 2.1 Frontend Tier (`Skillup-frontend/`)

The frontend application consists of two decoupled Single-Page Applications (SPAs) optimized for distinct personas:

#### A. Main E-Learning Platform (`skillup-website/`) — Port 5173
* **Framework**: React 19, TypeScript 5.8, Vite 5.4, Tailwind CSS 3.4.
* **State Management**: Redux Toolkit ([`store/index.ts`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/store/index.ts)) with decoupled slices for authentication (`authSlice.ts`) and course state (`courseSlice.ts`).
* **Client Architecture**:
  * **Axios HTTP Client** ([`client.ts`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/api/client.ts)): Auto-attaches `Bearer ${token}` from `localStorage` in request interceptors. Handles 401 Unauthorized responses by flushing credentials and redirecting to `/login`.
  * **Role-Based Routing** ([`App.tsx`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/App.tsx)): Uses React Router v7. Includes [`ProtectedRoute`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/components/ProtectedRoute.tsx) guards and [`RoleBasedRedirect`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/components/RoleBasedRedirect.tsx) to steer `STUDENT` users to `/student/dashboard` and `INSTRUCTOR` users to `/instructor/dashboard`.
* **Primary Pages**:
  * [`HomePage`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/pages/HomePage.tsx): Hero banner, featured courses carousel, platform statistics.
  * [`CoursesPage`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/pages/CoursesPage.tsx): Course catalog with search keyword debouncing, category tabs, and pagination.
  * [`CourseDetailPage`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/pages/CourseDetailPage.tsx): Syllabus breakdown, instructor bio, enrollment trigger, and course progress bar.
  * [`StudentDashboard`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/pages/StudentDashboard.tsx): Enrolled courses, completion rates, certificates earned, and quick resume links.
  * [`InstructorDashboard`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/pages/InstructorDashboard.tsx) & [`CourseContentManager`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/skillup-website/src/pages/CourseContentManager.tsx): Course authoring, module ordering, and lesson video upload management.

#### B. Administrative Dashboard (`admin-dashboard/`) — Port 5174
* **Framework**: React 19, TypeScript 5.8, Vite 6.3, Tailwind CSS, Lucide React icons, Recharts.
* **Authentication**: [`useAuth.tsx`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/admin-dashboard/src/hooks/useAuth.tsx) context provider persisting `admin_token` and verifying status against `/api/auth/validate`.
* **API Service** ([`apiService.ts`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/admin-dashboard/src/services/apiService.ts)): Type-safe fetch wrappers with parameter sanitization, error reporting, and retry logic.
* **Primary Pages**:
  * [`DashboardPage`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/admin-dashboard/src/pages/DashboardPage.tsx): High-level KPIs (Total Users, Enrolled Students, Active Instructors, Course Completion Velocity).
  * [`UsersPage`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/admin-dashboard/src/pages/UsersPage.tsx): User directory table with role filtering, account creation modal, edit profiles, and account deletion.
  * [`CoursesPage`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/admin-dashboard/src/pages/CoursesPage.tsx): Course moderation table, featuring/unfeaturing toggles, activate/deactivate switches, and deletion.
  * [`AnalyticsPage`](file:///D:/PROJECT_S/Skillup/Skillup-frontend/admin-dashboard/src/pages/AnalyticsPage.tsx): Interactive graphical trends using Recharts (Enrollment curves, category distribution, user growth).

---

### 2.2 Backend Tier (`skillup/`) — Port 8888

* **Framework**: Spring Boot 3.5.4 running on Java 17/25 with Tomcat embedded server.
* **Security & Authentication Framework**:
  * **Stateless Architecture**: Session creation policy configured to `SessionCreationPolicy.STATELESS` in [`SecurityConfig.java`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/config/SecurityConfig.java).
  * **CORS Policy**: Configured in `CorsConfigurationSource` to allow origins from local frontend ports (`http://localhost:*`, `http://127.0.0.1:*`) and production Render/Vercel domains with `credentials: true`.
  * **JWT Lifecycle** ([`JwtUtils.java`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/config/JwtUtils.java)):
    * HMAC-SHA256 signature generated with 256-bit secret key.
    * Claims payload contains `userId`, `email`, `role`, `name`, with standard 1-hour expiration (`3600000 ms`).
  * **Request Interception** ([`JwtAuthenticationFilter.java`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/config/JwtAuthenticationFilter.java)): Inspects `Authorization: Bearer <token>`, validates signature and expiration, extracts user role authorities (`ROLE_STUDENT`, `ROLE_INSTRUCTOR`, `ROLE_ADMIN`), and populates `SecurityContextHolder`.

#### Controller & Endpoint Architecture Matrix

| Controller | Route Base | Access Level | Responsibilities |
| :--- | :--- | :--- | :--- |
| [`UserController`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/controllers/UserController.java) | `/api` | Public & Authenticated | User registration (`/auth/register`), login (`/auth/login`), profile retrieval & update, public platform stats (`/users/stats`). |
| [`AuthController`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/controllers/AuthController.java) | `/api/auth` | Authenticated | Token verification and session validation (`/validate`). |
| [`CourseController`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/controllers/CourseController.java) | `/api/courses` | Public (GET) / Auth (Write) | Course catalog listing, category filtering (`/category/{cat}`), search (`/search`), course detail, and instructor module/lesson CRUD. |
| [`StudentController`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/controllers/StudentController.java) | `/api/student` | Role: `STUDENT` | Course enrollment (`/enroll/{id}`), unenrollment, lesson completion tracking (`/lessons/{id}/complete`), progress percentage calculation, and student dashboard stats. |
| [`InstructorController`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/controllers/InstructorController.java) | `/api/instructor` | Role: `INSTRUCTOR` | Course authoring (`/courses`), module hierarchy creation, lesson management, course-level student analytics, and enrollment statistics. |
| [`AdminController`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/controllers/AdminController.java) | `/api/admin` | Role: `ADMIN` | System user CRUD (`/users`), course moderation (`/courses/{id}/feature`, `/deactivate`), and aggregate platform analytics (`/analytics/overview`). |

---

### 2.3 Database Tier (PostgreSQL / Neon Serverless)

* **Engine**: PostgreSQL 17 LTS hosted on AWS us-east-1 (via Neon Serverless Pooler).
* **ORM & Persistence**: Hibernate 6.6 / Spring Data JPA 3.x.
* **Connection Pooling**: HikariCP with SSL requirement enabled (`sslmode=require&channel_binding=require`).
* **Schema Evolution**: Managed via `spring.jpa.hibernate.ddl-auto=update` with explicit audit timestamps (`@PrePersist`, `@PreUpdate`).

---

## 3. Database Entity Relationship (ER) Model

```mermaid
erDiagram
    USER ||--o{ COURSE : "creates / instructs"
    USER ||--o{ ENROLLMENT : "participates in"
    USER ||--o{ PROGRESS : "records"
    USER ||--o{ CERTIFICATE : "earns"

    COURSE ||--o{ MODULE : "contains"
    COURSE ||--o{ ENROLLMENT : "has enrollments"
    COURSE ||--o{ CERTIFICATE : "awards"

    MODULE ||--o{ LESSON : "contains"
    LESSON ||--o{ PROGRESS : "tracked by"
    LESSON ||--o{ QUIZ : "assessed by"

    USER {
        bigint id PK "IDENTITY"
        varchar email UK "NOT NULL, unique"
        varchar password "NOT NULL, BCrypt hashed"
        varchar role "NOT NULL, default 'STUDENT'"
        varchar name "NOT NULL"
        text bio "Optional biography"
        timestamp created_at "Audit created"
        timestamp updated_at "Audit updated"
    }

    COURSE {
        bigint id PK "IDENTITY"
        varchar title "NOT NULL"
        text description "Course summary & overview"
        varchar category "NOT NULL, length 100"
        text thumbnail_url "Course banner image"
        bigint instructor_id FK "References USER(id)"
        boolean featured "NOT NULL, default false"
        boolean active "NOT NULL, default true"
        timestamp created_at "Audit created"
        timestamp updated_at "Audit updated"
    }

    MODULE {
        bigint id PK "IDENTITY"
        varchar title "NOT NULL"
        bigint course_id FK "References COURSE(id)"
        integer module_order "Default 1"
        timestamp created_at "Audit created"
        timestamp updated_at "Audit updated"
    }

    LESSON {
        bigint id PK "IDENTITY"
        varchar title "NOT NULL"
        text video_url "Video stream/embed URL"
        integer duration_seconds "Default 0"
        bigint module_id FK "References MODULE(id)"
        integer lesson_order "Default 1"
        timestamp created_at "Audit created"
        timestamp updated_at "Audit updated"
    }

    ENROLLMENT {
        bigint user_id PK_FK "Composite PK part 1"
        bigint course_id PK_FK "Composite PK part 2"
        float progress "Default 0.0, range 0.0 - 100.0"
        date completion_date "Recorded upon 100% completion"
        timestamp enrolled_at "Enrollment timestamp"
    }

    PROGRESS {
        bigint id PK "IDENTITY"
        bigint user_id FK "References USER(id)"
        bigint lesson_id FK "References LESSON(id)"
        boolean completed "Default false"
        timestamp completed_at "Timestamp when marked done"
        timestamp created_at "Audit created"
    }

    CERTIFICATE {
        bigint id PK "IDENTITY"
        bigint user_id FK "References USER(id)"
        bigint course_id FK "References COURSE(id)"
        text cert_url "Link to certificate document"
        date issued_at "Date issued"
        varchar cert_uid UK "Unique UUID string"
        timestamp created_at "Audit created"
    }

    QUIZ {
        bigint id PK "IDENTITY"
        bigint lesson_id FK "References LESSON(id)"
        jsonb questions "JSON structure of questions & answers"
        integer passing_score "Default 70"
        timestamp created_at "Audit created"
        timestamp updated_at "Audit updated"
    }
```

---

## 4. End-to-End Operational Workflows

### 4.1 Workflow 1: Authentication & Role-Based Authorization

```mermaid
sequenceDiagram
    autonumber
    actor User as Client (Browser)
    participant UI as React UI (Website / Admin)
    participant ClientAPI as Axios / ApiService
    participant SpringSec as JwtAuthenticationFilter
    participant Ctrl as UserController / AuthController
    participant Svc as UserService
    participant DB as PostgreSQL Database

    User->>UI: Submit credentials (Email & Password)
    UI->>ClientAPI: POST /api/auth/login {email, password}
    ClientAPI->>Ctrl: Forward request over HTTP
    Ctrl->>Svc: checkPassword(rawPassword, encodedPassword)
    Svc->>DB: SELECT * FROM "user" WHERE email = ?
    DB-->>Svc: User Record (id, email, passwordHash, role)
    Svc-->>Ctrl: Password matches (BCrypt verified)
    Ctrl->>Ctrl: JwtUtils.generateTokenForUser(user)
    Ctrl-->>ClientAPI: 200 OK {success: true, token: "JWT...", user: {id, role, name}}
    ClientAPI->>UI: Save token & user in localStorage
    UI->>UI: Redirect based on role (STUDENT -> /student/dashboard, INSTRUCTOR -> /instructor/dashboard, ADMIN -> /dashboard)

    Note over User, DB: Subsequent Authenticated Requests
    User->>UI: Navigate to Protected View
    UI->>ClientAPI: GET /api/student/dashboard
    ClientAPI->>SpringSec: Request with Header "Authorization: Bearer <JWT>"
    SpringSec->>SpringSec: JwtUtils.extractUsername & isTokenValid
    SpringSec->>SpringSec: SecurityContextHolder.setAuthentication(token, roles)
    SpringSec->>Ctrl: Proceed to StudentController
    Ctrl-->>UI: 200 OK Protected Data
```

---

### 4.2 Workflow 2: Student Learning, Progress Tracking & Certification

```mermaid
sequenceDiagram
    autonumber
    actor Student as Student User
    participant WebUI as skillup-website (:5173)
    participant StudCtrl as StudentController
    participant EnrollSvc as EnrollmentService
    participant CertSvc as CertificateService
    participant DB as PostgreSQL Database

    Student->>WebUI: Click "Enroll Now" on Course Detail Page
    WebUI->>StudCtrl: POST /api/student/enroll/{courseId} (with JWT)
    StudCtrl->>EnrollSvc: enrollStudent(userId, courseId)
    EnrollSvc->>DB: INSERT INTO enrollment (user_id, course_id, progress, enrolled_at)
    DB-->>StudCtrl: Enrollment established
    StudCtrl-->>WebUI: 200 OK {success: true, message: "Enrolled successfully"}

    Student->>WebUI: Watch Lesson Video & Click "Mark as Complete"
    WebUI->>StudCtrl: POST /api/student/lessons/{lessonId}/complete
    StudCtrl->>EnrollSvc: completeLesson(userId, lessonId)
    EnrollSvc->>DB: UPSERT INTO progress (user_id, lesson_id, completed=true, completed_at=NOW())
    EnrollSvc->>EnrollSvc: Calculate updated progress % = (completedLessons / totalLessons) * 100
    EnrollSvc->>DB: UPDATE enrollment SET progress = ? WHERE user_id=? AND course_id=?
    
    alt Progress reaches 100%
        EnrollSvc->>CertSvc: issueCertificate(userId, courseId)
        CertSvc->>DB: INSERT INTO certificate (user_id, course_id, cert_uid=UUID, issued_at=CURDATE())
        CertSvc-->>StudCtrl: Certificate entity created
    end
    
    StudCtrl-->>WebUI: 200 OK {progress: 100.0, certificate: {...}}
    WebUI-->>Student: Update Progress Bar & Display "Download Certificate" banner
```

---

### 4.3 Workflow 3: Instructor Course Authoring & Curriculum Management

```mermaid
sequenceDiagram
    autonumber
    actor Instructor as Instructor User
    participant WebUI as skillup-website (:5173)
    participant InstCtrl as InstructorController
    participant CourseSvc as CourseService
    participant ModSvc as ModuleService
    participant LessSvc as LessonService
    participant DB as PostgreSQL Database

    Instructor->>WebUI: Fill Course Creation Form (Title, Description, Category, Thumbnail)
    WebUI->>InstCtrl: POST /api/instructor/courses {title, description, category, thumbnailUrl}
    InstCtrl->>CourseSvc: createCourse(dto, instructorId)
    CourseSvc->>DB: INSERT INTO course (title, description, category, instructor_id, active=true)
    DB-->>InstCtrl: Course created with generated ID
    InstCtrl-->>WebUI: 201 Created {courseId: 101}

    Instructor->>WebUI: Add Modules in Course Content Manager
    WebUI->>InstCtrl: POST /api/instructor/courses/101/modules {title: "Module 1", moduleOrder: 1}
    InstCtrl->>ModSvc: createModule(courseId, dto)
    ModSvc->>DB: INSERT INTO module (course_id, title, module_order)
    DB-->>InstCtrl: Module created with generated ID

    Instructor->>WebUI: Add Lessons under Module
    WebUI->>InstCtrl: POST /api/instructor/modules/{moduleId}/lessons {title, videoUrl, durationSeconds}
    InstCtrl->>LessSvc: createLesson(moduleId, dto)
    LessSvc->>DB: INSERT INTO lesson (module_id, title, video_url, duration_seconds)
    DB-->>WebUI: 200 OK {lessonId: 501, status: "Published"}
```

---

### 4.4 Workflow 4: Platform Administration, Moderation & Governance

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant AdminUI as admin-dashboard (:5174)
    participant AdminCtrl as AdminController
    participant DB as PostgreSQL Database

    Admin->>AdminUI: Open Admin Dashboard Home
    AdminUI->>AdminCtrl: GET /api/admin/analytics/overview (with Admin JWT)
    AdminCtrl->>AdminCtrl: Verify user.getRole() == "ADMIN"
    AdminCtrl->>DB: COUNT(*) FROM "user", course, enrollment
    DB-->>AdminCtrl: Aggregate counts & percentages
    AdminCtrl-->>AdminUI: 200 OK {totalUsers, totalCourses, totalEnrollments, completionRate}
    AdminUI-->>Admin: Render Recharts KPI visualizations

    Admin->>AdminUI: Toggle "Featured" or "Deactivate" status on Course
    AdminUI->>AdminCtrl: PUT /api/admin/courses/{courseId}/feature
    AdminCtrl->>DB: UPDATE course SET featured = true WHERE id = ?
    DB-->>AdminCtrl: 1 row affected
    AdminCtrl-->>AdminUI: 200 OK {message: "Course featured successfully"}
    AdminUI-->>Admin: Instant UI badge update
```

---

## 5. Security Architecture & Data Protection

1. **Password Encryption**: Sensitive user credentials are encrypted with the industry-standard BCrypt one-way hashing function before storage in PostgreSQL. Passwords are never serialized in API responses due to `@JsonIgnore` on [`User.password`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/models/User.java#L32-L33).
2. **Stateless JWT Claims**: Every token carries subject email, user ID, user display name, and role. Token validation is decoupled from database lookups, ensuring high throughput and resilience.
3. **Role-Based Access Control (RBAC)**: Enforced both at the Spring Security filter chain layer and programmatically across controller methods (`ADMIN`, `INSTRUCTOR`, `STUDENT`).
4. **CORS Hardening**: Strict origin whitelisting in [`SecurityConfig.java`](file:///D:/PROJECT_S/Skillup/skillup/src/main/java/com/example/skillup/config/SecurityConfig.java) permits authenticated cross-origin requests exclusively from vetted local development and cloud production origins.
5. **Referential Integrity**: Cascading strategies (`CascadeType.ALL`) on parent entities (e.g. Course deletion cascades to Modules and Lessons), paired with foreign key constraints, preserve schema consistency.
