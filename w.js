const api_key = "d3d700db32676b518582f5ca9e4a2440";
const city = document.querySelector(".search-bar");

//const url = `http://api.weatherstack.com/current?access_key=${api_key}&query=${city}`;

const search = document.querySelector(".icon");

const tempBox = document.querySelector(".temp-value");
const cityBox = document.querySelector(".city-value");
const conditionBox = document.querySelector(".condition-value");
const humidityBox = document.querySelector(".humidity-value");
const windBox = document.querySelector(".wind-value");
const iconBox = document.querySelector(".icon-value");

search.addEventListener("click",async() => {
    const cityName = city.value;

    const url = `http://api.weatherstack.com/current?access_key=${api_key}&query=${cityName}`;

   const response = await fetch(url);
   const data = await response.json();
   
   console.log(data); 

   if(data.error) {
    cityBox.innerText = "city not found";
   }

   tempBox.innerText = data.current.temperature + "C";
   cityBox.innerText = data.location.name;
   conditionBox.innerText = data.current.weather_descriptions[0];
   humidityBox.innerText = data.current.humidity + "%";
   windBox.innerText = data.current.wind_speed + "km/h";
   iconBox.innerHTML = `<img src="${data.current.weather_icons[0]}" width="40">`;
});

