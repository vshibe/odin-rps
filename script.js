let options = ["rock", "paper", "scissors"];
let human_score = 0;
let computer_score = 0;
let score_string = "0:0";

function rps() {
  input = prompt("Enter your choice (rock, paper, or scissors)").toLowerCase();
  if ( !options.includes(input) ) {
	console.log("Invalid choice.");
	return;
  };

  // no idea the actual chance this makes things have
  let enemy_input = Math.floor(Math.random() * options.length);
  let enemy_choice = options[enemy_input];

  let l = options.length;
  let win = ((options.indexOf(input) % l + l) % l) == ((enemy_input+1 % l + l) % l);
  
  //debug 
  console.log(`choice: ${input}`);
  console.log(`enemy: ${enemy_input} (${enemy_choice})`);

  let result = "error (this should be impossible 😁)";
  
  if(enemy_choice === input) {
    result = "draw!";
  }
  else {
	win ? human_score++ : computer_score++;
	result = win ? "win!" : "lose!";
	score_string = `${human_score}:${computer_score}`;
  };

  console.log(result);
  console.log(score_string);
};

function playGame() {
	let game_length = prompt("Enter the desired game length (in rounds)");
	let result_string = "";

	if(!/^\d+$/.test(game_length)) {
		console.log("Invalid entry, please enter a round count.");
		return;
	};

	for(let i = 0; i < game_length; i++) {
		rps();
	};

	if(human_score === computer_score) {
    	result_string = "You drew!";
	}
	else {
		result_string = human_score > computer_score ? "You win!" : "You lose!";
	};

	console.log(`Game finished!\nFinal Score: ${score_string}\n${result_string}`);
};
