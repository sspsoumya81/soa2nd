// Global variables to store data from backend
let monasteries = [];
let guides = [];
let weatherData = null;

// API Base URL - with fallback if CONFIG is not available
const API_BASE = (typeof CONFIG !== 'undefined') ? CONFIG.getApiBase() : 'http://localhost:3000/api';

// Fetch monasteries from backend
async function fetchMonasteries() {
  try {
    console.log('Fetching monasteries from API...');
    const response = await fetch(`${API_BASE}/monasteries`);
    
    if (response.ok) {
      const apiData = await response.json();
      if (apiData.length > 0) {
        monasteries = apiData;
        console.log('✅ Monasteries from API:', monasteries.length);
        return monasteries;
      }
    }
    throw new Error('No monastery data from API');
  } catch (error) {
    console.warn('⚠️ Monasteries API failed, using fallback:', error.message);
    // Fallback monastery data with correct image paths
    monasteries = [
      {
        name: "Rumtek Monastery",
        image: "rumtek1.jpg",
        description: "Spiritual heart of Sikkim, known for Tibetan architecture."
      },
      {
        name: "Pemayangtse Monastery",
        image: "pemayangtse.jpg",
        description: "One of the oldest monasteries, near Pelling."
      },
      {
        name: "Phodong Monastery",
        image: "phodong.jpg",
        description: "Known for its ancient murals and vibrant annual festival."
      },
      {
        name: "Rinchenpong Monastery",
        image: "rinchenpong.jpg",
        description: "Features a unique statue of the 'Ati Buddha' in the Yab-Yum position."
      },
      {
        name: "Dubdi Monastery",
        image: "dubdi monastery.jpg",
        description: "The oldest monastery in Sikkim, accessible via a scenic trek."
      },
      {
        name: "Enchy Monastery",
        image: "enchy monastery.jpg",
        description: "Perched above Gangtok, famous for masks and ritual dances."
      },
      {
        name: "Lingdum Monastery (Ranka Monastery)",
        image: "Lingdum Monastery (Ranka Monastery).jpg",
        description: "A visually stunning monastery with vibrant Tibetan architecture."
      }
    ];
    console.log('Using fallback monastery data with images:', monasteries.map(m => m.image));
    return monasteries;
  }
}

// Fetch guides from backend
async function fetchGuides() {
  try {
    console.log('Fetching guides from API...');
    const response = await fetch(`${API_BASE}/guides`);
    
    if (response.ok) {
      const apiData = await response.json();
      if (apiData.length > 0) {
        guides = apiData;
        console.log('✅ Guides from API:', guides.length);
        return guides;
      }
    }
    throw new Error('No guide data from API');
  } catch (error) {
    console.warn('⚠️ Guides API failed, using fallback:', error.message);
    // Fallback guide data
    guides = [
      {
        name: "Tashi Dorje",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: "4.8",
        skills: "English, History, Spirituality"
      },
      {
        name: "Lhamo Doma",
        image: "https://randomuser.me/api/portraits/women/45.jpg",
        rating: "4.9",
        skills: "Hindi, Culture, Trekking"
      },
      {
        name: "Karma Wangchuk",
        image: "https://randomuser.me/api/portraits/men/76.jpg",
        rating: "4.7",
        skills: "English, Buddhism, Local Cuisine"
      }
    ];
    return guides;
  }
}

