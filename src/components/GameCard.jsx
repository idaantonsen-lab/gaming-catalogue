function GameCard ({game, isFavorite, onToggleFavorite}) {
    return (
      <div class="game-card">
      <h3>{game.name}</h3>

      {game.background_image && (
        <img
          src={game.background_image}
          alt={game.name}
          style={{maxWidth: 300, width: "100%", display: "block"}}
        />
      )}

      <p>Released: {game.released || "Okänt"}</p>
      <p>Rating: {game.rating ?? "?"}</p>

      <button onClick={() => onToggleFavorite(game)}>
        {isFavorite ? "★ Ta bort från favorites" : "☆ Lägg till i favorites"}
      </button>
    </div>
  );
}

export default GameCard;
