const api_key = "ac72683ae9c349bea76151921260908";


search.addEventListener("click", async () => {
    const cityName = city.value;
    const url = `https://api.weatherapi.com/v1/current.json?key=${api_key}&q=${cityName}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            cityBox.innerText = "city not found";
            return;
        }

        tempBox.innerText = data.current.temp_c + "C";
        cityBox.innerText = data.location.name;
        conditionBox.innerText = data.current.condition.text;
        humidityBox.innerText = data.current.humidity + "%";
        windBox.innerText = data.current.wind_kph + "km/h";
        iconBox.innerHTML = `<img src="https:${data.current.condition.icon}" width="40">`;
    } catch (err) {
        cityBox.innerText = "error fetching data";
        console.error(err);
    }
});
