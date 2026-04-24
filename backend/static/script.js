// // async function predict() {
// //     const input = document.getElementById("inputData").value;
// //     const values = input.split(",").map(val => parseFloat(val.trim()));

// //     if (values.length !== 30) {
// //         alert("Verification Failed: Please enter exactly 30 numerical values.");
// //         return;
// //     }

// //     try {
// //         const response = await fetch("/predict", {
// //             method: "POST",
// //             headers: { "Content-Type": "application/json" },
// //             body: JSON.stringify({ features: values })
// //         });

// //         const data = await response.json();
// //         const resultCard = document.getElementById("resultCard");
// //         const resultText = document.getElementById("resultText");
        
// //         resultCard.classList.remove("hidden");
// //         resultText.innerText = data.prediction;
// //         resultText.className = data.probability > 50 ? "fraud" : "safe";
// //         document.getElementById("probText").innerText = `Fraud Probability: ${data.probability}%`;

// //     } catch (error) {
// //         console.error("Error:", error);
// //         alert("Connection Lost: Ensure app.py is running.");
// //     }
// // }

// // Define features with specific hints
// const features = [
//     { name: "Time", hint: "0 - 172k", desc: "Seconds" },
//     ...Array.from({length: 28}, (_, i) => ({ 
//         name: `V${i+1}`, 
//         hint: "-5 to 5", 
//         desc: "Pattern" 
//     })),
//     { name: "Amount", hint: "0 - 25k+", desc: "Currency" }
// ];

// const grid = document.getElementById('featureGrid');
// if (grid) {
//     grid.innerHTML = ''; // Clear existing
//     features.forEach(f => {
//         grid.innerHTML += `
//             <div class="feature-field">
//                 <div class="field-header">
//                     <label>${f.name}</label>
//                     <span class="range-tag">${f.hint}</span>
//                 </div>
//                 <input type="number" id="input-${f.name}" step="any" value="0">
//             </div>
//         `;
//     });
// }
// // List of all 30 features

// const features = ["Time", ...Array.from({length: 28}, (_, i) => `V${i+1}`), "Amount"];

// // Generate the input fields automatically on page load
// const grid = document.getElementById('featureGrid');
// features.forEach(f => {
//     grid.innerHTML += `
//         <div class="feature-field">
//             <label>${f}</label>
//             <input type="number" id="input-${f}" step="any" value="0">
//         </div>
//     `;
// });

// async function predict() {
//     // Collect values from all 30 inputs
//     const values = features.map(f => parseFloat(document.getElementById(`input-${f}`).value));

//     const response = await fetch("/predict", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ features: values })
//     });

//     const data = await response.json();
    
//     document.getElementById('placeholderText').classList.add('hidden');
//     const content = document.getElementById('resultContent');
//     content.classList.remove('hidden');

//     const resText = document.getElementById('resultText');
//     const fill = document.getElementById('probFill');
    
//     resText.innerText = data.prediction;
//     document.getElementById('probText').innerText = `Fraud Probability: ${data.probability}%`;
    
//     // Change color based on result
//     if(data.probability > 50) {
//         resText.className = 'fraud-text';
//         fill.style.backgroundColor = '#dc2626';
//     } else {
//         resText.className = 'safe-text';
//         fill.style.backgroundColor = '#16a34a';
//     }
//     fill.style.width = data.probability + "%";
// }

// // Helper to test quickly
// function fillSample() {
//     const sample = [406, -2.31, 1.95, -1.61, 3.99, -0.52, -1.42, -2.53, 1.39, -2.77, -2.77, 3.20, -2.89, -0.59, -4.28, 0.38, -1.14, -2.83, -0.01, 0.41, 0.12, 0.51, -0.03, -0.46, 0.32, 0.04, 0.17, 0.26, -0.14, 0];
//     features.forEach((f, i) => {
//         document.getElementById(`input-${f}`).value = sample[i];
//     });
// }

// // const features = [
// //     { name: "Time", range: "0 - 172k", desc: "Seconds from start" },
// //     ...Array.from({length: 28}, (_, i) => ({ 
// //         name: `V${i+1}`, 
// //         range: "-5 to 5", 
// //         desc: "Behavioral Factor" 
// //     })),
// //     { name: "Amount", range: "0 - 25k+", desc: "Transaction Value" }
// // ];

// // const grid = document.getElementById('featureGrid');
// // features.forEach(f => {
// //     grid.innerHTML += `
// //         <div class="feature-field">
// //             <div class="label-row">
// //                 <label>${f.name}</label>
// //                 <span class="range-hint">${f.range}</span>
// //             </div>
// //             <input type="number" id="input-${f.name}" step="any" placeholder="${f.desc}" value="0">
// //         </div>
// //     `;
// // });

// 1. Define the features with their names and range hints
const features = [
    { name: "Time", hint: "0 - 172k", desc: "Seconds" },
    ...Array.from({length: 28}, (_, i) => ({ 
        name: `V${i+1}`, 
        hint: "-5 to 5", 
        desc: "Pattern" 
    })),
    { name: "Amount", hint: "0 - 25k+", desc: "Currency" }
];

// 2. Generate the UI Grid automatically when the page loads
const grid = document.getElementById('featureGrid');

if (grid) {
    grid.innerHTML = ''; // Clear any existing content
    features.forEach(f => {
        grid.innerHTML += `
            <div class="feature-field">
                <div class="field-header">
                    <label>${f.name}</label>
                    <span class="range-tag">${f.hint}</span>
                </div>
                <input type="number" id="input-${f.name}" step="any" value="0">
            </div>
        `;
    });
}

// 3. The Prediction Function
async function predict() {
    try {
        // Collect values from all 30 inputs in the correct order
        const values = features.map(f => {
            const val = parseFloat(document.getElementById(`input-${f.name}`).value);
            return isNaN(val) ? 0 : val; // Default to 0 if empty
        });

        const response = await fetch("/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ features: values })
        });

        if (!response.ok) throw new Error('Backend server error');

        const data = await response.json();
        
        // UI Updates
        document.getElementById('placeholderText').classList.add('hidden');
        const content = document.getElementById('resultContent');
        content.classList.remove('hidden');

        const resText = document.getElementById('resultText');
        const fill = document.getElementById('probFill');
        const probText = document.getElementById('probText');
        
        resText.innerText = data.prediction;
        probText.innerText = `Confidence Score: ${data.probability}%`;
        
        // Color coding based on result
        if(data.probability > 50) {
            resText.style.color = '#dc2626'; // Red for Fraud
            fill.style.backgroundColor = '#dc2626';
        } else {
            resText.style.color = '#16a34a'; // Green for Safe
            fill.style.backgroundColor = '#16a34a';
        }
        fill.style.width = data.probability + "%";

    } catch (error) {
        console.error("Prediction Error:", error);
        alert("Check your connection. Ensure the Python server is running.");
    }
}

// 4. Helper to load sample data for testing
function fillSample() {
    // This is a sample "Fraud" pattern
    const sample = [406, -2.31, 1.95, -1.61, 3.99, -0.52, -1.42, -2.53, 1.39, -2.77, -2.77, 3.20, -2.89, -0.59, -4.28, 0.38, -1.14, -2.83, -0.01, 0.41, 0.12, 0.51, -0.03, -0.46, 0.32, 0.04, 0.17, 0.26, -0.14, 1.0];
    
    features.forEach((f, i) => {
        const input = document.getElementById(`input-${f.name}`);
        if (input) input.value = sample[i];
    });
}