let step = 1;
let userData = { 
    visitType: "", 
    name: "", 
    age: "", 
    symptoms: "", 
    days: "", 
    medications: "",
    previousVisit: "" 
};

function selectVisitType(type) {
    userData.visitType = type;
    document.getElementById('dashboardSection').style.display = 'none';
    document.getElementById('consultationSection').style.display = 'block';
    
    if (type === 'return') {
        step = 0; 
        botReply("Welcome back! 👋 Please provide your previous case number or the date of your last visit:");
    } else {
        step = 1;
        botReply("Welcome to our Healthcare Portal! 🏥 Let's start with some basic information. What's your name?");
    }
    
    setTimeout(() => {
        document.getElementById('userInput').focus();
    }, 100);
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    if (input.value.trim() === "") return;


    chatBox.innerHTML += `<div class="message user-message">${input.value}</div>`;
    
    if (userData.visitType === 'return' && step === 0) {
        userData.previousVisit = input.value;
        setTimeout(() => {
            botReply(`Thank you! 📝 Let's update your case. What's your name?`);
            step = 1;
        }, 1000);
    } else {
        switch (step) {
            case 1:
                userData.name = input.value;
                setTimeout(() => botReply(`Nice to meet you, ${userData.name}! 😊 How old are you? (0-120 years)`), 1000);
                break;
            case 2:
                const age = parseInt(input.value);
                if (isNaN(age) || age < 0 || age > 120) {
                    setTimeout(() => botReply("Please enter a valid age between 0 and 120 years."), 1000);
                    step--; 
                    break;
                }
                userData.age = input.value;
                setTimeout(() => botReply("What symptoms are you experiencing? 🤒"), 1000);
                break;
            case 3:
                userData.symptoms = input.value;
                setTimeout(() => botReply("How many days have you been experiencing these symptoms? 📅"), 1000);
                break;
            case 4:
                userData.days = input.value;
                setTimeout(() => botReply("Have you taken any medications for these symptoms? 💊 If yes, please list them. If no, type 'none'."), 1000);
                break;
            case 5:
                userData.medications = input.value || "None";
                setTimeout(() => showSummary(), 1000);
                return;
        }
        step++;
    }

    input.value = "";
    setTimeout(() => chatBox.scrollTop = chatBox.scrollHeight, 100);
}

function botReply(message) {
    const chatBox = document.getElementById("chatBox");
    chatBox.innerHTML += `<div class="message bot-message">${message}</div>`;
    setTimeout(() => chatBox.scrollTop = chatBox.scrollHeight, 100);
}

function showSummary() {
    const chatBox = document.getElementById("chatBox");
    chatBox.innerHTML += `
        <div class="message bot-message">
            <div class="summary-section">
                <h3>📋 Case Summary</h3>
                <p><strong>Visit Type:</strong> ${userData.visitType === 'return' ? 'Returning Patient' : 'New Patient'}</p>
                ${userData.visitType === 'return' ? `<p><strong>Previous Visit Info:</strong> ${userData.previousVisit}</p>` : ''}
                <p><strong>Name:</strong> ${userData.name}</p>
                <p><strong>Age:</strong> ${userData.age}</p>
                <p><strong>Symptoms:</strong> ${userData.symptoms}</p>
                <p><strong>Duration:</strong> ${userData.days} days</p>
                <p><strong>Medications:</strong> ${userData.medications}</p>
                <hr>
                <p>✅ Your case has been submitted successfully!</p>
                <p>🩺 A doctor will review this information and contact you within 15minutes.</p>
<p>📞 For emergencies, please speak to the nurse at the front desk or proceed directly to the emergency room. If urgent, call 911 immediately.</p>

            </div>
        </div>
    `;
    setTimeout(() => {
        document.querySelector('.input-area').style.display = 'none';
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 100);
}

function handleKeyPress(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}


function updateVitalSigns() {
    window.location.href = "vitals.html";
}
function viewPatientHistory() {
    window.location.href = "history.html";
}
function emergencyContact() {
    window.location.href = "emergency.html";
}
function goBackToDashboard() {
    window.location.href = "kidTeens.html";
}

function openPatientHistory() {
    window.location.href = "history.html";
}