// ==== Sample Course Data (Updated with longDesc and videoId) ====
const courses = [
  { 
    id: 1, 
    title: "HTML Basics", 
    description: "Learn the essentials of HTML and create basic web pages.", 
    longDesc: "This course offers a thorough introduction to HTML, the foundational language of the web. Starting from the basics of tags and structure, you'll learn how to create semantic, accessible web pages that form the backbone of any modern website. By the end, you'll be confident in building your first complete webpage, understanding best practices for SEO and user experience. Perfect for absolute beginners with no prior coding knowledge.",
    about: "Learn the foundations of HTML and build your first webpage.",
    videoId: "pQN-pnXPaVg",  // Extracted from your full URL
    points: [
      "Understand HTML tags and structure",
      "Create headings, paragraphs, links, and images",
      "Build a simple webpage layout",
      "Best practices and accessibility"
    ]
  },
  { 
    id: 2, 
    title: "CSS Mastery", 
    description: "Style your web pages with CSS basics and layouts.", 
    longDesc: "Dive into CSS to transform your static HTML into visually appealing, responsive designs. This course covers everything from selectors and properties to advanced layouts using Flexbox and Grid. You'll explore the box model, animations, and media queries to ensure your sites look great on all devices. Ideal for those who know basic HTML and want to elevate their styling skills to professional levels.",
    about: "Master CSS techniques to style websites beautifully.",
    videoId: "1Rs2ND1ryYc",
    points: [
      "Selectors, properties, and values",
      "Box model and layout techniques",
      "Flexbox and Grid",
      "Responsive design basics"
    ]
  },
  { 
    id: 3, 
    title: "JavaScript Essentials", 
    description: "Understand JavaScript core concepts for dynamic websites.", 
    longDesc: "JavaScript is the engine that makes websites interactive. In this essential course, you'll master variables, functions, events, and DOM manipulation to add life to your pages. From simple scripts to handling user inputs and dynamic content updates, you'll build practical projects that demonstrate real-world applications. This is your gateway to front-end development and beyond, with coverage of modern ES6+ features.",
    about: "Understand core JavaScript concepts for web development.",
    videoId: "W6NZfCO5SIk",
    points: [
      "Variables and data types",
      "Functions and events",
      "DOM manipulation",
      "ES6+ features"
    ]
  },
  { 
    id: 4, 
    title: "React for Beginners", 
    description: "Get started with React to build interactive UI components.", 
    longDesc: "React is the most popular library for building user interfaces. This beginner-friendly course introduces JSX, components, state, and props, guiding you through creating reusable UI elements. You'll learn lifecycle methods, event handling, and how to build a complete single-page application. By the end, you'll have a solid foundation to create dynamic, component-based apps used by companies like Facebook and Netflix.",
    about: "Start building interactive UIs with React.js.",
    videoId: "Ke90Tje7VS0",
    points: [
      "JSX and components",
      "State and props",
      "Lifecycle methods",
      "Building a simple React app"
    ]
  },
  { 
    id: 5, 
    title: "Node.js Crash Course", 
    description: "Learn server-side programming using Node.js.", 
    longDesc: "Node.js empowers JavaScript on the server side, enabling full-stack development with one language. This crash course covers setup, Express.js for routing, building REST APIs, and basic database integration. You'll create scalable backend applications, handle requests, and deploy your first server. Perfect for developers transitioning from front-end to full-stack, with hands-on projects to solidify your backend skills.",
    about: "Learn backend development with Node.js and Express.",
    videoId: "fBNz5xF-Kx4",
    points: [
      "Node.js setup and basics",
      "Working with Express",
      "REST APIs",
      "Database integration basics"
    ]
  },
];

// ==== Categories List ====
const categories = [
  "Development",
  "Design",
  "Marketing",
  "Business",
  "IT & Software"
];

