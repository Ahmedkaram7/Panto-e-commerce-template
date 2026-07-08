(function () {
  "use strict";

  /* ---------- Data ---------- */
  var PRODUCTS = {
    chair: [
      {
        name: "Sakarias Armchair",
        price: 392,
        rating: 4.5,
        icon: "ic-armchair",
        image: "images/Rectangle 1441.png",
      },
      {
        name: "Baltsar Chair",
        price: 299,
        rating: 4.0,
        icon: "ic-armchair",
        image: "images/Rectangle 1446.png",
      },
      {
        name: "Anjay Chair",
        price: 519,
        rating: 4.6,
        icon: "ic-armchair",
        image: "images/Rectangle 14466.png",
      },
      {
        name: "Nyantuy Chair",
        price: 921,
        rating: 4.8,
        icon: "ic-armchair",
        image: "images/Rectangle 1446 (2).jpg",
      },
    ],
    bed: [
      {
        name: "Soren Bed Frame",
        price: 1290,
        rating: 4.7,
        icon: "ic-bed",
        image: "images/Rectangle 1446.png",
      },
      {
        name: "Liane Platform Bed",
        price: 980,
        rating: 4.3,
        icon: "ic-bed",
        image: "images/Rectangle 1441.png",
      },
      {
        name: "Hadlee Storage Bed",
        price: 1145,
        rating: 4.5,
        icon: "ic-bed",
        image: "images/Rectangle 14466.png",
      },
      {
        name: "Tindra Bed Frame",
        price: 860,
        rating: 4.2,
        icon: "ic-bed",
        image: "images/Rectangle 1446 (2).jpg",
      },
    ],
    sofa: [
      {
        name: "Marlow 3-Seater Sofa",
        price: 1390,
        rating: 4.6,
        icon: "ic-sofa",
        image: "images/Rectangle 14466.png",
      },
      {
        name: "Briar Loveseat",
        price: 890,
        rating: 4.4,
        icon: "ic-sofa",
        image: "images/Rectangle 1441.png",
      },
      {
        name: "Castor Sectional",
        price: 1980,
        rating: 4.8,
        icon: "ic-sofa",
        image: "images/Rectangle 1446.png",
      },
      {
        name: "Wren Sofa",
        price: 1050,
        rating: 4.3,
        icon: "ic-sofa",
        image: "images/Rectangle 1446 (2).jpg",
      },
    ],
    lamp: [
      {
        name: "Orin Floor Lamp",
        price: 129,
        rating: 4.5,
        icon: "ic-lamp",
        image: "images/Rectangle 1441.png",
      },
      {
        name: "Vesna Table Lamp",
        price: 89,
        rating: 4.2,
        icon: "ic-lamp",
        image: "images/Rectangle 14466.png",
      },
      {
        name: "Ferro Arc Lamp",
        price: 215,
        rating: 4.7,
        icon: "ic-lamp",
        image: "images/Rectangle 1446.png",
      },
      {
        name: "Linden Pendant",
        price: 159,
        rating: 4.4,
        icon: "ic-lamp",
        image: "images/Rectangle 1446 (2).jpg",
      },
    ],
  };

  var TESTIMONIALS = [
    {
      name: "Bang Upin",
      loc: "Bandung, ID",
      initial: "U",
      color: "var(--accent)",
      quote:
        "Delivery was faster than promised and the chair feels sturdier than the price suggested.",
      rating: 5,
    },
    {
      name: "Ibuk Sukijan",
      loc: "Yogyakarta, ID",
      initial: "S",
      color: "var(--swatch-teal)",
      quote: "I was nervous ordering a sofa online, but the fabric matches the photos exactly.",
      rating: 4.5,
    },
    {
      name: "Mpok Ina",
      loc: "Jakarta, ID",
      initial: "I",
      color: "var(--swatch-gold)",
      quote: "Customer service actually picked up the phone and walked me through assembly.",
      rating: 5,
    },
    {
      name: "Dara Wulandari",
      loc: "Surabaya, ID",
      initial: "D",
      color: "var(--accent-deep)",
      quote: "Our bedroom finally looks like the mood board instead of a furniture showroom.",
      rating: 4.5,
    },
    {
      name: "Reza Pratama",
      loc: "Bali, ID",
      initial: "R",
      color: "var(--hero)",
      quote: "The lamp shade colour was true to the listing — no surprises when it arrived.",
      rating: 4,
    },
  ];

  var cartCount = 0;
  var currentCat = "chair";
  var searchTerm = "";

  /* ---------- helpers ---------- */
  function formatPrice(n) {
    return "$" + n.toLocaleString("en-US");
  }

  function productCard(p) {
    var media = p.image
      ? '<div class="product-thumb"><img src="' + p.image + '" alt="' + p.name + '"></div>'
      : '<div class="product-thumb"><svg class="ic" viewBox="0 0 160 110"><use href="#' +
        p.icon +
        '"/></svg></div>';

    return (
      '<div class="product-card">' +
      media +
      '<div class="product-cat">' +
      currentCatLabel() +
      "</div>" +
      "<h3>" +
      p.name +
      "</h3>" +
      '<div class="stars" style="--rating:' +
      p.rating +
      '" aria-label="Rated ' +
      p.rating +
      ' out of 5"></div>' +
      '<div class="product-bottom">' +
      '<span class="product-price">' +
      formatPrice(p.price) +
      "</span>" +
      '<button class="add-btn" data-name="' +
      p.name.replace(/"/g, "") +
      '" aria-label="Add ' +
      p.name +
      ' to cart">' +
      '<svg class="ic"><use href="#ic-plus"/></svg>' +
      "</button>" +
      "</div>" +
      "</div>"
    );
  }

  function currentCatLabel() {
    var map = { chair: "Chair", bed: "Bed", sofa: "Sofa", lamp: "Lamp" };
    return map[currentCat] || "Furniture";
  }

  function renderGrid() {
    var grid = document.getElementById("productGrid");
    var statusWrap = document.getElementById("searchStatus");
    var statusText = document.getElementById("searchStatusText");
    var list;

    if (searchTerm) {
      list = [];
      Object.keys(PRODUCTS).forEach(function (cat) {
        PRODUCTS[cat].forEach(function (p) {
          if (p.name.toLowerCase().indexOf(searchTerm.toLowerCase()) !== -1) {
            list.push(p);
          }
        });
      });
      statusWrap.style.display = "flex";
      statusText.textContent = list.length
        ? "Showing " +
          list.length +
          " result" +
          (list.length === 1 ? "" : "s") +
          " for \u201c" +
          searchTerm +
          "\u201d"
        : "No matches for \u201c" + searchTerm + "\u201d";
    } else {
      list = PRODUCTS[currentCat] || [];
      statusWrap.style.display = "none";
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-state">Nothing matched that search. Try a category instead.</div>';
      return;
    }
    grid.innerHTML = list.map(productCard).join("");
  }

  function setActiveTab(cat) {
    currentCat = cat;
    searchTerm = "";
    document.getElementById("searchInput").value = "";
    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-cat") === cat;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderGrid();
  }

  /* ---------- tabs ---------- */
  document.querySelectorAll(".tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setActiveTab(btn.getAttribute("data-cat"));
    });
  });

  document.querySelectorAll(".cat-link").forEach(function (link) {
    link.addEventListener("click", function () {
      setActiveTab(link.getAttribute("data-cat"));
    });
  });

  document.getElementById("clearSearch").addEventListener("click", function () {
    searchTerm = "";
    document.getElementById("searchInput").value = "";
    renderGrid();
  });

  /* ---------- search ---------- */
  document.getElementById("searchForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var val = document.getElementById("searchInput").value.trim();
    searchTerm = val;
    renderGrid();
    document.getElementById("bestsellers").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- add to cart (delegated) ---------- */
  document.getElementById("productGrid").addEventListener("click", function (e) {
    var btn = e.target.closest(".add-btn");
    if (!btn) return;
    cartCount++;
    document.getElementById("cartBadge").textContent = cartCount;
    showToast("Added " + btn.getAttribute("data-name") + " to cart");
  });

  var toastTimer;
  function showToast(text) {
    var toast = document.getElementById("toast");
    document.getElementById("toastText").textContent = text;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  /* ---------- swatches ---------- */
  document.querySelectorAll(".swatch-dot").forEach(function (dot) {
    dot.addEventListener("click", function () {
      document.querySelectorAll(".swatch-dot").forEach(function (d) {
        d.classList.remove("is-active");
      });
      dot.classList.add("is-active");
    });
  });

  /* ---------- furniture dropdown ---------- */
  var furnitureItem = document.getElementById("furnitureItem");
  var furnitureToggle = document.getElementById("furnitureToggle");
  furnitureToggle.addEventListener("click", function () {
    var isOpen = furnitureItem.classList.toggle("is-open");
    furnitureToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
  document.addEventListener("click", function (e) {
    if (!furnitureItem.contains(e.target)) furnitureItem.classList.remove("is-open");
  });

  /* ---------- mobile menu ---------- */
  var navLinks = document.getElementById("navLinks");
  var menuToggle = document.getElementById("menuToggle");
  menuToggle.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  /* ---------- sticky nav shadow ---------- */
  var nav = document.getElementById("siteNav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("is-scrolled", window.scrollY > 12);
  });

  /* ---------- testimonials ---------- */
  function testiCard(t) {
    return (
      '<div class="testi-card">' +
      '<div class="testi-top">' +
      '<div class="avatar" style="background:' +
      t.color +
      '">' +
      t.initial +
      "</div>" +
      '<div><div class="testi-name">' +
      t.name +
      '</div><div class="testi-loc">' +
      t.loc +
      "</div></div>" +
      "</div>" +
      '<p class="quote">\u201c' +
      t.quote +
      "\u201d</p>" +
      '<div class="stars" style="--rating:' +
      t.rating +
      '" aria-label="Rated ' +
      t.rating +
      ' out of 5"></div>' +
      "</div>"
    );
  }
  document.getElementById("testiTrack").innerHTML = TESTIMONIALS.map(testiCard).join("");

  var track = document.getElementById("testiTrack");
  document.getElementById("testiNext").addEventListener("click", function () {
    track.scrollBy({ left: 364, behavior: "smooth" });
  });
  document.getElementById("testiPrev").addEventListener("click", function () {
    track.scrollBy({ left: -364, behavior: "smooth" });
  });

  /* ---------- init ---------- */
  renderGrid();
})();
