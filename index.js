document.addEventListener('DOMContentLoaded', function() {
  const items = document.querySelectorAll('.fade-item');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('show'); // يظهر
      } else {
        entry.target.classList.remove('show'); // يختفي لما يطلع
      }
    });
  }, { threshold: 1 });

  items.forEach(item => observer.observe(item));
});




