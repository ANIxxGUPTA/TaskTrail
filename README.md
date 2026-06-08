# 🧭 TaskTrail

TaskTrail is a modern, portfolio-ready, gamified task tracker designed to make productivity fun. Instead of ordinary "to-do" lists, TaskTrail turns daily objectives, tasks, and goals into **Missions** across various **Guilds** (categories). Completing missions earns you **Experience Points (XP)**, allowing you to level up your status from a Novice Adventurer to a Legendary Hero!

This project is built from scratch using only core web technologies (**HTML, CSS, and Vanilla JavaScript**). It is designed to be beginner-friendly, clean, responsive, and completely ready to run directly in the browser with no build steps or dependencies.

---

## 🚀 Live Demo

*   **Live GitHub Pages URL:** [https://anixxgupta.github.io/TaskTrail/](https://anixxgupta.github.io/TaskTrail/)
*   **Vercel Deployment:** [Deploy TaskTrail on Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FANIxxGUPTA%2FTaskTrail) (Deploy in seconds with one click)

---

## 🛠️ Tech Stack

*   **HTML5:** Structured semantic markup.
*   **CSS3:** Custom variables (design tokens), flexbox, grid, glassmorphic designs, and dynamic level-up animation triggers.
*   **JavaScript (ES6):** State management, DOM events, array filtering/mapping, dynamic templates, and Local Storage integration.

---

## 📂 Project Structure

```text
TaskTrail/
│
├── index.html       # Application structures, landing section, forms, and layout anchors
├── style.css        # Designs, visual palettes, responsive breakpoints, animations
├── script.js        # Logic, state engines, local storage hooks, XP counters, and levels
├── .gitignore       # Tells Git which files to exclude from source control
└── README.md        # Documentation, setup walkthroughs, Git instructions, and code overview
```

---

## 🎮 Core Features

1.  **Missions over To-Dos:** Write objectives and assign difficulty rankings (**Bronze 🥉, Silver 🥈, Gold 🥇**). Each difficulty offers different XP amounts.
2.  **RPG Status Dashboard:** Track your Level and progress towards leveling up using a real-time experience bar. Leveling up triggers a visual card pulse!
3.  **Guild Categories:** Categorize tasks into **Study 📚, Work 💼, Personal 👤, or Fitness ⚡**.
4.  **Live Filter & Status Row:** Toggle active/completed filters or specific categories on-the-fly.
5.  **Interactive Stats Grid:** Visual indicators for Total, Active, and Completed missions.
6.  **Local Storage Engine:** Keeps all missions, levels, and progress persistent across page reloads.
7.  **Dynamic Motivational Engine:** Displays a random RPG quote whenever you add, delete, or modify quests.

---

## 💻 Running the App Locally

Since the project uses pure vanilla technology, there is **no compiler or package server required**. 

### Method 1: Direct Run (Easiest)
1. Navigate into the `TaskTrail` directory on your computer.
2. Double-click `index.html` to open it in Google Chrome, Microsoft Edge, Firefox, or Safari.

### Method 2: Live Server (Recommended)
1. If you are using **Visual Studio Code**, install the extension called **Live Server**.
2. Right-click `index.html` inside VS Code and choose **Open with Live Server**. This will automatically reload the page in your browser whenever you save updates!

---

## 📚 Coding Concepts Explained (For Beginners)

Here are the key programming concepts you'll learn by studying the TaskTrail source files:

*   **State Management:** In [script.js](file:///c:/Users/user/Desktop/ANI/Projects/TaskTrail/script.js), we hold data in a central `state` object. The UI is just a visual reflection of this data.
*   **DOM Manipulation:** We use JavaScript to select HTML containers (e.g. `document.getElementById`) and dynamically inject elements using Template Literals and the `appendChild` method.
*   **Event Listeners:** The app waits for user actions using `.addEventListener`. We capture form submissions (`submit`), category button selections (`click`), and completion toggles (`change`).
*   **Array Methods:**
    *   `.filter()` is used to selectively display missions based on their category/status.
    *   `.findIndex()` helps locate individual missions inside our array to perform updates or deletions.
    *   `.unshift()` places newly created missions at the top of our list.
    *   `.reduce()` is used during the first startup to tally XP points from previously completed tasks.
*   **Local Storage (`localStorage`):** A browser-level storage mechanism. We use `JSON.stringify` to turn our JavaScript state object into a text string to save it, and `JSON.parse` to turn it back into a JavaScript object when the page loads.

---

## 🐙 Git & GitHub Preparation

Follow these steps to initialize Git and upload TaskTrail to your online GitHub account.

### Step 1: Open Terminal/Console
Open **Git Bash**, **Command Prompt (CMD)**, or **PowerShell** and navigate to your project directory:
```bash
cd "/path/to/your/projects/TaskTrail"
```

### Step 2: Initialize Git Repository
Run the initialization command to begin tracking changes:
```bash
git init
```

### Step 3: Stage and Commit the Code
Prepare your files and make your first local version snapshot:
```bash
git add .
git commit -m "First commit: Initialize TaskTrail dashboard, styles, and logic"
```

### Step 4: Create a GitHub Repository
1. Go to [github.com](https://github.com) and log in.
2. Click **New** (or the **+** icon in the top right corner) to create a new repository.
3. Name your repository `TaskTrail`.
4. Leave it as **Public** and **do NOT** check "Add a README", "Add .gitignore", or "Choose a license" (we already created these!).
5. Click **Create repository**.

### Step 5: Link Local Repository to GitHub & Push
Copy the remote repository URL shown on GitHub and run the following commands in your terminal (using your GitHub account name, `ANIxxGUPTA`):
```bash
# Rename the default branch to 'main'
git branch -M main

# Add the link connecting your computer to GitHub
git remote add origin https://github.com/ANIxxGUPTA/TaskTrail.git

# Push your code up to GitHub
git push -u origin main
```

---

## 🌐 Deploying Online (Free Hosting)

Publish your TaskTrail portfolio site to the world!

### Option 1: Vercel Deployment (Highly Recommended)
Vercel is extremely fast and hooks directly into your GitHub account:
1. Visit [vercel.com](https://vercel.com) and create a free account.
2. Click **Add New** and select **Project**.
3. Choose **Import** next to your `TaskTrail` repository under your linked GitHub account.
4. Keep the default settings (Vercel automatically detects it's an HTML/CSS/JS project with no build commands).
5. Click **Deploy**.
6. Within a minute, your project will be online, and Vercel will give you a public URL (e.g. `task-trail-yourusername.vercel.app`).

### Option 2: GitHub Pages
Since there is no build step, you can also host this site directly through GitHub:
1. Open your repository on **github.com**.
2. Click on **Settings** (gear icon in the top navigation bar).
3. Scroll down on the left sidebar and click on **Pages**.
4. Under the **Build and deployment** section, look for the **Branch** dropdown.
5. Change it from **None** to **main**, and ensure the directory next to it is set to **/(root)**.
6. Click **Save**.
7. Wait 1-2 minutes. Refresh the settings page, and you will see a banner at the top of the section showing your live URL: `https://anixxgupta.github.io/TaskTrail/`.
