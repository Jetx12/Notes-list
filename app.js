const input = document.getElementById('noteInput');
const btn = document.getElementById('addNoteButton');
const noteList = document.getElementById('notesList');

// 🔥 LOAD DATA
function loadData() {
  const data = localStorage.getItem('notes');
  noteList.innerHTML = data || '';
  attachDeleteEvents();
}

// 🔥 SAVE DATA
function saveData() {
  localStorage.setItem('notes', noteList.innerHTML);
}

// 🔥 Pasang ulang event delete setelah load
function attachDeleteEvents() {
  const deleteButtons = noteList.querySelectorAll('button');

  deleteButtons.forEach((button) => {
    button.addEventListener('click', function () {
      this.parentElement.remove();
      saveData();
    });
  });
}

// 🔥 Tambah note
function addNote() {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.textContent = text;
  li.classList.add('note-item');

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete-btn');

  li.appendChild(deleteBtn);
  noteList.appendChild(li);

  // event delete
  deleteBtn.addEventListener('click', () => {
    li.remove();
    saveData();
  });

  input.value = '';
  saveData();
}

// 🔘 CLICK
btn.addEventListener('click', addNote);

// ⌨️ ENTER
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addNote();
  }
});

// 🚀 INIT
loadData();