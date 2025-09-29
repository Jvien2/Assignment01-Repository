
// Import the readline module and create an interface for reading input/output from the console
const readline = require('readline').createInterface({
  input: process.stdin,   // Take input from the standard input (keyboard)
  output: process.stdout  // Output text to the console
});

// Title for the bot
const title = "hero.";

// Initialize variables
let myName = "Paul";  // Default name if user doesn't provide one
let chatCount = 0;          // Counter to track how many times the user has chatted
let myLocation = "bank";
let myBadGuys = "laser eyes";
let myEscape = "bulldozes the cops";
let myFriend = "Bob";


function Finale() {
  readline.question('(Continue the story? Click enter.): ', input => {

if (chatCount === 7) {
      console.log("Oops! There\'s a cliffhanger. "); // Alert user they've hit the limit
      console.log('If you wanna continue though... You can pay me ' + chatCount + ' dollars to continue reading.'); // Prompt for payment
      readline.close(); // End the chat
      return;
}});
  }


function Pills(){
  readline.question(myName + ' gets to ' + myFriend + '\'s lair. ' + myFriend + ' offers "teleportation pills" to get away for good. Should ' + myName + ' take them?'
    + '\n(Type yes to continue, or type exit to quit): ', input => {

 // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("What a shame, you\'ll be missing out on this awesome story. BYE!"); // Farewell message
      console.log("You owe me " + chatCount + " dollars for the fantastic story."); // Show how many times they've chatted
      readline.close(); // Close the input stream to end the program
      return;
    }
 // If user types "yes", continue the program
    if (input.toLowerCase() === 'yes') {
      console.log(myName + ' grabs the pills. Once they ingest them they are immediately transported to Hawaii!\nBut uh oh, ' + myFriend + ' really lied! They weren\'t transporation pills at all!'
        + ' Suddenly, the cops break down the door and arrest ' + myName + ' for good!');
        
        chatCount = chatCount + 1;

        Finale();
    }

  }
  );
}





function AskFriend(){
  readline.question('As ' + myName + ' escapes they go to their superhero friend\'s lair.\n(Give their friend a name to continue, or type "exit" to quit): ', input => {


chatCount = chatCount + 1;

 // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("What a shame, you\'ll be missing out on this awesome story. BYE!"); // Farewell message
      console.log("You owe me " + chatCount + " dollars for the fantastic story."); // Show how many times they've chatted
      readline.close(); // Close the input stream to end the program
      return;
    }

    myFriend = input;
    Pills();

});
  }


function Continue(){
  readline.question(myName + ' tries to escape by ' + myEscape + '! Uh oh the cops still caught them! \n"Oh my goodness ' + myName + ', we\'ve talked about this! You\'re not a superhero!" '
    + myName + ' doesn\'t back down and tries to escape by ' + myEscape + ' again! It works!'
    + '(type "enter" to continue): ', input => {

    

    chatCount = chatCount + 1;



  AskFriend();
  });


}



function AskEscape(){
  readline.question(myName + ' uses ' + myFight + ' to defeat the bad guys! It works they\'re dead. \nUh oh! The cops are here. How should ' + myName + ' escape? ' 
  + '(type an answer to continue or type "exit" to quit): ', input => { 

 // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("What a shame, you\'ll be missing out on this awesome story. BYE!"); // Farewell message
      console.log("You owe me " + chatCount + " dollars for the fantastic story."); // Show how many times they've chatted
      readline.close(); // Close the input stream to end the program
      return;
    }

    myEscape = input;


    // If the user didn't type "exit", keep chatting
    console.log("You said: "+input);
    // Increment chatCount by 1 each time the user chats
    chatCount = chatCount + 1;

      Continue();

  }
  )
}
  function AskFight() {
    readline.question(myName + ' needs to fight ' + myBadGuys + '! How should ' + myName + ' defeat the bad guys?\n' 
    + '(Type a way to fight off the bad guys to continue, or type "exit" to quit): ', input => {

 // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("What a shame, " + myName + " will miss you. BYE!"); // Farewell message
      console.log("You owe me " + chatCount + " dollars for the awesome story."); // Show how many times they've chatted
      readline.close(); // Close the input stream to end the program
      return;
    }

    myFight = input;

 // If the user didn't type "exit", keep chatting
    console.log("You said: "+input);
    // Increment chatCount by 1 each time the user chats
    chatCount = chatCount + 1;

    AskEscape();

  });
  }









function AskBadGuys() {
  readline.question(myName + ' goes to the ' + myLocation + ' and recognizes one of the bad guys! Who does ' + myName + ' recognize?\n'
    + '(Give a name to the villian to continue, or type "exit" to quit): ', input => {

 // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("What a shame, " + myName + " will miss you. BYE!"); // Farewell message
      console.log("You owe me " + chatCount + " dollars for the awesome story."); // Show how many times they've chatted
      readline.close(); // Close the input stream to end the program
      return;
    }

    myBadGuys = input;


    // If the user didn't type "exit", keep chatting
    console.log("You said: "+input);
    // Increment chatCount by 1 each time the user chats
    chatCount = chatCount + 1;


    AskFight();
  });
}


/**
 * Function that repeatedly asks the user for input (chatting loop)
 */
function AskLocation() {
  // Prompt the user to say something (or type "exit" to quit)
  readline.question('There was a hero, ' + myName + '.' + ' They had to go to the (type in a location to continue, or type "exit" to quit): ', input => {
    
    // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("What a shame, " + myName + " will miss you. BYE!"); // Farewell message
      console.log("You owe me " + chatCount + " dollars for the awesome story."); // Show how many times they've chatted
      readline.close(); // Close the input stream to end the program
      return;
    }

    // If the user didn't type "exit", keep chatting
    console.log("You said: "+input);
    // Increment chatCount by 1 each time the user chats
    chatCount = chatCount + 1;


    myLocation = input;


    // If the user has chatted 5 times, end the conversation and prompt for payment
          AskBadGuys();
  });
}


/**
 * Function to ask for the user's name before starting the conversation
 */
function AskName() {
  console.log("Let me tell you a story about a " + title); // Display the bot title
  // Ask the user for their name (or to type "exit" to quit)
  readline.question('What should our hero\'s name be? (type "exit" to quit): ', input => {
    
    // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("I suppose superhero stories are only meant for COOL people anyways... BYE!"); // Farewell message
      readline.close(); // Close the input stream to end the program
      return;
    }

    // Assign the input string (user's name) to the myName variable
    myName = input;

    // After getting the name, start the conversation loop
    AskLocation();
  });
}

// Start the program by asking for the user's name
AskName();

// Chatter Bot asks for users name
// When user inputs a name, Chatter Bot asks a question about user
// When the user answers, Chatter Bot replies and there is a chat count
// Chatter Bot continues to ask the user to tell something about themselves, unless the user exits.
// If a user exits before the game is over, Chatter Bot thanks the user for chatting and says they owe an an amount of money depending on the chat count
// If the user doesn't exit and continues chatting, after the 5th reply, a chat count will appear and say that you have exceeded the maximum amount and ask the user to pay if they wish to continue.
