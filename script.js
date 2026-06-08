/**
 * TaskTrail - Simplified Script
 * ----------------------------------------------------
 * Manages task tracking (missions) using vanilla JavaScript.
 * Stripped of all gamification, XP, ranks, and complexity.
 */

// Central application state
let state = {
  missions: []
};

// Tracks the mission currently being edited
let editMissionId = null;

// Active filtering parameters
let activeCategoryFilter = "All";
let activeStatusFilter = "All";

// DOM elements
const missionForm = document.getElementById("mission-form");
const missionInput = document.getElementById("mission-input");
const categorySelect = document.getElementById("category-select");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const formTitle = document.getElementById("form-title");

const missionsContainer = document.getElementById("missions-container");

// Stats counters
const statTotal = document.getElementById("stat-total");
const statCompleted = document.getElementById("stat-completed");
const statActive = document.getElementById("stat-active");

// Filter buttons
const categoryFilterBtns = document.querySelectorAll(".filter-btn[data-category]");
const statusFilterBtns = document.querySelectorAll(".filter-btn[data-status]");

// --- Local Storage Helpers ---

function saveState() {
  localStorage.setItem("tasktrail_simple_state", JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem("tasktrail_simple_state");
  if (saved) {
    state = JSON.parse(saved);
  } else {
    // Default mock data for initial load
    state.missions = [
      { id: "1", title: "Practice JavaScript Arrays", category: "Study", completed: false },
      { id: "2", title: "Walk for 30 minutes", category: "Fitness", completed: true },
      { id: "3", title: "Complete design layout", category: "Work", completed: false }
    ];
    saveState();
  }
}

// --- Render Operations ---

function renderUI() {
  // 1. Calculate and update stats counters
  const total = state.missions.length;
  const completed = state.missions.filter(m => m.completed).length;
  const active = total - completed;

  statTotal.textContent = total;
  statCompleted.textContent = completed;
  statActive.textContent = active;

  // 2. Clear existing cards
  missionsContainer.innerHTML = "";

  // 3. Filter list
  const filtered = state.missions.filter(m => {
    const categoryMatches = (activeCategoryFilter === "All" || m.category === activeCategoryFilter);
    const statusMatches = (
      activeStatusFilter === "All" ||
      (activeStatusFilter === "Completed" && m.completed) ||
      (activeStatusFilter === "Pending" && !m.completed)
    );
    return categoryMatches && statusMatches;
  });

  // 4. Populate list or empty state
  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No missions found in this category.";
    missionsContainer.appendChild(empty);
  } else {
    filtered.forEach(mission => {
      const card = createMissionCard(mission);
      missionsContainer.appendChild(card);
    });
  }
}

function createMissionCard(mission) {
  const card = document.createElement("div");
  card.className = `mission-card cat-${mission.category.toLowerCase()} ${mission.completed ? 'completed' : ''}`;
  card.setAttribute("data-id", mission.id);

  card.innerHTML = `
    <input type="checkbox" class="checkbox-custom" ${mission.completed ? 'checked' : ''} aria-label="Toggle completed state">
    <div class="mission-info">
      <span class="tag-cat">${mission.category}</span>
      <span class="mission-title">${escapeHTML(mission.title)}</span>
    </div>
    <div class="mission-actions">
      <button class="action-link edit-link">Edit</button>
      <button class="action-link delete-link">Delete</button>
    </div>
  `;

  // Attach handlers
  card.querySelector(".checkbox-custom").addEventListener("change", () => toggleCompletion(mission.id));
  card.querySelector(".edit-link").addEventListener("click", () => startEdit(mission.id));
  card.querySelector(".delete-link").addEventListener("click", () => deleteMission(mission.id));

  return card;
}

// Helper to escape HTML tags to prevent cross-site scripting
function escapeHTML(str) {
  const div = document.createElement("div");
  div.innerText = str;
  return div.innerHTML;
}

// --- CRUD Operations ---

// Handle Add / Edit submit
missionForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const title = missionInput.value.trim();
  const category = categorySelect.value;

  if (!title) return;

  if (editMissionId) {
    // Update existing task
    const index = state.missions.findIndex(m => m.id === editMissionId);
    if (index !== -1) {
      state.missions[index].title = title;
      state.missions[index].category = category;
    }
    // Reset edit state
    editMissionId = null;
    submitBtn.textContent = "Add Mission";
    cancelEditBtn.style.display = "none";
    formTitle.textContent = "Create Mission";
  } else {
    // Create new task
    const newMission = {
      id: Date.now().toString(),
      title: title,
      category: category,
      completed: false
    };
    state.missions.unshift(newMission);
  }

  saveState();
  missionForm.reset();
  renderUI();
});

// Start editing a task
function startEdit(id) {
  const mission = state.missions.find(m => m.id === id);
  if (mission) {
    editMissionId = id;
    missionInput.value = mission.title;
    categorySelect.value = mission.category;

    // Toggle form styling
    submitBtn.textContent = "Save Changes";
    cancelEditBtn.style.display = "inline-flex";
    formTitle.textContent = "Edit Mission";
    
    missionInput.focus();
  }
}

// Cancel editing
cancelEditBtn.addEventListener("click", function() {
  editMissionId = null;
  missionForm.reset();
  submitBtn.textContent = "Add Mission";
  cancelEditBtn.style.display = "none";
  formTitle.textContent = "Create Mission";
});

// Toggle checkbox status
function toggleCompletion(id) {
  const index = state.missions.findIndex(m => m.id === id);
  if (index !== -1) {
    state.missions[index].completed = !state.missions[index].completed;
    saveState();
    renderUI();
  }
}

// Delete task
function deleteMission(id) {
  state.missions = state.missions.filter(m => m.id !== id);
  
  if (editMissionId === id) {
    editMissionId = null;
    missionForm.reset();
    submitBtn.textContent = "Add Mission";
    cancelEditBtn.style.display = "none";
    formTitle.textContent = "Create Mission";
  }

  saveState();
  renderUI();
}

// --- Filter Event Listeners ---

categoryFilterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    categoryFilterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategoryFilter = btn.getAttribute("data-category");
    renderUI();
  });
});

statusFilterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    statusFilterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeStatusFilter = btn.getAttribute("data-status");
    renderUI();
  });
});

// --- Initialize App ---

window.addEventListener("DOMContentLoaded", () => {
  loadState();
  renderUI();
});
