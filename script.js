const burgerBtn = document.querySelector('.burgerBtn')
const burgerMenu = document.querySelector('.burgerMenu')
const slider = document.querySelectorAll('.slide')

for (const slide of slider) {
	slide.addEventListener('click', () => {
		slider.forEach(s => s.classList.remove('active'))

		slide.classList.add('active')
	})
}

burgerBtn.addEventListener('click', () => {
	burgerMenu.classList.toggle('active')
})

const form = document.querySelector(".contactForm")
const input = document.querySelector(".userName")
const textarea = document.querySelector(".userMessage")

form.addEventListener("submit",function(event){
event.preventDefault()
if(input.value.trim()=="" && textarea.value.trim()==''){
alert('Не оставляйте поля пустыми.')
}else{
	alert('Ваш отзыв отправлен.')
	input.value=""
textarea.value=''
}


})