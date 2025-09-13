document.querySelector('.btn-crear-stories').addEventListener('click', function() {
    window.location.href = '../templates/crear-storie.html';
});

const stories = JSON.parse(localStorage.getItem('stories')) || [];

const storiesContainer = document.getElementById('stories-container');