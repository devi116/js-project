
function getData() {
    let input = document.getElementById("input");
    showweather(input.value);
}

async function showweather(city){
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '446eec7211msh9603c8e6fe1d8e2p138d08jsn5ecb0516c81b',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
    if(!response.ok){
        throw new error("somthing is wrong!!!!");
    }
	const result = await response.json();
	getweather(result);
} catch (error) {
	console.log(error);
}
}
function getweather(result) {
    let div = document.getElementById("main")
    div.innerHTML=result.main.temp
}