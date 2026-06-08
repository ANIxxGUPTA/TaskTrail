/**
 * TaskTrail - Main JavaScript Controller
 * ----------------------------------------------------
 * This script manages the application state, handles DOM updates,
 * calculates gaming-style XP and levels, and persists data to Local Storage.
 * 
 * It is fully commented to help beginners understand core programming concepts:
 * - Variable Declarations & State
 * - Event Listeners
 * - Array Operations (filter, map, findIndex)
 * - DOM Manipulation (querySelector, createElement, classList)
 * - Local Storage persistence
 */

// ==========================================================================
// 1. APPLICATION STATE
// ==========================================================================
// We keep our data in a central "state" object. Any changes to this state
// will be saved to Local Storage and then re-rendered on the screen.
let state = {
  missions: [],
  xp: 0,
  level: 1
};

// We also track the ID of the mission we are currently editing (if any)
let editMissionId = null;

// RPG-style motivational messages that randomly rotate
const motivationalQuotes = [
  "Every small quest completed leads to a legendary story! ⚔️",
  "XP is rising. Keep pushing your limits! 🚀",
  "Bronze, Silver, or Gold—every mission matters! 🛡️",
  "Level Up is just around the corner. Focus up! 🎯",
  "A champion is defined by their daily goals. 🌟",
  "Consistency is your greatest superpower. ⚡",
  "Great things are done by a series of small missions brought together. 🧭"
];

// Current filter selections (defaults to showing everything)
let activeCategoryFilter = "All";
let activeStatusFilter = "All";

// ==========================================================================
// 2. DOM ELEMENT REFERENCES
// ==========================================================================
// We select HTML elements using their ID or Class so we can interact with them.
const missionForm = document.getElementById("mission-form");
const missionInput = document.getElementById("mission-input");
const categorySelect = document.getElementById("category-select");
const difficultySelect = document.getElementById("difficulty-select");

const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const formTitle = document.getElementById("form-title");

const missionsContainer = document.getElementById("missions-container");
const quoteText = document.getElementById("quote-text");

// Stats counters
const statTotal = document.getElementById("stat-total");
const statCompleted = document.getElementById("stat-completed");
const statPending = document.getElementById("stat-pending");

// Level panel
const levelValue = document.getElementById("level-value");
const levelRank = document.getElementById("level-rank");
const xpCurrent = document.getElementById("xp-current");
const xpRequired = document.getElementById("xp-required");
const xpProgressBar = document.getElementById("xp-progress-bar");
const levelCard = document.getElementById("level-card");

// Filter buttons
const categoryFilterBtns = document.querySelectorAll(".filter-btn[data-category]");
const statusFilterBtns = document.querySelectorAll(".filter-btn[data-status]");

// ==========================================================================
// 3. CORE LOGIC & XP FORMULAS
// ==========================================================================

/**
 * Calculates XP gained based on the mission difficulty rank.
 * @param {string} difficulty - 'Bronze', 'Silver', or 'Gold'
 * @returns {number} XP value
 */
function getXpValue(difficulty) {
  switch (difficulty) {
    case 'Gold': return 30;
    case 'Silver': return 20;
    case 'Bronze':
    default: return 10;
  }
}

/**
 * Calculates Level based on total XP.
 * Rule: Each level requires 100 XP (e.g. Level 1: 0-99 XP, Level 2: 100-199 XP, etc.)
 * @param {number} xp - Current total XP
 * @returns {number} Calculated level
 */
function calculateLevel(xp) {
  // Math.floor rounds down to the nearest whole number.
  // Level 1 starts at 0 XP, Level 2 at 100 XP, etc.
  return Math.floor(xp / 100) + 1;
}

/**
 * Maps levels to descriptive RPG rank titles.
 * @param {number} level 
 * @returns {string} Rank name
 */
function getLevelRankTitle(level) {
  if (level <= 2) return "Novice Adventurer 🪵";
  if (level <= 4) return "Pathfinder Explorer 🧭";
  if (level <= 6) return "Skill Master ⚔️";
  return "Legendary Hero 👑";
}

