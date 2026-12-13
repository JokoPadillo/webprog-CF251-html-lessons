/* ===== Page controls (plain JavaScript) ===== */
const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.getElementById("nav-menu");

function setMenu(open) {
  navMenu.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}
menuButton.addEventListener("click", () => setMenu(!navMenu.classList.contains("is-open")));
navMenu.addEventListener("click", (event) => {
  if (event.target !== navMenu) setMenu(false);
});

const schools = document.querySelectorAll("#education tbody tr");
let eduIndex = 0;

function showSchool(step) {
  eduIndex = (eduIndex + step + schools.length) % schools.length;
  schools.forEach((row, i) => (row.hidden = i !== eduIndex));
  document.getElementById("edu-count").textContent = `${eduIndex + 1} / ${schools.length}`;
}
document.getElementById("edu-prev").addEventListener("click", () => showSchool(-1));
document.getElementById("edu-next").addEventListener("click", () => showSchool(1));
showSchool(0);

document.getElementById("year").textContent = new Date().getFullYear();

/* ===== Gallery (Vue) ===== */
const { createApp } = Vue;

createApp({
  template: `
        <!-- Vue Filter & Search Controls (Flexbox) -->
        <div class="gallery-toolbar-flex">
          <div class="filter-buttons-flex" role="group" aria-label="Filter gallery by category">
            <button
              type="button"
              v-for="category in categories"
              v-bind:key="category"
              class="filter-btn"
              v-bind:class="{ active: selectedCategory === category }"
              v-on:click="selectedCategory = category">
              {{ category }}
            </button>
          </div>

          <div class="gallery-actions-flex">
            <input
              type="text"
              v-model.trim="searchQuery"
              placeholder="Search image names..."
              aria-label="Search gallery by image name"
              class="search-input">
          </div>
        </div>

        <!-- Gallery Grid -->
        <p v-if="filteredGallery.length === 0" class="empty-state">
          No gallery items match your current filter.
        </p>

        <div v-else class="gallery-grid">
          <figure
            v-for="(item, index) in filteredGallery"
            v-bind:key="item.id"
            class="gallery-card box-card-inner"
            tabindex="0"
            v-on:click="openLightbox(index)"
            v-on:keyup.enter="openLightbox(index)">
            <div class="gallery-img-wrap">
              <img v-bind:src="item.url" v-bind:alt="item.title">
            </div>
            <figcaption class="gallery-caption">
              <div class="caption-top-flex">
                <strong>{{ item.title }}</strong>
                <span class="badge">{{ item.category }}</span>
              </div>
              <p>{{ item.caption }}</p>
            </figcaption>
          </figure>
        </div>
    <!-- ==================== LIGHTBOX MODAL (Vue Interactive) ==================== -->
    <div
      v-if="activePhoto !== null"
      class="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      v-bind:aria-label="activePhoto.title"
      v-on:click.self="closeLightbox">
      <div class="lightbox-box box-card">
        <div class="lightbox-header-flex">
          <span class="badge">{{ lightboxIndex + 1 }} / {{ filteredGallery.length }} • {{ activePhoto.category }}</span>
          <button type="button" class="btn-secondary" v-on:click="closeLightbox">Close [ESC]</button>
        </div>

        <img v-bind:src="activePhoto.url" v-bind:alt="activePhoto.title" class="lightbox-img">

        <div class="lightbox-footer-flex">
          <div>
            <h3>{{ activePhoto.title }}</h3>
            <p>{{ activePhoto.caption }}</p>
          </div>
          <div class="lightbox-nav-flex">
            <button type="button" class="btn-primary" v-on:click="prevPhoto">← Prev</button>
            <button type="button" class="btn-primary" v-on:click="nextPhoto">Next →</button>
          </div>
        </div>
      </div>
    </div>
  `,

  data() {
    return {
      // Edit your pictures here
      galleryItems: [
        {
          id: 1,
          title: "CCB5 625",
          category: "Gaming",
          url: "images/Screenshot_2026-12-11-17-59-29-253_com.YoStarEN.Arknights.jpg",
          caption: "625 clear of Contingency Contract: Battleplan 5"
        },
        {
          id: 2,
          title: "Sskait Photo Op",
          category: "Events",
          url: "images/G_xRKD5Q.jpg",
          caption: "Yung time na nabudol at na starstruck ako ni Sskait"
        },
        {
          id: 3,
          title: "Amiya Pog",
          category: "Miscellaneous",
          url: "images/i1bPqBst.jpg",
          caption: "Amiya Pog."
        },
        {
          id: 4,
          title: "Meetup with Friends",
          category: "Personal",
          url: "images/9gcpaU39.jpg",
          caption: "Meetup with my two bestfriends Daphne and Mia"
        },
        {
          id: 5,
          title: "Research Meetup",
          category: "Personal",
          url: "images/-Pff5CMI.jpg",
          caption: "Research activity back in Grade 10"
        },
        {
          id: 6,
          title: "NP5 Achievement",
          category: "Gaming",
          url: "images/Screenshot_2026-11-11-20-52-12-738_com.aniplex.fategrandorder.en.jpg",
          caption: "4 years journey to NP5 my waifu Castoria"
        },
        {
          id: 7,
          title: "Mythical Glory",
          category: "Gaming",
          url: "images/Screenshot_2026-11-20-10-58-21-972_com.mobile.legends.jpg",
          caption: "Mythical Glory Achievement"
        }
      ],

      selectedCategory: "All",
      searchQuery: "",
      lightboxIndex: null
    };
  },

  computed: {
    // Automatically builds category filter buttons from galleryItems
    categories() {
      const unique = new Set(this.galleryItems.map((item) => item.category));
      return ["All", ...unique];
    },

    // Filters gallery by active category button and search input
    filteredGallery() {
      const query = this.searchQuery.toLowerCase();
      return this.galleryItems.filter((item) => {
        const matchesCategory =
          this.selectedCategory === "All" || item.category === this.selectedCategory;
        const matchesSearch = item.title.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
      });
    },

    // Currently open photo in the Lightbox Modal
    activePhoto() {
      if (this.lightboxIndex === null) return null;
      return this.filteredGallery[this.lightboxIndex] || null;
    }
  },

  methods: {
    openLightbox(index) {
      this.lightboxIndex = index;
    },

    closeLightbox() {
      this.lightboxIndex = null;
    },

    nextPhoto() {
      if (this.filteredGallery.length === 0) return;
      this.lightboxIndex = (this.lightboxIndex + 1) % this.filteredGallery.length;
    },

    prevPhoto() {
      if (this.filteredGallery.length === 0) return;
      this.lightboxIndex =
        (this.lightboxIndex - 1 + this.filteredGallery.length) % this.filteredGallery.length;
    },

    handleKeydown(event) {
      if (this.lightboxIndex === null) return;
      if (event.key === "Escape") this.closeLightbox();
      if (event.key === "ArrowRight") this.nextPhoto();
      if (event.key === "ArrowLeft") this.prevPhoto();
    }
  },

  mounted() {
    window.addEventListener("keydown", this.handleKeydown);
  }
}).mount("#gallery-app");

/* ===== Guestbook (Vue) ===== */
createApp({
  template: `
        <form class="guestbook-form" v-on:submit.prevent="addComment">
          <input type="text" v-model.trim="newComment.name" placeholder="Your name (optional)" aria-label="Your name">
          <textarea v-model.trim="newComment.message" placeholder="Leave a comment" aria-label="Comment" rows="3" required></textarea>
          <button type="submit" class="btn-primary">Post</button>
        </form>

        <div v-for="(comment, i) in comments" v-bind:key="comments.length - i" class="box-card-inner comment">
          <strong>{{ comment.name }}</strong>
          <p>{{ comment.message }}</p>
        </div>
  `,

  data() {
    return {
      comments: [],
      newComment: { name: "", message: "" }
    };
  },

  methods: {
    addComment() {
      if (!this.newComment.message) return;
      this.comments.unshift({
        name: this.newComment.name || "Anonymous",
        message: this.newComment.message
      });
      this.newComment = { name: "", message: "" };
    }
  }
}).mount("#guestbook-app");

// Re-align a #link after the gallery has taken up its space
if (location.hash) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}