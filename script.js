const navLinks = document.querySelectorAll('.nav a');
  

// Memilih tombol dan target elemen
const tombol = document.querySelector('.tombol-portofolio');
const target = document.querySelector('#section-portofolio');

tombol.addEventListener('click', function() {
  target.scrollIntoView({ 
    behavior: 'smooth', 
    block: 'start' 
  });
});

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior: 'smooth'
        });

