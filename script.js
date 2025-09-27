function toggle() {
  document.body.classList.toggle("dark");
}


const addScreenElement = document.getElementById("add-screen-p");
const viewScreenElement = document.getElementById("view-screen-p");
const addNotesButtonElement = document.getElementById("add-notes-btn");
const viewNotesButtonElement = document.getElementById("view-notes-btn");
const cardParentElement = document.getElementById("cards-p");
const notesForm = document.getElementById("note-form");

// load notes array from localStorage (or empty if none)
let notesArray = JSON.parse(localStorage.getItem("notes")) || [];

// render notes on page load 
notesArray.forEach(element => {
  addNotesCard(element.title, element.descp, element.category)
});

notesForm.addEventListener('submit', function (e) {

  e.preventDefault();

  const title = document.getElementById("title").value;
  const descp = document.getElementById("descp").value;
  const category = document.getElementById("category").value;

  // push new note to array + update localStorage 
  const newNote = { title, descp, category };
  notesArray.push(newNote);
  localStorage.setItem("notes", JSON.stringify(notesArray));

  addNotesCard(title, descp, category);

  notesForm.reset();
});


function addNotesCard(title, descp, category) {


  const cardElement = document.createElement("div");
  cardElement.classList.add('card');

  let color = category === "work"
    ? "#F59E0B"    // amber
    : category === "study"
      ? "#6366F1"    // indigo
      : "#14B8A6";   // teal


  cardElement.innerHTML = `
        <div class="categ-bg" style="background-color: ${color};"></div>
        <div class="card-details">
        <h2 class="card-title">${title}</h2>
          <p class="card-descp">${descp}</p>
          <small>${category}</small>
        </div>
        <button class="close-card-btn">X</button>
      </div>`;

  // Remove card on close
  const closeButton = cardElement.querySelector('.close-card-btn');
  closeButton.addEventListener('click', (event) => {
    event.stopPropagation(); // Prevent triggering popup
    cardElement.remove();
    notesArray = notesArray.filter(element => {
      return !(element.title === title && element.descp === descp && element.category === category)
    })
    localStorage.setItem("notes", JSON.stringify(notesArray));
  });

  // Show popup on card click (but not when clicking close)
  cardElement.addEventListener('click', (event) => {
    if (!event.target.classList.contains('close-card-btn')) {
      showPopup({ title, descp, category });
    }
  });

  cardParentElement.append(cardElement);
}


viewNotesButtonElement.addEventListener('click', () => {
  viewScreenElement.style.display = 'block';
  addScreenElement.style.display = 'none';
})

addNotesButtonElement.addEventListener('click', () => {
  addScreenElement.style.display = "grid";
  viewScreenElement.style.display = "none";

})


const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-btn');

searchButton.addEventListener('click', () => {
  const searchValue = searchInput.value.toLowerCase();

  const cards = document.querySelectorAll('.card');

  cards.forEach(e => {
    const titleElem = e.querySelector('.card-title');
    const descpElem = e.querySelector('.card-descp');
    const categoryElem = e.querySelector('small');

    const title = titleElem.textContent;
    const descp = descpElem.textContent;
    const category = categoryElem.textContent;

    // Helper to highlight matches
    function highlight(text) {
      if (!searchValue) return text;
      return text.replace(
        new RegExp(`(${searchValue})`, 'gi'),
        '<mark>$1</mark>'
      );
    }

    // Check if any field matches
    if (
      title.toLowerCase().includes(searchValue) ||
      descp.toLowerCase().includes(searchValue) ||
      category.toLowerCase().includes(searchValue)
    ) {
      e.style.display = 'flex';
      // Highlight matches
      titleElem.innerHTML = highlight(title);
      descpElem.innerHTML = highlight(descp);
      categoryElem.innerHTML = highlight(category);
    } else {
      e.style.display = 'none';
      // Optionally, reset highlighting if you want to keep original text when not matched
      titleElem.innerHTML = title;
      descpElem.innerHTML = descp;
      categoryElem.innerHTML = category;
    }
  });
  searchInput.value = '';
});


function showPopup(note) {
  const popup = document.getElementById('popup');
  popup.innerHTML = `
    <div class="popup-content">
      <button class="close-popup-btn" aria-label="Close">&times;</button>
      <h2>${note.title}</h2>
      <p>${note.descp}</p>
      <small>Category: ${note.category}</small>
    </div>
  `;
  popup.style.display = 'flex';

  // Close popup on button click
  popup.querySelector('.close-popup-btn').onclick = () => {
    popup.style.display = 'none';
    popup.innerHTML = '';
  };

  // Optional: Close popup when clicking outside content
  popup.onclick = (e) => {
    if (e.target === popup) {
      popup.style.display = 'none';
      popup.innerHTML = '';
    }
  };
}