// Fetch weather from backend
async function fetchWeather(city = 'Gangtok') {
  try {
    console.log('🌤 Fetching live weather from API for:', city);
    const response = await fetch(`${API_BASE}/weather?city=${city}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('Weather API response status:', response.status);
    
    if (response.ok) {
      weatherData = await response.json();
      console.log('✅ Live weather data received:', weatherData);
      return weatherData;
    } else {
      const errorText = await response.text();
      throw new Error(`Weather API failed: ${response.status} - ${errorText}`);
    }
  } catch (error) {
    console.warn('⚠️ Weather API failed, using realistic fallback:', error.message);
    // More realistic fallback weather data
    const temps = [15, 16, 17, 18, 19, 20, 21];
    const conditions = ['clear sky', 'few clouds', 'scattered clouds', 'pleasant weather'];
    
    weatherData = {
      name: 'Gangtok',
      main: { temp: temps[Math.floor(Math.random() * temps.length)] },
      weather: [{ description: conditions[Math.floor(Math.random() * conditions.length)] }]
    };
    console.log('Using fallback weather:', weatherData);
    return weatherData;
  }
}

// Test image accessibility
async function testImageAccess(imagePath) {
  try {
    const response = await fetch(imagePath, { method: 'HEAD' });
    return response.ok;
  } catch (error) {
    return false;
  }
}

// Render Monasteries
async function loadMonasteries() {
  const container = document.getElementById("monasteryCards");
  container.innerHTML = "<p>Loading monasteries...</p>";
  
  await fetchMonasteries();
  container.innerHTML = "";
  
  console.log('📸 Testing image accessibility...');
  
  for (let index = 0; index < monasteries.length; index++) {
    const m = monasteries[index];
    const card = document.createElement("article");
    card.className = "card";

    const exploreBtn = m.name === "Rumtek Monastery"
      ? `<a href="/rumtek.html" class="explore-btn" target="_blank">Explore Rumtek</a>`
      : "";

    const imgSrc = `/${m.image || 'placeholder.jpg'}`;
    const imageExists = await testImageAccess(imgSrc);
    
    console.log(`${imageExists ? '✅' : '❌'} ${m.name}: ${imgSrc}`);
    
    const finalImgSrc = imageExists ? imgSrc : `https://via.placeholder.com/300x200/667eea/white?text=${encodeURIComponent(m.name.split(' ')[0])}`;
    
    card.innerHTML = `
      <img src="${finalImgSrc}" alt="${m.name}" loading="lazy" 
           style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px;" />
      <h3>${m.name}</h3>
      <p>${m.description}</p>
      <button onclick="openMonasteryModal(${index})">Learn More</button>
      ${exploreBtn}
    `;
    container.appendChild(card);
  }
}

// Modal Logic
const monasteryModal = document.getElementById("monasteryModal");
const closeMonasteryModal = document.getElementById("closeMonasteryModal");

function openMonasteryModal(index) {
  const m = monasteries[index];
  document.getElementById("modalTitle").textContent = m.name;
  document.getElementById("modalDescription").textContent = m.description;
  document.getElementById("modalLocation").textContent = m.name.includes("Rumtek") ? "Gangtok" : "Sikkim";
  
  // Show current weather if available
  if (weatherData && weatherData.main) {
    document.getElementById("modalWeather").textContent = Math.round(weatherData.main.temp) + "°C";
  } else {
    document.getElementById("modalWeather").textContent = "18°C";
  }
  
  document.getElementById("downloadLink").href = "archives/" + m.name.toLowerCase().replace(/[^a-z0-9]/gi, "_") + ".pdf";
  
  // Set up chant button
  const playBtn = document.getElementById('playChartBtn');
  playBtn.textContent = '▶️ Play Chant';
  playBtn.onclick = () => playChant(m.name);
  
  monasteryModal.style.display = "flex";
}

closeMonasteryModal.onclick = () => {
  monasteryModal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === monasteryModal || e.target === modal) {
    monasteryModal.style.display = "none";
    modal.style.display = "none";
  }
};

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    monasteryModal.style.display = "none";
    modal.style.display = "none";
  }
});

// Chant functionality with backend integration
let currentAudio = null;

async function playChant(monasteryName) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  
  try {
    const response = await fetch(`${API_BASE}/chants?monastery=${encodeURIComponent(monasteryName)}`);
    const chantData = response.ok ? await response.json() : {
      audio: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
      title: 'Om Mani Padme Hum'
    };
    
    currentAudio = new Audio(chantData.audio);
    
    currentAudio.play().catch(error => {
      console.error('Error playing chant:', error);
      alert('Chant audio not available.');
    });
    
    const playBtn = document.getElementById('playChartBtn');
    playBtn.textContent = '⏸️ Stop Chant';
    playBtn.onclick = stopChant;
  } catch (error) {
    console.error('Error fetching chant:', error);
    alert('Chant not available.');
  }
}

function stopChant() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  
  const playBtn = document.getElementById('playChartBtn');
  playBtn.textContent = '▶️ Play Chant';
  playBtn.onclick = () => playChant(document.getElementById('modalTitle').textContent);
}

