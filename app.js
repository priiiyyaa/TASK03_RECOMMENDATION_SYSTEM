const movies = [
  { id:"arrival", title:"Arrival", year:2016, rating:"7.9", genres:["Sci-Fi","Drama","Mystery"], themes:["first contact","language","emotional","thoughtful"], symbol:"A", colors:["#253d62","#9daebe"], description:"A thoughtful first-contact story with an emotional core." },
  { id:"interstellar", title:"Interstellar", year:2014, rating:"8.7", genres:["Sci-Fi","Adventure","Drama"], themes:["space","family","emotional","epic"], symbol:"∞", colors:["#633d35","#dc9968"], description:"A sweeping space adventure grounded in family and sacrifice." },
  { id:"spirited-away", title:"Spirited Away", year:2001, rating:"8.6", genres:["Animation","Fantasy","Adventure"], themes:["coming of age","magic","imaginative","wonder"], symbol:"千", colors:["#456554","#d5a75d"], description:"A richly imagined magical journey about courage and change." },
  { id:"the-dark-knight", title:"The Dark Knight", year:2008, rating:"9.0", genres:["Action","Crime","Drama"], themes:["heroism","moral choices","intense","city"], symbol:"夜", colors:["#202d3a","#817a70"], description:"A tense crime saga full of hard choices and a memorable villain." },
  { id:"knives-out", title:"Knives Out", year:2019, rating:"7.9", genres:["Mystery","Comedy","Crime"], themes:["whodunit","clever","ensemble","mystery"], symbol:"?", colors:["#52613c","#cbb583"], description:"A playful, twisty whodunit with an ensemble cast." },
  { id:"get-out", title:"Get Out", year:2017, rating:"7.8", genres:["Horror","Thriller","Mystery"], themes:["social satire","suspense","uncanny","intense"], symbol:"◉", colors:["#62403e","#c2866b"], description:"A sharp social thriller that turns an awkward visit uncanny." },
  { id:"palm-springs", title:"Palm Springs", year:2020, rating:"7.4", genres:["Comedy","Romance","Sci-Fi"], themes:["time loop","witty","romance","existential"], symbol:"☼", colors:["#b55e63","#efb276"], description:"A witty time-loop romance about making the most of a strange day." },
  { id:"everything-everywhere", title:"Everything Everywhere All at Once", year:2022, rating:"7.8", genres:["Sci-Fi","Adventure","Comedy"], themes:["multiverse","family","absurd","emotional"], symbol:"✳", colors:["#65527b","#e18e7f"], description:"A wildly inventive multiverse adventure with a family heart." },
  { id:"pride-prejudice", title:"Pride & Prejudice", year:2005, rating:"7.8", genres:["Romance","Drama"], themes:["period","witty","slow burn","family"], symbol:"P", colors:["#526d6a","#d9b08a"], description:"A warm period romance full of wit, longing, and family dynamics." },
  { id:"mad-max", title:"Mad Max: Fury Road", year:2015, rating:"8.1", genres:["Action","Adventure","Sci-Fi"], themes:["chase","dystopian","survival","visual"], symbol:"⚙", colors:["#9c5835","#e0aa62"], description:"A high-speed survival chase with striking visual world-building." },
  { id:"coco", title:"Coco", year:2017, rating:"8.4", genres:["Animation","Fantasy","Family"], themes:["music","family","emotional","colorful"], symbol:"♪", colors:["#813b51","#e8a347"], description:"A colorful animated story celebrating music, memory, and family." },
  { id:"the-grand-budapest-hotel", title:"The Grand Budapest Hotel", year:2014, rating:"8.1", genres:["Comedy","Adventure","Drama"], themes:["quirky","stylish","ensemble","nostalgic"], symbol:"G", colors:["#9c5369","#e7b67d"], description:"A stylish caper with dry humor, unlikely friends, and nostalgia." },
  { id:"parasite", title:"Parasite", year:2019, rating:"8.5", genres:["Thriller","Drama","Comedy"], themes:["social satire","class","unpredictable","family"], symbol:"家", colors:["#43574a","#a1a18a"], description:"An unpredictable social thriller that shifts tone with precision." },
  { id:"the-martian", title:"The Martian", year:2015, rating:"8.0", genres:["Sci-Fi","Adventure","Comedy"], themes:["space","survival","optimistic","science"], symbol:"♂", colors:["#814a32","#c88a58"], description:"A resourceful, optimistic survival story set on the red planet." },
  { id:"la-la-land", title:"La La Land", year:2016, rating:"8.0", genres:["Romance","Drama","Music"], themes:["music","dreams","bittersweet","stylish"], symbol:"♫", colors:["#435077","#d69c61"], description:"A vibrant musical romance about ambition and the choices we make." },
  { id:"the-prestige", title:"The Prestige", year:2006, rating:"8.5", genres:["Mystery","Drama","Thriller"], themes:["rivalry","illusion","clever","unpredictable"], symbol:"✧", colors:["#343d51","#9a7759"], description:"A clever rivalry where each reveal makes you rethink the last." },
  { id:"into-the-spider-verse", title:"Spider-Man: Into the Spider-Verse", year:2018, rating:"8.4", genres:["Animation","Action","Adventure"], themes:["coming of age","heroism","stylish","multiverse"], symbol:"🕸", colors:["#a23842","#39709a"], description:"A kinetic, colorful hero story about finding your own way." },
  { id:"ex-machina", title:"Ex Machina", year:2014, rating:"7.7", genres:["Sci-Fi","Thriller","Drama"], themes:["artificial intelligence","uncanny","moral choices","thoughtful"], symbol:"⌘", colors:["#42675e","#a5c0a8"], description:"An intimate, uneasy test of intelligence, trust, and control." },
  { id:"little-women", title:"Little Women", year:2019, rating:"7.8", genres:["Drama","Romance"], themes:["coming of age","family","ambition","period"], symbol:"L", colors:["#94724d","#d1aa7b"], description:"A lively period drama about sisters, ambition, and growing up." }
];
const genreColors={"Sci-Fi":"#3b4d70",Drama:"#72564e",Mystery:"#445a54",Adventure:"#71513c",Animation:"#655083",Fantasy:"#6d557d",Action:"#714344",Crime:"#555968",Comedy:"#71603e",Horror:"#65454a",Thriller:"#49445e",Romance:"#794b61",Family:"#4c675a",Music:"#4b5278"};
const favorites=new Set();
const movieGrid=document.querySelector("#movie-grid");
const resultsGrid=document.querySelector("#results-grid");
function posterStyle(movie){const [a,b]=movie.colors;return `--poster:linear-gradient(150deg,${a},${b})`}
function renderCatalog(){
  movieGrid.replaceChildren();
  for(const movie of movies){
    const card=document.createElement("button");card.type="button";card.className=`movie-card ${favorites.has(movie.id)?"selected":""}`;card.setAttribute("aria-pressed",String(favorites.has(movie.id)));card.setAttribute("aria-label",`${movie.title}, ${movie.year}, ${movie.genres.join(", ")}. ${favorites.has(movie.id)?"Selected as favorite":"Select as favorite"}`);
    const poster=document.createElement("span");poster.className="poster";poster.style.cssText=posterStyle(movie);
    const symbol=document.createElement("span");symbol.className="poster-symbol";symbol.textContent=movie.symbol;poster.append(symbol);
    const check=document.createElement("span");check.className="selected-check";check.textContent="✓";poster.append(check);
    const info=document.createElement("span");info.className="movie-info";
    const title=document.createElement("span");title.className="movie-title";title.textContent=movie.title;
    const meta=document.createElement("span");meta.className="movie-meta";meta.textContent=`${movie.year} · ★ ${movie.rating}`;
    info.append(title,meta);card.append(poster,info);
    card.addEventListener("click",()=>toggleFavorite(movie.id));movieGrid.append(card);
  }
}
function toggleFavorite(id){favorites.has(id)?favorites.delete(id):favorites.add(id);renderCatalog();renderRecommendations()}
function similarity(candidate,profile){
  const selectedGenres=new Set(profile.flatMap(m=>m.genres));
  const selectedThemes=new Set(profile.flatMap(m=>m.themes));
  const genreOverlap=candidate.genres.filter(g=>selectedGenres.has(g)).length;
  const themeOverlap=candidate.themes.filter(t=>selectedThemes.has(t)).length;
  const genreScore=genreOverlap/Math.max(candidate.genres.length,selectedGenres.size,1);
  const themeScore=themeOverlap/Math.max(candidate.themes.length,selectedThemes.size,1);
  const score=genreScore*.68+themeScore*.32;
  return {score,genreOverlap,themeOverlap,selectedGenres,selectedThemes};
}
function explain(candidate,match){
  const sharedGenres=candidate.genres.filter(g=>match.selectedGenres.has(g));
  const sharedThemes=candidate.themes.filter(t=>match.selectedThemes.has(t));
  const parts=[];
  if(sharedGenres.length)parts.push(`shares ${sharedGenres.slice(0,2).join(" and ")} ${sharedGenres.length===1?"genre":"genres"}`);
  if(sharedThemes.length)parts.push(`matches ${sharedThemes.slice(0,2).join(" and ")} ${sharedThemes.length===1?"theme":"themes"}`);
  return parts.length?`Because it ${parts.join(" and ")}.`:"A nearby pick from the catalog to help you explore.";
}
function makeRecommendation(movie,score,reason,starter=false){
  const card=document.createElement("article");card.className="recommendation";
  const poster=document.createElement("div");poster.className="poster";poster.style.cssText=posterStyle(movie);
  const symbol=document.createElement("span");symbol.className="poster-symbol";symbol.textContent=movie.symbol;poster.append(symbol);
  const content=document.createElement("div");content.className="rec-content";
  const title=document.createElement("div");title.className="rec-title";title.textContent=movie.title;
  const meta=document.createElement("div");meta.className="rec-meta";meta.textContent=`${movie.year} · ★ ${movie.rating}`;
  const match=document.createElement("div");match.className="match-line";
  if(starter){const popular=document.createElement("span");popular.className="match-score";popular.textContent="★ TOP RATED";match.append(popular)}
  else {const track=document.createElement("div");track.className="match-track";track.setAttribute("aria-label",`${Math.round(score*100)} percent taste match`);const fill=document.createElement("div");fill.className="match-fill";fill.style.width=`${Math.round(score*100)}%`;track.append(fill);const scoreLabel=document.createElement("span");scoreLabel.className="match-score";scoreLabel.textContent=`${Math.round(score*100)}%`;match.append(track,scoreLabel)}
  const why=document.createElement("p");why.className="rec-reason";why.textContent=reason;
  content.append(title,meta,match,why);card.append(poster,content);return card;
}
function renderRecommendations(){
  const count=favorites.size;document.querySelector("#selection-count").textContent=`${count} selected`;
  resultsGrid.replaceChildren();
  if(!count){document.querySelector("#result-note").textContent="Popular starter picks";const starters=[...movies].sort((a,b)=>Number(b.rating)-Number(a.rating)).slice(0,6);for(const movie of starters)resultsGrid.append(makeRecommendation(movie,0,`A top-rated place to start. Pick favorites above to get personalized matches.`,true));return}
  const profile=movies.filter(m=>favorites.has(m.id));
  const ranked=movies.filter(m=>!favorites.has(m.id)).map(movie=>({movie,...similarity(movie,profile)})).sort((a,b)=>b.score-a.score||Number(b.movie.rating)-Number(a.movie.rating)).slice(0,6);
  document.querySelector("#result-note").textContent=`Based on ${count} favorite${count===1?"":"s"}`;
  for(const item of ranked)resultsGrid.append(makeRecommendation(item.movie,item.score,explain(item.movie,item)));
}
document.querySelector("#reset-button").addEventListener("click",()=>{favorites.clear();renderCatalog();renderRecommendations()});
renderCatalog();renderRecommendations();


