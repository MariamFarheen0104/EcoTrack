// 1. TREE DATA LOOKUP (Simulated Database)
const treeData = {
    'Tree1': 'silver oak tree',
    'Tree2': 'Indian beach tree',
    'Tree3': 'Mayflower',
    'Tree4': 'Temple tree',
    'Tree5': 'Cotton candy berry',
    'Tree6': 'cuban royal palm',
    // Add more tree IDs and names here!
    'unknown': 'Unknown Tree'
};

document.addEventListener('DOMContentLoaded', () => {
    const welcomeScreen = document.getElementById('welcome-screen');
    const quizForm = document.getElementById('quiz-form');
    const resultsScreen = document.getElementById('results-screen');
    const treeNameElement = document.getElementById('tree-name');
    const treeIdInput = document.getElementById('tree-id-input');
    const startButton = document.getElementById('start-button');
    const resultHeading = document.getElementById('result-heading');
    const resultMessage = document.getElementById('result-message');

    // --- A. GET TREE ID FROM URL ---
    const urlParams = new URLSearchParams(window.location.search);
    let treeId = urlParams.get('id') || 'unknown';
    
    // Look up the name and set the hidden input field
    const treeName = treeData[treeId] || treeData['unknown'];
    treeNameElement.textContent = treeName;
    treeIdInput.value = treeId; // Store for potential submission/analytics

    // --- B. HANDLE START BUTTON CLICK ---
    startButton.addEventListener('click', () => {
        welcomeScreen.style.display = 'none';
        quizForm.style.display = 'block';
        // Optional: Scroll to the top of the form
        window.scrollTo(0, 0); 
    });

    // --- C. HANDLE FORM SUBMISSION AND LOGIC ---
    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Hide the form and show the results screen structure
        quizForm.style.display = 'none';
        resultsScreen.style.display = 'block';
        resultsScreen.className = 'health-default'; // Reset class

        // 1. Get user answers
        const q1 = document.querySelector('input[name="q1_leaves"]:checked')?.value;
        const q2 = document.querySelector('input[name="q2_soil"]:checked')?.value;
        const q3 = document.querySelector('input[name="q3_bark"]:checked')?.value;

        // 2. Determine Health Category
        let heading = "";
        let message = "";
        let className = ""; // For styling the result box

        // --- CORE CONDITIONAL LOGIC ---

        // RULE 1: Urgent/Catastrophic (Highest Priority)
        if (q1 === 'dead' || q3 === 'infected') {
            heading = "🔴 URGENT HELP NEEDED!";
            message = `Oh oh, the ${treeName} needs urgent help! The ${q1 === 'dead' ? 'dead leaves' : 'infected bark'} is a severe sign of distress. Please alert the park grounds crew with the Tree ID (${treeId}).`;
            className = 'health-urgent';
        }
        // RULE 2: Hydration Stress (Yellow)
        else if (q2 === 'dry' || q2 === 'flaky') {
            heading = "🟡 Hydration Alert";
            message = `The ${treeName} is showing signs of water stress (soil is ${q2}). Can you help the tree by giving it a deep watering? Regular hydration will help it recover.`;
            className = 'health-needs-water';
        }
        // RULE 3: Minor Damage (Yellow-Green)
        else if (q1 === 'light_green' || q3 === 'chipped') {
            heading = "🟢 Good, but Watchful";
            message = `The ${treeName} is generally healthy, but the ${q1 === 'light_green' ? 'light green leaves' : 'chipped bark'} suggest minor stress. Monitor the soil moisture and check again in a few weeks.`;
            className = 'health-healthy'; // Using healthy styling as it's not a severe issue
        }
        // RULE 4: Excellent Health (Default/Best Case)
        else if (q1 === 'dark_green' && q2 === 'moist' && q3 === 'intact') {
            heading = "🌳 HYDRATED AND HEALTHY!";
            message = `Fantastic news! The ${treeName} is thriving. It is dark green, moist, and intact. Thank you for making a great observation!`;
            className = 'health-healthy';
        }
        // --- END CORE CONDITIONAL LOGIC ---

        // 3. Update Results Screen
        resultHeading.textContent = heading;
        resultMessage.textContent = message;
        resultsScreen.classList.add(className);

        // Optional: Log data to console (in a real project, this is where you'd send data to a database)
        console.log(`Findings for ${treeName} (${treeId}): Leaves: ${q1}, Soil: ${q2}, Bark: ${q3}. Result: ${heading}`);
    });
});