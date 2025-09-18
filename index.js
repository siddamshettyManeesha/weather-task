function getweather(){
    let city=document.getElementById("city")
    showweather(city.value)
}
async function showweather(city){
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '289be75e3bmsh12988825ee1a976p1da596jsnfbfc7cc1df4c',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
    if(!response){
        throw new Error ("wether not supported")
    }

	const result = await response.json();
	
    getdata(result)
} catch (error) {
	console.error(error);
}
}
function getdata(result){
    let item=document.getElementById("main")
    item.innerHTML=
    `<p>
        city:${result.name}
    </p>
    <p>
    temp:${result.main.temp}
    </p>`
}