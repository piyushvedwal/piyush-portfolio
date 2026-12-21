window.DETAIL = {
  overview: [
    "SAMS is a Student Attendance Management System I built on my own. Teachers mark attendance, students and parents follow it, and administrators get reports and alerts on patterns that need a person to look at them.",
    "It has four roles (administrator, teacher, student and parent), each with its own screens. The original app is written in Python with Streamlit and SQLite. The demo on this page is a browser version of the same rules.",
    "All the data is fictional: 48 students, 4 teachers, 8 classes and a little over eight weeks of history that is generated relative to today's date."
  ],
  problem: [
    "Paper registers make it hard to answer simple questions: what is a student's percentage right now, how many more classes can they miss, and who has quietly stopped coming.",
    "SAMS keeps one record per student per class meeting and builds everything from it. Students see where they stand before it is too late, parents hear about absences, and staff see low attendance and unusual patterns without searching for them."
  ],
  features: [
    { t: "Roster marking", d: "Present, Absent, Late or Excused with a note per student, All present and All absent buttons, and later corrections." },
    { t: "Student check-in codes", d: "A teacher opens a 6-character code that lasts a few minutes. Students mark themselves, and late check-ins are recorded as Late." },
    { t: "Proxy warnings", d: "Check-ins from one device for two students, or from a student on approved leave, are recorded and flagged for the teacher to review." },
    { t: "History and calendar", d: "Month view with class and status filters, search, a monthly summary and a list of every record." },
    { t: "Flags and leave", d: "Students can dispute a record or request leave. Approved leave turns recorded absences into Excused." },
    { t: "Alerts and escalation", d: "Absence notices, low attendance warnings below 75%, and escalation to staff below 60%. Alerts are shown inside the app." },
    { t: "Unusual-pattern detection", d: "Sudden drops, absence streaks, unusually empty class meetings and flagged check-ins." },
    { t: "Reports and exports", d: "Today, this week, this month, last 30 days, term to date or a custom range, exported to CSV, Excel or PDF." },
    { t: "Administration", d: "User management, enrolment, one-off timetable changes with notifications, settings and an audit log." }
  ],
  how: [
    { t: "1. Timetable becomes class meetings", d: "Weekly slots are expanded into dated meetings for any date range, with cancellations, room changes and time changes applied on top." },
    { t: "2. Attendance is saved", d: "The teacher saves a roster or students check in with a code. Unchanged rows are skipped, so saving twice does not duplicate anything." },
    { t: "3. Percentages are calculated", d: "Attendance percentage is (Present + Late) divided by (Present + Late + Absent). Excused classes are left out, so approved leave never lowers it." },
    { t: "4. Alerts go out", d: "Newly absent students and their parents are told. Threshold alerts repeat at most once a week per class, and a de-duplication key stops the same event notifying anyone twice." },
    { t: "5. Patterns are checked", d: "A sudden drop means the last 14 days are at least 30 points below the earlier record. A streak is 4 or more absences in a row. A class meeting is an outlier when it is more than 2.5 standard deviations and 25 points below that class's usual turnout." }
  ],
  build: [
    { t: "Rules separate from screens", d: "Percentages, marking, alerts, workflow and reports live in their own Python modules with no Streamlit code, so they can be tested directly." },
    { t: "One table per idea", d: "SQLite tables for users, classes, schedules, attendance, leave, flags, check-ins, notifications and the audit log. A unique key on student, class slot and date prevents duplicate records." },
    { t: "Passwords and lockout", d: "Passwords are stored as salted PBKDF2-HMAC-SHA256 hashes with 200,000 iterations. Five wrong attempts lock an account for five minutes; the four shared demo accounts are exempt so one visitor cannot lock out the next." },
    { t: "Check-ins are reviewed, not rejected", d: "The device signature is coarse and two identical phones can look alike, so a suspicious check-in is kept and flagged instead of being refused." },
    { t: "Explainable detection", d: "The pattern checks are plain statistics with fixed thresholds, so an administrator can see exactly why a student was listed." },
    { t: "Browser port", d: "For this demo I rewrote the rules in JavaScript with no framework and no build step, and kept the Python demo's random data generator so both produce the same data for the same date." }
  ],
  stack: [
    { t: "Python and Streamlit", d: "The original web app and its screens." },
    { t: "SQLite", d: "Storage for the original app." },
    { t: "pandas and Altair", d: "Aggregates, report tables and charts in the original." },
    { t: "openpyxl and fpdf2", d: "Excel and PDF export in the original." },
    { t: "pytest and GitHub Actions", d: "Rule tests and end-to-end app tests, run on every push to main." },
    { t: "JavaScript, HTML and CSS", d: "The browser demo, including its own small Excel and PDF writers." },
    { t: "localStorage and Web Crypto", d: "Demo data stays on your device; passwords are hashed with PBKDF2 in the browser." }
  ],
  testing: [
    "The original has 39 tests: rules such as percentages, check-in, notifications, leave, flags, schedule changes, pattern detection and exports, plus end-to-end runs of the app for every role. When I ran them on a weekday evening, 38 passed. The other one assumes only one class is waiting to be marked, so it depends on the time of day; it passed with the clock set to 8 am.",
    "The browser version has 33 tests. 27 repeat the original rule tests in JavaScript. The other 6 replay the same actions at six fixed times and compare attendance rows, notifications, alerts, statistics and CSV reports with the output of the Python code."
  ],
  limits: [
    "The web demo is not secure: sign-in and roles run in the browser, and anyone with developer tools can change the data.",
    "Data is per device. There is no shared server in the web demo.",
    "Alerts are shown inside the app only. Email, SMS and push are not connected.",
    "No multi-factor authentication, and the original database file is not encrypted at rest.",
    "No LMS integration, external API, native mobile apps, or barcode, QR or biometric hardware.",
    "Not load tested.",
    "No screen for creating classes or weekly timetable slots, so these come from the seeded demo data.",
    "The PDF export can only show Latin-1 characters."
  ],
  next: [
    "Screens to create classes, assign teachers and build the weekly timetable, which a real deployment needs.",
    "Move the role checks for leave decisions, check-in windows and timetable changes into the rule functions, so they do not depend on the screens.",
    "Email delivery for absence and low attendance alerts.",
    "A hosted database such as PostgreSQL with server-side sessions for a real deployment.",
    "Multi-factor authentication for administrators and automatic daily backups."
  ],
  demo: "https://sams-attendance-smoky.vercel.app/",
  srs: "/assets/srs/sams-attendance-srs.pdf",
  webNote: "This demo runs entirely in your browser: the Python rules were rewritten in JavaScript and the fictional data is stored on your device. Its sign-in and roles show how the system works but are not real security, and nothing is shared between devices."
};
