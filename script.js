//COFFEE APP
const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
    //Toggle mobile menu visibiity
    document.body.classList.toggle("show-mobile-menu");
})

menuCloseButton.addEventListener("click", () => menuOpenButton.click())

// Close menu when the close button is clicked
navLinks.forEach(link =>{
  link.addEventListener("click", () => menuOpenButton.click());
});

// Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,


  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

//   Responsive Breakpoints
  breakpoints: {
    0: {
        slidesPerView: 1
    },
    768: {
        slidesPerView: 2
    },
    1024: {
        slidesPerView: 3
    }
  }
});

// JAVASCRIPT TUTORIAL
// STYLING ELEMENTS

// const title = document.querySelector('#title');

// title.style.color = 'blue';

// const listItems = document.querySelectorAll('.nav-item');

// for (i = 0; i < listItems.length; i++){
//     listItems[i].style.fontSize = '5rem';
// }

// console.log(listItems);


//CREATING ELEMENTS

// const ul = document.querySelector('ul');
// const li = document.createElement('li');

// ul.append(li);

// MODIFYING TEXT

// const firstListItem = document.querySelector('.nav-item');

// li.innerText = 'X-men';


// COMPARING WAYS TO EDIT TEXT...USE ONLY INNER TEXT
// console.log(firstListItem.innerText);
// console.log(firstListItem.textContent);
// console.log(firstListItem.innerHTML);


//MODIFYING ATTRIBUTES

// li.setAttribute('id', 'nav-item');
// li.removeAttribute('id');

// const title = document.querySelector('#title');

// console.log(title.getAttribute('id'));

//MODIFYING CLASSES

// li.classList.add('nav-link');
// li.classList.remove('nav-link');

// console.log(li.classList.contains('nav-link'));

// REMOVING ELEMENTS

// li.remove();


// TRAVERSE THE DOM
// Parent Node Traversal

// let ul = document.querySelector('ul');

// console.log(ul.parentNode);
// console.log(ul.parentNode.parentNode);
// console.log(ul.parentNode.parentNode.parentNode);
// console.log(ul.parentElement);
// console.log(ul.parentElement.parentElement);
// console.log(ul.parentElement.parentElement.parentElement);

// const html = document.documentElement;

// console.log(html);

// console.log(html.parentNode);
// console.log(html.parentElement);

//CHILD NODE TRAVERSAL

// let ul = document.querySelector('ul');

// console.log(ul.childNodes);
// console.log(ul.firstChild);
// console.log(ul.lastChild);

// ul.childNodes[1].style.backgroundColor = 'yellow';

// console.log(ul.children);
// console.log(ul.firstElementChild);
// console.log(ul.lastElementChild);

// SIBLING NODE TRAVERSAL

// let ul = document.querySelector('ul');
// const div = document.querySelector('div');

// console.log(div.childNodes);

// console.log(ul.previousElementSibling);
// console.log(ul.previousSibling);
// console.log(ul.nextSibling);
// console.log(ul.nextElementSibling);


//?>>EVENT LISTENERS
// element.addEventListener("click", function);

// const buttonTwo = document.querySelector('.order-now')

// function alertBtn(){
//     alert('I also love JavaScript');
// };

// buttonTwo.addEventListener("click", alertBtn);