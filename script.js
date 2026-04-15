const newsData = [
  {
    id:1,
    title:"Fuel prices may drop next week",
    category:"politics",
    image:"https://via.placeholder.com/300",
    content:"Motorists may see rollback in fuel prices next week..."
  },
  {
    id:2,
    title:"AI changing the world",
    category:"tech",
    image:"https://via.placeholder.com/300",
    content:"Artificial Intelligence is transforming industries..."
  },
  {
    id:3,
    title:"Basketball finals begin",
    category:"sports",
    image:"https://via.placeholder.com/300",
    content:"The championship finals are heating up..."
  },
  {
    id:4,
    title:"New movie released",
    category:"entertainment",
    image:"https://via.placeholder.com/300",
    content:"A blockbuster movie hits cinemas worldwide..."
  },
  {
    id:5,
    title:"Weather update in PH",
    category:"politics",
    image:"https://via.placeholder.com/300",
    content:"Sunny weather expected across the Philippines..."
  },
  {
    id:6,
    title:"Tech companies booming",
    category:"tech",
    image:"https://via.placeholder.com/300",
    content:"Tech industry continues rapid growth globally..."
  }
];

// GET CATEGORY FROM URL
const params = new URLSearchParams(window.location.search);
const category = params.get("category") || "all";

// FILTER
const filtered = category === "all"
  ? newsData
  : newsData.filter(n => n.category === category);

// DISPLAY FEED
const newsFeed = document.getElementById("newsFeed");

newsFeed.innerHTML = filtered.map(n => `
  <div class="feed-card" onclick="openArticle(${n.id})">
    <img src="${n.image}">
    <div>
      <h3>${n.title}</h3>
      <p>${n.content}</p>
    </div>
  </div>
`).join("");

// TRENDING (RIGHT SIDE)
document.getElementById("trending").innerHTML +=
  newsData.slice(0,4).map(n => `<p>${n.title}</p>`).join("");

// OPEN ARTICLE PAGE
function openArticle(id){
  window.location.href = "article.html?id=" + id;
}