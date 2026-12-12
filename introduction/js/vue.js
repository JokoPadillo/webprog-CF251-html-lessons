/* ==========================================================================
   vue.js — Content Data & Interactive Gallery Logic (Vue 3)
   ========================================================================== */

const { createApp } = Vue;

// Helper to generate pastel-blue SVG placeholders so images work immediately
// Replace these calls with local paths like 'images/photo1.jpg' when ready.
function createPastelPlaceholder(label, bgHex) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
    <rect width="600" height="450" fill="${bgHex}"/>
    <rect x="24" y="24" width="552" height="402" fill="none" stroke="#1b365d" stroke-width="4"/>
    <text x="300" y="220" font-family="monospace" font-size="26" font-weight="bold" fill="#1b365d" text-anchor="middle">${label}</text>
    <text x="300" y="255" font-family="sans-serif" font-size="16" fill="#4a6b8c" text-anchor="middle">Replace in vue.js with images/your-file.jpg</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

createApp({
  data() {
    return {
      mobileMenuOpen: false,
      showCredits: false,
      eduIndex: 0,
      currentYear: new Date().getFullYear(),
      navName: "Joko",
      navAvatar: "https://i.pinimg.com/originals/34/c7/e7/34c7e74291f5a4ca4c4b1587709b188c.gif",

      profile: {
        name: "Josephus Kobe Z. Padillo",
        tagline: "BSCS Specialized in Cybersecurity & Forensics",
        bio: "Currently a second year CS student. Hopefully my future looks bright",
        avatar: "images/joko.jpg"
      },

      skills: [
        {
          name: "HTML",
          icon: "devicon-html5-plain",
          level: "Average",
          percent: 20,
          description: "Page structure and semantic markup."
        },
        {
          name: "CSS",
          icon: "devicon-css3-plain",
          level: "Average",
          percent: 20,
          description: "Layouts with Grid and Flexbox."
        },
        {
          name: "JavaScript",
          icon: "devicon-javascript-plain",
          level: "Average",
          percent: 20,
          description: "Interactive features with Vue."
        },
        {
          name: "Python",
          icon: "devicon-python-plain",
          level: "Average",
          percent: 20,
          description: "Scripting and problem-solving."
        }
      ],

      hobbies: [
        {
          icon: "sports_esports",
          title: "Gaming",
          description: "I mostly play Gacha Games (AK, FGO, UMA, Limbus) and JRPGS (SMT, Trails). "
        },
        {
          icon: "book_ribbon",
          title: "Reading",
          description: "Avid enjoyer of Manga's and Japanese Lightnovels"
        },
        {
          icon: "headphones",
          title: "Listening to Music",
          description: "Fond of Jazz, Lofi, and Techno themes"
        }
      ],

      galleryItems: [
        {
          id: 1,
          title: "CCB5 625",
          category: "Gaming",
          url: "images/Screenshot_2026-12-11-17-59-29-253_com.YoStarEN.Arknights.jpg",
          caption: "625 clear of Contigency Contract: Battleplan 5"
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
          caption: "Research activty back in Grade 10"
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

      // Gallery Interactive State
      selectedCategory: "All",
      searchQuery: "",
      lightboxIndex: null,
      showAddForm: false,
      newPhoto: {
        title: "",
        category: "",
        url: "",
        caption: ""
      },

      comments: [],
      newComment: { name: "", message: "" },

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

    addGalleryItem() {
      if (!this.newPhoto.title || !this.newPhoto.url) return;

      this.galleryItems.unshift({
        id: Date.now(),
        title: this.newPhoto.title,
        category: this.newPhoto.category || "General",
        url: this.newPhoto.url,
        caption: this.newPhoto.caption || "Added to gallery."
      });

      this.newPhoto = { title: "", category: "", url: "", caption: "" };
      this.showAddForm = false;
      this.selectedCategory = "All";
    },

    handleKeydown(event) {
      if (event.key === "Escape") this.showCredits = false;
      if (this.lightboxIndex === null) return;
      if (event.key === "Escape") this.closeLightbox();
      if (event.key === "ArrowRight") this.nextPhoto();
      if (event.key === "ArrowLeft") this.prevPhoto();
    },

    addComment() {
      if (!this.newComment.message) return;
      this.comments.unshift({
        name: this.newComment.name || "Anonymous",
        message: this.newComment.message
      });
      this.newComment = { name: "", message: "" };
    }
  },

  mounted() {
    window.addEventListener("keydown", this.handleKeydown);
  },

  beforeUnmount() {
    window.removeEventListener("keydown", this.handleKeydown);
  }
}).mount("#app");