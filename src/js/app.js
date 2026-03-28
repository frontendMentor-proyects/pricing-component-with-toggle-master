const toogleBtn = document.querySelector("#toggleBtn");
const circle = document.querySelector("#circle");
const months = document.querySelectorAll(".month");
const years = document.querySelectorAll(".year");

let active = false;

toogleBtn.addEventListener("click", () => {
  active = !active;

  if (active) {
    circle.classList.remove("left-1");
    circle.classList.add("left-11");

    months.forEach((month) => {
      month.classList.remove("hidden");
      month.classList.add("flex");
    });

    years.forEach((year) => {
      year.classList.remove("flex");
      year.classList.add("hidden");
    });
  } else {
    circle.classList.remove("left-11");
    circle.classList.add("left-1");

    months.forEach((month) => {
      month.classList.remove("flex");
      month.classList.add("hidden");
    });

    years.forEach((year) => {
      year.classList.remove("hidden");
      year.classList.add("flex");
    });
  }
});
