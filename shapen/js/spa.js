
// active manue
// document.addEventListener("DOMContentLoaded", function () {

//     const currentPage = window.location.pathname.split("/").pop() || "index.html";
//     const menuItems = document.querySelectorAll("mainMenu li a");

//     menuItems.forEach(li => {
//         const link = li.querySelector("a");
//         if (!link) return;

//         const href = link.getAttribute("href");

//         if (href === currentPage) {
//             li.classList.add("active");
//         }
//     });

//     // ✅ Default HOME active
//     if (currentPage === "index.html") {
//         document.querySelector("mainMenu li:first-child")
//             .classList.add("active");
//     }
// });


document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname.split("/").pop();

    const menuLinks = document.querySelectorAll("#mainMenu li a");

    menuLinks.forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage || 
            (currentPage === "" && linkPage === "index.html")) {
            link.parentElement.classList.add("active");
        }
    });
});