console.log("SkyCast Javascript connected!!");

// 1. Weather data
let weather = {
    city: "kolkata",
    temperature: 28,
    humidity: 65,
    pressure: 1013,
    wind: 12
};


let cityName = document.getElementById("city");
let temperature = document.getElementById("temperature");
let humidity = document.getElementById("humidity");
let pressure = document.getElementById("pressure");
let wind = document.getElementById("wind");


cityName.textContent = weather.city;
temperature.textContent = weather.temperature + "°C";
humidity.textContent = weather.humidity + "%";
pressure.textContent = weather.pressure + " hPa";
wind.textContent = weather.wind + " km/h";


console.log(weather);

function showweather(){
    console.log("welcome to SkyCast");
}
showweather();

function showcity(){
    console.log(weather.city);
}
showcity();

function showtemperature(temp){
    console.log("Today's temperature is " + temp + "°C");
}
showtemperature(32);
showtemperature(40);
showtemperature(25);

let cityinput = document.getElementById("city-input");
let searchbutton = document.getElementById("search-btn");

searchbutton.addEventListener("click", function(){
    let city = cityinput.value;
    console.log(city);
});



fetch("https://jsonplaceholder.typicode.com/users/1")
.then(responce => responce.json())
.then(data => {
    console.log(data.email);
    console.log(data.address.city);
});

async function getuser() {
    let responce = await fetch("https://jsonplaceholder.typicode.com/users/1");
    let data = await responce.json();
    console.log(data.name);
}

getuser();

let cityInput = document.getElementById("city-input");
let searchButton = document.getElementById("search-btn");

searchButton.addEventListener("click", async function() {

    let city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    let response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );

    let data = await response.json();

    if (!data.results || data.results.length === 0) {
    alert("City not found. Try another city.");
    return;
}

    let location = data.results.find(place =>
    place.country === "India"
    
);

if (!location) {
    alert("City not found in India");
    return;
}

let latitude = location.latitude;
let longitude = location.longitude;

console.log(latitude, longitude);


console.log(data.results[0].name);
console.log(data.results[0].country);

let weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto`
);

let weatherData = await weatherResponse.json();
let current = weatherData.current;

console.log(latitude, longitude);
console.log(current);

temperature.textContent = current.temperature_2m + "°C";
humidity.textContent = current.relative_humidity_2m + "%";
wind.textContent = current.wind_speed_10m + " km/h";
});