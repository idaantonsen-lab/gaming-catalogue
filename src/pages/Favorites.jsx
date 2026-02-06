import GameCard from "../components/GameCard";

function Favorites({ favorites, onToggleFavorite }) {
  return (
    <div>
      <h2>Favorites</h2>

      {favorites.length === 0 ? (
        <p>Du har inga spel här ännu! Gå till Home och lägg till ett....eller flera!</p>
      ) : (
        favorites.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
          />
        ))
      )}
    </div>
  );
}

export default Favorites;
