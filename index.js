const API_KEY = '87b5e00b'
const BASE_URL = 'https://www.omdbapi.com/'

const searchInput = document.getElementById('search-input')
const moviesContainer = document.getElementById('movies-container')
const errorMessage = document.getElementById('error-message')

let searchTimeout

searchInput.addEventListener('input', (event) => {
    const query = event.target.value.trim()

    clearTimeout(searchTimeout)

    if (query.length === 0) {
        moviesContainer.innerHTML = '<div class="placeholder-text">Почніть вводити назву фільму...</div>'
        hideError()
        return
    }

    searchTimeout = setTimeout(() => {
        if (query.length >= 3) {
            fetchMovies(query);
        }
    }, 500)
})

async function fetchMovies(query) {
    try {
        const url = `${BASE_URL}?apikey=${API_KEY}&s=${query}`
        
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error('Помилка мережі або сервер недоступний')
        }

        const data = await response.json()

        if (data.Response === "True") {
            displayMovies(data.Search)
            hideError()
        } else {
            showError(data.Error)
            moviesContainer.innerHTML = ''
        }

    } catch (error) {
        console.error('Сталася помилка:', error)
        showError('Щось пішло не так. Перевірте з\'єднання з інтернетом.')
    }
}

function displayMovies(movies) {
    moviesContainer.innerHTML = ''

    movies.forEach(movie => {
        const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'

        const movieCard = `
            <div class="movie-card">
                <img src="${posterUrl}" alt="${movie.Title}" class="movie-poster">
                <div class="movie-info">
                    <h3 class="movie-title" title="${movie.Title}">${movie.Title}</h3>
                    <div class="movie-meta">
                        <span>${movie.Year}</span>
                        <span class="type-badge">${movie.Type}</span>
                    </div>
                </div>
            </div>
        `

        moviesContainer.innerHTML += movieCard;
    })
}

function showError(message) {
    errorMessage.textContent = message
    errorMessage.classList.remove('hidden')
}

function hideError() {
    errorMessage.classList.add('hidden')
}