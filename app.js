const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const resultsContainer = document.getElementById("resultsContainer");
const resultMessage = document.getElementById("resultMessage");

let allDestinations = [];

async function loadDestinations() {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) throw new Error("Could not load destination data.");
    allDestinations = await response.json();
    displayResults(allDestinations);
  } catch (error) {
    resultMessage.textContent = "Recommendations could not be loaded. Please try again.";
    console.error(error);
  }
}

function displayResults(places) {
  resultsContainer.replaceChildren();
  if (places.length === 0) {
    resultMessage.textContent = "No recommendations found. Try another keyword.";
    return;
  }
  resultMessage.textContent = `${places.length} recommendation${places.length === 1 ? "" : "s"} found`;
  places.forEach((place) => {
    const card = document.createElement("article");
    card.className = "destination-card";
    const image = document.createElement("img");
    image.src = place.image;
    image.alt = `${place.name} destination`;
    image.loading = "lazy";
    const content = document.createElement("div");
    content.className = "card-content";
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = place.category;
    const title = document.createElement("h3");
    title.textContent = place.name;
    const description = document.createElement("p");
    description.textContent = `${place.country} · ${place.description}`;
    content.append(tag, title, description);
    card.append(image, content);
    resultsContainer.append(card);
  });
}

function searchRecommendations(keyword) {
  const term = keyword.trim().toLowerCase();
  if (!term) {
    displayResults(allDestinations);
    resultMessage.textContent = "Enter a destination or keyword to search.";
    return;
  }
  const matches = allDestinations.filter((place) => {
    const searchableText = [
      place.name, place.country, place.category,
      place.description, ...(place.keywords || [])
    ].join(" ").toLowerCase();
    return searchableText.includes(term);
  });
  displayResults(matches);
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchRecommendations(searchInput.value);
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  displayResults(allDestinations);
  resultMessage.textContent = "All recommendations are shown.";
  searchInput.focus();
});

loadDestinations();

const captureTerm = new URLSearchParams(window.location.search).get("search");
if (captureTerm) {
  searchInput.value = captureTerm;
  // Wait until JSON has loaded before displaying the filtered results.
  const waitForData = setInterval(() => {
    if (allDestinations.length) {
      clearInterval(waitForData);
      searchRecommendations(captureTerm);
    }
  }, 100);
}
