import { useEffect, useState } from "react";
import CardGrid from "./Components/card-grid.jsx";
import Scoreboard from "./Components/scoreboard.jsx";
import mapData from "./Utilities/map.js";
import reshuffle from "./Utilities/reshuffle.js";

import { API_KEY, SEARCH_QUERY, GIF_LIMIT, RATING } from "./Utilities/config.js";

export default function App() {

  const [cards, setCards] = useState([]);
  const [clickedCards, setClickedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    async function fetchGifs() {
      try {
        const res = await fetch(
          `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${SEARCH_QUERY}&limit=${GIF_LIMIT}&rating=${RATING}`,
        );

        const data = await res.json();
        const formatted = mapData(data);

        setCards(reshuffle(formatted));
      } catch (error) {
        console.error("Error fetching GIFs:", error);
      }
    }

    fetchGifs();
  }, []);

  function handleClick(id) {
    if (clickedCards.includes(id)) {
      setScore(0);
      setClickedCards([]);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      setClickedCards([...clickedCards, id]);

      if (newScore > bestScore) {
        setBestScore(newScore);
      }
    }

    setCards((prevCards) => reshuffle(prevCards));
  }

  return (
    <div className="app">
      <h1>Memory Card Game</h1>
      <Scoreboard score={score} bestScore={bestScore} />
      <CardGrid cards={cards} onCardClick={handleClick} />
    </div>
  );
}
