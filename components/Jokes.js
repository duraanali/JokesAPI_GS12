// 1. get the joke data (now hardcoded, later we will call api)

// https://v2.jokeapi.dev/joke/Programming?type=twopart

const API_URL = "https://v2.jokeapi.dev/joke/Programming?type=twopart"

function fetchJoke() {
    return axios.get(API_URL)
        .then((response) => response.data)
        .catch((error) => console.log(error))
}


{/* 
    
<div class="joke-card">
     <p class="joke-setup">What's yellow and can't swim?</p>
     <p class="joke-delivery">A bus full of children.</p>
</div> 

*/}


// create a function that displays the joke card COMPONENT

function createJokeCard(joke) {

    // Step 1: Get the parent element in index.html
    const parentElementOfTheJokeCard = document.querySelector("#jokeContainer")


    // Step 2: Clear the existing joke
    parentElementOfTheJokeCard.innerHTML = ""

    // Step 3: Create the first div of the joke card
    const mainJokeDiv = document.createElement("div")
    mainJokeDiv.className = "joke-card"

    // Step 4: Create the first child
    const firstChild = document.createElement("p")
    firstChild.className = "joke-setup"
    firstChild.textContent = joke.setup

    // Step 5: Create the second child
    const secondChild = document.createElement("p")
    secondChild.className = "joke-delivery"
    secondChild.textContent = joke.delivery

    // Step 6: Combine or append all elements
    parentElementOfTheJokeCard.append(mainJokeDiv)
    mainJokeDiv.append(firstChild, secondChild)

    return parentElementOfTheJokeCard

}

// Create a small function that connects fetchJoke and createJokeCard functions

function displayJoke() {
    fetchJoke()
        .then((joke) => {
            createJokeCard(joke)
        })
}

// Create a click event that calls the joke button to generate NEW joke
const button = document.querySelector(".new-joke-btn")

// Now, let's add a click event handler, when the button is clicked, we need to call displayJoke function

button.addEventListener("click", displayJoke)


displayJoke()