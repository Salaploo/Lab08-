async function loadBooks(search = "") {
  const res = await fetch(`/books?search=${search}`);
  const books = await res.json();

  const el = document.getElementById("book-list");

  el.innerHTML = books
    .map(
      b => `
        <div>
          ${b.bookNo}. ${b.bookName}
          <button onclick="deleteBook(${b.bookNo})">Delete</button>
        </div>
      `
    )
    .join("");
}

async function deleteBook(id) {
  await fetch(`/books/delete/${id}`, {
    method: "POST"
  });

  loadBooks();
}

function searchBooks() {
  const value = document.getElementById("searchInput").value;
  loadBooks(value);
}

window.addEventListener("DOMContentLoaded", () => loadBooks());
