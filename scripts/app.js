const jokeDiv = document.getElementById("joke");
const jokeBtn = document.getElementById("jokeBtn");

// this is a functin to grab random dad joke 
async function getDadJoke() {

  // ask the API for a random dad joke
  const response = await fetch("https://icanhazdadjoke.com/", {
    headers: {
      Accept: "application/json"
    }
  });

  // converts the response into JSON
  const data = await response.json();

  // displays dad joke on the page 
  jokeDiv.textContent = data.joke;
}

// run function when the button is clicked
jokeBtn.addEventListener("click", getDadJoke);
