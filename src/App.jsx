
import { useState, useRef } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const detailsRef = useRef(null);

  async function fetchBooks() {
    setLoading(true);
    setError("");
    setSelectedBook(null);

    try {
      const response = await fetch(
        "https://potterapi-fedeperin.vercel.app/pt/books"
      );

      if (!response.ok) {
        throw new Error("Erro ao buscar livros.");
      }

      const data = await response.json();
      setBooks(data);
    } catch (err) {
      setError("Não foi possível buscar os livros. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  function getYear(date) {
    if (!date) return "Ano não disponível";
    return date.match(/\d{4}/)?.[0] || "Ano não disponível";
  }

  function openBook(book) {
    setSelectedBook(book);

    setTimeout(() => {
      detailsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  function closeDetails() {
    setSelectedBook(null);
  }

  return (
    <main>
      <h1>Catálogo Harry Potter</h1>
      <p>Explore os livros do universo Harry Potter!</p>

      <button onClick={fetchBooks}>Buscar Livros</button>

      {loading && <p>Buscando livros...</p>}

      {error && <p>{error}</p>}

      {books.length > 0 && (
        <ul>
          {books.map((book, index) => (
            <li key={book.index ?? index}>
              <button onClick={() => openBook(book)}>
                {book.title} - {getYear(book.releaseDate)}
              </button>
            </li>
          ))}
        </ul>
      )}

      {selectedBook && (
        <section ref={detailsRef}>
          <h2>{selectedBook.title}</h2>
          <p>Ano: {getYear(selectedBook.releaseDate)}</p>

          {selectedBook.cover && (
            <img
              src={selectedBook.cover}
              alt={`Capa de ${selectedBook.title}`}
              width="200"
            />
          )}

          <p>{selectedBook.description}</p>

          {selectedBook.pages && (
            <p>Páginas: {selectedBook.pages}</p>
          )}

          <button onClick={closeDetails}>
            Fechar detalhes
          </button>
        </section>
      )}
    </main>
  );
}

export default App;
