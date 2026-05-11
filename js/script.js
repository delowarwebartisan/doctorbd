
// seach filter section

  // all nav links
  const tabs = document.querySelectorAll('.nav-link');

  // speciality select wrapper (parent div)
  const specialityField = document.querySelector('select')?.parentElement;

  // search input
  const searchInput = document.querySelector('input[type="text"]');

  tabs.forEach(tab => {
    tab.addEventListener('click', function (e) {
      e.preventDefault();

      // active class reset
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      const text = this.innerText.toLowerCase();

      if (text.includes('doctor')) {
        if (specialityField) specialityField.style.display = 'block';
        if (searchInput) searchInput.placeholder = 'Doctor Name (Optional)';
      } 
      else if (text.includes('medical') || text.includes('pharmacy')) {
        if (specialityField) specialityField.style.display = 'none';
        if (searchInput) searchInput.placeholder = 'Medical / Pharmacy Name (Optional)';
      } 
      else if (text.includes('ambulance')) {
        if (specialityField) specialityField.style.display = 'none';
        if (searchInput) searchInput.placeholder = 'Ambulance Service Name';
      } 
      else if (text.includes('blood')) {
        if (specialityField) specialityField.style.display = 'none';
        if (searchInput) searchInput.placeholder = 'Blood Group / Blood Bank';
      }
    });
  });

$('.autoplay').slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  

    responsive: [
    {
      breakpoint: 992, // tablet
      settings: {
        slidesToShow: 2
      }
    },
    {
      breakpoint: 576, // mobile
      settings: {
        slidesToShow: 1
      }
    }
  ]
});

// medical specialist
$('.autoplay2').slick({
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  dots: true,
    responsive: [
    {
      breakpoint: 992, // tablet
      settings: {
        slidesToShow: 2
      }
    },
    {
      breakpoint: 576, // mobile
      settings: {
        slidesToShow: 1
      }
    }
  ]
});

// wow link
new WOW().init();