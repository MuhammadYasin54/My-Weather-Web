// https://api.openweathermap.org/data/2.5/weather?q=cityName&units=metric&appid=aced26a688baeabfc37aaa7e85b2cb94

const country =  document.getElementById("country");
const city =  document.getElementById("city");
const input = document.getElementById("input");
const ul = document.getElementById("weatherData")
const date =  document.getElementById("date")
const getDate = new Date().toDateString();
const statusCheck = document.getElementById("status");
const temp = document.getElementById("temp")
const humidity =  document.getElementById("humidity")
const wind = document.getElementById("wind")
const pressure = document.getElementById("pressure");
const feelsLike = document.getElementById("feelsLike")
const icon = document.getElementById("icon")

let hour= new Date().getHours();
const viewData =async ()=>{
    const apiuRl = `https://api.openweathermap.org/data/2.5/weather?q=${input.value}&units=metric&appid=4fcd41771cc91187db1651ddcc10916f`;
    const data = await fetch(apiuRl)
    const result = await data.json();
    console.log(result)


const utctime = new Date().getTime() + (new Date().getTimezoneOffset()*60000)
const localtime =  new Date(utctime + (result?.timezone * 1000))
const hours = localtime.getHours();  

       
       if(!input.value){
        alert("Please Enter City Name!")
        return
       }
       else if (result.cod !== 200){
        alert("Invalid City Name!")
        return
       }
       else{
        country.innerHTML = `${result?.sys?.country}`
        city.innerHTML = `${result?.name}`
    date.innerHTML = getDate;
    temp.innerHTML = `${result?.main?.temp} °C`
    statusCheck.innerHTML = `${result?.weather[0]?.main}`
    humidity.innerHTML = `${result?.main?.humidity}`
    wind.innerHTML= `${result?.wind?.deg} m/s`
    pressure.innerHTML=`${result?.main?.pressure}`
    feelsLike.innerHTML = `${result?.main?.feels_like} °C`
       }
      if(hours >= 18 || hours < 6){
          icon.innerHTML="🌙";
       
      }
      else {
        icon.innerHTML="☀️";
      }
    

       input.value = "";
        
       

}

