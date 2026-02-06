import {useEffect, useState} from "react";
import GameCard from "../components/GameCard";

function Home({ favorites, onToggleFavorite }) {
  const API_KEY = import.meta.env.VITE_RAWG_KEY;

  const [query, setQuery] = useState("");
  const [games, setGames] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!API_KEY) {
      setError("Saknar API-nyckel. Lägg VITE_RAWG_KEY i .env och starta om servern.");
      return;
    }

  if (query.trim() === "") {
    setGames([]);
    setLoading(false);
    return;
  }

    const controller = new AbortController();

    async function loadGames() {
      try {
        setLoading(true);
        setError(null);

        const url =
          `https://api.rawg.io/api/games?key=${API_KEY}` +
          `&search=${encodeURIComponent(query)}` +
          `&page_size=12`;

        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error("API-fel");

        const data = await res.json();
        setGames(data.results || []);
      } catch (e) {
        if (e.name !== "AbortError") setError("Kunde inte hämta data från RAWG");
      } finally {
        setLoading(false);
      }
    }

    loadGames();
    return () => controller.abort();
  }, [API_KEY, query]);

  return (
    <div>
      <h2>Leta etter ditt favorit spel här</h2>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Sök spel..."
      />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <div>
          {games.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              isFavorite={favorites.some((f) => f.id === game.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
