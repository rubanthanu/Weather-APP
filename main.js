const apikey="Api key here";

const city=document.querySelector(".search input");
console.log(city.value);
const searchbtn=document.querySelector(".search button");
const weathericon=document.querySelector(".weather-icon");


const apiurl="https://api.openweathermap.org/data/2.5/weather?q=";

async function getweather(city){
    
    const response=await fetch(apiurl+city+"&appid="+apikey);
    var data=await response.json();
    if(response.status==404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".weather").style.display="none";
    }
    console.log(data);
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp-273.15)+"°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
    document.querySelector(".wind").innerHTML=data.wind.speed+"km/h";

    if(data.weather[0].main=="Clouds"){
    weathericon.src="images/clouds.png";
}   
else if(data.weather[0].main=="Clear"){
    weathericon.src="images/clear.png";
}   
else if(data.weather[0].main=="Rain"){
    weathericon.src="images/rain.png";
}
else if(data.weather[0].main=="Drizzle"){
    weathericon.src="images/drizzle.png";
}
else if(data.weather[0].main=="Mist"){
    weathericon.src="images/mist.png";
}

document.querySelector(".weather").style.display="block";

}
searchbtn.addEventListener("click",()=>{
    getweather(city.value);
});


