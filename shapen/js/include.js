function loadComponent(id, file) {
  fetch(file)
    .then(res => {
      if (!res.ok) throw new Error("Cannot load " + file);
      return res.text();
    })
    .then(html => {
      document.getElementById(id).innerHTML = html;
    })
    .catch(err => console.error(err));
}

document.addEventListener("DOMContentLoaded", () => {
  loadComponent("header", "/partials/header.html");
  loadComponent("footer", "/partials/footer.html");
});


// nav manu items
// document.addEventListener("DOMContentLoaded", function () {
//     const currentPage = window.location.pathname.split("/").pop();

//     const menuLinks = document.querySelectorAll("#mainMenu li a");

//     menuLinks.forEach(link => {
//         const linkPage = link.getAttribute("href");

//         if (linkPage === currentPage || 
//             (currentPage === "" && linkPage === "index.html")) {
//             link.parentElement.classList.add("active");
//         }
//     });
// });
