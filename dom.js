const title_with_html_tags = document.getElementsByTagName('h2')
console.log(title_with_html_tags)

const title_with_class = document.getElementsByClassName('title')
console.log(title_with_class)

const title_with_id = document.getElementById('myTitle')
console.log(title_with_id);


const titles = document.querySelectorAll('h2')
console.log(titles);

const titles1 = document.querySelectorAll('.title')
console.log(titles1);

const titles2 = document.querySelector('#myTitle')
console.log(titles2);


const text = document.createElement('p')
text.textContent = 'lorem4'

const body = document.querySelector('body')
body.appendChild(text)

const secondTitle = document.querySelector('#secondTitle');
secondTitle.computedStyleMap.color = 'red'
secondTitle.computedStyleMap.fontSize = '20px'
secondTitle.computedStyleMap.textAlign = 'center'
secondTitle.computedStyleMap.fontFamily = 'Roboto'