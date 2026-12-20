const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    price: "Rs. 1,650",
    cover: "AtomicHabits.jpg",
    desc: "A practical guide on how small, consistent daily changes build better habits and deliver remarkable long-term results.",
    isbn: "978-0735211292",
    publisher: "Avery",
    pages: "320 Pages",
    language: "English",
    format: "Paperback",
    stock: "In Stock"
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Computer Science",
    price: "Rs. 2,950",
    cover: "CleanCode.jpg",
    desc: "A handbook of agile software craftsmanship covering naming, functions, error handling, testing, and clean architecture.",
    isbn: "978-0132350884",
    publisher: "Prentice Hall",
    pages: "464 Pages",
    language: "English",
    format: "Paperback",
    stock: "In Stock"
  },
  {
    id: 3,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "History",
    price: "Rs. 2,200",
    cover: "Sapiens.jpg",
    desc: "A brief history of humankind exploring how cognitive, agricultural, and scientific revolutions shaped modern society.",
    isbn: "978-0062316097",
    publisher: "Harper",
    pages: "464 Pages",
    language: "English",
    format: "Paperback",
    stock: "In Stock"
  },
  {
    id: 4,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    price: "Rs. 1,350",
    cover: "AlKemist.jpg",
    desc: "A philosophical novel following a young shepherd on a journey to discover his personal legend and destiny.",
    isbn: "978-0062315007",
    publisher: "HarperOne",
    pages: "208 Pages",
    language: "English",
    format: "Paperback",
    stock: "In Stock"
  },
  {
    id: 5,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    category: "Science",
    price: "Rs. 1,750",
    cover: "BriefHistoryOfTime.jpg",
    desc: "An accessible exploration of cosmology, black holes, spacetime, and the origins of the universe.",
    isbn: "978-0553380163",
    publisher: "Bantam Books",
    pages: "256 Pages",
    language: "English",
    format: "Paperback",
    stock: "In Stock"
  },
  {
    id: 6,
    title: "1984",
    author: "George Orwell",
    category: "Literature",
    price: "Rs. 1,400",
    cover: "GeorgeOrwell.jpg",
    desc: "A classic dystopian novel examining surveillance, propaganda, truth, and authoritarian control.",
    isbn: "978-0451524935",
    publisher: "Signet Classics",
    pages: "328 Pages",
    language: "English",
    format: "Paperback",
    stock: "In Stock"
  },
  {
    id: 7,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    price: "Rs. 1,850",
    cover: "PsychologyOfMoney.jpg",
    desc: "Timeless lessons on wealth, greed, happiness, and how behavior shapes financial outcomes more than formulas.",
    isbn: "978-0857197689",
    publisher: "Harriman House",
    pages: "256 Pages",
    language: "English",
    format: "Paperback",
    stock: "In Stock"
  },
  {
    id: 8,
    title: "Deep Work",
    author: "Cal Newport",
    category: "Self-Help",
    price: "Rs. 1,700",
    cover: "DeepWork.jpg",
    desc: "Rules for focused success in a distracted world, showing how distraction-free effort builds mastery.",
    isbn: "978-1455586691",
    publisher: "Grand Central Publishing",
    pages: "296 Pages",
    language: "English",
    format: "Paperback",
    stock: "In Stock"
  }
];

function loadBookDetails() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  const book = books.find((b) => b.id === id) || books[0];

  document.getElementById("bookDetailsArea").innerHTML = `
    <img src="${book.cover}" alt="${book.title}" />
    <div>
      <span class="badge-cat">${book.category}</span>
      <h3 style="margin: 8px 0; font-size: 21px; color: #0b4f5c;">${book.title}</h3>
      <p style="margin-bottom: 6px;"><strong>Author:</strong> ${book.author}</p>
      <p style="margin-bottom: 6px;"><strong>Price:</strong> ${book.price}</p>
      <p style="margin: 10px 0 12px; line-height: 1.5; color: #364e54;">${book.desc}</p>

      <table class="specs-table">
        <thead>
          <tr>
            <th colspan="2">Book Specifications</th>
          </tr>
        </thead>
        <tbody>
          <tr><th>Title</th><td>${book.title}</td></tr>
          <tr><th>Author</th><td>${book.author}</td></tr>
          <tr><th>Category</th><td>${book.category}</td></tr>
          <tr><th>ISBN-13</th><td>${book.isbn}</td></tr>
          <tr><th>Publisher</th><td>${book.publisher}</td></tr>
          <tr><th>Pages</th><td>${book.pages}</td></tr>
          <tr><th>Language</th><td>${book.language}</td></tr>
          <tr><th>Format</th><td>${book.format}</td></tr>
          <tr><th>Availability</th><td class="stock-ok">${book.stock}</td></tr>
        </tbody>
      </table>

      <button type="button" class="btn" onclick="orderNow('${book.title}', '${book.price}')">Order Book</button>
    </div>
  `;
}

function orderNow(title, price) {
  document.getElementById("orderNoticeText").textContent = `Ordered: ${title} (${price})`;
  document.getElementById("orderNotice").classList.remove("hidden");
}

function hideNotice() {
  document.getElementById("orderNotice").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", loadBookDetails);