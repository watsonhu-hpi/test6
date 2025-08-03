document.addEventListener('DOMContentLoaded', () => {
  // View notifications
  document.getElementById('view-notifications-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('notifications-username').value;

    const response = await fetch(`/notifications/${username}`);
    const notifications = await response.json();

    const notificationsDisplay = document.getElementById('notifications-display');
    notificationsDisplay.innerHTML = notifications.map(notification => `
      <p>${notification.message} - ${new Date(notification.timestamp).toLocaleString()}</p>
    `).join('');
  });

  // Add notification
  document.getElementById('add-notification-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('notification-username').value;
    const message = document.getElementById('notification-message').value;

    const response = await fetch('/notifications/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, message })
    });

    const result = await response.json();
    alert(result.message);
  });
});