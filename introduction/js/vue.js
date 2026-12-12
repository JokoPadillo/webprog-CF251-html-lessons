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
      currentYear: new Date().getFullYear(),

      // ====================================================================
      // 1. EDIT YOUR PROFILE DETAILS HERE
      // ====================================================================
      profile: {
        name: "Your Full Name",
        tagline: "Information Technology Student & Web Developer",
        bio: "Welcome to my personal portfolio. I enjoy designing clean, structured web interfaces, exploring computer networking, and building practical software projects.",
        location: "Your City, Country",
        course: "BS Information Technology",
        email: "your.email@example.com",
        avatar: createPastelPlaceholder("YOUR PHOTO", "#d6e8fa")
      },

      // ====================================================================
      // 2. EDIT OR ADD YOUR CODING LANGUAGES HERE
      // ====================================================================
      skills: [
        {
          name: "HTML",
          level: "Advanced",
          percent: 90,
          description: "Page structure and semantic markup."
        },
        {
          name: "CSS",
          level: "Advanced",
          percent: 88,
          description: "Layouts with Grid and Flexbox."
        },
        {
          name: "JavaScript",
          level: "Intermediate",
          percent: 78,
          description: "Interactive features with Vue."
        },
        {
          name: "Python",
          level: "Intermediate",
          percent: 75,
          description: "Scripting and problem-solving."
        },
        {
          name: "SQL",
          level: "Intermediate",
          percent: 80,
          description: "Database queries and schemas."
        },
        {
          name: "Another language",
          level: "Learning",
          percent: 40,
          description: "Replace with a language you know."
        }
      ],

      // ====================================================================
      // 3. EDIT OR ADD YOUR HOBBIES HERE
      // ====================================================================
      hobbies: [
        {
          icon: "📷",
          title: "Photography",
          description: "Capturing minimalist architecture, skies, and everyday street scenes."
        },
        {
          icon: "💻",
          title: "UI Prototyping",
          description: "Experimenting with clean layouts, typography, and pastel palettes."
        },
        {
          icon: "📚",
          title: "Tech Reading",
          description: "Following cybersecurity write-ups and modern web standards."
        },
        {
          icon: "🎧",
          title: "Lo-Fi & Gaming",
          description: "Unwinding with relaxing playlists and strategy games."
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
      }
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
      if (this.lightboxIndex === null) return;
      if (event.key === "Escape") this.closeLightbox();
      if (event.key === "ArrowRight") this.nextPhoto();
      if (event.key === "ArrowLeft") this.prevPhoto();
    }
  },

  mounted() {
    window.addEventListener("keydown", this.handleKeydown);
  },

  beforeUnmount() {
    window.removeEventListener("keydown", this.handleKeydown);
  }
}).mount("#app");