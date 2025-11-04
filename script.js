// Game setup
const totalLevels = 3;
let currentLevel = 1;

const levelsContainer = document.getElementById('levels');
const progress = document.getElementById('progress');
const aiInsight = document.getElementById('aiInsight');

// Create level circles
for (let i = 1; i <= totalLevels; i++) {
  const level = document.createElement('div');
  level.classList.add('level');
  level.textContent = `L${i}`;
  level.dataset.level = i;
  if (i === 1) level.classList.add('active');
  levelsContainer.appendChild(level);
}

const levelTasks = {
  1: "Solve: What is 5 + 3?",
  2: "Type 'AI Rocks' in the box below.",
  3: "Click the finish button to complete the game!"
};

// Display Level 1 task
showLevelTask(currentLevel);

function showLevelTask(levelNum) {
  let message = "";

  if (levelNum === 1) {
    message = levelTasks[levelNum];
    aiInsight.innerHTML = `💡 Level ${levelNum}: ${message}`;

    // Ask user for answer
    const input = document.createElement("input");
    input.placeholder = "Enter your answer";
    input.type = "text";
    input.style.marginTop = "15px";

    const btn = document.createElement("button");
    btn.textContent = "Submit";
    btn.onclick = () => {
      if (input.value === "8") nextLevel();
      else aiInsight.innerHTML = "❌ Try again! Hint: It’s addition!";
    };

    aiInsight.appendChild(document.createElement("br"));
    aiInsight.appendChild(input);
    aiInsight.appendChild(btn);

  } else if (levelNum === 2) {
    message = levelTasks[levelNum];
    aiInsight.innerHTML = `💡 Level ${levelNum}: ${message}`;

    const input = document.createElement("input");
    input.placeholder = "Type here";
    input.type = "text";
    input.style.marginTop = "15px";

    const btn = document.createElement("button");
    btn.textContent = "Submit";
    btn.onclick = () => {
      if (input.value.trim().toLowerCase() === "ai rocks") nextLevel();
      else aiInsight.innerHTML = "🤖 AI says: Try typing exactly 'AI Rocks'";
    };

    aiInsight.appendChild(document.createElement("br"));
    aiInsight.appendChild(input);
    aiInsight.appendChild(btn);

  } else if (levelNum === 3) {
    message = levelTasks[levelNum];
    aiInsight.innerHTML = `💡 Level ${levelNum}: ${message}`;

    const btn = document.createElement("button");
    btn.textContent = "Finish Game 🎉";
    btn.onclick = () => {
      aiInsight.innerHTML = "🏆 Congratulations! You completed all levels!";
      progress.style.width = "100%";
    };

    aiInsight.appendChild(document.createElement("br"));
    aiInsight.appendChild(btn);
  }
}

function nextLevel() {
  if (currentLevel < totalLevels) {
    currentLevel++;
    updateProgress();
    document.querySelectorAll('.level')[currentLevel - 1].classList.add('active');
    aiInsight.innerHTML = "🌟 Level Up! Preparing your next task...";
    setTimeout(() => showLevelTask(currentLevel), 1500);
  }
}

function updateProgress() {
  const percent = ((currentLevel - 1) / (totalLevels - 1)) * 100;
  progress.style.width = `${percent}%`;
}




