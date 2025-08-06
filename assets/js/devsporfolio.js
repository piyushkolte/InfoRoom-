var filterActive = document.getElementById("portfolio-filters").querySelectorAll("li");

for (let i = 0; i < filterActive.length; i++) {
    filterActive[i].addEventListener('click', function() {
        for (let j = 0; j < filterActive.length; j++) {
            filterActive[j].classList.remove('filter-active');
        }
        this.classList.add('filter-active');
        var filterValue = this.getAttribute('data-filter');
        iso.arrange({ filter: filterValue });
    });
}


var iso = new Isotope('.lightbox', {
    itemSelector: '.lightbox-item',
    layoutMode: 'masonry'
});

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


$('#image-popup').magnificPopup({
    delegate: 'a',
    type: 'image',
    removalDelay: 500,
    callbacks: {
      beforeOpen: function() {
         this.st.image.markup = this.st.image.markup.replace('mfp-figure', 'mfp-figure mfp-with-anim');
         this.st.mainClass = this.st.el.attr('data-effect');
      }
    },
    closeOnContentClick: true,
    midClick: true,
    gallery: {
        enabled: true
    }
});