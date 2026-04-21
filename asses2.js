import React, { useState } from "react";
import "./asses2.css";

function VotingPoll() {
  const [votes, setVotes] = useState({
    apple: 0,
    orange: 0,
    banana: 0
  });

  const handleVote = (fruit) => {
    setVotes({
      ...votes,
      [fruit]: votes[fruit] + 1
    });
  };

  const totalVotes = votes.apple + votes.orange + votes.banana;

  const getPercentage = (count) => {
    if (totalVotes === 0) return 0;
    return ((count / totalVotes) * 100).toFixed(1);
  };

  return (
    <div className="container">
      <h2>Favourite Fruit Poll</h2>

      {["apple", "orange", "banana"].map((fruit) => (
        <div key={fruit} className="poll-item">
          <h4>{fruit.toUpperCase()}</h4>

          <button onClick={() => handleVote(fruit)}>
            Vote
          </button>

          <p>
            Votes: {votes[fruit]} ({getPercentage(votes[fruit])}%)
          </p>

          <div className="bar-background">
            <div
              className="bar-fill"
              style={{ width: `${getPercentage(votes[fruit])}%` }}
            ></div>
          </div>
        </div>
      ))}

      <h3>Total Votes: {totalVotes}</h3>
    </div>
  );
}

export default VotingPoll;