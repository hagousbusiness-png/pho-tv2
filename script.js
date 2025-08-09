const movies = [
  {title: "Phim Demo", img: "img/movie1.jpg", desc: "Nội dung hấp dẫn"},
  // ... thêm phim khác
];
document.getElementById('movie-list').innerHTML = movies.map(movie => `
  <div class="movie-card">
    <img src="${movie.img}" class="movie-thumb" alt="${movie.title}">
    <div class="movie-title">${movie.title}</div>
    <div class="movie-desc">${movie.desc}</div>
  </div>
`).join('');