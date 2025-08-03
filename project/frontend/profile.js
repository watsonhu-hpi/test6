document.addEventListener('DOMContentLoaded', () => {
  // Update profile
  document.getElementById('update-profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('profile-username').value;
    const email = document.getElementById('profile-email').value;
    const bio = document.getElementById('profile-bio').value;
    const profilePicture = document.getElementById('profile-picture').files[0];

    const formData = new FormData();
    formData.append('username', username);
    formData.append('email', email);
    formData.append('bio', bio);
    if (profilePicture) {
      formData.append('profilePicture', profilePicture);
    }

    const response = await fetch('/profile/update', {
      method: 'PUT',
      body: formData
    });

    const result = await response.json();
    alert(result.message);
  });

  // View profile
  document.getElementById('view-profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('view-username').value;

    const response = await fetch(`/profile/${username}`);
    const profile = await response.json();

    if (profile.message) {
      alert(profile.message);
    } else {
      const profileDisplay = document.getElementById('profile-display');
      profileDisplay.innerHTML = `
        <h3>${profile.username}</h3>
        <p>Email: ${profile.email || 'N/A'}</p>
        <p>Bio: ${profile.bio || 'N/A'}</p>
        ${profile.profilePicture ? `<img src="/uploads/profile_pictures/${profile.profilePicture}" alt="Profile Picture">` : ''}
      `;
    }
  });
});