// Load Guides
async function loadGuides() {
  const container = document.getElementById("guideCards");
  container.innerHTML = "<p>Loading guides...</p>";
  
  await fetchGuides();
  container.innerHTML = "";
  
  guides.forEach(g => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${g.image || 'https://randomuser.me/api/portraits/lego/1.jpg'}" alt="${g.name}" loading="lazy" />
      <h3>${g.name}</h3>
      <p>Rating: ⭐ ${g.rating || 'N/A'}</p>
      <p>Skills: ${g.skills || 'General Guide'}</p>
      <button onclick="contactGuide('${g.name}')">Contact</button>
    `;
    container.appendChild(card);
  });
}

function contactGuide(guideName) {
  alert(`Contacting ${guideName}...`);
}

document.getElementById("guideForm").addEventListener("submit", function(e) {
  e.preventDefault();
  loadGuides();
});

// Sign In Modal
const modal = document.getElementById("regModal");
const openModalBtn = document.getElementById("openModal");
const closeModalBtn = document.getElementById("closeModal");

openModalBtn.onclick = () => {
  modal.style.display = "flex";
};
closeModalBtn.onclick = () => {
  modal.style.display = "none";
};

document.getElementById("signinForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  const username = document.getElementById("username").value;
  const email = e.target.querySelector('input[type="email"]').value;
  
  modal.style.display = "none";
  alert("Welcome, " + username + "! You are now signed in.");
  document.querySelector(".signin-btn").textContent = "Hi, " + username;
  
  localStorage.setItem('user', JSON.stringify({
    username: username,
    email: email
  }));
});

// Weather Widget with fade effect
async function loadWeather() {
  const widget = document.getElementById("weatherWidget");
  
  // Fade out
  widget.style.opacity = '0.5';
  widget.innerHTML = "<p>🌤 Loading weather...</p>";
  
  await fetchWeather();
  
  // Prepare new content
  let newContent;
  if (weatherData) {
    const temp = Math.round(weatherData.main?.temp || 16);
    const condition = weatherData.weather?.[0]?.description || 'clear sky';
    const city = weatherData.name || 'Gangtok';
    
    newContent = `
      <div class="weather-card">
        <h3>🌤 ${city}, Sikkim</h3>
        <p class="temperature">${temp}°C</p>
        <p class="condition">${condition.charAt(0).toUpperCase() + condition.slice(1)}</p>
        <small>Last updated: ${new Date().toLocaleTimeString()}</small>
      </div>
    `;
  } else {
    newContent = `
      <div class="weather-card">
        <h3>🌤 Gangtok, Sikkim</h3>
        <p class="temperature">16°C</p>
        <p class="condition">Clear Skies</p>
        <small>Fallback data</small>
      </div>
    `;
  }
  
  // Fade in with new content
  setTimeout(() => {
    widget.innerHTML = newContent;
    widget.style.opacity = '1';
    widget.style.transition = 'opacity 0.5s ease-in-out';
  }, 300);
}

// Feedback Form
const form = document.getElementById("feedbackForm");
const feedbackDisplay = document.getElementById("feedbackDisplay");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  
  const feedbackData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    rating: document.getElementById("rating").value,
    comments: document.getElementById("comments").value,
    timestamp: new Date().toISOString()
  };
  
  document.getElementById("displayName").textContent = feedbackData.name;
  document.getElementById("displayEmail").textContent = feedbackData.email;
  document.getElementById("displayRating").textContent = feedbackData.rating;
  document.getElementById("displayComments").textContent = feedbackData.comments;
  feedbackDisplay.style.display = "block";
  
  submitFeedback(feedbackData);
  form.reset();
});

function checkUserSession() {
  const user = localStorage.getItem('user');
  if (user) {
    const userData = JSON.parse(user);
    document.querySelector(".signin-btn").textContent = "Hi, " + userData.username;
  }
}

function submitFeedback(feedbackData) {
  console.log('Feedback submitted:', feedbackData);
}

// Translation functionality with backend API
async function translateChant() {
  const fromLang = document.getElementById('translateFrom').value;
  const toLang = document.getElementById('translateTo').value;
  const original = document.getElementById('originalText').textContent;
  
  // Show loading state
  document.getElementById('translatedText').textContent = 'Translating...';
  document.getElementById('translatedText').style.color = '#667eea';
  document.getElementById('translationResult').style.display = 'block';
  
  try {
    console.log(`🌐 Translating via API: ${original} (${fromLang} → ${toLang})`);
    
    const response = await fetch(`${API_BASE}/translate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: original, fromLang, toLang })
    });
    
    if (response.ok) {
      const result = await response.json();
      console.log('✅ Backend translation:', result);
      document.getElementById('translatedText').textContent = result.translated;
      document.getElementById('translatedText').style.color = '#28a745';
    } else {
      throw new Error(`Translation API returned ${response.status}`);
    }
  } catch (error) {
    console.warn('⚠️ Translation API failed, using fallback:', error.message);
    // Enhanced fallback translations
    const fallback = {
      'Om Mani Padme Hum': 'The jewel in the lotus - A mantra of compassion',
      'Tashi Delek': 'Good fortune and happiness - Traditional greeting',
      'Om Ah Hum': 'Body, speech, and mind - Purification mantra',
      'Tara': 'Liberator - Female Buddha of compassion',
      'Chenrezig': 'Compassionate One - Bodhisattva of mercy',
      'Guru Rinpoche': 'Precious Teacher - Padmasambhava'
    };
    
    const fallbackText = fallback[original] || `Translation not available for "${original}"`;
    document.getElementById('translatedText').textContent = fallbackText;
    document.getElementById('translatedText').style.color = '#ff6b35';
  }
}

