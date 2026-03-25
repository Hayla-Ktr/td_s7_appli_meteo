// récupérer les éléments du DOM
const buttonDOM = document.querySelector('#btn-search').value;
const cityDOM = document.querySelector('#input-city').value;
// le cityDOM que j'ai créer reprente tout le champs de texte

//écouter le clic sur le bouton 
buttonDOM.addEventListener('click', function (){
//créer un variable qui va chercher la propriété .value
    const cityValue = cityDOM.value
    if (cityDOM === "" || cityDOM.length <2){
        alert('Veuillez entrer une ville valide')
        return
    }
    // afficher un message d'erreur à l'écran
    const errorMessageDOM = document.querySelector('#errorMessage');
    console.log('input est vide');

    // récupérer l'API météo
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${cityDOM.value}&count=5&language=fr&format=json`;

    // appeler la fonction fetch
    fetch(url) //envoyer la demande à l'adresse
        .then (response => response.json())
        .then (async data =>{
            const meteoUrl = `https://api.open-meteo.com/v1/forecast?latitude=${data.results[0].latitude}&longitude=${data.results[0].longitude}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,pressure_msl,windspeed_10m,precipitation&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`;

            const meteoResponse = await fetch(meteoUrl);
            const meteoData = await meteoResponse.json();
            console.log(meteoData)
            const temperature = meteoData.current_weather.temperature;
            const vent = meteoData.current_weather.windspeed;
            const humidite = meteoData.hourly.relative_humidity_2m[0];
            const precipitation = meteoData.hourly.precipitation [0];
            document.querySelector("#temperature").textContent = temperature + "°C";
            document.querySelector("#vent").textContent = "Vent : " + vent + " km/h";
            document.querySelector("#humidite").textContent = "Humidité : " + humidite + "%"
            document.querySelector('#precipitation').textContent = "Précipitation : " + precipitation + "mm"
        })
})




cityDOM.addEventListener('keydown', function (){
    //créer un variable qui va chercher la propriété .value
        const cityValue = cityDOM.value
        if (cityDOM.value === "" ){
            console.log('Veuillez entrer une ville valide')
            return
        }
        // récupérer l'API météo
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${cityDOM.value}&count=5&language=fr&format=json`;
    
        // appeler la fonction fetch
        fetch(url) //envoyer la demande à l'adresse
            .then (response => response.json())
            .then (async data =>{
                const meteoUrl = `https://api.open-meteo.com/v1/forecast?latitude=${data.results[0].latitude}&longitude=${data.results[0].longitude}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,pressure_msl,windspeed_10m,precipitation&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`;
    
                const meteoResponse = await fetch(meteoUrl);
                const meteoData = await meteoResponse.json();
                console.log(meteoData)
                const temperature = meteoData.current_weather.temperature;
                const vent = meteoData.current_weather.windspeed;
                const humidite = meteoData.hourly.relative_humidity_2m[0];
                const precipitation = meteoData.hourly.precipitation [0];
                document.querySelector("#temperature").textContent = temperature + "°C";
                document.querySelector("#vent").textContent = "Vent : " + vent + " km/h";
                document.querySelector("#humidite").textContent = "Humidité : " + humidite + "%"
                document.querySelector('#precipitation').textContent = "Précipitation : " + precipitation + "mm"
            })
    })
    

    // rajouter une deuxieme ecoute de boutton pour le btn-search



// creer une fonction updateApp
//function updateApp 