
  $('.testimonial-carousel').owlCarousel({
    loop:true,
    margin:20,
    center:true,
    nav:true,
    dots:false,
    autoplay:true,
    autoplayTimeout:3000,
    responsive:{
      0:{ items:1 },
      768:{ items:2 },
      1000:{ items:3 }
    }
  });