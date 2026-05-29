const links = document.querySelectorAll(".nav-links a");
const pill = document.querySelector(".active-pill");

function movePill(link) {

  pill.style.width = `${link.offsetWidth}px`;

  pill.style.transform =
    `translateX(${link.parentElement.offsetLeft}px)`;
}

/* POSICIÓN INICIAL */
movePill(document.querySelector(".nav-links a.active"));

links.forEach(link => {

  link.addEventListener("click", () => {

    document
      .querySelector(".nav-links a.active")
      .classList.remove("active");

    link.classList.add("active");

    movePill(link);
  });

});