jQuery(document).ready(function ($) {
  // Back to top button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) {
      $(".back-to-top").fadeIn("slow");
    } else {
      $(".back-to-top").fadeOut("slow");
    }
  });
  $(".back-to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 1500, "easeInOutExpo");
    return false;
  });

  // Header fixed on scroll
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) {
      $("#header").addClass("header-scrolled");
    } else {
      $("#header").removeClass("header-scrolled");
    }
  });

  if ($(window).scrollTop() > 100) {
    $("#header").addClass("header-scrolled");
  }

  // Real view height for mobile devices
  if (window.matchMedia("(max-width: 767px)").matches) {
    $("#intro").css({ height: $(window).height() });
  }

  // Initiate the wowjs animation library
  new WOW().init();

  // Initialize Venobox
  $(".venobox").venobox({
    bgcolor: "",
    overlayColor: "rgba(6, 12, 34, 0.85)",
    closeBackground: "",
    closeColor: "#fff",
  });

  // Initiate superfish on nav menu
  $(".nav-menu").superfish({
    animation: {
      opacity: "show",
    },
    speed: 400,
  });

  // Mobile Navigation
  if ($("#nav-menu-container").length) {
    var $mobile_nav = $("#nav-menu-container").clone().prop({
      id: "mobile-nav",
    });
    $mobile_nav.find("> ul").attr({
      class: "",
      id: "",
    });
    $("body").append($mobile_nav);
    $("body").prepend(
      '<button type="button" id="mobile-nav-toggle"><i class="fa fa-bars"></i></button>'
    );
    $("body").append('<div id="mobile-body-overly"></div>');
    $("#mobile-nav")
      .find(".menu-has-children")
      .prepend('<i class="fa fa-chevron-down"></i>');

    $(document).on("click", ".menu-has-children i", function (e) {
      $(this).next().toggleClass("menu-item-active");
      $(this).nextAll("ul").eq(0).slideToggle();
      $(this).toggleClass("fa-chevron-up fa-chevron-down");
    });

    $(document).on("click", "#mobile-nav-toggle", function (e) {
      $("body").toggleClass("mobile-nav-active");
      $("#mobile-nav-toggle i").toggleClass("fa-times fa-bars");
      $("#mobile-body-overly").toggle();
    });

    $(document).click(function (e) {
      var container = $("#mobile-nav, #mobile-nav-toggle");
      if (!container.is(e.target) && container.has(e.target).length === 0) {
        if ($("body").hasClass("mobile-nav-active")) {
          $("body").removeClass("mobile-nav-active");
          $("#mobile-nav-toggle i").toggleClass("fa-times fa-bars");
          $("#mobile-body-overly").fadeOut();
        }
      }
    });
  } else if ($("#mobile-nav, #mobile-nav-toggle").length) {
    $("#mobile-nav, #mobile-nav-toggle").hide();
  }

  // Smooth scroll for the menu and links with .scrollto classes
  $(".nav-menu a, #mobile-nav a, .scrollto").on("click", function () {
    if (
      location.pathname.replace(/^\//, "") ==
        this.pathname.replace(/^\//, "") &&
      location.hostname == this.hostname
    ) {
      var target = $(this.hash);
      if (target.length) {
        var top_space = 0;

        if ($("#header").length) {
          top_space = $("#header").outerHeight();

          if (!$("#header").hasClass("header-fixed")) {
            top_space = top_space - 20;
          }
        }

        $("html, body").animate(
          {
            scrollTop: target.offset().top - top_space,
          },
          1500,
          "easeInOutExpo"
        );

        if ($(this).parents(".nav-menu").length) {
          $(".nav-menu .menu-active").removeClass("menu-active");
          $(this).closest("li").addClass("menu-active");
        }

        if ($("body").hasClass("mobile-nav-active")) {
          $("body").removeClass("mobile-nav-active");
          $("#mobile-nav-toggle i").toggleClass("fa-times fa-bars");
          $("#mobile-body-overly").fadeOut();
        }
        return false;
      }
    }
  });

  // Gallery carousel (uses the Owl Carousel library)
  $(".gallery-carousel").owlCarousel({
    autoplay: true,
    dots: true,
    loop: true,
    center: true,
    responsive: {
      0: { items: 1 },
      768: { items: 3 },
      992: { items: 4 },
      1200: { items: 5 },
    },
  });

  // Hide contact form
  var current_title = $(document).attr("title");

  if (current_title !== "SEN EMPLOI") {
    $("#contact").ready(function () {
      $("#contact").hide();
    });

    $("#btn_show_contact_us").click(function () {
      $("#btn_show_contact_us").hide();
      $("#contact").show();
    });
  }
  // Buy tickets select the ticket type on click
  $("#buy-ticket-modal").on("show.bs.modal", function (event) {
    var button = $(event.relatedTarget);
    var ticketType = button.data("ticket-type");
    var modal = $(this);
    modal.find("#ticket-type").val(ticketType);
  });

  // Function to download brochure based on language

  function telechargerBrochure() {
    const langue = $("html").attr("lang");
    var lienFichier;

    if (langue === "en") {
      lienFichier = "../BROCHURE-EN.pdf";
    } else if (langue === "fr") {
      lienFichier = "../BROCHURE-FR.pdf";
    } else {
      lienFichier = "../BROCHURE-FR.pdf";
    }

    var lien = $("<a>").attr({
      href: lienFichier,
      download: lienFichier,
    });
    lien[0].click();
  }

  $("#telecharger_brochure").click(function () {
    telechargerBrochure();
  });

  // Voir plus function
  $("#voir-plus-1").click(function () {
    $(".cacher1").toggleClass("afficher1");
    $("#voir-plus-1").hide();
  });

  $("#voir-plus-2").click(function () {
    $(".cacher2").toggleClass("afficher2");
    $("#voir-plus-2").hide();
  });

  $("#voir-plus-3").click(function () {
    $(".cacher3").toggleClass("afficher3");
    $("#voir-plus-3").hide();
  });

  // Observer les changements d'attribut lang
  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.attributeName === "lang") {
        const currentLang = $("html").attr("lang");

        if (currentLang === "en") {
          $(".expose").text(function () {
            return $(this).text().replace("Exposer", "Exhibit");
          });

          $(".visit").text(function () {
            return $(this).text().replace("Visiter", "Visit");
          });

          $(".delegate").text(function () {
            return $(this).text().replace("Déleguer", "Delegate");
          });

          $(".place").text(function () {
            return $(this).text().replace("Lieu", "Venue");
          });
        } else if (currentLang === "auto") {
          $(".expose").text(function () {
            return $(this).text().replace("Exhibit", "Exposer");
          });

          $(".visit").text(function () {
            return $(this).text().replace("Visit", "Visiter");
          });

          $(".delegate").text(function () {
            return $(this).text().replace("Delegate", "Déleguer");
          });

          $(".lieu").text(function () {
            return $(this).text().replace("Venue", "Lieu");
          });
        } else {
          return;
        }
      }
    });
  });

  // Options pour la surveillance
  var options = {
    attributes: true, // Surveiller les modifications d'attributs
  };

  // Définir la cible pour la surveillance
  var target = document.querySelector("html");

  // Commencer la surveillance en utilisant la méthode observe()
  observer.observe(target, options);
});

window.addEventListener("DOMContentLoaded", (event) => {
  const langues = document.querySelector(".gtranslate_wrapper");
  currentLang = langues.querySelector(".gt-current-lang");
  const langValue = currentLang.getAttribute("data-gt-lang");

  // Create a new MutationObserver
  const observer = new MutationObserver((mutationsList) => {
    for (let mutation of mutationsList) {
      // if (mutation.type === 'attributes' && mutation.attributeName === 'data-gt-lang') {
      if (mutation.attributeName === "class") {
        const currentLang = langues.querySelector(".gt-current-lang");
        const newLangValue = currentLang.getAttribute("data-gt-lang");
        console.log(`data-gt-lang changed to ${newLangValue}`);
        if (newLangValue == "fr") {
          document.getElementById("delegate").innerHTML = "Déleguer";
        } else {
          document.getElementById("delegate").innerHTML = "Delegate";
        }
      }
    }
  });
  // Start observing changes to `data-gt-lang`
  observer.observe(currentLang, { attributes: true });
});
