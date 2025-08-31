import React, { useState, useEffect } from "react";

const App = () => {
  const choices = [
    {
      id: 1,
      name: "Stone",
      img: "https://static.vecteezy.com/system/resources/previews/002/111/895/non_2x/a-stone-meteorite-isolated-on-white-background-free-vector.jpg",
    },
    {
      id: 2,
      name: "Paper",
      img: "https://static.vecteezy.com/system/resources/previews/000/554/801/non_2x/paper-icon-vector.jpg",
    },
    {
      id: 3,
      name: "Scissor",
      img: "https://www.svgrepo.com/show/68802/scissors.svg",
    },
  ];

  const [playerName, setPlayerName] = useState("Player");
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [computerChoice, setComputerChoice] = useState(null);
  const [message, setMessage] = useState("Play");
  const [bgColor, setBgColor] = useState("tomato");
  const [showResult, setShowResult] = useState(false);

  // ask player name once
  useEffect(() => {
    let storedName = localStorage.getItem("playerName");
    if (!storedName) {
      storedName = prompt("Enter your name") || "Player";
      localStorage.setItem("playerName", storedName);
    }
    setPlayerName(storedName);
  }, []);

  const playSound = (file) => {
    const audio = new Audio(file);
    audio.play();
  };

  const resetGame = () => {
    setPlayerScore(0);
    setComputerScore(0);
    setMessage("Play");
    setBgColor("tomato");
    setComputerChoice(null);
    setShowResult(false);
  };

  const playRound = (playerChoice) => {
    if (playerScore >= 5 || computerScore >= 5) return;

    playSound("click.wav");
    playSound("sh.mp3")

    setMessage("Computer choosing...");
    setBgColor("orange");

    // shuffle animation
    const interval = setInterval(() => {
      const rand = Math.floor(Math.random() * 3);
      setComputerChoice(choices[rand]);
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      const compChoice = choices[Math.floor(Math.random() * 3)];
      setComputerChoice(compChoice);

      // delay sound

      const result = getResult(playerChoice.id, compChoice.id);
      setMessage(result.message);
      setBgColor(result.color);

      if (result.winner === "player") {
        setPlayerScore((prev) => prev + 1);
      } else if (result.winner === "computer") {
        setComputerScore((prev) => prev + 1);
      }
    }, 2000);
  };

  const getResult = (player, computer) => {
    if (player === computer)
      return { message: "Draw", color: "black", winner: null };

    if (
      (player === 1 && computer === 3) ||
      (player === 2 && computer === 1) ||
      (player === 3 && computer === 2)
    ) {
      return { message: "You win!", color: "green", winner: "player" };
    } else {
      return { message: "Computer wins!", color: "red", winner: "computer" };
    }
  };

  useEffect(() => {
    if (playerScore === 5 || computerScore === 5) {
      setShowResult(true);
      if (playerScore > computerScore) {
        playSound("win.mp3");
      } else {
        playSound("los.mp3");
      }
    }
  }, [playerScore, computerScore]);

  return (
    <div className="p-6 text-center font-sans">
      <nav className="bg-gray-200 p-3 flex justify-between items-center">
       
        <button style={{ padding: "0px",margin: "0px", height:"20px", width:"20px" }}
          onClick={() => {
            const newName = prompt("Enter your name") || "Player";
            localStorage.setItem("playerName", newName);
            setPlayerName(newName);
          }}
        >
          👤
        </button>
      </nav>

      {/* Score Pop */}
      {showResult && (
        <div className="mt-6 p-4 bg-gray-100 rounded-xl shadow">
          <h1 className="text-2xl font-bold">Score</h1>
          <h2>
            {playerName} - {playerScore} || Computer - {computerScore}
          </h2>
          <h2 className="mt-2">{playerScore > computerScore ? "🎉 You Win!" : "😢 Computer Wins!"}</h2>
          <button id="start"
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
            onClick={resetGame}
          >
            Replay
          </button>
        </div>
      )}

      {/* Game Area */}
      <h1 className="text-xl mt-6">{playerName} -</h1>
      <div className="flex justify-center gap-6 mt-4">
        {choices.map((choice) => (
          <button
            key={choice.id}
            onClick={() => playRound(choice)}
            disabled={playerScore >= 5 || computerScore >= 5}
            className="p-3 border rounded-xl shadow hover:scale-105 transition"
          >
            <img src={choice.img} alt={choice.name} className="h-20 w-20" />
            <h2>{choice.name}</h2>
          </button>
        ))}
      </div>

      <button id="start"
        style={{ backgroundColor: bgColor }}
        className="mt-6 px-6 py-2 text-white rounded"
        disabled={playerScore >= 5 || computerScore >= 5}
      >
        {message}
      </button>

      <h1 className="text-xl mt-6">Computer -</h1>
      <div className="flex justify-center mt-4">
        <div className="p-3 border rounded-xl shadow">
          <button id="computer">{computerChoice ? (
            <img id="computer img"
              src={computerChoice.img}
              alt="computer choice"
              className="h-20 w-20"
            />
          ) : (
            <img id="computer img"
              src="https://w1.pngwing.com/pngs/278/853/png-transparent-line-art-nose-chatbot-internet-bot-artificial-intelligence-snout-head-smile-black-and-white-thumbnail.png"
              alt="computer"
              className="h-20 w-20"
            />
          )}</button>
          <h2>Computer</h2>
        </div>
      </div>

      <table id="score" className="mt-6 mx-auto border text-lg">
        <thead>
          <tr>
            <th className="px-4 border">{playerName}</th>
            <th className="px-4 border">Computer</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="px-4 border">{playerScore}</td>
            <td className="px-4 border">{computerScore}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default App;
