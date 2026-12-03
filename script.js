
"use strict";

/* =========================================================
   SKILLMAP - OJT PREPARATION AND INTERNSHIP MATCHING SYSTEM
   Complete JavaScript for index.html
   ========================================================= */


/* =========================================================
   1. CONFIGURATION
   ========================================================= */

const ACCOUNTS_KEY = "skillMapAccounts";
const INTERNSHIPS_KEY = "skillMapInternships";

const LOCATIONS = [
    "All Locations",
    "Davao City",
    "Cagayan de Oro",
    "General Santos City",
    "Butuan City",
    "Iligan City",
    "Malaybalay City",
    "Zamboanga City"
];

const DEFAULT_STUDENT = {
    name: "",
    email: "",
    course: "",
    about: "I am a student preparing for my On-the-Job Training.",
    skills: [],
    projects: [],
    certificates: [],
    achievements: []
};


/* =========================================================
   2. SAMPLE INTERNSHIP LISTINGS
   These are fictional demonstration opportunities.
   They are NOT verified vacancies.
   ========================================================= */

const DEFAULT_INTERNSHIPS = [
    {
        id: 1,
        title: "Web Development Intern",
        company: "TechNova Solutions",
        category: "Software",
        location: "Davao City",
        duration: "3-6 Months",
        description: "Assist developers in creating and maintaining responsive websites and web applications.",
        skills: ["HTML", "CSS", "JavaScript", "Git"],
        demo: true
    },
    {
        id: 2,
        title: "IT Support Intern",
        company: "DigitalCore Services",
        category: "IT",
        location: "Cagayan de Oro",
        duration: "3 Months",
        description: "Help troubleshoot computer problems, install software, and provide technical support.",
        skills: ["Computer Troubleshooting", "Networking", "Windows", "Communication"],
        demo: true
    },
    {
        id: 3,
        title: "Junior Software Developer Intern",
        company: "CodeBridge Technologies",
        category: "Software",
        location: "General Santos City",
        duration: "4-6 Months",
        description: "Work with developers to test, debug, and improve software applications.",
        skills: ["Java", "JavaScript", "Problem Solving", "Git"],
        demo: true
    },
    {
        id: 4,
        title: "Database Management Intern",
        company: "DataSphere Solutions",
        category: "Data",
        location: "Davao City",
        duration: "3-4 Months",
        description: "Assist in organizing, updating, and maintaining company databases.",
        skills: ["SQL", "Database Management", "Excel", "Attention to Detail"],
        demo: true
    },
    {
        id: 5,
        title: "UI/UX Design Intern",
        company: "CreativePixel Studio",
        category: "Design",
        location: "Cagayan de Oro",
        duration: "3 Months",
        description: "Help create wireframes, prototypes, and user-friendly interface designs.",
        skills: ["Figma", "UI Design", "UX Design", "Creativity"],
        demo: true
    },
    {
        id: 6,
        title: "Computer Technician Intern",
        company: "NextGen Computer Services",
        category: "IT",
        location: "Malaybalay City",
        duration: "3 Months",
        description: "Assist with computer maintenance, hardware installation, and network troubleshooting.",
        skills: ["Computer Hardware", "Computer Troubleshooting", "Networking"],
        demo: true
    },
    {
        id: 7,
        title: "Frontend Developer Intern",
        company: "PixelCraft Development",
        category: "Software",
        location: "Butuan City",
        duration: "4 Months",
        description: "Develop website interfaces and improve website responsiveness.",
        skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
        demo: true
    },
    {
        id: 8,
        title: "IT Operations Intern",
        company: "CloudLink Systems",
        category: "IT",
        location: "Iligan City",
        duration: "3-6 Months",
        description: "Support daily IT operations and assist with technical documentation.",
        skills: ["Networking", "Windows", "Documentation", "Communication"],
        demo: true
    },
    {
        id: 9,
        title: "Data Analyst Intern",
        company: "Insight Analytics Group",
        category: "Data",
        location: "Davao City",
        duration: "4 Months",
        description: "Assist in preparing reports, cleaning datasets, and creating data visualizations.",
        skills: ["Excel", "SQL", "Data Analysis", "Critical Thinking"],
        demo: true
    },
    {
        id: 10,
        title: "Graphic Design Intern",
        company: "VisualWorks Creative",
        category: "Design",
        location: "Zamboanga City",
        duration: "3 Months",
        description: "Create digital graphics and assist with visual content for company projects.",
        skills: ["Canva", "Photoshop", "Graphic Design", "Creativity"],
        demo: true
    },
    {
        id: 11,
        title: "Digital Marketing Intern",
        company: "MarketReach Media",
        category: "Marketing",
        location: "General Santos City",
        duration: "3 Months",
        description: "Help prepare social media content and assist with digital marketing campaigns.",
        skills: ["Social Media Management", "Content Writing", "Communication", "Canva"],
        demo: true
    },
    {
        id: 12,
        title: "Mobile App Developer Intern",
        company: "AppWorks Studio",
        category: "Software",
        location: "Cagayan de Oro",
        duration: "4-6 Months",
        description: "Assist in developing, testing, and improving mobile application features.",
        skills: ["Java", "JavaScript", "Problem Solving", "Git"],
        demo: true
    }
];


/* =========================================================
   3. APPLICATION VARIABLES
   ========================================================= */

let accounts = loadAccounts();
let sharedInternships = loadInternships();

