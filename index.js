// simple tab interaction
document.querySelectorAll('.tab').forEach(tab=>{
  tab.addEventListener('click',()=>{
    document.querySelector('.tab.active').classList.remove('active');
    tab.classList.add('active');
  });
});


// 

const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab=>{
  tab.addEventListener("click",()=>{
    tabs.forEach(t=>t.classList.remove("active"));
    tab.classList.add("active");
  });
});

// review 

const reviews = document.querySelectorAll(".review-card");

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
},{threshold:0.2});

reviews.forEach(card=>observer.observe(card));
