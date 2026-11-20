window.HELP_IMPROVE_VIDEOJS = false;

$(document).ready(function() {
    // Check for click events on the navbar burger icon
    $(".navbar-burger").click(function() {
      // Toggle the "is-active" class on both the "navbar-burger" and the "navbar-menu"
      $(".navbar-burger").toggleClass("is-active");
      $(".navbar-menu").toggleClass("is-active");

    });

    var options = {
			slidesToScroll: 1,
			slidesToShow: 1,
			loop: true,
			infinite: true,
			autoplay: false,
			autoplaySpeed: 3000,
    }

		// Initialize all div with carousel class
    var carousels = bulmaCarousel.attach('.demo-carousel', options);

    // Loop on each carousel initialized
    for(var i = 0; i < carousels.length; i++) {
    	// Add listener to  event
    	carousels[i].on('before:show', state => {
    		console.log(state);
    	});
    }

    // Access to bulmaCarousel instance of an element
    var element = document.querySelector('#my-element');
    if (element && element.bulmaCarousel) {
    	// bulmaCarousel instance is available as element.bulmaCarousel
    	element.bulmaCarousel.on('before-show', function(state) {
    		console.log(state);
    	});
    }

    bulmaSlider.attach();

})

// Play the method video only while it is on screen (it is muted, so autoplay is allowed).
document.addEventListener('DOMContentLoaded', function() {
  var video = document.getElementById('method-video');
  if (!video || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        video.play().catch(function() {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.5 }).observe(video);
});

// Click-to-enlarge lightbox for images marked with class "zoomable".
document.addEventListener('DOMContentLoaded', function() {
  var box = null;

  function close() {
    if (box) { box.remove(); box = null; }
  }

  document.addEventListener('click', function(e) {
    var img = e.target.closest && e.target.closest('img.zoomable');
    if (!img || box) return;
    box = document.createElement('div');
    box.className = 'lightbox';
    var big = document.createElement('img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    box.appendChild(big);
    box.addEventListener('click', close);
    document.body.appendChild(box);
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') close();
  });
});
