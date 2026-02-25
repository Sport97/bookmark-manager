// Store bookmarks in memory
let bookmarks = [];

// DOM elements
const bookmarkForm = document.getElementById("bookmarkForm");
const titleInput = document.getElementById("titleInput");
const urlInput = document.getElementById("urlInput");
const searchInput = document.getElementById("searchInput");
const bookmarksList = document.getElementById("bookmarksList");
const stats = document.getElementById("stats");
const message = document.getElementById("message");

// Event listeners
bookmarkForm.addEventListener("submit", addBookmark);
searchInput.addEventListener("input", renderBookmarks);

function addBookmark(event) {
  event.preventDefault();
  clearMessage();

  try {
    const title = titleInput.value.trim();
    const url = urlInput.value.trim();

    validateInput(title, url);

    const bookmark = {
      id: Date.now(),
      title: title,
      url: url,
      createdAt: new Date().toISOString(),
    };

    bookmarks.push(bookmark); // Array
    showMessage("Bookmark added!", "success");

    bookmarkForm.reset();
    renderBookmarks();
  } catch (error) {
    showMessage(error.message, "error");
  }
}

function validateInput(title, url) {
  if (!title) {
    throw new Error("Title is required.");
  }

  if (!url) {
    throw new Error("URL is required.");
  }
}

function deleteBookmark(id) {
  bookmarks = bookmarks.filter((bookmark) => bookmark.id !== id); // Array
  renderBookmarks();
}

function getFilteredBookmarks() {
  const searchText = searchInput.value.trim().toLowerCase();

  return bookmarks.filter((bookmark) => {
    return (
      bookmark.title.toLowerCase().includes(searchText) ||
      bookmark.url.toLowerCase().includes(searchText)
    );
  });
}

function renderBookmarks() {
  const filtered = getFilteredBookmarks();

  // Stats
  stats.textContent =
    "Total: " + bookmarks.length + " | Showing: " + filtered.length;

  // Clear list
  bookmarksList.innerHTML = "";

  if (filtered.length === 0) {
    bookmarksList.innerHTML = "<p class='small'>No bookmarks found.</p>";
    return;
  }

  filtered.forEach((bookmark) => {
    const div = document.createElement("div");
    div.className = "bookmark";

    const formattedDate = dayjs(bookmark.createdAt).format(
      "MMM D, YYYY h:mm A",
    );

    div.innerHTML = `
          <a href="${bookmark.url}" target="_blank" rel="noopener noreferrer">${bookmark.title}</a>
          <p class="small">${bookmark.url}</p>
          <!-- p class="small">Added: ${formattedDate}</p -->
          <div class="row">
            <button onclick="deleteBookmark(${bookmark.id})">Delete</button>
          </div>
        `;

    bookmarksList.appendChild(div);
  });
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

function clearMessage() {
  message.textContent = "";
  message.className = "";
}

bookmarks.push(
  {
    id: 1,
    title: "BYU-Idaho",
    url: "https://www.byui.edu",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "MDN Web Docs - JavaScript",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "JavaScript DOM",
    url: "https://www.javascripttutorial.net/javascript-dom/",
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    title: "W3Schools JavaScript Events",
    url: "https://www.w3schools.com/js/js_events.asp",
    createdAt: new Date().toISOString(),
  },
  {
    id: 5,
    title: "Day.js Documentation",
    url: "https://day.js.org/",
    createdAt: new Date().toISOString(),
  },
);

renderBookmarks();