function cycleChants() {
  const chants = [
    { text: 'Om Mani Padme Hum', translation: 'The jewel in the lotus - A mantra of compassion' },
    { text: 'Tashi Delek', translation: 'Good fortune and happiness - Traditional greeting' },
    { text: 'Om Ah Hum', translation: 'Body, speech, and mind - Purification mantra' },
    { text: 'Tara', translation: 'Liberator - Female Buddha of compassion' },
    { text: 'Chenrezig', translation: 'Compassionate One - Bodhisattva of mercy' },
    { text: 'Guru Rinpoche', translation: 'Precious Teacher - Padmasambhava' }
  ];
  
  const random = chants[Math.floor(Math.random() * chants.length)];
  if (document.getElementById('originalText')) {
    document.getElementById('originalText').textContent = random.text;
    document.getElementById('translatedText').textContent = random.translation;
    document.getElementById('translatedText').style.color = '#28a745';
  }
}

// AI Chatbot functionality
let chatbot, openChatbotBtn, closeChatbotBtn, chatInput, sendBtn, messagesContainer;

// Enhanced bot responses
function getBotResponse(message) {
  const msg = message.toLowerCase();
  
  // Greetings
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return 'Hello! 🙏 I\'m here to help you explore Sikkim\'s monasteries. Ask me about specific monasteries, weather, or visiting tips!';
  }
  
  // Monasteries
  if (msg.includes('rumtek')) {
    return 'Rumtek Monastery 🏰 is the spiritual heart of Sikkim! Built in 1966, it\'s the seat of the Karmapa with stunning Tibetan architecture. Best visited 6-10 AM. Distance: 24km from Gangtok.';
  }
  if (msg.includes('pemayangtse')) {
    return 'Pemayangtse Monastery 🏰 (1705) is one of Sikkim\'s oldest! Located near Pelling with breathtaking Kanchenjunga views. Famous for its 7-tiered wooden sculpture.';
  }
  if (msg.includes('monastery') || msg.includes('monasteries')) {
    return 'Sikkim has 7 major monasteries: Rumtek, Pemayangtse, Phodong, Enchey, Dubdi, Rinchenpong, and Lingdum. Each has unique history and architecture!';
  }
  
  // Weather
  if (msg.includes('weather') || msg.includes('temperature')) {
    return 'Weather in Gangtok 🌤️: Currently 16-18°C. Best visiting months: October-December (clear skies) and March-May (mild weather). Avoid monsoons!';
  }
  
  // Visiting info
  if (msg.includes('visit') || msg.includes('timing') || msg.includes('time')) {
    return 'Monastery visiting 🕰️: Open 6 AM - 6 PM. Dress modestly, remove shoes, maintain silence during prayers. Photography may be restricted.';
  }
  if (msg.includes('how to reach') || msg.includes('direction')) {
    return 'Transportation 🚗: Most monasteries accessible by taxi from Gangtok. Rumtek: 24km, Enchey: 3km, Phodong: 38km. Book shared taxis or hire private vehicles.';
  }
  
  // Buddhist teachings
  if (msg.includes('meditation') || msg.includes('mantra')) {
    return 'Meditation 🧘: Popular mantras - Om Mani Padme Hum (compassion), Om Ah Hum (purification), Tara mantra (protection). Many monasteries offer sessions!';
  }
  if (msg.includes('buddhism') || msg.includes('teaching')) {
    return 'Buddhism in Sikkim ☸️: Mainly Nyingma and Kagyu schools. Focus on compassion, mindfulness, and liberation from suffering. Monasteries offer teachings.';
  }
  
  // Food and culture
  if (msg.includes('food') || msg.includes('eat')) {
    return 'Monastery food 🍜: Simple vegetarian meals available. Try butter tea (suja) and momos! Some monasteries have small cafeterias.';
  }
  if (msg.includes('festival') || msg.includes('celebration')) {
    return 'Festivals 🎉: Major ones - Losar (Tibetan New Year), Saga Dawa (Buddha\'s enlightenment), Drupka Teshi. Colorful mask dances and ceremonies!';
  }
  
  // Help and examples
  if (msg.includes('help') || msg.includes('example') || msg.includes('what can you')) {
    return 'I can help with: • Monastery info • Weather updates • Visiting tips • Buddhist teachings • Directions • Festivals. Try: "Tell me about Rumtek" or "How to visit?"';
  }
  
  // Thank you
  if (msg.includes('thank') || msg.includes('thanks')) {
    return 'You\'re welcome! 🙏 Happy to help you explore Sikkim\'s spiritual heritage. Have a blessed journey!';
  }
  
  // Default response
  return 'I can help with monastery information, weather, visiting tips, and Buddhist teachings. Try asking about specific monasteries or say "help" for examples! 🙏';
}

