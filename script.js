const search = document.getElementById('search');
const city = document.getElementById('city');
const result = document.getElementById('result');
search.addEventListener("click", () => {
    const value = city.value;
    console.log(value);
   async function getWeather(cityName){
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`;
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    if (!data.results) {
  result.innerHTML = "City not found. Try again";
    return; 
}
  const long = data.results[0].longitude;
    const lat = data.results[0].latitude;
console.log(lat);
console.log(long);
const url2 = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m`;
const response2 = await fetch(url2);
const data2 = await response2.json();
const temperature_2m = data2.current.temperature_2m;
const emoji = temperature_2m > 30 ? "🔥" : temperature_2m > 20 ? "⛅" : "❄️";
console.log(data2);

result.innerHTML = `City: ${cityName.charAt(0).toUpperCase() + cityName.slice(1)}, Temperature: ${temperature_2m}&deg;C ${emoji}`;
    }
     getWeather(value);
});