let swiperInstances = [];
let lightbox = null;

const projectGrid = document.getElementById("project-grid");
const projectList = document.getElementById("project-list");
const projectDetail = document.getElementById("project-detail");
const artGallery = document.getElementById("art-gallery");

/*==========================
    PROJECT CARD
==========================*/

function renderProjectCards() {
  let html = "";

  projects.forEach((project) => {
    html += `

        <div class="project-card" data-id="${project.id}">

            <div class="project-cover">

                <img src="${project.cover}" alt="${project.title}">

            </div>

            <div class="project-info">

                <h2>${project.title}</h2>
                <p class="project-type">${project.type}</p>
                <p class="project-tool">
                    ${project.tools.join(" • ")}
                </p>

                <div class="project-tag">
                    ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
                </div>


                <div class="project-footer">
                    <button class="view-btn">Xem thêm</button>

                </div>
            </div>

        </div>

        `;
  });

  projectGrid.innerHTML = html;
}

/*==========================
    ART GALLERY
==========================*/

function renderArtGallery() {
  let html = "";

  artworks.forEach((image) => {
    html += `

        <div class="art-item">

            <a href="${image}" class="glightbox-art">

                <img src="${image}" alt="Artwork">

            </a>

        </div>

        `;
  });

  artGallery.innerHTML = html;

  GLightbox({
    selector: ".glightbox-art",
  });
}

/*==========================
    DESTROY
==========================*/

function destroyPlugins() {
  swiperInstances.forEach((swiper) => swiper.destroy(true, true));

  swiperInstances = [];

  if (lightbox) {
    lightbox.destroy();

    lightbox = null;
  }
}

/*==========================
    OPEN PROJECT
==========================*/

function openProject(id) {
  destroyPlugins();

  const project = projects.find((p) => p.id === id);

  if (!project) return;

  projectList.style.display = "none";

  projectDetail.style.display = "block";

  let html = `

    <button class="back-btn" type="button">
        <i class="fa-solid fa-arrow-left"></i>
        Back
    </button>

    <div class="project-header">

        <h1>${project.title}</h1>

        <p>${project.type} • ${project.year}</p>

    </div>

    <div class="project-overview">

        <h2>Overview</h2>

        <p>${project.overview}</p>

    </div>

    `;

  if (project.pdf) {
    html += `

        <div class="pdf-box">

            <h2>Brand Guideline</h2>

            <iframe src="${project.pdf}"></iframe>

        </div>

        `;
  }

  project.sections.forEach((section) => {
    html += `

        <section class="gallery-block">

            <div class="gallery-header">

                <h2>${section.title}</h2>

                <span>${section.images.length} Images</span>

            </div>

            <div class="swiper gallery-swiper">

                <div class="swiper-wrapper">

        `;

    section.images.forEach((image) => {
      html += `

            <div class="swiper-slide">

                <a
                href="${section.folder}/${image}"
                class="glightbox">

                    <img
                    src="${section.folder}/${image}"
                    alt="${section.title}"
                    loading="lazy">

                </a>

            </div>

            `;
    });

    html += `

                </div>

                <div class="swiper-button-prev"></div>

                <div class="swiper-button-next"></div>

            </div>

        </section>

        `;
  });

  projectDetail.innerHTML = html;

  initSwiper();

  initLightbox();
}

/*==========================
    CLOSE
==========================*/

function closeProject() {
  destroyPlugins();

  projectDetail.style.display = "none";

  projectList.style.display = "block";
}

/*==========================
    SWIPER
==========================*/

function initSwiper() {
  document
    .querySelectorAll(".gallery-swiper")

    .forEach((swiper) => {
      swiperInstances.push(
        new Swiper(swiper, {
          slidesPerView: 3,

          spaceBetween: 25,

          speed: 500,

          navigation: {
            nextEl: swiper.querySelector(".swiper-button-next"),

            prevEl: swiper.querySelector(".swiper-button-prev"),
          },

          breakpoints: {
            0: {
              slidesPerView: 1,
            },

            768: {
              slidesPerView: 2,
            },

            1200: {
              slidesPerView: 3,
            },
          },
        }),
      );
    });
}

/*==========================
    LIGHTBOX
==========================*/

function initLightbox() {
  lightbox = GLightbox({
    selector: ".glightbox",

    touchNavigation: true,

    loop: true,

    zoomable: true,

    draggable: true,
  });
}

/*==========================
    INIT
==========================*/

renderProjectCards();

renderArtGallery();
