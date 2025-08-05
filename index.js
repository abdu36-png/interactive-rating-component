const firstCont = document.getElementById('container');
firstCont.innerHTML = `
  <header><img src="icon-star.svg" alt="star-icon"></header>
  <h1>How did we do?</h1>

  <p>Please let us know how we did with your support request. All feedback is appreciated 
  to help us improve our offering!</p>

  <ul id="lists">
    <li data-name=1>1</li>
    <li data-name=2>2</li>
    <li data-name=3>3</li>
    <li data-name=4>4</li>
    <li data-name=5>5</li>
  </ul>
  

  <button id="btn" aria-haspopup="dialog" aria-expanded="false">Submit</button>
`


const lists = document.querySelectorAll('#lists li');
const btn = document.getElementById('btn');


 lists.forEach(list => {
     list.addEventListener('click', () => {
        lists.forEach(list => list.classList.remove('active'))
        list.classList.add('active')
        const buttonName = list.getAttribute("data-name")
        window.clickedButtonName = buttonName
    })
    
})








btn.addEventListener('click', () => {

   if (window.clickedButtonName === undefined) {
      removeEventListener
   } else {
     firstCont.innerHTML = null
     firstCont.classList = null
     firstCont.innerHTML= `
            <main class="container second">
            <img src="illustration-thank-you.svg" alt="Thank you">
            <h3 id="select">You selected ${window.clickedButtonName} out of 5</h3>

            <h1>Thank you!</h1>

            <p>We appreciate you taking the time to give a rating. If you ever need more support, 
            don’t hesitate to get in touch! </p>
            </main>
    `}
    }
     
)