function initializeChatbot() {
  chatbot = document.getElementById('chatbot');
  openChatbotBtn = document.getElementById('openChatbot');
  closeChatbotBtn = document.getElementById('closeChatbot');
  chatInput = document.getElementById('chatInput');
  sendBtn = document.getElementById('sendMessage');
  messagesContainer = document.getElementById('chatbotMessages');
  
  console.log('Initializing chatbot...', { chatbot, openChatbotBtn, sendBtn });
  
  if (!chatbot || !openChatbotBtn || !sendBtn) {
    console.error('Chatbot elements not found');
    return;
  }
  
  openChatbotBtn.addEventListener('click', openChatbot);
  closeChatbotBtn.addEventListener('click', closeChatbot);
  sendBtn.addEventListener('click', sendMessage);
  
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  });
  
  console.log('Chatbot initialized successfully');
}

function openChatbot() {
  chatbot.classList.add('open');
  openChatbotBtn.classList.add('hidden');
  chatInput.focus();
}

function closeChatbot() {
  chatbot.classList.remove('open');
  openChatbotBtn.classList.remove('hidden');
}

function addMessage(message, isBot = false) {
  if (!messagesContainer) {
    console.error('Messages container not found');
    return;
  }
  
  const messageDiv = document.createElement('div');
  messageDiv.className = isBot ? 'bot-message' : 'user-message';
  
  if (isBot) {
    messageDiv.innerHTML = `
      <span class="bot-avatar">🤖</span>
      <div class="message-content"><p>${message}</p></div>
    `;
  } else {
    messageDiv.innerHTML = `
      <div class="message-content"><p>${message}</p></div>
      <span class="user-avatar">👤</span>
    `;
  }
  
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  
  console.log('Message added:', message, 'isBot:', isBot);
}

function sendMessage() {
  console.log('Send message clicked');
  
  if (!chatInput || !messagesContainer) {
    console.error('Chat elements not found');
    return;
  }
  
  const message = chatInput.value.trim();
  console.log('User message:', message);
  
  if (!message) return;
  
  // Add user message
  addMessage(message, false);
  chatInput.value = '';
  
  // Add bot response after delay
  setTimeout(() => {
    const response = getBotResponse(message);
    console.log('Bot response:', response);
    addMessage(response, true);
  }, 800);
}

// Chant Audio Player
let chantAudio = null;

function initializeChantPlayer() {
  const playBtn = document.getElementById('playChantAudio');
  const stopBtn = document.getElementById('stopChantAudio');
  chantAudio = document.getElementById('chantAudioPlayer');
  
  if (!playBtn || !stopBtn || !chantAudio) return;
  
  playBtn.onclick = () => {
    chantAudio.play();
    playBtn.style.display = 'none';
    stopBtn.style.display = 'inline-block';
  };
  
  stopBtn.onclick = () => {
    chantAudio.pause();
    chantAudio.currentTime = 0;
    stopBtn.style.display = 'none';
    playBtn.style.display = 'inline-block';
  };
  
  chantAudio.onended = () => {
    stopBtn.style.display = 'none';
    playBtn.style.display = 'inline-block';
  };
}

// Initialize
window.onload = async function() {
  checkUserSession();
  await loadMonasteries();
  await loadWeather();
  setTimeout(cycleChants, 1000);
  initializeChatbot();
  initializeChantPlayer();
};