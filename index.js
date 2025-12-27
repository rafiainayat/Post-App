let selectedBg = document.querySelector(".selectedImg");
let posts = JSON.parse(localStorage.getItem("posts")) || [];
let editMode = false;
let editId = null;

// Background Selection
document.querySelectorAll(".bg-img").forEach((img) => {
  img.addEventListener("click", () => {
    document.querySelectorAll(".bg-img").forEach((i) =>
      i.classList.remove("selectedImg")
    );
    img.classList.add("selectedImg");
    selectedBg = img;
  });
});

//  Save to LocalStorage
function saveToLocalStorage() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

// Render All Posts
function renderPosts() {
  const postContainer = document.getElementById("post");
  postContainer.innerHTML = "";

  if (posts.length === 0) {
    postContainer.innerHTML =
      '<p class="text-center text-muted mt-5">No blog posts yet. Start writing!</p>';
    return;
  }

  posts.forEach((p) => {
    const card = `
      <div class="card m-3" style="background-image: url('${p.bgImage}');
      background-size: cover; background-position: center;">
        <div class="card-header text-white fw-bold">@Blog</div>
        <div class="card-body">
          <h5 class="card-title">${p.title}</h5>
          <p class="card-text">${p.description}</p>
        </div>
        <div class="ms-auto m-2 text-end">
          <button onclick="editPost(${p.id})" class="btn btn-success btn-sm me-1">Edit</button>
          <button onclick="deletePost(${p.id})" class="btn btn-danger btn-sm">Delete</button>
        </div>
      </div>
    `;
    postContainer.innerHTML += card;
  });
}

// Add or Update Post
function post() {
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const bgImage = selectedBg ? selectedBg.src : "";

  if (!title || !description) {
    alert("⚠️ Please fill out both fields before posting!");
    return;
  }

  if (editMode) {
    // Update existing post
    const index = posts.findIndex((p) => p.id === editId);
    posts[index] = { id: editId, title, description, bgImage };
    editMode = false;
    editId = null;
    document.getElementById("postBtn").innerText = "Post";
  } else {
    // Create new post
    const newPost = {
      id: Date.now(),
      title,
      description,
      bgImage,
    };
    posts.push(newPost);
  }

  saveToLocalStorage();
  renderPosts();

  // Clear inputs
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
}

// Delete Post
function deletePost(id) {
  posts = posts.filter((p) => p.id !== id);
  saveToLocalStorage();
  renderPosts();
}

// Edit Post
function editPost(id) {
  const postToEdit = posts.find((p) => p.id === id);
  document.getElementById("title").value = postToEdit.title;
  document.getElementById("description").value = postToEdit.description;
  editId = id;
  editMode = true;
  document.getElementById("postBtn").innerText = "Update";

  // Select that post's background again
  document.querySelectorAll(".bg-img").forEach((img) => {
    img.classList.remove("selectedImg");
    if (img.src === postToEdit.bgImage) img.classList.add("selectedImg");
  });
  selectedBg = document.querySelector(".selectedImg");
}

// On page load
window.onload = renderPosts;
