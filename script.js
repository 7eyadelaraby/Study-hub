
// Load saved data
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addSubject() {
    const input = document.getElementById("subjectInput");
    const name = input.value.trim();

    if (name === "") {
        alert("Please enter a subject!");
        return;
    }

    subjects.push(name);

    localStorage.setItem(
        "subjects",
        JSON.stringify(subjects)
    );

    input.value = "";
    displaySubjects();
}

function displaySubjects() {
    const list = document.getElementById("subjectList");
    list.innerHTML = "";

    subjects.forEach(function(subject, index) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = subject;

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.onclick = function() {
            const newName = prompt("Enter new subject name:");

            if (newName !== null && newName.trim() !== "") {
                subjects[index] = newName.trim();

                localStorage.setItem(
                    "subjects",
                    JSON.stringify(subjects)
                );

                displaySubjects();
            }
        };

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            subjects.splice(index, 1);

            localStorage.setItem(
                "subjects",
                JSON.stringify(subjects)
            );

            displaySubjects();
        };

        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });

    document.getElementById("subjectCount").textContent = subjects.length;
}

function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.style.width = "auto";

        checkbox.addEventListener("change", function() {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            updateCompletedCount();
        });

        const span = document.createElement("span");
        span.textContent = " " + task.name;

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.onclick = function() {
            const newName = prompt("Enter new task name:");

            if (newName !== null && newName.trim() !== "") {
                tasks[index].name = newName.trim();
                saveTasks();
                displayTasks();
            }
        };

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });

    updateCompletedCount();
}



// Add Task
function addTask() {
    const input = document.getElementById("taskInput");
    const name = input.value.trim();

    if (name === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: name,
        completed: false
    });

    saveTasks();
    input.value = "";
    displayTasks();
}

// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCompletedCount() {
    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    document.getElementById("completedCount").textContent = completed;

    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("subjectCount").textContent = subjects.length;

    const percentage = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    document.getElementById("progressPercentage").textContent =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";
}

// Timer
let timeLeft = 25 * 60;
let timerInterval = null;
let studyStreak = Number(localStorage.getItem("studyStreak")) || 0;

let lastStudyDate = localStorage.getItem("lastStudyDate") || "";

let totalStudySeconds =
    Number(localStorage.getItem("totalStudySeconds")) || 0;
    let completedSessions =
    Number(localStorage.getItem("completedSessions")) || 0;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}


function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function() {
        if (timeLeft > 0) {
            timeLeft--;
            totalStudySeconds++;

            localStorage.setItem("totalStudySeconds", totalStudySeconds);

            updateTimerDisplay();
            displayTotalStudyTime();

           
                    } else {
            clearInterval(timerInterval);
            timerInterval = null;

            completedSessions++;
            localStorage.setItem("completedSessions", completedSessions);
            displayCompletedSessions();
            updateStudyStreak();

            alert("Time is up! Great job!");
        }
    }, 1000);
}
function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    timeLeft = 25 * 60;
    updateTimerDisplay();
}

// Start Website
displaySubjects();
displayTasks();
updateTimerDisplay();


// Dark Mode
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("themeToggle");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        button.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
}

// Load Saved Theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("themeToggle").textContent = "☀️ Light Mode";
}

// Weekly Study Planner

let plans = JSON.parse(localStorage.getItem("plans")) || [];

function addPlan() {
    const day = document.getElementById("planDay").value;
    const input = document.getElementById("planInput");
    const planName = input.value.trim();

    if (planName === "") {
        alert("Please enter your study plan!");
        return;
    }

    plans.push({
    day: day,
    name: planName,
    completed: false
});

    localStorage.setItem("plans", JSON.stringify(plans));

    input.value = "";
    displayPlans();
}
function displayPlans() {
    const list = document.getElementById("planList");
    list.innerHTML = "";

    const daysOrder = [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
    ];

    daysOrder.forEach(function(day) {
        const dayPlans = plans
            .map(function(plan, index) {
                return { ...plan, originalIndex: index };
            })
            .filter(function(plan) {
                return plan.day === day;
            });

        if (dayPlans.length === 0) return;

        const heading = document.createElement("h3");
        heading.textContent = day;
        list.appendChild(heading);

        dayPlans.forEach(function(plan) {
            const index = plan.originalIndex;

            const li = document.createElement("li");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = plan.completed || false;

            checkbox.onchange = function() {
                plans[index].completed = checkbox.checked;
                localStorage.setItem("plans", JSON.stringify(plans));
                displayPlans();
            };

            const span = document.createElement("span");
            span.textContent = plan.name;

            if (plan.completed) {
                span.style.textDecoration = "line-through";
            }

            li.appendChild(checkbox);
            li.appendChild(span);

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";

            editBtn.onclick = function() {
                const newName = prompt("Enter the new plan name:", plan.name);

                if (newName === null || newName.trim() === "") return;

                const newDay = prompt("Enter the new day:", plan.day);

                if (newDay === null || newDay.trim() === "") return;

                plans[index].name = newName.trim();
                plans[index].day = newDay.trim();

                localStorage.setItem("plans", JSON.stringify(plans));
                displayPlans();
            };

            li.appendChild(editBtn);

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.onclick = function() {
                plans.splice(index, 1);
                localStorage.setItem("plans", JSON.stringify(plans));
                displayPlans();
            };

                        li.appendChild(deleteBtn);
            list.appendChild(li);
        });
    });
}
    function displayTotalStudyTime() {
    const totalMinutes = Math.floor(totalStudySeconds / 60);

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    document.getElementById("totalStudyTime").textContent =
        hours + " Hours " + minutes + " Minutes";
}

displayTotalStudyTime();

function displayCompletedSessions() {
    document.getElementById("completedSessions").textContent =
        completedSessions;
}

displayCompletedSessions();

let dailyGoal = Number(localStorage.getItem("dailyGoal")) || 120;

function saveGoal() {
    const input = document.getElementById("dailyGoal");

    dailyGoal = Number(input.value);

    if (dailyGoal <= 0) {
        alert("Enter a valid goal!");
        return;
    }

    localStorage.setItem("dailyGoal", dailyGoal);
    displayGoalProgress();
}

function displayGoalProgress() {
    const totalMinutes = Math.floor(totalStudySeconds / 60);

    document.getElementById("goalProgress").textContent =
        totalMinutes + " / " + dailyGoal + " Minutes";

    let percentage = (totalMinutes / dailyGoal) * 100;

    if (percentage > 100) {
        percentage = 100;
    }

    document.getElementById("goalBar").style.width =
        percentage + "%";
}
function displayStudyStreak() {
    document.getElementById("studyStreak").textContent =
        studyStreak + " Days";
}

displayStudyStreak();
function updateStudyStreak() {
    const today = new Date();
    const todayDate =
        today.getFullYear() + "-" +
        (today.getMonth() + 1) + "-" +
        today.getDate();

    if (lastStudyDate === todayDate) {
        return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayDate =
        yesterday.getFullYear() + "-" +
        (yesterday.getMonth() + 1) + "-" +
        yesterday.getDate();

    if (lastStudyDate === yesterdayDate) {
        studyStreak++;
    } else {
        studyStreak = 1;
    }

    lastStudyDate = todayDate;

    localStorage.setItem("studyStreak", studyStreak);
    localStorage.setItem("lastStudyDate", lastStudyDate);

    displayStudyStreak();
}