// let jsonString = '{"name":"amira","age":26}';
// let userObject = JSON.parse(jsonString);
// document.writeln(userObject.name);
// let userJSON= JSON.stringify(userObject);


// document.getElementById('btn').addEventListener("click", function() {
//     let favColor = document.getElementById("myColor").value;
//     localStorage.setItem("color",favColor);
//     document.body.style.backgroundColor =favColor;
//     let xcolor = localStorage.getItem("color");
//     document.body.style.backgroundColor = xcolor;

// });
// let xcolor = localStorage.getItem("color");
// document.body.style.backgroundColor = xcolor;
// document.cookie = "username=Amira;expires=Thr,23 Dec 2025 22:17:00";
// let salaries = [1000,2000,3000,4000,5000];
// salaries.map(function(item,index,array){
//     document.writeln(`<h1>${item +(item * 0.10)} LE</h1>`);
// });
// let salaries = [1000,2000,3000,4000,5000,600];
// let poor = salaries.filter(function(item){
//     return item <= 3000;

// });
// let rich = salaries.filter(function(item){
//     return item > 3000;
// });
// poor.map(function(item){
//     let
//     document.writeln(`<h1>${item}${total}`)
// });

// let articles = [];

// function addArticle() {
//   let title = document.getElementById("title").value;

//   if (title !== "") {
//     articles.push(title);
//     localStorage.setItem("articles", JSON.stringify(articles));
//   }
//   showArticles();
//   document.getElementById("")
// };
// let data = [];
// function addItem(){
//   let value = 
//   document.getElementById("inp").value;
//   data.push(value);
let articles = [];

function addArticle() {
  let title = document.getElementById("title").value;

  if (title !== "") {
    articles.push(title);
    localStorage.setItem("articles", JSON.stringify(articles));
  }

  showArticles();
  document.getElementById("title").value = "";
}

function showArticles() {
  let box = document.getElementById("articles");
  box.innerHTML = "";

  articles.forEach((item, index) => {
    box.innerHTML += `
      <div>
        ${item}
        <button onclick="editArticle(${index})">Edit</button>
        <button onclick="deleteArticle(${index})">Delete</button>
      </div>
    `;
  });
}

function editArticle(index) {
  document.getElementById("title").value = articles[index];
}

function deleteArticle(index) {
  articles.splice(index, 1);
  localStorage.setItem("articles", JSON.stringify(articles));
  showArticles();
}
