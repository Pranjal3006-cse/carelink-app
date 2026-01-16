const bio = document.getElementById('bio');
const aiBox = document.getElementById('ai-box');
const tagsDiv = document.getElementById('tags');

// AI Logic
bio.addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase();
    const keywords = { 'cardio': 'Cardiology', 'heart': 'Cardiology', 'child': 'Pediatrics', 'trauma': 'Emergency' };
    
    let found = [];
    Object.keys(keywords).forEach(key => {
        if(text.includes(key)) found.push(keywords[key]);
    });

    if(found.length > 0) {
        aiBox.classList.remove('hidden');
        tagsDiv.innerHTML = found.join(', ');
    }
});

// Send to Backend
document.getElementById('volunteerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        name: document.getElementById('name').value,
        tags: tagsDiv.innerText
    };

    try {
        await fetch('http://localhost:3000/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        alert("✅ Data Sent to Backend!");
    } catch (err) { alert("❌ Backend Error (Is server running?)"); }
});