/**
 * Saves current state into localStorage.
 */
function saveState() {
  localStorage.setItem("tasktrail_state", JSON.stringify(state));
}

/**
 * Loads state from localStorage. If none exists, creates default values.
 */
function loadState() {
  const savedData = localStorage.getItem("tasktrail_state");
  if (savedData) {
    state = JSON.parse(savedData);
  } else {
    // Default initial data to make the app look alive immediately
    state.missions = [
      { id: "1", title: "Practice JavaScript Arrays", category: "Study", difficulty: "Silver", completed: false },
      { id: "2", title: "Walk for 30 minutes", category: "Fitness", difficulty: "Bronze", completed: true },
      { id: "3", title: "Complete design layout markup", category: "Work", difficulty: "Gold", completed: false }
    ];
    // Calculate initial XP based on completed default missions
    state.xp = state.missions.reduce((totalXp, m) => {
      return totalXp + (m.completed ? getXpValue(m.difficulty) : 0);
    }, 0);
    state.level = calculateLevel(state.xp);
    saveState();
  }
}

// ==========================================================================
// 4. RENDERING & UI UPDATES
// ==========================================================================

/**
 * Re-draws the UI elements based on the current state.
 */
function renderUI() {
  // A. UPDATE LEVEL & PROGRESS
  const currentLvl = calculateLevel(state.xp);
  
  // Visual Level-Up alert trigger if level increases!
  if (currentLvl > state.level) {
    triggerLevelUpFlash();
  }
  state.level = currentLvl;

  levelValue.textContent = state.level;
  levelRank.textContent = getLevelRankTitle(state.level);
  
  // Calculate relative XP progress towards the next level
  const xpInCurrentLevel = state.xp % 100;
  xpCurrent.textContent = xpInCurrentLevel;
  xpRequired.textContent = 100;
  
  // Set the progress bar width percentage
  xpProgressBar.style.width = `${xpInCurrentLevel}%`;

  // B. UPDATE STATS COUNTERS
  const totalCount = state.missions.length;
  const completedCount = state.missions.filter(m => m.completed).length;
  const pendingCount = totalCount - completedCount;

  statTotal.textContent = totalCount;
  statCompleted.textContent = completedCount;
  statPending.textContent = pendingCount;

  // C. FILTER AND RENDER MISSIONS LIST
  missionsContainer.innerHTML = ""; // Clear existing elements

  // Filter state list based on selected filters
  const filteredMissions = state.missions.filter(m => {
    const categoryMatches = (activeCategoryFilter === "All" || m.category === activeCategoryFilter);
    const statusMatches = (
      activeStatusFilter === "All" ||
      (activeStatusFilter === "Completed" && m.completed) ||
      (activeStatusFilter === "Pending" && !m.completed)
    );
    return categoryMatches && statusMatches;
  });

  // If list is empty, show a friendly empty state
  if (filteredMissions.length === 0) {
    renderEmptyState();
  } else {
    // Generate list nodes
    filteredMissions.forEach(mission => {
      const card = createMissionCardElement(mission);
      missionsContainer.appendChild(card);
    });
  }
}

/**
 * Creates and structures a DOM element for a single Mission card.
 * @param {object} mission - The mission details object
 * @returns {HTMLElement} Custom formatted mission list card
 */
