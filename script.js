  (function() {
    "use strict";

  
    const playerEmoji = document.getElementById('playerEmoji');
    const playerChoiceName = document.getElementById('playerChoiceName');
    const computerEmoji = document.getElementById('computerEmoji');
    const computerChoiceName = document.getElementById('computerChoiceName');
    const resultMessage = document.getElementById('resultMessage');

    const scoreWin = document.getElementById('scoreWin');
    const scoreLose = document.getElementById('scoreLose');
    const scoreDraw = document.getElementById('scoreDraw');

    const actionBtns = document.querySelectorAll('.action-btn');
    const resetBtn = document.getElementById('resetGameBtn');

   
    const state = {
      wins: 0,
      losses: 0,
      draws: 0,
    };

    
    const moves = {
      rock:     { emoji: '🪨', name: 'Rock' },
      paper:    { emoji: '📄', name: 'Paper' },
      scissors: { emoji: '✂️', name: 'Scissors' }
    };

  
    function getRandomMove() {
      const keys = ['rock', 'paper', 'scissors'];
      const randomKey = keys[Math.floor(Math.random() * keys.length)];
      return randomKey;
    }

   
    function getRoundResult(player, computer) {
      if (player === computer) return 'draw';
      if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
      ) {
        return 'win';
      }
      return 'lose';
    }

    function updateUI(playerMove, computerMove, result) {
      
      playerEmoji.textContent = moves[playerMove].emoji;
      playerChoiceName.textContent = moves[playerMove].name;
     
      computerEmoji.textContent = moves[computerMove].emoji;
      computerChoiceName.textContent = moves[computerMove].name;

    
      resultMessage.className = 'round-result'; 
      let message = '';
      if (result === 'win') {
        message = '🏆 You win!';
        resultMessage.classList.add('win');
      } else if (result === 'lose') {
        message = '💻 Computer wins';
        resultMessage.classList.add('lose');
      } else {
        message = '🤝 Draw';
        resultMessage.classList.add('draw');
      }
      resultMessage.textContent = message;

  
      scoreWin.textContent = state.wins;
      scoreLose.textContent = state.losses;
      scoreDraw.textContent = state.draws;
    }

   
    function playRound(playerMove) {
      const computerMove = getRandomMove();
      const result = getRoundResult(playerMove, computerMove);
    
      if (result === 'win') state.wins += 1;
      else if (result === 'lose') state.losses += 1;
      else state.draws += 1;

      updateUI(playerMove, computerMove, result);
    }

  
    function resetGame() {
      state.wins = 0;
      state.losses = 0;
      state.draws = 0;

    
      playerEmoji.textContent = '🧑';
      playerChoiceName.textContent = '—';
      computerEmoji.textContent = '🤖';
      computerChoiceName.textContent = '—';
      resultMessage.textContent = '▶ new game';
      resultMessage.className = 'round-result';

      scoreWin.textContent = '0';
      scoreLose.textContent = '0';
      scoreDraw.textContent = '0';
    }


    actionBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const move = this.dataset.move;
        if (move && moves[move]) {
          playRound(move);
        }
      });
    });

    resetBtn.addEventListener('click', resetGame);

  
    document.addEventListener('keydown', (e) => {
      const key = e.key;
      if (key === '1') playRound('rock');
      else if (key === '2') playRound('paper');
      else if (key === '3') playRound('scissors');
      else if (key === 'r' || key === 'R') resetGame();
    });

   
    resetGame();
  })();