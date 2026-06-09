// 1. Grab elements from the DOM (Document Object Model)
const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// 2. Main function to handle sending messages
async function handleMessage() {
    const text = userInput.value.trim();
    if (text === "") return; // Stop if input is empty

    // Add user message to UI
    appendMessage(text, 'user-msg');
    userInput.value = ''; // Clear input box

    // Show AI "typing" delay
    setTimeout(() => {
        const aiResponse = generateAIResponse(text);
        appendMessage(aiResponse, 'ai-msg');
    }, 1000); 
}

// 3. Helper function to update the chat UI
function appendMessage(text, className) {
    const msgElement = document.createElement('p');
    msgElement.className = className;
    msgElement.innerText = text;
    chatBox.appendChild(msgElement);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to bottom
}

// 4. The AI Brain (Advanced Simulated NLP Engine)
function generateAIResponse(input) {
    const lowerInput = input.toLowerCase();
    
    // Topic 1: Education & University
    if (lowerInput.includes('education') || lowerInput.includes('university') || lowerInput.includes('college') || lowerInput.includes('study')) {
        return "I am currently an undergraduate student in Computer Science and Engineering, specializing in Artificial Intelligence & Machine Learning at Marwadi University.";
    } 
    // Topic 2: Certifications
    else if (lowerInput.includes('certificate') || lowerInput.includes('certification') || lowerInput.includes('achievements')) {
        return "I hold professional certifications including C++ Essentials 1 and an Oracle Academy certification.";
    } 
    // Topic 3: Projects (Expanded)
    else if (lowerInput.includes('project') || lowerInput.includes('machine learning') || lowerInput.includes('portfolio')) {
        return "My key projects include a Flight Delay Classifier, an Adult Income Classifier using Decision Trees, and a Power Grid Failure Detection model using Graph Theory!";
    } 
    // Topic 4: Skills & Tech Stack
    else if (lowerInput.includes('skills') || lowerInput.includes('languages') || lowerInput.includes('tech') || lowerInput.includes('code')) {
        return "I am highly skilled in C++, Python, SQL, Data Structures, Algorithms, and Full-Stack Web Development.";
    } 
    // Topic 5: Personal / Hobbies
    else if (lowerInput.includes('hobby') || lowerInput.includes('hobbies') || lowerInput.includes('free time') || lowerInput.includes('fun')) {
        return "When I'm not coding or studying math, I love playing badminton, cricket, and watching movies at the theater!";
    } 
    // Topic 6: Contact
    else if (lowerInput.includes('contact') || lowerInput.includes('hire') || lowerInput.includes('email')) {
        return "You can reach out via the Contact section at the top of the page. I am actively looking for new opportunities!";
    } 
    // Topic 7: Default Fallback
    else {
        return "That's an interesting question! Try asking me about my 'education', 'certifications', 'skills', 'projects', or 'hobbies'.";
    }
}

// 5. Event Listeners (Triggers)
sendBtn.addEventListener('click', handleMessage);
userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') handleMessage();
});