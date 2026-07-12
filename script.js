// =============================
// ELEMENTS
// =============================

const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const milliseconds = document.getElementById("milliseconds");

const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const lapBtn = document.getElementById("lap");
const resetBtn = document.getElementById("reset");

const lapList = document.getElementById("lapList");

const lapCount = document.getElementById("lapCount");
const bestLap = document.getElementById("bestLap");
const latestLap = document.getElementById("latestLap");

const statusText = document.getElementById("statusText");
const sessionStatus = document.getElementById("sessionStatus");
const elapsedLabel = document.getElementById("elapsedTime");
const currentView = document.getElementById("currentView");

const dashboard = document.getElementById("dashboard");
const viewButtons = document.querySelectorAll(".view-btn");

const themeBtn = document.getElementById("themeBtn");

// =============================
// VARIABLES
// =============================

let startTime = 0;
let elapsed = 0;
let timer = null;
let running = false;

let laps = [];

// =============================
// FORMAT
// =============================

function pad(n){
    return String(n).padStart(2,"0");
}

function format(ms){

    const h = Math.floor(ms/3600000);

    const m = Math.floor((ms%3600000)/60000);

    const s = Math.floor((ms%60000)/1000);

    const milli = ms%1000;

    return `${pad(h)}:${pad(m)}:${pad(s)}.${String(milli).padStart(3,"0")}`;

}

// =============================
// DISPLAY
// =============================

function updateDisplay(ms){

    const h = Math.floor(ms/3600000);

    const m = Math.floor((ms%3600000)/60000);

    const s = Math.floor((ms%60000)/1000);

    const milli = ms%1000;

    hours.textContent = pad(h);

    minutes.textContent = pad(m);

    seconds.textContent = pad(s);

    milliseconds.textContent = String(milli).padStart(3,"0");

    elapsedLabel.textContent = format(ms);

}

// =============================
// START
// =============================

function startWatch(){

    if(running) return;

    running = true;

    startTime = Date.now()-elapsed;

    sessionStatus.textContent="Running";

    statusText.textContent="Running";

    timer = setInterval(()=>{

        elapsed = Date.now()-startTime;

        updateDisplay(elapsed);

    },10);

}

// =============================
// PAUSE
// =============================

function pauseWatch(){

    if(!running) return;

    running=false;

    clearInterval(timer);

    sessionStatus.textContent="Paused";

    statusText.textContent="Paused";

}

// =============================
// RESET
// =============================

function resetWatch(){

    clearInterval(timer);

    running=false;

    elapsed=0;

    laps=[];

    updateDisplay(0);

    lapCount.textContent="0";

    bestLap.textContent="--";

    latestLap.textContent="--";

    sessionStatus.textContent="Waiting";

    statusText.textContent="Ready";

    lapList.innerHTML=`
    <li class="empty">
        <i class="fa-solid fa-stopwatch"></i>
        No laps recorded yet
    </li>`;

}

// =============================
// LAP
// =============================

function addLap(){

    if(!running) return;

    laps.push(elapsed);

    lapCount.textContent=laps.length;

    latestLap.textContent=format(elapsed);

    bestLap.textContent=format(Math.min(...laps));

    if(laps.length===1)
        lapList.innerHTML="";

    const li=document.createElement("li");

    li.innerHTML=`

    <div>

    <strong>Lap ${laps.length}</strong><br>

    ${format(elapsed)}

    </div>

    `;

    const del=document.createElement("button");

    del.textContent="Delete";

    del.className="delete-btn";

    del.onclick=()=>{

        li.remove();

    };

    li.appendChild(del);

    lapList.prepend(li);

}

// =============================
// EVENTS
// =============================

startBtn.onclick=startWatch;

pauseBtn.onclick=pauseWatch;

lapBtn.onclick=addLap;

resetBtn.onclick=resetWatch;

// =============================
// KEYBOARD
// =============================

document.addEventListener("keydown",(e)=>{

    switch(e.key.toLowerCase()){

        case "s":
            startWatch();
            break;

        case "p":
            pauseWatch();
            break;

        case "l":
            addLap();
            break;

        case "r":
            resetWatch();
            break;

    }

});

// =============================
// VIEW SWITCHER
// =============================

viewButtons.forEach(btn=>{

    btn.onclick=()=>{

        viewButtons.forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        const view=btn.dataset.view;

        dashboard.className="dashboard "+view;

        currentView.textContent=
        view.charAt(0).toUpperCase()+view.slice(1);

    }

});

// =============================
// DARK MODE
// =============================

let dark=true;

themeBtn.onclick=()=>{

    if(dark){

        document.body.style.background="#eef2ff";

        document.body.style.color="#111";

        themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

    }

    else{

        document.body.style.background="#07111f";

        document.body.style.color="white";

        themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

    }

    dark=!dark;

};

// =============================
// INITIALIZE
// =============================

updateDisplay(0);