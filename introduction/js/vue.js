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

      // ====================================================================
      // 1. EDIT YOUR PROFILE DETAILS HERE
      // ====================================================================
      navName: "Joko",
      navAvatar: "https://i.pinimg.com/originals/34/c7/e7/34c7e74291f5a4ca4c4b1587709b188c.gif",

      profile: {
        name: "Josephus Kobe Z. Padillo",
        tagline: "BSCS Specialized in Cybersecurity & Forensics",
        bio: "Currently a second year CS student. Hopefully my future looks bright",
        avatar: "images/joko.jpg"
      },

      // ====================================================================
      // 2. EDIT OR ADD YOUR CODING LANGUAGES HERE
      // ====================================================================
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

      // ====================================================================
      // 3. EDIT OR ADD YOUR HOBBIES HERE
      // ====================================================================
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

      // ====================================================================
      // 4. EDIT OR ADD YOUR GALLERY IMAGES HERE
      // Simply copy any object block below and update 'title', 'category',
      // 'url' (e.g., 'images/photo1.jpg'), and 'caption'.
      // ====================================================================
      galleryItems: [
        {
          id: 1,
          title: "Morning Sky Study",
          category: "Photography",
          url: createPastelPlaceholder("GALLERY IMAGE 01", "#dbebfa"),
          caption: "Clear pastel blue morning clouds photographed on campus."
        },
        {
          id: 2,
          title: "Minimalist Desk Setup",
          category: "Workspace",
          url: createPastelPlaceholder("GALLERY IMAGE 02", "#cce3f8"),
          caption: "My daily study environment for coding and network labs."
        },
        {
          id: 3,
          title: "Database Schema Project",
          category: "Projects",
          url: createPastelPlaceholder("GALLERY IMAGE 03", "#e2effb"),
          caption: "Entity-Relationship Diagram designed in 3rd Normal Form."
        },
        {
          id: 4,
          title: "Coastal Horizon",
          category: "Photography",
          url: createPastelPlaceholder("GALLERY IMAGE 04", "#c5dff7"),
          caption: "Calm afternoon waves along the bay."
        },
        {
          id: 5,
          title: "Network Topology Lab",
          category: "Projects",
          url: createPastelPlaceholder("GALLERY IMAGE 05", "#d3e6f9"),
          caption: "Segmented VLAN switch configuration exercise."
        },
        {
          id: 6,
          title: "Weekend Coffee & Notes",
          category: "Workspace",
          url: createPastelPlaceholder("GALLERY IMAGE 06", "#e6f1fc"),
          caption: "Sketching wireframes before writing HTML and CSS."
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
        const matchesSearch =
          item.title.toLowerCase().includes(query) ||
          item.caption.toLowerCase().includes(query);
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