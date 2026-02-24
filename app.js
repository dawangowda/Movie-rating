let defaultval = "avenger";

// Get search value from input
function findMovie() {
    let searchMovie = document.getElementById("searchhere");
    let searchVal = searchMovie.value;
    defaultval = searchVal;
    console.log("Searching for:", defaultval);
}

// Fetch movies from OMDB API
async function getMovie() {
    try {
        let movies = await fetch(`http://www.omdbapi.com/?s=${defaultval}&apikey=<YOUR_API_KEY>`);
        movies = await movies.json();

        let omdMovie = document.getElementById("showmoviedetails");
        omdMovie.innerHTML = ""; // clear previous results

        if (!movies.Search) {
            omdMovie.innerHTML = `<p>No movies found. Try another search.</p>`;
            return;
        }

        movies.Search.forEach((movie) => {
            omdMovie.innerHTML += `
            <div class="moviecard">
                <div><h3>${movie.Title}</h3></div>
                <div class="movieimg">
                    <img src="${movie.Poster === "N/A" ? "no-image1.jpeg" : movie.Poster}" alt="${movie.Title}">
                </div>
                <p>Year: ${movie.Year}</p>
            </div>
            `;
        });
    } catch (error) {
        console.error("Error fetching movies:", error);
        document.getElementById("showmoviedetails").innerHTML = `<p>Something went wrong. Please try again later.</p>`;
    }
}

// Attach event listener to search button
document.getElementById("searchbtn").addEventListener("click", function () {
    findMovie();
    getMovie();
});