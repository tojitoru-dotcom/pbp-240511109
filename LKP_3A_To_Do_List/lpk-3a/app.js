let todos = JSON.parse(localStorage.getItem("todos")) || [];

// ===== DOM ELEMENTS =====
const form = document.querySelector("#form-todo");
const input = document.querySelector("#input-todo");
const list = document.querySelector("#list-todo");
const stats = document.querySelector("#stats");

// ===== FUNCTIONS =====
function simpan() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function render() {
  list.innerHTML = "";

  if (todos.length === 0) {
    const li = document.createElement("li");
    const teks = document.createElement("span");
    teks.className = "teks";
    teks.textContent = "Belum ada tugas. Tambahkan!";
    li.appendChild(teks);
    list.appendChild(li);
    stats.textContent = "0 tugas belum selesai";
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement("li");

    if (todo.selesai) {
      li.classList.add("selesai");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.selesai;
    checkbox.dataset.id = todo.id;
    checkbox.setAttribute("aria-label", `Tandai ${todo.teks} selesai`);

    const span = document.createElement("span");
    span.className = "teks";
    span.textContent = todo.teks;

    const tombolHapus = document.createElement("button");
    tombolHapus.type = "button";
    tombolHapus.className = "hapus";
    tombolHapus.dataset.id = todo.id;
    tombolHapus.textContent = "Hapus";

    li.append(checkbox, span, tombolHapus);
    list.appendChild(li);
  });

  const belum = todos.filter((todo) => !todo.selesai).length;
  stats.textContent = `${belum} tugas belum selesai`;
}

// Menambahkan tugas baru.
function tambahTodo(teks) {
  todos.push({
    id: Date.now(),
    teks: teks.trim(),
    selesai: false,
  });

  simpan();
  render();
}

// Menghapus tugas berdasarkan ID.
function hapusTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  simpan();
  render();
}

// Mengubah status tugas selesai/belum selesai.
function toggleSelesai(id) {
  const todo = todos.find((item) => item.id === id);

  if (todo) {
    todo.selesai = !todo.selesai;
    simpan();
    render();
  }
}

// ===== EVENTS =====

// Event ketika form dikirim atau tombol Tambah ditekan.
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (input.value.trim() !== "") {
    tambahTodo(input.value);
    input.value = "";
    input.focus();
  }
});

// Event untuk perubahan checkbox.
list.addEventListener("change", (e) => {
  if (e.target.type === "checkbox") {
    toggleSelesai(Number(e.target.dataset.id));
  }
});

// Event untuk tombol Hapus.
list.addEventListener("click", (e) => {
  if (e.target.classList.contains("hapus")) {
    hapusTodo(Number(e.target.dataset.id));
  }
});

// ===== INIT =====
// Menampilkan data saat halaman pertama kali dibuka.
render();
