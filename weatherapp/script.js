const apikey="85545d6a6c24209975251b0d5c454df4";
const apiurl="https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
const searchcity=document.querySelector(".display input");
const searchbtn=document.querySelector(".display button");
const weather=document.querySelector(".weather");
const icon=document.querySelector(".icon");
searchbtn.addEventListener("click",()=>{
    checkweather(searchcity.value);
});
async function checkweather(city){
    const response= await fetch(apiurl + city +`&appid=${apikey}`);
    const data= await response.json();
    try{
        if(data.weather[0].main=="Clouds"){
        icon.src="clouds.png";
    }
    else if(data.weather[0].main=="Clear"){
        icon.src="clear.png";
    }
    else if(data.weather[0].main=="Drizzle"){
        icon.src="drizzle.png";
    }
    else if(data.weather[0].main=="Mist"){
        icon.src="mist.png";
    }
    else if(data.weather[0].main=="Rain"){
        icon.src="rain.png";
    }
    else{
        icon.src="snow.png";
    }
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+`°C`;
    document.querySelector(".humidity").innerHTML=data.main.humidity+`%`;
    document.querySelector(".wind").innerHTML=Math.round(data.wind.speed*3.6)+`Km/h`;
    document.querySelector(".weather").style.display="block";
    document.querySelector(".error").style.display="none";
    console.log(data); 
    }
    catch{
           document.querySelector(".weather").style.display="none";
           document.querySelector(".error").style.display="block";
    }       
}

