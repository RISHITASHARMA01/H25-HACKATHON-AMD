document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Navigation Logic ---
  const navItems = document.querySelectorAll('.nav-item');
  const views = document.querySelectorAll('.view');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Remove active from all nav items and views
      navItems.forEach(nav => nav.classList.remove('active'));
      views.forEach(view => view.classList.remove('active'));
      
      // Add active to clicked nav item
      item.classList.add('active');
      
      // Show corresponding view
      const targetId = item.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
    });
  });

  // --- 2. Mood Check-in Logic ---
  const moodBtns = document.querySelectorAll('.mood-btn');
  const moodSuggestion = document.getElementById('mood-suggestion');
  const moodText = document.getElementById('mood-text');

  const moodResponses = {
    'stress': 'Craving comfort? Try a warm bowl of oatmeal or dark chocolate to reduce cortisol levels.',
    'bored': 'Feeling snacky? Munch on some crunchy carrots or air-popped popcorn instead of chips.',
    'sad': 'Need a mood lift? Foods rich in Omega-3 like salmon or walnuts can boost dopamine.',
    'happy': 'Great energy today! Keep the momentum going with a balanced protein smoothie.'
  };

  moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active states
      moodBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const mood = btn.getAttribute('data-mood');
      
      // Show suggestion with animation
      moodSuggestion.classList.remove('hidden');
      moodText.innerHTML = moodResponses[mood];
      
      // Re-trigger animation
      moodSuggestion.style.animation = 'none';
      moodSuggestion.offsetHeight; /* trigger reflow */
      moodSuggestion.style.animation = null; 
    });
  });

  // --- 3. AI Food Scanner Logic ---
  const captureBtn = document.getElementById('capture-btn');
  const scanAnimation = document.getElementById('scan-animation');
  const scanResults = document.getElementById('scan-results');
  const scanInstruction = document.getElementById('scan-instruction');

  captureBtn.addEventListener('click', () => {
    if(captureBtn.classList.contains('scanning')) return; // Prevent double clicks
    
    // Start scanning UI
    captureBtn.classList.add('scanning');
    scanAnimation.classList.add('active');
    scanInstruction.innerText = "Analyzing nutritional profile...";
    scanResults.classList.add('hidden'); // Hide if already shown
    
    // Simulate API delay
    setTimeout(() => {
      // Stop scanning UI
      captureBtn.classList.remove('scanning');
      scanAnimation.classList.remove('active');
      scanInstruction.innerText = "Scan Complete";
      
      // Show Mock Results
      scanResults.innerHTML = `
        <div class="scan-header">
          <h3>Analysis Complete</h3>
          <button class="icon-button small" onclick="document.getElementById('scan-results').classList.add('hidden'); document.getElementById('scan-instruction').innerText = 'Point camera at your food';"><i class='bx bx-x'></i></button>
        </div>
        <div class="detected-item">
          <img src="https://images.unsplash.com/photo-1576402187878-974f70c890a5?w=100&q=80" alt="Fries">
          <div style="flex:1;">
            <h4>French Fries (Medium)</h4>
            <span style="color:var(--text-muted); font-size:0.8rem">365 kcal | 15g Fat | 47g Carbs</span>
          </div>
          <span style="color:#ef4444; font-weight:bold;">High Fat</span>
        </div>
        <div class="alternative">
          <h4>Smart Swap Suggested</h4>
          <p>Swap for <strong>Air-Fried Sweet Potato Wedges</strong> to save 120 calories and boost Vitamin A.</p>
        </div>
        <button class="btn-primary" style="width:100%; margin-top:10px;">Log Original Instead</button>
        <button class="btn-outline" style="width:100%; margin-top:10px; border-color:var(--accent-green); color:var(--accent-green)">Accept Smart Swap</button>
      `;
      scanResults.classList.remove('hidden');
    }, 2500);
  });

  // --- 4. Date Selector in Diet Plan ---
  const dateItems = document.querySelectorAll('.date-item');
  dateItems.forEach(item => {
    item.addEventListener('click', () => {
      dateItems.forEach(d => d.classList.remove('active'));
      item.classList.add('active');
    });
  });

});
