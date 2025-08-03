document.addEventListener('DOMContentLoaded', () => {
  // Search items
  document.getElementById('search-items-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = document.getElementById('search-items-query').value;

    const response = await fetch(`/search/items?query=${query}`);
    const items = await response.json();

    const itemsResults = document.getElementById('items-results');
    itemsResults.innerHTML = items.map(item => `<p>${item.name}: ${item.description}</p>`).join('');
  });

  // Search comments
  document.getElementById('search-comments-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = document.getElementById('search-comments-query').value;

    const response = await fetch(`/search/comments?query=${query}`);
    const comments = await response.json();

    const commentsResults = document.getElementById('comments-results');
    commentsResults.innerHTML = comments.map(comment => `<p>${comment.comment}</p>`).join('');
  });

  // Search files
  document.getElementById('search-files-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = document.getElementById('search-files-query').value;

    const response = await fetch(`/search/files?query=${query}`);
    const files = await response.json();

    const filesResults = document.getElementById('files-results');
    filesResults.innerHTML = files.map(file => `<p>${file.originalname}</p>`).join('');
  });
});