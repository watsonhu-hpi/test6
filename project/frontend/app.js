document.addEventListener('DOMContentLoaded', () => {
  // Register user
  document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;

    const response = await fetch('/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const result = await response.json();
    alert(result.message);
  });

  // Login user
  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    const response = await fetch('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const result = await response.json();
    alert(result.message);
  });

  // Submit comment
  document.getElementById('comment-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('comment-username').value;
    const comment = document.getElementById('comment-text').value;

    const response = await fetch('/comments/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, comment })
    });

    const result = await response.json();
    alert(result.message);
  });

  // Upload file
  document.getElementById('file-upload-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fileInput = document.getElementById('file-input');
    const formData = new FormData();
    formData.append('file', fileInput.files[0]);

    const response = await fetch('/files/upload', {
      method: 'POST',
      body: formData
    });

    const result = await response.json();
    alert(result.message);
  });

  // Add item
  document.getElementById('add-item-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('item-name').value;
    const description = document.getElementById('item-description').value;

    const response = await fetch('/items/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description })
    });

    const result = await response.json();
    alert(result.message);
  });
});