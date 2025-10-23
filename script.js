// Show Register page first
window.onload = function() {
  showSection('register');
};

function showSection(id) {
  const sections = ['login', 'register', 'home', 'donate', 'chat'];
  sections.forEach(section => {
    document.getElementById(section).classList.add('hidden');
  });
  document.getElementById(id).classList.remove('hidden');
}

// LOGIN VALIDATION
function validateLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const error = document.getElementById("loginError");

  const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!email || !emailPattern.test(email)) {
    error.textContent = "Please enter a valid email address.";
    return false;
  }
  if (!password || password.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return false;
  }

  error.textContent = "";
  alert("Login successful!");
  showSection('home');
  return false;
}

// REGISTER VALIDATION
function validateRegister() {
  const username = document.getElementById("regUsername").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  const termsChecked = document.getElementById("termsCheckbox").checked;
  const error = document.getElementById("registerError");

  const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

  if (!username) {
    error.textContent = "Please enter a username.";
    return false;
  }
  if (!email || !emailPattern.test(email)) {
    error.textContent = "Please enter a valid email.";
    return false;
  }
  if (!password || password.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return false;
  }
  if (!termsChecked) {
    error.textContent = "Please accept Terms & Conditions.";
    return false;
  }

  error.textContent = "";
  alert("Registration successful!");
  showSection('login');
  return false;
}

// DONATION VALIDATION + SHOW IN CHAT
function validateDonation() {
  const title = document.getElementById("bookTitle").value.trim();
  const author = document.getElementById("bookAuthor").value.trim();
  const image = document.getElementById("bookImage").files[0];
  const name = document.getElementById("donorName").value.trim();
  const location = document.getElementById("donorLocation").value.trim();
  const distance = document.getElementById("donorDistance").value.trim();
  const error = document.getElementById("donateError");
  const postOption = document.getElementById("postOption");

  if (!title || !author || !image || !name || !location || !distance) {
    error.textContent = "Please fill all fields and upload an image.";
    postOption.classList.add("hidden");
    return false;
  }

  error.textContent = "";

  const reader = new FileReader();
  reader.onload = function(e) {
    const imgSrc = e.target.result;

    alert("🎉 Donation Successful! Thank you for donating '" + title + "'.");

    const chatMessages = document.getElementById('chatMessages');
    const donatedMsg = document.createElement('div');
    donatedMsg.className = 'chat-message bot';
    donatedMsg.innerHTML = `
      <strong>${name}</strong> donated a book!<br>
      📖 <b>${title}</b> by ${author}<br>
      📍 Location: ${location}<br>
      <img src="${imgSrc}" style="width:100px; border-radius:8px; margin-top:5px;">
    `;
    chatMessages.appendChild(donatedMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Automatically switch to chat section
    showSection('chat');
  };
  reader.readAsDataURL(image);

  if (parseFloat(distance) > 10) {
    postOption.classList.remove("hidden");
  } else {
    postOption.classList.add("hidden");
  }

  document.getElementById("donateForm").reset();
  document.getElementById("preview").style.display = "none";

  return false;
}

// IMAGE PREVIEW
function previewImage() {
  const file = document.getElementById('bookImage').files[0];
  const preview = document.getElementById('preview');

  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      preview.src = e.target.result;
      preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
  }
}

// SIMPLE CHAT
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatButton = document.getElementById('chatSend');

if (chatButton) {
  chatButton.addEventListener('click', sendMessage);
}

function sendMessage() {
  const message = chatInput.value.trim();
  if (!message) return;

  const userMsg = document.createElement('div');
  userMsg.className = 'chat-message user';
  userMsg.textContent = message;
  chatMessages.appendChild(userMsg);

  chatInput.value = '';

  setTimeout(() => {
    const reply = document.createElement('div');
    reply.className = 'chat-message bot';
    reply.textContent = "📬 Thanks for your message! A donor will reply soon.";
    chatMessages.appendChild(reply);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 1000);

  chatMessages.scrollTop = chatMessages.scrollHeight;
}
