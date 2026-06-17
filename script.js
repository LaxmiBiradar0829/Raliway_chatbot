let input = document.getElementById('user-input');

async function sendMessage(){

    let message = input.value.trim();

    if(message === '')
        return;

    let resultArea = document.getElementById('train-results');

    resultArea.innerHTML = `
    <h2 style="color:white;">Finding trains...</h2>
    `;

    let response = await fetch('/chat', {

        method:'POST',

        headers:{
            'Content-Type':'application/json'
        },

        body:JSON.stringify({
            message:message
        })
    });

    let data = await response.json();

    resultArea.innerHTML = '';

    try{

        let parsed = JSON.parse(data.reply);

        let trains = parsed.trains;

        trains.forEach((train,index)=>{

            resultArea.innerHTML += `

            <div class="train-card"
                 onclick='showDetails(${JSON.stringify(train)})'>

                <h2>🚆 ${train.name}</h2>

                <p>⏰ ${train.departure} → ${train.arrival}</p>

                <p>🕒 ${train.duration}</p>

                <p>💰 ${train.price}</p>

            </div>
            `;
        });

    }catch(error){

        resultArea.innerHTML = `

        <div class="train-card">

            <h2>❌ Error loading trains</h2>

            <p>${data.reply}</p>

        </div>
        `;
    }
}

function showDetails(train){

    let modal = document.getElementById('train-modal');

    let body = document.getElementById('modal-body');

    body.innerHTML = `

    <h2>🚆 ${train.name}</h2>

    <br>

    <p><b>⏰ Departure:</b> ${train.departure}</p>

    <p><b>⏰ Arrival:</b> ${train.arrival}</p>

    <br>

    <p><b>🕒 Duration:</b> ${train.duration}</p>

    <br>

    <p><b>📍 Stops:</b> ${train.stops}</p>

    <br>

    <p><b>💺 Coaches:</b> ${train.coaches}</p>

    <br>

    <p><b>💰 Ticket Price:</b> ${train.price}</p>

    <br>

    <h3>🟢 Seat Availability</h3>

    <p>Sleeper: Available</p>

    <p>3AC: WL 12</p>

    <p>2AC: Available</p>

    <br>

    <a class="book-link"
       href="https://www.irctc.co.in/nget/train-search"
       target="_blank">

       🚆 Book on IRCTC

    </a>

    <a class="book-link"
       href="https://www.redbus.in"
       target="_blank">

       🚌 View on RedBus

    </a>
    `;

    modal.style.display = 'block';
}

function closeModal(){

    document.getElementById('train-modal').style.display = 'none';
}

window.onclick = function(event){

    let modal = document.getElementById('train-modal');

    if(event.target == modal){

        modal.style.display = 'none';
    }
}

input.addEventListener('keypress', function(e){

    if(e.key === 'Enter'){

        sendMessage();
    }
});