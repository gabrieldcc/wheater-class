export default async function getWeather(lat: number, lon: number) {
  const API_KEY = '19690af98783068d6c4a7905e925bf1a'; 
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=pt&appid=${API_KEY}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Erro ao buscar o clima');
    }
    const data = await response.json();
    // console.log(JSON.stringify(data));
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
}
