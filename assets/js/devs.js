(function() {
    "use strict";

    function handleScroll() {
        var backtotop = document.getElementById("back-to-top");
        if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
            backtotop.classList.add('active');
        } else {
            backtotop.classList.remove('active');
        }
    }

    window.addEventListener("scroll", handleScroll);


    var x = document.getElementsByClassName('mobile-nav-toggle');
    for (let i = 0; i < x.length; i++) {
        x[i].addEventListener('click', function() {
            var y = document.getElementById("navbar");
            y.classList.toggle('navbar-mobile');
            this.classList.toggle('bi-list');
            this.classList.toggle('bi-x');
        });
    }

    var s = document.getElementById("navbar").querySelectorAll(".nav-link");

    for (let i = 0; i < s.length; i++) {
        s[i].addEventListener('click', function() {
            var navbar = document.getElementById("navbar");
            if(navbar.classList.contains('navbar-mobile')) {
                navbar.classList.remove('navbar-mobile');
                var navbartoggle = document.getElementById('mobnav');
                navbartoggle.classList.toggle('bi-list');
                navbartoggle.classList.toggle('bi-x');
            }
        });
    }

    var swiper = new Swiper(".heroSwiper", {
        speed: 600,
        parallax: true,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
      });

    var swiper = new Swiper(".mySwiper", {
        spaceBetween: 30,
        effect: "fade",
        autoHeight: true,
        speed: 3000,
        autoplay: {
            delay: 5500,
            disableOnInteraction: false,
        },
        keyboard: {
            enabled: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
            dynamicBullets: true,
        },
    });

    var swiper = new Swiper(".mySwiper3", {
        spaceBetween: 30,
        autoHeight: true,
        speed: 3000,
        autoplay: {
            delay: 5500,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
          },
    });

})()