function createMissionCardElement(mission) {
  const card = document.createElement("div");
  // Apply classes based on completion and category
  card.className = `mission-card cat-${mission.category.toLowerCase()} ${mission.completed ? 'completed' : ''}`;
  card.setAttribute("data-id", mission.id);

  // Set category emoji
  let catEmoji = "🛡️";
  if (mission.category === "Study") catEmoji = "📚";
  if (mission.category === "Work") catEmoji = "💼";
  if (mission.category === "Personal") catEmoji = "👤";
  if (mission.category === "Fitness") catEmoji = "⚡";

  // Set difficulty badge emoji
  let diffEmoji = "🥉";
  if (mission.difficulty === "Silver") diffEmoji = "🥈";
  if (mission.difficulty === "Gold") diffEmoji = "🥇";

  card.innerHTML = `
    <div class="checkbox-wrapper">
      <input type="checkbox" class="checkbox-custom" ${mission.completed ? 'checked' : ''} aria-label="Mark mission completed">
    </div>
    <div class="mission-info">
      <div class="mission-tags">
        <span class="tag tag-cat">${catEmoji} ${mission.category}</span>
        <span class="tag tag-difficulty diff-${mission.difficulty.toLowerCase()}">${diffEmoji} ${mission.difficulty} (${getXpValue(mission.difficulty)} XP)</span>
      </div>
      <div class="mission-title">${escapeHTML(mission.title)}</div>
    </div>
    <div class="mission-actions">
      <button class="action-btn edit-btn" title="Edit Mission">✏️</button>
      <button class="action-btn delete-btn" title="Delete Mission">🗑️</button>
    </div>
  `;

  // Attach Event Listeners to actions inside the card dynamically
  const checkbox = card.querySelector(".checkbox-custom");
  checkbox.addEventListener("change", () => toggleMissionCompletion(mission.id));

  const editBtn = card.querySelector(".edit-btn");
  editBtn.addEventListener("click", () => startEditMission(mission.id));

  const deleteBtn = card.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => deleteMission(mission.id));

  return card;
}

/**
 * Renders an interactive empty state graphic into the lists container.
 */
function renderEmptyState() {
  const emptyDiv = document.createElement("div");
  emptyDiv.className = "empty-state";
  
  let title = "No Active Quests";
  let desc = "Ready to launch a new mission? Select a category above to get started.";
  let icon = "🗺️";

  if (activeStatusFilter === "Completed") {
    title = "No Completed Quests";
    desc = "Finish missions to claim your XP and levels!";
    icon = "⚔️";
  } else if (activeCategoryFilter !== "All") {
    title = `No ${activeCategoryFilter} Quests`;
    desc = `Launch your first quest in the ${activeCategoryFilter} category!`;
    icon = "🚀";
  }

  emptyDiv.innerHTML = `
    <div class="empty-icon">${icon}</div>
    <div class="empty-title">${title}</div>
    <div class="empty-desc">${desc}</div>
  `;
  missionsContainer.appendChild(emptyDiv);
}

/**
 * Visual feedback effects for when a user advances a level.
 */
function triggerLevelUpFlash() {
  levelCard.classList.add("level-up-flash");
  
  // Play a brief CSS pulsing animation, then remove it
  setTimeout(() => {
    levelCard.classList.remove("level-up-flash");
  }, 3000);
}

/**
 * Helper function to escape HTML text, preventing script injection.
 */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.innerText = str;
  return div.innerHTML;
}

/**
 * Fetches a random quote from the quote array and displays it.
 */
function displayRandomQuote() {
  const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
  quoteText.textContent = motivationalQuotes[randomIndex];
}

// ==========================================================================
// 5. CRUD OPERATIONS (CREATE, READ, UPDATE, DELETE)
// ==========================================================================

/**
 * Submits the create/edit form.
 */
missionForm.addEventListener("submit", function(e) {
  e.preventDefault(); // Prevents reloading the page

  const title = missionInput.value.trim();
  const category = categorySelect.value;
  const difficulty = difficultySelect.value;

  if (!title) return; // Ignore submit if input is empty

  if (editMissionId) {
    // ---- UPDATE EXISTING MISSION ----
    const index = state.missions.findIndex(m => m.id === editMissionId);
    if (index !== -1) {
      const oldMission = state.missions[index];
      
      // Calculate XP change if completion status is checked and difficulty changed
      if (oldMission.completed) {
        state.xp = state.xp - getXpValue(oldMission.difficulty) + getXpValue(difficulty);
      }
      
      // Update properties
      state.missions[index].title = title;
      state.missions[index].category = category;
      state.missions[index].difficulty = difficulty;
      
      // Reset edit state
      editMissionId = null;
      submitBtn.innerHTML = "Launch Mission 🚀";
      cancelEditBtn.style.display = "none";
      formTitle.innerHTML = "🏆 Launch a New Mission";
    }
  } else {
    // ---- CREATE NEW MISSION ----
    const newMission = {
      id: Date.now().toString(), // Generate a unique ID using current timestamp
      title: title,
      category: category,
      difficulty: difficulty,
      completed: false
    };
    
    state.missions.unshift(newMission); // Add new mission to the beginning of the list
  }

  // Save changes, reset form, and redraw UI
  saveState();
  missionForm.reset();
  renderUI();
  displayRandomQuote();
});

