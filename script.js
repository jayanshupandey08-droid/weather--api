const API_KEY = "a1059c5859a40ffd4c1cf37f07055c17";

const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

searchBtn.addEventListener(
    "click",
    getWeather
);

async function getWeather(){

    const city =
    cityInput.value.trim();

    if(city===""){
        alert(
            "Enter a city name"
        );
        return;
    }

    try{

        const response =
        await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if(!response.ok){
            throw new Error(
                "City not found"
            );
        }

        const data =
        await response.json();

        displayWeather(data);
    }

    catch(error){

        document
        .getElementById("cityName")
        .innerText =
        error.message;

        document
        .getElementById("temperature")
        .innerText = "";

        document
        .getElementById("description")
        .innerText = "";

        document
        .getElementById("humidity")
        .innerText = "";

        document
        .getElementById("wind")
        .innerText = "";
    }
}

function displayWeather(data){

    document
    .getElementById("cityName")
    .innerText =
    `${data.name}, ${data.sys.country}`;

    document
    .getElementById("temperature")
    .innerText =
    `${Math.round(data.main.temp)}°C`;

    document
    .getElementById("description")
    .innerText =
    data.weather[0].description;

    document
    .getElementById("humidity")
    .innerText =
    `Humidity: ${data.main.humidity}%`;

    document
    .getElementById("wind")
    .innerText =
    `Wind: ${data.wind.speed} m/s`;
}