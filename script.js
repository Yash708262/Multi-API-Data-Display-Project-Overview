const output = document.getElementById("output");
const button = document.getElementById("fetchBtn");

function createTable(data, title) {
  if (!data || data.length === 0) return "<p>No data</p>";
  const keys = Object.keys(data[0]);
  let html = `<div class="section"><h3>${title}</h3><table><thead><tr>`;
  keys.forEach(key => { html += `<th>${key}</th>`; });
  html += `</tr></thead><tbody>`;
  data.forEach(item => {
    html += `<tr>`;
    keys.forEach(key => { html += `<td>${item[key]}</td>`; });
    html += `</tr>`;
  });
  html += `</tbody></table></div>`;
  return html;
}

function PromiseAPI(url, title, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch(url)
        .then(res => res.json())
        .then(data => {
          // Determine array inside JSON response
          let items = data.posts || data.products || data.todos || [];
          
          // Display data in UI
          output.innerHTML += createTable(items, title);  

          // Resolve promise after UI update
          resolve(true);
        })
        .catch(err => reject(err));
    }, delay);
  });
}

// Button click → start promise chain
button.addEventListener("click", () => {
  output.innerHTML = "<p>Fetching data...</p>";

  PromiseAPI("https://dummyjson.com/posts", "Posts", 1000)
    .then(res1 => {
      if (res1) {
        return PromiseAPI("https://dummyjson.com/products", "Products", 2000);
      }
    })
    .then(res2 => {
      if (res2) {
        return PromiseAPI("https://dummyjson.com/todos", "Todos", 3000);
      }
    })
    .catch(err => {
      output.innerHTML += `<p style="color:red">Error: ${err}</p>`;
    });
});
