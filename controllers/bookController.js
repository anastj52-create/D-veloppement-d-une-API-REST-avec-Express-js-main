let books = [
  { id: 1, title: "Node Basics", author: "Ayoub", price: 120 },
  { id: 2, title: "Express Guide", author: "Marwa", price: 150 },
];

const toId = (value) => Number.parseInt(value, 10);

export const getAllBooks = (req, res) => {
  res.status(200).json(books);
};

export const getBookById = (req, res) => {
  const id = toId(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.status(200).json(book);
};

export const createBook = (req, res) => {
  const { title, author, price } = req.body;

  if (!title || !author || price === undefined) {
    return res.status(400).json({
      message: "Missing required fields: title, author, price",
    });
  }

  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return res.status(400).json({ message: "Price must be a valid number >= 0" });
  }

  const newId = books.length ? Math.max(...books.map((b) => b.id)) + 1 : 1;

  const newBook = {
    id: newId,
    title: String(title),
    author: String(author),
    price: numericPrice,
  };

  books.push(newBook);
  res.status(201).json(newBook);
};

export const updateBook = (req, res) => {
  const id = toId(req.params.id);
  const bookIndex = books.findIndex((b) => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const current = books[bookIndex];
  const { title, author, price } = req.body;

  if (title === undefined && author === undefined && price === undefined) {
    return res.status(400).json({ message: "No fields provided to update" });
  }

  if (price !== undefined) {
    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ message: "Price must be a valid number >= 0" });
    }
    current.price = numericPrice;
  }

  if (title !== undefined) current.title = String(title);
  if (author !== undefined) current.author = String(author);

  books[bookIndex] = current;
  res.status(200).json(current);
};

export const deleteBook = (req, res) => {
  const id = toId(req.params.id);
  const bookIndex = books.findIndex((b) => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const deleted = books.splice(bookIndex, 1)[0];
  res.status(200).json({ message: "Book deleted", book: deleted });
};
