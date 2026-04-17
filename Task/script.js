const genderFilter = document.getElementById("genderFilter");
const locationFilter = document.getElementById("locationFilter");
const priceSort = document.getElementById("priceSort");
const pgList = document.getElementById("pgList");
const noResult = document.getElementById("noResult");

function filterAndSortPGs() {
  const selectedGender = genderFilter.value;
  const selectedLocation = locationFilter.value;
  const selectedPriceSort = priceSort.value;

  const cards = Array.from(document.querySelectorAll(".pg-card"));

  let filteredCards = cards.filter(function (card) {
    const cardGender = card.getAttribute("data-gender").toLowerCase();
    const cardLocation = card.getAttribute("data-location");
    const genderMatch = selectedGender === "all" || cardGender === selectedGender;
    const locationMatch = selectedLocation === "all" || cardLocation === selectedLocation;

    return genderMatch && locationMatch;
  });

  if (selectedPriceSort === "lowToHigh") {
    filteredCards.sort(function (a, b) {
      return parseInt(a.getAttribute("data-price")) - parseInt(b.getAttribute("data-price"));
    });
  } else if (selectedPriceSort === "highToLow") {
    filteredCards.sort(function (a, b) {
      return parseInt(b.getAttribute("data-price")) - parseInt(a.getAttribute("data-price"));
    });
  }

  cards.forEach(function (card) {
    card.style.display = "none";
  });

  filteredCards.forEach(function (card) {
    card.style.display = "flex";
    pgList.appendChild(card);
  });

  if (filteredCards.length === 0) {
    noResult.style.display = "block";
  } else {
    noResult.style.display = "none";
  }
}

genderFilter.addEventListener("change", filterAndSortPGs);
locationFilter.addEventListener("change", filterAndSortPGs);
priceSort.addEventListener("change", filterAndSortPGs);