const Body = document.querySelector('body')
function emailSend() {
    let parms = {
        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        subject: document.querySelector("#subject").value,
        message: document.querySelector("#message").value,
        contact: document.querySelector("#contact").value
    }
    emailjs.send("service_seqdyuy", "template_xiabqae", parms).then(
        popup()
    )
}

function popup() {
    const overlayer = document.createElement('div')
    overlayer.classList.add('overlayer')
    const card = document.createElement('div')
    card.classList.add('card')
    card.innerHTML = ` <div class="header">
            <div class="image">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                    <g id="SVGRepo_iconCarrier">
                        <path d="M20 7L9.00004 18L3.99994 13" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round"></path>
                    </g>
                </svg>
            </div>
            <div class="content">
                <span class="title">Good job!</span>
                <p class="message">form Successfully Submitted</p>
            </div>
            <div class="actions">
                <button class="Done" type="button">Done</button>
            </div>
        </div>`;
    Body.appendChild(overlayer)
    Body.appendChild(card)

    const DoneBtn = card.querySelector('.Done');
    DoneBtn.addEventListener('click', ()=>{
        location.reload()
    })
}