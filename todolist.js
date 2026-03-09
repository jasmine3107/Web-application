const micBtn = document.getElementById('mic-btn');
const list = document.getElementById('todo-list');
const status = document.getElementById('status');
const shareBtn = document.getElementById('share-btn');

// 1. Initialize Speech Recognition
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
    const recognition = new SpeechRecognition();

    micBtn.addEventListener('click', () => {
        recognition.start();
        status.innerText = "Listening for a task...";
        micBtn.style.background = "#ef4444"; // Red when active
    });

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        addTask(transcript);
        stopMic();
    };

    recognition.onerror = () => { stopMic(); };
} else {
    status.innerText = "Speech Recognition not supported in this browser.";
}

function stopMic() {
    micBtn.style.background = "var(--accent)";
    status.innerText = "Task added! Click mic to add more.";
}

// 2. Task Management
function addTask(text) {
    const li = document.createElement('li');
    li.innerHTML = `<span>${text}</span> <button onclick="this.parentElement.remove()">✕</button>`;
    list.appendChild(li);
}

// 3. Share Functionality (The "Team" Collaboration Part)
shareBtn.addEventListener('click', () => {
    const tasks = Array.from(document.querySelectorAll('li span')).map(span => span.innerText);
    const encodedData = btoa(JSON.stringify(tasks)); // Encode list to Base64
    const shareUrl = `${window.location.origin}${window.location.pathname}?tasks=${encodedData}`;
    
    navigator.clipboard.writeText(shareUrl);
    alert("Shareable link copied to clipboard!");
});

// 4. Load shared tasks from URL on startup
window.onload = () => {
    const params = new URLSearchParams(window.location.search);
    const sharedData = params.get('tasks');
    if (sharedData) {
        const decodedTasks = JSON.parse(atob(sharedData));
        decodedTasks.forEach(task => addTask(task));
    }
};