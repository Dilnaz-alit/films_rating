const series = [
  { title: "Breaking Bad", 
    year: 2008, 
    genre: "Crime", 
    rating: 9.5, 
    seasons: 5, 
    duration: 47, 
    finished: true, 
    actors: ["Bryan Cranston", "Aaron Paul"], 
    country: "USA" },

  { title: "Game of Thrones", 
    year: 2011, 
    genre: "Fantasy", 
    rating: 9.3, 
    seasons: 8, 
    duration: 57, 
    finished: true, 
    actors: ["Emilia Clarke", "Kit Harington"], 
    country: "USA" },

  { title: "Stranger Things", 
    year: 2016, 
    genre: "Sci-Fi", 
    rating: 8.7, 
    seasons: 5, 
    duration: 50, 
    finished: false, 
    actors: ["Millie Bobby Brown", "Finn Wolfhard"], 
    country: "USA" },

  { title: "Sherlock", 
    year: 2010, 
    genre: "Detective", 
    rating: 9.1, 
    seasons: 4, 
    duration: 88, 
    finished: true, 
    actors: ["Benedict Cumberbatch", "Martin Freeman"], 
    country: "UK" },

  { title: "Friends", 
    year: 1994, 
    genre: "Comedy", 
    rating: 8.9, 
    seasons: 10, 
    duration: 22, 
    finished: true, 
    actors: ["Jennifer Aniston", "Courteney Cox"], 
    country: "USA" },

  { title: "The Witcher", 
    year: 2019, 
    genre: "Fantasy", 
    rating: 8.2, 
    seasons: 3, 
    duration: 60, 
    finished: false, 
    actors: ["Henry Cavill"], 
    country: "Poland" },

  { title: "The Boys", 
    year: 2019, 
    genre: "Action", 
    rating: 8.9, 
    seasons: 4, 
    duration: 60, 
    finished: false, 
    actors: ["Karl Urban", "Jack Quaid"], 
    country: "USA" },
  { title: "House M.D.", 
    year: 2004, 
    genre: "Drama", 
    rating: 8.7, 
    seasons: 8, 
    duration: 44, 
    finished: true, 
    actors: ["Hugh Laurie"], 
    country: "USA" },

  { title: "Dark", 
    year: 2017, 
    genre: "Mystery", 
    rating: 8.8, 
    seasons: 3, 
    duration: 60, 
    finished: true, 
    actors: ["Louis Hofmann"], 
    country: "Germany" },

  { title: "Loki", 
    year: 2021, 
    genre: "Fantasy", 
    rating: 8.3, 
    seasons: 2, 
    duration: 52, 
    finished: false, 
    actors: ["Tom Hiddleston"], 
    country: "USA" }
];

console.log("------------- Название и рейтинг -------------");
series.map(
    s => console.log(s.title + " — рейтинг: " + s.rating));

console.log("------------с годом и сезонами -------------");
console.log(series.map(s => s.title + " (" + s.year + ") — " + s.seasons + " сезонов"));

console.log("-------------незаконченные сериалы -------------");
console.log(series.filter(s => s.finished === false));

console.log("-------------более чем 5 сезонами -------------");
console.log(
    series.find(s => s.seasons > 5)
);

console.log("-------------рейтингом выше 9 -------------");
console.log(series.some(s => s.rating > 9));

console.log("------------- Все ли сериалы после 2000 года -------------");
console.log(series.every(s => s.year > 2000));

console.log("------------- Средний рейтинг всех сериалов -------------");
console.log(
    series.reduce(
        (sum, s) => sum + s.rating, 0) / series.length
    );

console.log("------------- Сортировка по рейтингу (от большего к меньшему) -------------");
console.log(series.sort((a, b) => b.rating - a.rating));