let currentUser = null;
let currentAccountId = null;
let currentRole = "student";

let selectedInternshipId = null;
let currentModalType = null;
let editingInternshipId = null;

let data = {
    student: clone(DEFAULT_STUDENT),
    internships: sharedInternships,
    applications: []
};


/* =========================================================
   4. GENERAL HELPER FUNCTIONS
   ========================================================= */

function clone(value) {
    return JSON.parse(JSON.stringify(value));
}

function getElement(id) {
    return document.getElementById(id);
}

function setText(id, value) {
    const element = getElement(id);

    if (element) {
        element.textContent = value ?? "";
    }
}

function setHTML(id, value) {
    const element = getElement(id);

    if (element) {
        element.innerHTML = value;
    }
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return replacements[character];
    });
}

function createId() {
    return Date.now() + Math.floor(Math.random() * 10000);
}

function normalizeSkill(skill) {
    return String(skill || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}

function showElement(id) {
    getElement(id)?.classList.remove("hidden");
}

function hideElement(id) {
    getElement(id)?.classList.add("hidden");
}

function setError(id, message) {
    setText(id, message);
}


/* =========================================================
   5. ACCOUNT STORAGE
   ========================================================= */

function loadAccounts() {
    try {
        const saved = localStorage.getItem(ACCOUNTS_KEY);

        if (saved) {
            const parsed = JSON.parse(saved);

            if (Array.isArray(parsed)) {
                // Add a default administrator if one does not exist.
                const hasAdmin = parsed.some(account =>
                    account.username?.toLowerCase() === "admin"
                );

                if (!hasAdmin) {
                    parsed.push(createDefaultAdmin());
                }

                return parsed;
            }
        }
    } catch (error) {
        console.error("Account loading error:", error);
    }

    return [createDefaultAdmin()];
}

function createDefaultAdmin() {
    return {
        id: "admin-account",
        name: "Administrator",
        username: "admin",
        email: "admin@skillmap.local",
        password: "admin123",
        course: "Administrator",
        role: "admin",
        student: null,
        applications: []
    };
}

function loadInternships() {
    try {
        const saved = localStorage.getItem(INTERNSHIPS_KEY);

        if (saved) {
            const parsed = JSON.parse(saved);

            if (Array.isArray(parsed)) {
                return parsed;
            }
        }
    } catch (error) {
        console.error("Internship loading error:", error);
    }

    return clone(DEFAULT_INTERNSHIPS);
}


/* =========================================================
   6. SAVE DATA
   ========================================================= */

function saveData() {
    try {
        // Save shared internship listings.
        localStorage.setItem(
            INTERNSHIPS_KEY,
            JSON.stringify(sharedInternships)
        );

        data.internships = sharedInternships;

        // Save the current student's personal information.
        if (currentAccountId && currentRole === "student") {
            const account = accounts.find(item =>
                item.id === currentAccountId
            );

            if (account) {
                account.student = clone(data.student);
                account.applications = clone(data.applications);
            }
        }

        // Save all accounts.
        localStorage.setItem(
            ACCOUNTS_KEY,
            JSON.stringify(accounts)
        );

    } catch (error) {
        console.error("Saving error:", error);
        alert("Unable to save your information. Browser storage may be full.");
    }
}


/* =========================================================
   7. LOAD STUDENT ACCOUNT DATA
   ========================================================= */

function loadAccountData(account) {
    data = {
        student: account.student
            ? clone(account.student)
            : {
                ...clone(DEFAULT_STUDENT),
                name: account.name,
                email: account.email,
                course: account.course
            },

        internships: sharedInternships,

        applications: Array.isArray(account.applications)
            ? clone(account.applications)
            : []
    };
}


/* =========================================================
   8. LOCATION FILTER
   ========================================================= */

function populateLocationFilter() {
    const locationFilter = getElement("locationFilter");

    if (!locationFilter) return;

    const previousValue = locationFilter.value;

    locationFilter.innerHTML = LOCATIONS.map(location => `
        <option value="${escapeHTML(location)}">
            ${escapeHTML(location)}
        </option>
    `).join("");

    locationFilter.value = LOCATIONS.includes(previousValue)
        ? previousValue
        : "All Locations";
}


/* =========================================================
   9. LOGIN AND REGISTRATION
   ========================================================= */

function showRegisterForm() {
    hideElement("loginForm");
    showElement("registerForm");

    setError("loginError", "");
    setError("registerError", "");
}

function showLoginForm() {
    showElement("loginForm");
    hideElement("registerForm");

    setError("loginError", "");
    setError("registerError", "");
}


/* Register a new student */

function registerAccount(event) {
    event.preventDefault();

    const name = getElement("registerName").value.trim();
    const username = getElement("registerUsername").value.trim();
    const email = getElement("registerEmail").value.trim().toLowerCase();
    const course = getElement("registerCourse").value.trim();
    const password = getElement("registerPassword").value;
    const confirmPassword = getElement("confirmPassword").value;

    const error = getElement("registerError");

    error.textContent = "";

    if (!name || !username || !email || !course || !password) {
        error.textContent = "Please complete all fields.";
        return;
    }

    if (username.length < 3) {
        error.textContent = "Username must have at least 3 characters.";
        return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        error.textContent = "Username can only contain letters, numbers, and underscores.";
        return;
    }

    if (password.length < 6) {
        error.textContent = "Password must have at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        error.textContent = "Passwords do not match.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        error.textContent = "Please enter a valid email address.";
        return;
    }

    const accountExists = accounts.some(account => {
        return (
            account.username.toLowerCase() === username.toLowerCase() ||
            account.email.toLowerCase() === email
        );
    });

    if (accountExists) {
        error.textContent = "Username or email is already registered.";
        return;
    }

    const newAccount = {
        id: "student-" + createId(),
        name,
        username,
        email,
        password,
        course,
        role: "student",

        student: {
            ...clone(DEFAULT_STUDENT),
            name,
            email,
            course
        },

        applications: []
    };

    accounts.push(newAccount);

    try {
        localStorage.setItem(
            ACCOUNTS_KEY,
            JSON.stringify(accounts)
        );
    } catch (storageError) {
        accounts.pop();
        error.textContent = "Unable to create account. Browser storage may be full.";
        return;
    }

    getElement("registerForm").reset();

    showLoginForm();

    getElement("username").value = username;

    alert("Your account was created successfully. You can now log in.");
}


/* Login an existing account */

function handleLogin(event) {
    event.preventDefault();

    const username = getElement("username").value.trim().toLowerCase();
    const password = getElement("password").value;

    const error = getElement("loginError");

    const account = accounts.find(item => {
        const usernameMatches =
            item.username.toLowerCase() === username ||
            item.email.toLowerCase() === username;

        return usernameMatches && item.password === password;
    });

    if (!account) {
        error.textContent = "Incorrect username/email or password.";
        return;
    }

    error.textContent = "";

    currentAccountId = account.id;
    currentUser = account.username;
    currentRole = account.role;

    if (currentRole === "student") {
        loadAccountData(account);
    } else {
        data = {
            student: clone(DEFAULT_STUDENT),
            internships: sharedInternships,
            applications: []
        };
    }

    hideElement("loginPage");
    showElement("app");

    if (currentRole === "admin") {
        showElement("adminNav");
        hideElement("studentNav");
        hideElement("mobileNav");

        showPage("admin");
    } else {
        showElement("studentNav");
        hideElement("adminNav");
        showElement("mobileNav");

        showPage("dashboard");
    }

    renderAll();
}


/* Logout current account */

function logout() {
    saveData();

    currentUser = null;
    currentAccountId = null;
    currentRole = "student";

    data = {
        student: clone(DEFAULT_STUDENT),
        internships: sharedInternships,
        applications: []
    };

    showElement("loginPage");
    showElement("loginForm");

    hideElement("registerForm");
    hideElement("app");

    getElement("loginForm")?.reset();
    getElement("registerForm")?.reset();

    setError("loginError", "");
    setError("registerError", "");
}


/* =========================================================
   10. USER INFORMATION
   ========================================================= */

function updateUserInformation() {
    const displayName = currentRole === "admin"
        ? "Administrator"
        : data.student.name || "Student User";

    const roleName = currentRole === "admin"
        ? "Administrator"
        : "Student";

    setText("sidebarUserName", displayName);
    setText("topUserName", displayName);

    setText("sidebarUserRole", roleName);
    setText("topUserRole", roleName);

    setText("welcomeName", displayName);

    const initials = displayName
        .split(" ")
        .filter(Boolean)
        .map(word => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

    setText("sidebarAvatar", initials || "S");
    setText("topAvatar", initials || "S");
}


/* =========================================================
   11. PAGE NAVIGATION
   ========================================================= */

const PAGE_TITLES = {
    dashboard: "Dashboard",
    internships: "Find Internships",
    details: "Internship Details",
    applications: "My Applications",
    portfolio: "My Portfolio",
    profile: "My Profile",
    admin: "Administrator Dashboard",
    manage: "Manage Internships"
};

function showPage(pageName) {
    const adminPages = ["admin", "manage"];

    if (currentRole === "admin" && !adminPages.includes(pageName)) {
        pageName = "admin";
    }

    if (currentRole === "student" && adminPages.includes(pageName)) {
        pageName = "dashboard";
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
        page.classList.add("hidden");
    });

    const selectedPage = getElement(pageName);

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
        selectedPage.classList.add("active");
    }

    setText("pageHeading", PAGE_TITLES[pageName] || "SkillMap");

    document.querySelectorAll(".side-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    document.querySelectorAll(".mobile-nav button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    switch (pageName) {
        case "dashboard":
            renderDashboard();
            break;

        case "internships":
            renderInternships();
            break;

        case "applications":
            renderApplications();
            break;

        case "portfolio":
            renderPortfolio();
            break;

        case "profile":
            renderProfile();
            break;

        case "admin":
            renderAdminDashboard();
            break;

        case "manage":
            renderManageInternships();
            break;
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================================
   12. SKILL MATCHING SYSTEM
   ========================================================= */

function getStudentSkills() {
    return (data.student.skills || [])
        .map(skill => {
            return typeof skill === "string" ? skill : skill.name;
        })
        .filter(Boolean);
}

function calculateSkillMatch(internship) {
    const studentSkills = getStudentSkills().map(normalizeSkill);
    const requiredSkills = internship.skills || [];

    const matchedSkills = requiredSkills.filter(skill => {
        return studentSkills.includes(normalizeSkill(skill));
    });

    const missingSkills = requiredSkills.filter(skill => {
        return !studentSkills.includes(normalizeSkill(skill));
    });

    const percentage = requiredSkills.length === 0
        ? 0
        : Math.round(
            matchedSkills.length / requiredSkills.length * 100
        );

    let label = "Skills to Develop";

    if (percentage >= 80) {
        label = "Strong Match";
    } else if (percentage >= 60) {
        label = "Good Match";
    } else if (percentage >= 40) {
        label = "Partial Match";
    }

    return {
        percentage,
        matchedSkills,
        missingSkills,
        label
    };
}

function getMatchColor(percentage) {
    if (percentage >= 80) return "strong";
    if (percentage >= 60) return "good";
    if (percentage >= 40) return "partial";

    return "low";
}

function getAverageMatch() {
    if (sharedInternships.length === 0) return 0;

    const total = sharedInternships.reduce((sum, internship) => {
        return sum + calculateSkillMatch(internship).percentage;
    }, 0);

    return Math.round(total / sharedInternships.length);
}


/* =========================================================
   13. INTERNSHIP SEARCH AND FILTER
   ========================================================= */

function renderInternships() {
    const container = getElement("internshipList");

    if (!container) return;

    const search = (
        getElement("searchInput")?.value || ""
    ).trim().toLowerCase();

    const category =
        getElement("categoryFilter")?.value || "All";

    const location =
        getElement("locationFilter")?.value || "All Locations";

    let results = sharedInternships.filter(internship => {
        const searchableText = [
            internship.title,
            internship.company,
            internship.description,
            internship.location,
            ...(internship.skills || [])
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search);

        const matchesCategory =
            category === "All" ||
            internship.category === category;

        const matchesLocation =
            location === "All Locations" ||
            internship.location === location;

        return matchesSearch && matchesCategory && matchesLocation;
    });

    // Sort by the student's skill compatibility.
    results.sort((a, b) => {
        return calculateSkillMatch(b).percentage -
            calculateSkillMatch(a).percentage;
    });

    setText("internshipResultCount", results.length);

    if (results.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                <h3>No internships found</h3>
                <p>Try another keyword or change your filters.</p>
            </div>
        `;

        return;
    }

    container.innerHTML = results.map(internship => {
        const match = calculateSkillMatch(internship);
        const color = getMatchColor(match.percentage);

        return `
            <article class="internship-card">

                <div class="internship-card-top">
                    <span class="category-label">
                        ${escapeHTML(internship.category)}
                    </span>
                    <span class="demo-label">DEMO LISTING</span>
                </div>

                <div class="internship-info">
                    <h3>${escapeHTML(internship.title)}</h3>

                    <p class="company">
                        ${escapeHTML(internship.company)}
                    </p>

                    <p>📍 ${escapeHTML(internship.location)}</p>
                    <p>◷ ${escapeHTML(internship.duration)}</p>

                    <p class="internship-description">
                        ${escapeHTML(internship.description)}
                    </p>

                    <div class="tag-list">
                        ${(internship.skills || []).map(skill => `
                            <span class="tag">${escapeHTML(skill)}</span>
                        `).join("")}
                    </div>
                </div>

                <div class="match ${color}">
                    <strong>${match.percentage}%</strong>
                    <span>${escapeHTML(match.label)}</span>
                </div>

                <div class="progress">
                    <div
                        class="progress-bar"
                        style="width: ${match.percentage}%"
                    ></div>
                </div>

                <button
                    class="btn btn-primary btn-full"
                    type="button"
                    data-view-internship="${internship.id}"
                >
                    View Details
                </button>

            </article>
        `;
    }).join("");
}


/* =========================================================
   14. INTERNSHIP DETAILS
   ========================================================= */

function viewInternship(id) {
    const internship = sharedInternships.find(item =>
        Number(item.id) === Number(id)
    );

    if (!internship) return;

    selectedInternshipId = internship.id;

    const match = calculateSkillMatch(internship);

    setText("detailTitle", internship.title);
    setText("detailCompany", internship.company);
    setText("detailLocation", internship.location);
    setText("detailDuration", internship.duration);
    setText("detailMatch", `${match.percentage}%`);
    setText("detailDescription", internship.description);

    setText(
        "detailSkillExplanation",
        `${match.matchedSkills.length} of ${internship.skills.length} required skills match your profile.`
    );

    setHTML(
        "detailRequirements",
        internship.skills.map(skill => `
            <li>${escapeHTML(skill)}</li>
        `).join("")
    );

    setHTML(
        "detailMatchedSkills",
        match.matchedSkills.length
            ? match.matchedSkills.map(skill => `
                <span class="tag">${escapeHTML(skill)}</span>
            `).join("")
            : "<p>You have not added any matching skills yet.</p>"
    );

    setHTML(
        "detailMissingSkills",
        match.missingSkills.length
            ? match.missingSkills.map(skill => `
                <span class="tag">${escapeHTML(skill)}</span>
            `).join("")
            : "<p>You have all the listed required skills!</p>"
    );

    const alreadyApplied = data.applications.some(application =>
        Number(application.internshipId) === Number(id)
    );

    const applyButton = getElement("applyButton");

    if (applyButton) {
        applyButton.disabled = alreadyApplied;
        applyButton.textContent = alreadyApplied
            ? "Already Applied"
            : "Apply for Internship";
    }

    showPage("details");
}


/* =========================================================
   15. APPLY FOR INTERNSHIP
   ========================================================= */

function applyForInternship() {
    if (!selectedInternshipId || !currentAccountId) return;

    const internship = sharedInternships.find(item =>
        Number(item.id) === Number(selectedInternshipId)
    );

    if (!internship) return;

    const alreadyApplied = data.applications.some(application =>
        Number(application.internshipId) === Number(selectedInternshipId)
    );

    if (alreadyApplied) {
        alert("You have already applied for this internship.");
        return;
    }

    const application = {
        id: createId(),
        accountId: currentAccountId,
        studentName: data.student.name,
        studentEmail: data.student.email,
        internshipId: internship.id,
        title: internship.title,
        company: internship.company,
        location: internship.location,
        status: "Pending",
        dateApplied: new Date().toLocaleDateString()
    };

    data.applications.push(application);

    saveData();

    alert("Your application has been recorded in this demonstration.");

    renderApplications();
    renderDashboard();

    showPage("applications");
}


/* =========================================================
   16. APPLICATIONS PAGE
   ========================================================= */

function renderApplications() {
    const container = getElement("applicationList");

    if (!container) return;

    if (data.applications.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                <h3>No applications yet</h3>
                <p>Your internship applications will appear here.</p>
            </div>
        `;

        return;
    }

    container.innerHTML = data.applications.map(application => `
        <article class="application-item">

            <div class="application-main">
                <h3>${escapeHTML(application.title)}</h3>
                <p>${escapeHTML(application.company)}</p>
                <p>📍 ${escapeHTML(application.location)}</p>
                <small>
                    Applied: ${escapeHTML(application.dateApplied)}
                </small>
            </div>

            <span class="application-status">
                ${escapeHTML(application.status)}
            </span>

        </article>
    `).join("");
}


/* =========================================================
   17. STUDENT DASHBOARD
   ========================================================= */

function calculateProfileCompletion() {
    const student = data.student;

    const requiredFields = [
        student.name,
        student.email,
        student.course,
        student.about
    ];

    const completed = requiredFields.filter(value =>
        String(value || "").trim() !== ""
    ).length;

    let score = Math.round(
        completed / requiredFields.length * 70
    );

    if (student.skills.length > 0) score += 15;
    if (student.projects.length > 0) score += 5;
    if (student.certificates.length > 0) score += 5;
    if (student.achievements.length > 0) score += 5;

    return Math.min(score, 100);
}

function renderDashboard() {
    updateUserInformation();

    setText(
        "profileCompletion",
        `${calculateProfileCompletion()}%`
    );

    setText(
        "skillCount",
        data.student.skills.length
    );

    setText(
        "averageMatch",
        `${getAverageMatch()}%`
    );

    setText(
        "applicationCount",
        data.applications.length
    );
}


/* =========================================================
   18. STUDENT PROFILE
   ========================================================= */

function renderProfile() {
    const student = data.student;

    if (getElement("profileName")) {
        getElement("profileName").value = student.name || "";
    }

    if (getElement("profileEmail")) {
        getElement("profileEmail").value = student.email || "";
    }

    if (getElement("profileCourse")) {
        getElement("profileCourse").value = student.course || "";
    }
}

function saveProfile(event) {
    event.preventDefault();

    const name = getElement("profileName").value.trim();
    const email = getElement("profileEmail").value.trim().toLowerCase();
    const course = getElement("profileCourse").value.trim();

    if (!name || !email || !course) {
        alert("Please complete all profile fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    const emailUsedByAnotherAccount = accounts.some(account => {
        return account.id !== currentAccountId &&
            account.email.toLowerCase() === email;
    });

    if (emailUsedByAnotherAccount) {
        alert("This email is already used by another account.");
        return;
    }

    data.student.name = name;
    data.student.email = email;
    data.student.course = course;

    const account = accounts.find(item =>
        item.id === currentAccountId
    );

    if (account) {
        account.name = name;
        account.email = email;
        account.course = course;
    }

    saveData();

    updateUserInformation();
    renderDashboard();
    renderPortfolio();

    alert("Your profile has been updated.");
}


/* =========================================================
   19. STUDENT PORTFOLIO
   ========================================================= */

function renderPortfolio() {
    const student = data.student;

    setText("portfolioName", student.name);
    setText("portfolioCourse", student.course);
    setText("portfolioEmail", student.email);
    setText("portfolioAbout", student.about);

    const initials = (student.name || "Student")
        .split(" ")
        .filter(Boolean)
        .map(word => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

    setText("portfolioAvatar", initials);

    renderPortfolioSkills();
    renderPortfolioProjects();
    renderPortfolioCertificates();
    renderPortfolioAchievements();
}

function renderPortfolioSkills() {
    const container = getElement("portfolioSkills");

    if (!container) return;

    if (data.student.skills.length === 0) {
        container.innerHTML = "<p>No skills added yet.</p>";
        return;
    }

    container.innerHTML = data.student.skills.map((skill, index) => {
        const name = typeof skill === "string" ? skill : skill.name;
        const level = typeof skill === "string" ? "Beginner" : skill.level;

        return `
            <div class="portfolio-item">
                <div>
                    <strong>${escapeHTML(name)}</strong>
                    <small>${escapeHTML(level)}</small>
                </div>

                <button
                    class="btn btn-danger btn-small"
                    type="button"
                    data-remove-skill="${index}"
                >
                    Remove
                </button>
            </div>
        `;
    }).join("");
}

function renderPortfolioProjects() {
    const container = getElement("portfolioProjects");

    if (!container) return;

    if (data.student.projects.length === 0) {
        container.innerHTML = "<p>No projects added yet.</p>";
        return;
    }

    container.innerHTML = data.student.projects.map((project, index) => `
        <div class="portfolio-item">
            <div>
                <strong>${escapeHTML(project.name)}</strong>
                <p>${escapeHTML(project.description || "")}</p>
            </div>

            <button
                class="btn btn-danger btn-small"
                type="button"
                data-remove-project="${index}"
            >
                Remove
            </button>
        </div>
    `).join("");
}

function renderPortfolioCertificates() {
    const container = getElement("portfolioCertificates");

    if (!container) return;

    if (data.student.certificates.length === 0) {
        container.innerHTML = "<p>No certificates added yet.</p>";
        return;
    }

    container.innerHTML = data.student.certificates.map((certificate, index) => `
        <div class="portfolio-item">
            <strong>${escapeHTML(certificate)}</strong>

            <button
                class="btn btn-danger btn-small"
                type="button"
                data-remove-certificate="${index}"
            >
                Remove
            </button>
        </div>
    `).join("");
}

function renderPortfolioAchievements() {
    const container = getElement("portfolioAchievements");

    if (!container) return;

    if (data.student.achievements.length === 0) {
        container.innerHTML = "<p>No achievements added yet.</p>";
        return;
    }

    container.innerHTML = data.student.achievements.map((achievement, index) => `
        <div class="portfolio-item">
            <strong>${escapeHTML(achievement)}</strong>

            <button
                class="btn btn-danger btn-small"
                type="button"
                data-remove-achievement="${index}"
            >
                Remove
            </button>
        </div>
    `).join("");
}


/* =========================================================
   20. PORTFOLIO MODAL
   ========================================================= */

function openPortfolioModal(type) {
    currentModalType = type;

    const modal = getElement("modal");

    if (!modal) return;

    const titles = {
        skill: "Add Skill",
        project: "Add Project",
        certificate: "Add Certificate",
        achievement: "Add Achievement",
        about: "Edit About Me"
    };

    const labels = {
        skill: "Skill Name",
        project: "Project Name",
        certificate: "Certificate Name",
        achievement: "Achievement",
        about: "About Me"
    };

    setText("modalTitle", titles[type] || "Add Information");
    setText("fieldLabel", labels[type] || "Name");

    const input = getElement("modalInput");
    const description = getElement("descriptionInput");

    if (input) input.value = "";
    if (description) description.value = "";

    hideElement("levelGroup");
    hideElement("descriptionGroup");

    if (type === "skill") {
        showElement("levelGroup");
    }

    if (type === "project") {
        showElement("descriptionGroup");
    }

    if (type === "about" && input) {
        input.value = data.student.about || "";
    }

    setText("errorMessage", "");

    modal.classList.add("show");

    input?.focus();
}

function closePortfolioModal() {
    getElement("modal")?.classList.remove("show");
    currentModalType = null;
}

function savePortfolioItem(event) {
    event.preventDefault();

    const value = getElement("modalInput").value.trim();
    const description = getElement("descriptionInput").value.trim();

    if (!value) {
        setText("errorMessage", "Please enter the required information.");
        return;
    }

    switch (currentModalType) {
        case "skill": {
            const duplicate = data.student.skills.some(skill => {
                const name = typeof skill === "string" ? skill : skill.name;

                return normalizeSkill(name) === normalizeSkill(value);
            });

            if (duplicate) {
                setText("errorMessage", "This skill is already in your portfolio.");
                return;
            }

            const level = getElement("skillLevel").value;

            data.student.skills.push({
                name: value,
                level
            });

            break;
        }

        case "project":
            data.student.projects.push({
                id: createId(),
                name: value,
                description
            });
            break;

        case "certificate":
            data.student.certificates.push(value);
            break;

        case "achievement":
            data.student.achievements.push(value);
            break;

        case "about":
            data.student.about = value;
            break;

        default:
            return;
    }

    saveData();

    closePortfolioModal();

    renderPortfolio();
    renderDashboard();
    renderInternships();

    alert("Portfolio updated successfully.");
}


/* =========================================================
   21. REMOVE PORTFOLIO ITEMS
   ========================================================= */

function removePortfolioItem(type, index) {
    const collections = {
        skill: "skills",
        project: "projects",
        certificate: "certificates",
        achievement: "achievements"
    };

    const collection = collections[type];

    if (!collection) return;

    if (!confirm("Are you sure you want to remove this item?")) {
        return;
    }

    data.student[collection].splice(index, 1);

    saveData();

    renderPortfolio();
    renderDashboard();
    renderInternships();
}


/* =========================================================
   22. ADMIN DASHBOARD
   ========================================================= */

function getAllApplications() {
    return accounts
        .filter(account => account.role === "student")
        .flatMap(account => {
            return (account.applications || []).map(application => ({
                ...application,
                studentName: account.name,
                studentEmail: account.email
            }));
        });
}

function renderAdminDashboard() {
    const students = accounts.filter(account =>
        account.role === "student"
    );

    const applications = getAllApplications();

    setText("adminInternshipCount", sharedInternships.length);
    setText("adminStudentCount", students.length);
    setText("adminApplicationCount", applications.length);

    const container = getElement("adminRecentApplications");

    if (!container) return;

    if (applications.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                <p>No student applications have been recorded yet.</p>
            </div>
        `;

        return;
    }

    container.innerHTML = `
        <div class="table-wrapper">
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Student</th>
                        <th>Email</th>
                        <th>Internship</th>
                        <th>Company</th>
                        <th>Date Applied</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    ${applications.map(application => `
                        <tr>
                            <td>${escapeHTML(application.studentName)}</td>
                            <td>${escapeHTML(application.studentEmail)}</td>
                            <td>${escapeHTML(application.title)}</td>
                            <td>${escapeHTML(application.company)}</td>
                            <td>${escapeHTML(application.dateApplied)}</td>
                            <td>${escapeHTML(application.status)}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}


/* =========================================================
   23. ADMIN - MANAGE INTERNSHIPS
   ========================================================= */

function renderManageInternships() {
    const container = getElement("manageInternshipList");

    if (!container) return;

    if (sharedInternships.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                <p>No internship listings available.</p>
            </div>
        `;

        return;
    }

    container.innerHTML = sharedInternships.map(internship => `
        <article class="application-item">

            <div>
                <h3>${escapeHTML(internship.title)}</h3>
                <p>${escapeHTML(internship.company)}</p>

                <p>
                    ${escapeHTML(internship.location)}
                    ·
                    ${escapeHTML(internship.category)}
                </p>

                <small>${escapeHTML(internship.duration)}</small>

                <p class="demo-notice">
                    Demo listing - not a verified vacancy
                </p>
            </div>

            <div class="admin-actions">
                <button
                    class="btn btn-outline btn-small"
                    type="button"
                    data-edit-internship="${internship.id}"
                >
                    Edit
                </button>

                <button
                    class="btn btn-danger btn-small"
                    type="button"
                    data-delete-internship="${internship.id}"
                >
                    Delete
                </button>
            </div>

        </article>
    `).join("");
}


/* =========================================================
   24. ADMIN - OPEN INTERNSHIP MODAL
   ========================================================= */

function openInternshipModal(id = null) {
    const modal = getElement("internshipModal");

    if (!modal) return;

    editingInternshipId = id;

    getElement("internshipForm")?.reset();

    setText("internshipFormError", "");

    if (id !== null) {
        const internship = sharedInternships.find(item =>
            Number(item.id) === Number(id)
        );

        if (!internship) return;

        setText("internshipModalTitle", "Edit Internship");

        getElement("editInternshipId").value = internship.id;
        getElement("newInternshipTitle").value = internship.title;
        getElement("newInternshipCompany").value = internship.company;
        getElement("newInternshipCategory").value = internship.category;
        getElement("newInternshipLocation").value = internship.location;
        getElement("newInternshipDuration").value = internship.duration;
        getElement("newInternshipDescription").value = internship.description;
        getElement("newInternshipSkills").value = internship.skills.join(", ");

    } else {
        setText("internshipModalTitle", "Add Internship");
        getElement("editInternshipId").value = "";
    }

    modal.classList.add("show");
}

function closeInternshipModal() {
    getElement("internshipModal")?.classList.remove("show");
    editingInternshipId = null;
}


/* =========================================================
   25. ADMIN - SAVE INTERNSHIP
   ========================================================= */

function saveInternship(event) {
    event.preventDefault();

    if (currentRole !== "admin") return;

    const title = getElement("newInternshipTitle").value.trim();
    const company = getElement("newInternshipCompany").value.trim();
    const category = getElement("newInternshipCategory").value;
    const location = getElement("newInternshipLocation").value;
    const duration = getElement("newInternshipDuration").value.trim();
    const description = getElement("newInternshipDescription").value.trim();

    const skills = getElement("newInternshipSkills").value
        .split(",")
        .map(skill => skill.trim())
        .filter(Boolean);

    if (
        !title ||
        !company ||
        !category ||
        !location ||
        !duration ||
        !description ||
        skills.length === 0
    ) {
        setText(
            "internshipFormError",
            "Please complete all fields and add at least one required skill."
        );

        return;
    }

    if (editingInternshipId !== null) {
        const internship = sharedInternships.find(item =>
            Number(item.id) === Number(editingInternshipId)
        );

        if (!internship) return;

        Object.assign(internship, {
            title,
            company,
            category,
            location,
            duration,
            description,
            skills,
            demo: true
        });

    } else {
        sharedInternships.push({
            id: createId(),
            title,
            company,
            category,
            location,
            duration,
            description,
            skills,
            demo: true
        });
    }

    data.internships = sharedInternships;

    saveData();

    closeInternshipModal();

    renderManageInternships();
    renderAdminDashboard();

    alert("Internship listing saved successfully.");
}


/* =========================================================
   26. ADMIN - DELETE INTERNSHIP
   ========================================================= */

function deleteInternship(id) {
    if (currentRole !== "admin") return;

    const internship = sharedInternships.find(item =>
        Number(item.id) === Number(id)
    );

    if (!internship) return;

    if (!confirm(`Are you sure you want to delete "${internship.title}"?`)) {
        return;
    }

    sharedInternships = sharedInternships.filter(item =>
        Number(item.id) !== Number(id)
    );

    data.internships = sharedInternships;

    saveData();

    renderManageInternships();
    renderAdminDashboard();
    renderInternships();

    alert("Internship deleted successfully.");
}


/* =========================================================
   27. RENDER ALL APPLICATION DATA
   ========================================================= */

function renderAll() {
    data.internships = sharedInternships;

    populateLocationFilter();

    updateUserInformation();

    if (currentRole === "student") {
        renderDashboard();
        renderInternships();
        renderApplications();
        renderPortfolio();
        renderProfile();
    }

    if (currentRole === "admin") {
        renderAdminDashboard();
        renderManageInternships();
    }
}


/* =========================================================
   28. EVENT LISTENERS
   ========================================================= */

function initializeEventListeners() {

    // LOGIN
    getElement("loginForm")?.addEventListener(
        "submit",
        handleLogin
    );

    // REGISTER
    getElement("registerForm")?.addEventListener(
        "submit",
        registerAccount
    );

    getElement("showRegister")?.addEventListener(
        "click",
        showRegisterForm
    );

    getElement("showLogin")?.addEventListener(
        "click",
        showLoginForm
    );

    // LOGOUT
    getElement("logoutButton")?.addEventListener(
        "click",
        logout
    );

    // SIDEBAR NAVIGATION
    document.querySelectorAll(".side-btn").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });

    // MOBILE NAVIGATION
    document.querySelectorAll(".mobile-nav button").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });

    // QUICK NAVIGATION
    document.querySelectorAll("[data-go]").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.go);
        });
    });

    // INTERNSHIP SEARCH
    getElement("searchInput")?.addEventListener(
        "input",
        renderInternships
    );

    getElement("categoryFilter")?.addEventListener(
        "change",
        renderInternships
    );

    getElement("locationFilter")?.addEventListener(
        "change",
        renderInternships
    );

    // VIEW INTERNSHIP
    getElement("internshipList")?.addEventListener("click", event => {
        const button = event.target.closest("[data-view-internship]");

        if (button) {
            viewInternship(button.dataset.viewInternship);
        }
    });

    // APPLY
    getElement("applyButton")?.addEventListener(
        "click",
        applyForInternship
    );

    // PROFILE
    getElement("profileForm")?.addEventListener(
        "submit",
        saveProfile
    );

    // PORTFOLIO MODAL OPEN
    document.querySelectorAll("[data-modal]").forEach(button => {
        button.addEventListener("click", () => {
            openPortfolioModal(button.dataset.modal);
        });
    });

    // PORTFOLIO MODAL CLOSE
    getElement("modalCloseButton")?.addEventListener(
        "click",
        closePortfolioModal
    );

    getElement("modalCancelButton")?.addEventListener(
        "click",
        closePortfolioModal
    );

    // PORTFOLIO MODAL SAVE
    getElement("modalForm")?.addEventListener(
        "submit",
        savePortfolioItem
    );

    // REMOVE PORTFOLIO ITEMS
    document.addEventListener("click", event => {
        const skillButton = event.target.closest("[data-remove-skill]");
        const projectButton = event.target.closest("[data-remove-project]");
        const certificateButton = event.target.closest("[data-remove-certificate]");
        const achievementButton = event.target.closest("[data-remove-achievement]");

        if (skillButton) {
            removePortfolioItem(
                "skill",
                Number(skillButton.dataset.removeSkill)
            );
        }

        if (projectButton) {
            removePortfolioItem(
                "project",
                Number(projectButton.dataset.removeProject)
            );
        }

        if (certificateButton) {
            removePortfolioItem(
                "certificate",
                Number(certificateButton.dataset.removeCertificate)
            );
        }

        if (achievementButton) {
            removePortfolioItem(
                "achievement",
                Number(achievementButton.dataset.removeAchievement)
            );
        }
    });

    // ADMIN ADD INTERNSHIP
    getElement("addInternshipButton")?.addEventListener(
        "click",
        () => openInternshipModal()
    );

    // ADMIN EDIT AND DELETE
    getElement("manageInternshipList")?.addEventListener("click", event => {
        const editButton = event.target.closest("[data-edit-internship]");
        const deleteButton = event.target.closest("[data-delete-internship]");

        if (editButton) {
            openInternshipModal(editButton.dataset.editInternship);
        }

        if (deleteButton) {
            deleteInternship(deleteButton.dataset.deleteInternship);
        }
    });

    // ADMIN FORM SAVE
    getElement("internshipForm")?.addEventListener(
        "submit",
        saveInternship
    );

    // ADMIN MODAL CLOSE
    getElement("internshipModalClose")?.addEventListener(
        "click",
        closeInternshipModal
    );

    getElement("internshipModalCancel")?.addEventListener(
        "click",
        closeInternshipModal
    );

    // CLOSE MODALS WHEN CLICKING OUTSIDE
    getElement("modal")?.addEventListener("click", event => {
        if (event.target.id === "modal") {
            closePortfolioModal();
        }
    });

    getElement("internshipModal")?.addEventListener("click", event => {
        if (event.target.id === "internshipModal") {
            closeInternshipModal();
        }
    });

    // ESCAPE KEY
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closePortfolioModal();
            closeInternshipModal();
        }
    });
}


/* =========================================================
   29. INITIALIZE SKILLMAP
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Save initial data if this is a new installation.
    try {
        if (!localStorage.getItem(ACCOUNTS_KEY)) {
            localStorage.setItem(
                ACCOUNTS_KEY,
                JSON.stringify(accounts)
            );
        }

        if (!localStorage.getItem(INTERNSHIPS_KEY)) {
            localStorage.setItem(
                INTERNSHIPS_KEY,
                JSON.stringify(sharedInternships)
            );
        }
    } catch (error) {
        console.error("Initial storage error:", error);
    }

    initializeEventListeners();

    populateLocationFilter();

    hideElement("app");
    showElement("loginPage");

    showElement("loginForm");
    hideElement("registerForm");

    console.log("SkillMap initialized successfully.");
});
