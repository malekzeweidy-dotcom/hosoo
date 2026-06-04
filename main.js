const icon = document.querySelector('.fa-solid.fa-user');
const userr = document.querySelector('.userr');


icon.addEventListener('click' , () => {
userr.classList.toggle('active');

});



const i = document.querySelector('.fa-solid.fa-bars');
const ul = document.querySelector('.header2 ul');

i.addEventListener('click' , () => {

    ul.classList.toggle('active');

});


let btn =document.querySelector('.btn');
btn.addEventListener('click' , () =>{

console.log("go to the shooping");

} );