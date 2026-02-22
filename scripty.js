document.addEventListener('DOMContentLoaded', function () {
  var carouselElement = document.querySelector('#carouselExampleAutoplaying');
  if (carouselElement && typeof bootstrap !== 'undefined') {
    new bootstrap.Carousel(carouselElement, {
      interval: 6000,
      ride: 'carousel',
      pause: 'hover',
      touch: true,
      wrap: true
    });
  }

  var animatedCards = document.querySelectorAll('.service-card, .about-card');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('card-in-view');
        }
      });
    }, { threshold: 0.2 });

    animatedCards.forEach(function (card) {
      observer.observe(card);
    });
  } else {
    animatedCards.forEach(function (card) {
      card.classList.add('card-in-view');
    });
  }
});
