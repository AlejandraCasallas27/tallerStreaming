// CONTENEDOR DEL DOM
const movieContainer = document.getElementById("movie-container");


// PROMISE
function getMovies(){

    return new Promise((resolve, reject)=>{

        console.log("Downloading movies...");

        // mensaje de carga
        movieContainer.innerHTML = "<p>Loading movies...</p>";

        setTimeout(()=>{

            const movies = [

                { id: 1, title: "InceptiOn", genre: "Sci-Fi", watched: false, releaseYear: 2010 },

                { id: 2, title: "The WhAle", genre: "Drama", watched: true, releaseYear: 2022 },

                { id: 3, title: "ThE Shinning", genre: "Terror", watched: false, releaseYear: 1980 },

                { id: 4, title: "AmAdeUs", genre: "Drama", watched: false, releaseYear: 1984 },

                { id: 5, title: "ThEre WilL Be blooD", genre: "Drama", watched: true, releaseYear: 2007 }

            ];

            const error = false;

            if(error){

                reject("Error downloading movies");

            }else{

                resolve(movies);

            }

        },1500);

    });

}


// NORMALIZAR TEXTO
function normalizeText(text){

    return text
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

}


// FUNCION PARA CREAR TARJETA HTML
function createMovieCard(movie){

    const card = document.createElement("div");

    card.style.border = "1px solid gray";
    card.style.padding = "10px";
    card.style.margin = "10px";
    card.style.borderRadius = "8px";
    card.style.width = "250px";

    // si está vista, cambiar color
    if(movie.watched){
        card.style.backgroundColor = "#d4edda";
    }else{
        card.style.backgroundColor = "#f8d7da";
    }

    // contenido
    const title = document.createElement("h3");
    title.textContent = movie.title;

    const genre = document.createElement("p");
    genre.textContent = "Genre: " + movie.genre;

    const year = document.createElement("p");
    year.textContent = "Year: " + movie.releaseYear;

    const type = document.createElement("p");
    type.textContent = "Type: " + movie.type;

    const status = document.createElement("p");

    if(movie.watched){
        status.textContent = "Status: Seen ";
        status.style.color = "green";
    }else{
        status.textContent = "Status: Not seen";
        status.style.color = "red";
    }

    // BOTON
    const button = document.createElement("button");

    if(movie.watched){
        button.textContent = "Seen";
        button.disabled = true;
    }else{
        button.textContent = "Mark as seen";
    }

    // EVENTO CLICK
    button.addEventListener("click", ()=>{

        // cambiar objeto
        movie.watched = true;

        // cambiar vista
        status.textContent = "Status: Seen";
        status.style.color = "green";

        card.style.backgroundColor = "#d4edda";

        button.textContent = "Seen ✓";
        button.disabled = true;

    });

    // agregar elementos a tarjeta
    card.appendChild(title);
    card.appendChild(genre);
    card.appendChild(year);
    card.appendChild(type);
    card.appendChild(status);
    card.appendChild(button);

    return card;

}


// ASYNC / AWAIT
async function initApp(){

    try{

        console.log("Starting panel...");

        const movies = await getMovies();

        movieContainer.innerHTML = "";

        // MAP: limpiar datos Y crea HTML
        const movieCards = movies.map(movie => {

            let type;

            if(movie.releaseYear < 2000){
                type = "Classic";
            }else{
                type = "Modern";
            }

            const cleanMovie = {

                id: movie.id,
                title: normalizeText(movie.title),
                genre: normalizeText(movie.genre),
                watched: movie.watched,
                releaseYear: movie.releaseYear,
                type: type

            };

            // crear la tarjeta HTML
            return createMovieCard(cleanMovie);

        });

        // FOREACH: insertar en DOM
        movieCards.forEach(card => {

            movieContainer.appendChild(card);

        });

    }
    catch(error){

        console.error(error);

        movieContainer.innerHTML =
            "<p style='color:red'>Error loading movies</p>";

    }
    finally{

        console.log("Panel loaded");

    }

}


// INICIAR APP
initApp();