AOS.init({
  duration: 1000 ,
  once: true
});  
  
document.addEventListener("DOMContentLoaded", function () {
    var items = document.querySelector(".text-slider-items").textContent.split(",");
    new Typed(".text-slider", {
      strings: items,
      typeSpeed: 80,       
      backSpeed: 50,       
      backDelay: 2000,     
      loop: true         
   });
  });
  new PureCounter();

document.addEventListener("DOMContentLoaded", () => {
  let iso = new Isotope(".isotope-container", {
    itemSelector: ".isotope-item",
    layoutMode: "masonry",
  });

  let filters = document.querySelectorAll(".portfolio-filters li");
  filters.forEach((filter) => {
    filter.addEventListener("click", function () {
      filters.forEach((f) => f.classList.remove("filter-active"));
      this.classList.add("filter-active");
      let filterValue = this.getAttribute("data-filter");
      iso.arrange({filter: filterValue});
    });
  });
});


document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('active');
  });});

  