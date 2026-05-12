async function getdata() {
  const response = await fetch(
    'https://api.weatherstack.com/current?access_key=b74471c457259ebf2724897d76abfcd0&query=Cairo'
  );
// https://api.weatherstack.com/current?access_key=b74471c457259ebf2724897d76abfcd0&query=Cairo
  const data = await response.json();

  console.log(data);
  return data;
}

async function show() {
  let data = await getdata();

  document.getElementsByClassName('cityName')[0].innerHTML =
    data.location.name + ', ' + data.location.country;

  document.getElementsByClassName('icon')[0].src =
    data.current.weather_icons[0];

  document.getElementsByClassName('temp')[0].innerHTML =
    data.current.temperature + '°C';

  document.getElementsByClassName('weather')[0].innerHTML =
    'Weather : ' + data.current.weather_descriptions[0];

  document.getElementsByClassName('humidity')[0].innerHTML =
    'Humidity : ' + data.current.humidity + '%';

  document.getElementsByClassName('wind')[0].innerHTML =
    'Wind Speed : ' + data.current.wind_speed + ' km/h';
}

show();
