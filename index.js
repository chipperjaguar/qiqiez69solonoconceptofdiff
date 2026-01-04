const weatherform = document.querySelector(".weatherform");
const cityinput = document.querySelector(".cityinput");
const card = document.querySelector(".card");
const apiKey = "d3ef18dc9a119539dd0c06f67a244cbf";

weatherform.addEventListener("submit", async event => {

    event.preventDefault();

    const city = cityinput.value;

    if(city){
        try{
            const weatherdata = await getweatherdata(city);
            displayweatherinfo(weatherdata);
        }
        catch(error){
            console.error(error);
            displayerror(error);

        }
    }
    else{
        displayerror("enter the goddamn city betch");
    }
});

async function getweatherdata(city){

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    const response = await fetch(apiUrl);

    console.log(response);
}

function displayweatherinfo(data){

    const {name: city,
        main: {temp,humidity},
        weather: [{description, id}]} = data;

    card.textContent = "";
    card.style.display = "flex";

    const citydisplay = document.createElement("h1");
    const tempdisplay = document.createElement("p");
    const humiditydisplay = document.createElement("p");
    const descdisplay = document.createElement("p");
    const weatheremoji = document.createElement("p");

    citydisplay.textContent = city;
    tempdisplay.textContent = `${temp}°K`;

    citydisplay.classList.add("citydisplay");
    tempdisplay.classList.add("tempdisplay");

    card.appendChild(citydisplay);
    card.appendChild(tempdisplay);
}

function getweatheremoji(weatherid){

}

function displayerror(message){

    const errordisplay = document.createElement("p");
    errordisplay.textContent = message;
    errordisplay.classList.add("errordisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errordisplay);
}