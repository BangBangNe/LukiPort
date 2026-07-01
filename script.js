const tabs = document.querySelectorAll(".nav-link");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));

    contents.forEach((c) => c.classList.remove("active"));

    tab.classList.add("active");

    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

const lightbox = GLightbox();

function openProject(name) {
  document.getElementById("project-list").style.display = "none";
  document.getElementById("project-detail").style.display = "block";

  if (name === "cocody") {
    document.getElementById("project-content").innerHTML = `

        <br>
        <h2>Overview</h2>

        <p>
        Đây là đồ án xây dựng bộ nhận diện thương hiệu
        cho sản phẩm Kẹo Dừa Cocody.
        </p>

        <div class="pdf-view" style="width: 100%;">
            <iframe src="pj/Cocody/file.pdf"></iframe>
        </div>

        <h2 class="gallery-title">Poster</h2>
        <div class="swiper posterSwiper">
            <div class="swiper-wrapper">
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (1).png"></div>
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (2).png"></div>
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (3).png"></div>
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (4).png"></div>
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (5).png"></div>
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (6).png"></div>
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (7).png"></div>
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (8).png"></div>
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (9).png"></div>
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (10).png"></div>
                <div class="swiper-slide" class="glightbox"><img src="pj/Cocody/a (11).png"></div>
            </div>
        </div>

    <div class="swiper-button-next"></div>
    <div class="swiper-button-prev"></div>
        `;
  }

  if (name === "munmin") {
    document.getElementById("project-content").innerHTML = `

        <br>
        <h2>Overview</h2>

        <p>
        Đây là đồ án xây dựng bộ nhận diện thương hiệu
        cho sản phẩm Cà Phê Munmin.
        </p>

        </div>
            <div class="project-images" style="display: flex; flex-direction: column; gap: 20px; margin-top: 20px;">
            <img style="width: 100%;" src="pj/Munmin/CuLi TVC/logo-final.png">
            <img style="width: 100%;" src="pj/Munmin/a (1).png">
            <img style="width: 100%;" src="pj/Munmin/a (2).png">
            <img style="width: 100%;" src="pj/Munmin/a (3).png">
            <img style="width: 100%;" src="pj/Munmin/a (4).png">
            <img style="width: 100%;" src="pj/Munmin/a (5).png">
            <img style="width: 100%;" src="pj/Munmin/a (6).png">
            <img style="width: 100%;" src="pj/Munmin/a (7).jpg">
            </div>
            <img style="width: 100%;" src="pj/Munmin/bb/a (1).JPG">
            <img style="width: 100%;" src="pj/Munmin/bb/a (2).png">
            <img style="width: 100%;" src="pj/Munmin/bb/a (3).png">
            <img style="width: 100%;" src="pj/Munmin/bb/a (4).png">
            <img style="width: 100%;" src="pj/Munmin/bb/a (5).png">
            <img style="width: 100%;" src="pj/Munmin/bb/a (6).png">



        `;
  }
}

function backProject() {
  document.getElementById("project-detail").style.display = "none";
  document.getElementById("project-list").style.display = "block";
}

new Swiper(".posterSwiper", {
  slidesPerView: 3,
  spaceBetween: 25,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
