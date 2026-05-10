const title = document.querySelector('.title')
const text = `Special for Indah`.split('')

// Create container for better responsive layout
title.style.display = 'flex'
title.style.flexWrap = 'wrap'
title.style.justifyContent = 'center'
title.style.gap = '0.5rem'

for (let index = 0; index < text.length; index++) {
  if (text[index] !== ' ') {
    title.innerHTML += `<span style='--delay: ${index * 0.1}s'>${text[index]}</span>`
  } else {
    title.innerHTML += `<span style='width: 1.5rem'></span>`
  }
}

const textElements = document.querySelectorAll('.title span');
textElements.forEach((element, i) => {
  element.style.animation = `typing 1s ease forwards`;
  element.style.animationDelay = `${i * 0.1}s`;
});
