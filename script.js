// Global references for DOM elements (initialized later in DOMContentLoaded)
let taskInput;
let taskList;
let addButton;

/**
 * Function to save the current tasks array (from the DOM) to Local Storage.
 * It ensures persistence across sessions.
 */
function saveTasks() {
    let storedTasks = [];
    // Recalculate the array by reading the current tasks from the <li> elements
    taskList.querySelectorAll('li').forEach(li => {
        // Get the text content of the <li>, excluding the 'Remove' button text
        const taskText = li.textContent.replace('Remove', '').trim();
        if (taskText) {
            storedTasks.push(taskText);
        }
    });
    // Serialize the array to a JSON string before saving
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
}

/**
 * Function to handle task removal from DOM and Local Storage.
 * @param {string} taskText - The text of the task to be removed.
 * @param {HTMLElement} listItem - The <li> element to be removed from the DOM.
 */
function removeTask(taskText, listItem) {
    // 1. Remove the <li> element from the DOM
    taskList.removeChild(listItem);

    // 2. Update Local Storage to reflect the removal
    saveTasks();
}

/**
 * Function to add a task to the DOM and optionally save it to Local Storage.
 * @param {string} taskText - The text of the task to be added.
 * @param {boolean} save - If true, the task is saved to Local Storage; used to prevent re-saving when loading.
 */
function addTask(taskText, save = true) {
    // Retrieve text if called without an argument (i.e., from button/enter key)
    if (!taskText) {
        taskText = taskInput.value.trim();
    }

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    // --- Task Creation ---
    const listItem = document.createElement('li');
    // Set its textContent to the taskText.
    listItem.textContent = taskText; 

    const removeButton = document.createElement('button');
    removeButton.textContent = "Remove";
    removeButton.className = 'remove-btn';

    // Assign an onclick event to the remove button
    removeButton.onclick = function() {
        // When clicked, call removeTask
        removeTask(taskText, listItem);
    };

    // Append the remove button to the <li> element
    listItem.appendChild(removeButton);
    // Append the <li> to taskList
    taskList.appendChild(listItem);
    
    // --- Local Storage Update (for new tasks) ---
    if (save) {
        // Save the updated list (including the new task) to Local Storage
        saveTasks();
        
        // Clear the task input field
        taskInput.value = '';
    }
}

/**
 * Function that loads tasks from Local Storage when the page loads.
 */
function loadTasks() {
    // Retrieve tasks from Local Storage
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    
    // Loop through the stored tasks and create DOM elements for each
    storedTasks.forEach(taskText => {
        // Call addTask with the stored text and save=false to prevent re-saving
        addTask(taskText, false); 
    });
}

// Setup Event Listener for Page Load
document.addEventListener('DOMContentLoaded', () => {
    
    // Select DOM Elements
    addButton = document.getElementById('add-task-btn');
    taskInput = document.getElementById('task-input');
    taskList = document.getElementById('task-list');

    // --- Initialization: Load existing tasks ---
    loadTasks();
    
    // --- Attach Event Listeners ---
    
    // Add event listener to addButton
    addButton.addEventListener('click', function() {
        // Retrieve and trim value from input field and pass it to addTask
        addTask(taskInput.value.trim()); 
    });

    // Add event listener to taskInput for the 'keypress' event (for 'Enter')
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            // Retrieve and trim value from input field and pass it to addTask
            addTask(taskInput.value.trim());
        }
    });
});