// ==== DOM Ready ====
document.addEventListener("DOMContentLoaded", () => {
  const courseGrid = document.getElementById("courseGrid");
  const wishlistContainer = document.getElementById("wishlistItems");
  const myLearningContainer = document.getElementById("myLearningItems");

  // Populate courses on courses.html
  if (courseGrid) {
    renderCourses(courseGrid);
  }

  // Load Wishlist on wishlist.html
  if (wishlistContainer) {
    renderList(wishlistContainer, "wishlist");
  }

  // Load My Learning on mylearning.html
  if (myLearningContainer) {
    renderList(myLearningContainer, "mylearning");
  }

  // Setup search bar on index.html
  const searchBar = document.getElementById("searchBar");
  const searchSuggestions = document.getElementById("searchSuggestions");

  if (searchBar && searchSuggestions) {
    searchBar.addEventListener("input", () => {
      const query = searchBar.value.trim().toLowerCase();
      if (query.length === 0) {
        searchSuggestions.innerHTML = "";
        searchBar.setAttribute("aria-expanded", "false");
        return;
      }

      // Filter categories based on query
      const filtered = categories.filter(cat => cat.toLowerCase().includes(query));

      if (filtered.length === 0) {
        searchSuggestions.innerHTML = `<li tabindex="0" aria-disabled="true">No categories found</li>`;
        searchBar.setAttribute("aria-expanded", "true");
        return;
      }

      // Build suggestions list
      searchSuggestions.innerHTML = filtered.map(cat => `<li tabindex="0">${cat}</li>`).join("");
      searchBar.setAttribute("aria-expanded", "true");
    });

    // Handle click or keyboard selection on suggestions
    searchSuggestions.addEventListener("click", e => {
      if (e.target.tagName.toLowerCase() === "li" && !e.target.hasAttribute("aria-disabled")) {
        searchBar.value = e.target.textContent;
        searchSuggestions.innerHTML = "";
        searchBar.setAttribute("aria-expanded", "false");
      }
    });

    searchSuggestions.addEventListener("keydown", e => {
      if (e.target.tagName.toLowerCase() === "li") {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          searchBar.value = e.target.textContent;
          searchSuggestions.innerHTML = "";
          searchBar.setAttribute("aria-expanded", "false");
          searchBar.focus();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          if (e.target.nextElementSibling) {
            e.target.nextElementSibling.focus();
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (e.target.previousElementSibling) {
            e.target.previousElementSibling.focus();
          } else {
            searchBar.focus();
          }
        }
      }
    });

    // Close suggestions if clicking outside
    document.addEventListener("click", e => {
      if (!searchSuggestions.contains(e.target) && e.target !== searchBar) {
        searchSuggestions.innerHTML = "";
        searchBar.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Create modal dynamically (once)
  createCourseModal();
});

// ==== Render Course Cards (Updated for Simple Cards with Preview Video) ====
function renderCourses(container) {
  container.innerHTML = "";
  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Course card for ${course.title}`);
    card.innerHTML = `
      <div class="course-video">
        <iframe 
          src="https://www.youtube.com/embed/${course.videoId}" 
          title="${course.title} Preview" 
          frameborder="0" 
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
      <h3 class="course-title">${course.title}</h3>
      <p class="course-description">${course.description}</p>
    `;

    // Click card to open modal
    card.addEventListener("click", () => openCourseModal(course));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCourseModal(course);
      }
    });

    container.appendChild(card);
  });
}

// ==== Add Course to Wishlist or My Learning (Your Original Function) ====
function addToList(title, listName) {
  let list = JSON.parse(localStorage.getItem(listName)) || [];
  if (!list.includes(title)) {
    list.push(title);
    localStorage.setItem(listName, JSON.stringify(list));
    alert(`✅ Added "${title}" to ${listName === 'wishlist' ? "Wishlist" : "My Learning"}`);
    updateListDisplay(listName);
  } else {
    alert(`⚠️ "${title}" is already in your ${listName === 'wishlist' ? "Wishlist" : "My Learning"}.`);
  }
}

// ==== Render Wishlist or Learning Items (Your Original Function) ====
function renderList(container, listName) {
  const list = JSON.parse(localStorage.getItem(listName)) || [];
  container.innerHTML = "";
  if (list.length === 0) {
    container.innerHTML = `<p class="empty-msg" style="text-align:center; color:#7f8c8d;">No items added yet.</p>`;
    return;
  }

  list.forEach(title => {
    const item = document.createElement("div");
    item.className = "item";
    item.textContent = title;
    container.appendChild(item);
  });
}

// ==== Update Wishlist or My Learning Display (Your Original Function) ====
function updateListDisplay(listName) {
  const container = listName === "wishlist" ? document.getElementById("wishlistItems") : document.getElementById("myLearningItems");
  if (container) {
    renderList(container, listName);
  }
}

// ==== New: Buy Course Function (Simulate Purchase) ====
function buyCourse(course) {
  console.log(`Buying course: ${course.title} (ID: ${course.id})`);
  alert(`Proceeding to purchase "${course.title}"!`);  // Replace with real logic, e.g., redirect to checkout
  // Optional: Add to a "purchased" list
  let purchased = JSON.parse(localStorage.getItem('purchased') || '[]');
  if (!purchased.includes(course.title)) {
    purchased.push(course.title);
    localStorage.setItem('purchased', JSON.stringify(purchased));
  }
  // Example: window.location.href = 'checkout.html?course=' + course.id;
}

// ==== Create Course Modal Dynamically (Updated for New Requirements) ====
function createCourseModal() {
  // Remove existing modal if any
  const existingModal = document.getElementById("courseDetailModal");
  if (existingModal) {
    existingModal.remove();
    document.getElementById("modalOverlay").remove();
  }

  // Modal HTML
  const modalHTML = `
    <div id="courseDetailModal" class="course-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <button id="closeModal" class="close-modal" aria-label="Close modal">✖</button>
      <h2 id="modalTitle"></h2>
      
      <!-- Long Description Paragraph -->
      <p id="modalLongDesc" class="long-description"></p>
      
      <!-- Bullet Points -->
      <ul id="modalPoints" class="points-list"></ul>
      
      <!-- About Section -->
      <div id="modalAbout" class="course-about">
        <strong>About this course:</strong>
        <p id="modalAboutText"></p>
      </div>
      
      <!-- Embedded Video -->
      <div class="modal-video">
        <iframe 
          id="modalVideo" 
          src="" 
          title="Course Video" 
          frameborder="0" 
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
      
      <!-- Action Buttons -->
      <div class="action-buttons">
        <button id="modalWatchVideo">▶ Watch Video</button>
        <button id="modalWishlist">♡ Add to Wishlist</button>
        <button id="modalEnroll">✓ Enroll</button>
        <button id="modalBuy">💳 Buy Now</button>
      </div>
    </div>
    <div id="modalOverlay" class="modal-overlay"></div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // Get elements
  const modal = document.getElementById("courseDetailModal");
  const modalOverlay = document.getElementById("modalOverlay");
  const closeModal = document.getElementById("closeModal");

  // Close functions
  function closeModalFunc() {
    modal.style.display = "none";
    modalOverlay.style.display = "none";
    currentCourse = null;
  }

  closeModal.addEventListener("click", closeModalFunc);
  modalOverlay.addEventListener("click", closeModalFunc);

  // ESC key close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.style.display === "block") {
      closeModalFunc();
    }
  });
}

let currentCourse = null;

// ==== Open Course Modal with Details (Updated) ====
function openCourseModal(course) {
  currentCourse = course;
  
  // Populate content
  document.getElementById("modalTitle").textContent = course.title;
  document.getElementById("modalLongDesc").textContent = course.longDesc;
  
  const pointsList = document.getElementById("modalPoints");
  pointsList.innerHTML = "";
  course.points.forEach(point => {
    const li = document.createElement("li");
    li.textContent = point;
    pointsList.appendChild(li);
  });

  document.getElementById("modalAboutText").textContent = course.about;
  
  // Embed video
  const videoFrame = document.getElementById("modalVideo");
  videoFrame.src = `https://www.youtube.com/embed/${course.videoId}?autoplay=0`;

  // Button event listeners
  document.getElementById("modalWatchVideo").onclick = () => {
    videoFrame.src = `https://www.youtube.com/embed/${course.videoId}?autoplay=1`;  // Autoplay on click
  };
  
  document.getElementById("modalWishlist").onclick = () => addToList(course.title, "wishlist");
  document.getElementById("modalEnroll").onclick = () => addToList(course.title, "mylearning");
  document.getElementById("modalBuy").onclick = () => buyCourse(course);

  // Show modal
  document.getElementById("courseDetailModal").style.display = "block";
  document.getElementById("modalOverlay").style.display = "block";
  document.getElementById("modalWatchVideo").focus();  // Accessibility
}

// ==== Fallback Video Modal (Your Original, if Needed for Other Pages) ====
function openVideoModal(videoUrl) {
  window.open(videoUrl, "_blank");
}