/**
 * Toggles a mission's completion state and adds/subtracts the corresponding XP.
 */
function toggleMissionCompletion(id) {
  const index = state.missions.findIndex(m => m.id === id);
  if (index !== -1) {
    const mission = state.missions[index];
    mission.completed = !mission.completed;

    const xpEarned = getXpValue(mission.difficulty);
    if (mission.completed) {
      state.xp += xpEarned;
    } else {
      state.xp = Math.max(0, state.xp - xpEarned); // XP cannot drop below 0
    }

    saveState();
    renderUI();
  }
}

/**
 * Populates the input form with existing mission data, putting the form into "Edit" mode.
 */
function startEditMission(id) {
  const mission = state.missions.find(m => m.id === id);
  if (mission) {
    editMissionId = id;
    missionInput.value = mission.title;
    categorySelect.value = mission.category;
    difficultySelect.value = mission.difficulty;

    // Toggle button layout and title to show edit mode
    submitBtn.innerHTML = "Update Mission 💾";
    cancelEditBtn.style.display = "inline-flex";
    formTitle.innerHTML = "✏️ Modify Active Mission";
    
    // Scroll form into view for mobile users
    missionForm.scrollIntoView({ behavior: 'smooth' });
    missionInput.focus();
  }
}

// Cancels the current edit state and resets the form layout
cancelEditBtn.addEventListener("click", function() {
  editMissionId = null;
  missionForm.reset();
  submitBtn.innerHTML = "Launch Mission 🚀";
  cancelEditBtn.style.display = "none";
  formTitle.innerHTML = "🏆 Launch a New Mission";
});

/**
 * Deletes a mission. Reverts XP if the deleted mission was completed.
 */
function deleteMission(id) {
  const index = state.missions.findIndex(m => m.id === id);
  if (index !== -1) {
    const deletedMission = state.missions[index];
    
    // Deduct completed task XP from totals
    if (deletedMission.completed) {
      state.xp = Math.max(0, state.xp - getXpValue(deletedMission.difficulty));
    }

    // Remove from array
    state.missions.splice(index, 1);

    // If we were editing this specific mission, reset edit state
    if (editMissionId === id) {
      editMissionId = null;
      missionForm.reset();
      submitBtn.innerHTML = "Launch Mission 🚀";
      cancelEditBtn.style.display = "none";
      formTitle.innerHTML = "🏆 Launch a New Mission";
    }

    saveState();
    renderUI();
    displayRandomQuote();
  }
}

// ==========================================================================
// 6. FILTER SELECTION EVENTS
// ==========================================================================

// Setup Category Filter Buttons (All, Study, Work, etc.)
categoryFilterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active class from other buttons in the category filter row
    categoryFilterBtns.forEach(b => b.classList.remove("active"));
    
    // Highlight selected button
    btn.classList.add("active");
    
    // Update filtering value and re-render
    activeCategoryFilter = btn.getAttribute("data-category");
    renderUI();
  });
});

// Setup Status Filter Buttons (All, Pending, Completed)
statusFilterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active class from other buttons in the status filter row
    statusFilterBtns.forEach(b => b.classList.remove("active"));
    
    // Highlight selected button
    btn.classList.add("active");
    
    // Update filtering value and re-render
    activeStatusFilter = btn.getAttribute("data-status");
    renderUI();
  });
});

// ==========================================================================
// 7. APP INITIALIZATION
// ==========================================================================
// This code runs when the page finishes loading.
window.addEventListener("DOMContentLoaded", () => {
  loadState();
  renderUI();
  displayRandomQuote();
});
