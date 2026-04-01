let inputData = document.getElementById("input-data");
let button = document.getElementById("button");

button.addEventListener("click", function () {
    if (inputData.value) {

        fetch(
            "https://api.openweathermap.org/data/2.5/weather?q=" + inputData.value + "&appid=d1e6d2d20c1f5298a297700b431eb5e5&units=metric"
        )
            .then(respone => respone.json())
            .then(
                (respone) => {
                    let hasil = document.getElementById("hasil");
                    let icon = respone.weather[0].icon;
                    let urlIcon = `https://openweathermap.org/img/wn/${icon}@2x.png`;

                    hasil.innerHTML =
                        `<img src="${urlIcon}" alt="icon">
                        <h2>${respone.name}, ${respone.sys.country}</h2>
            <h3>Suhu: ${respone.main.temp} &deg;C</h3>
            <h5>Cuaca: ${respone.weather[0].main}</h5>
            <h4>Kelembapan: ${respone.main.humidity}%</h4>
            <h4>Kecepatan angin: ${respone.wind.speed}</h4>
            <p>Kordinat tempat ${respone.coord.lon}, ${respone.coord.lat}</p>`;
                })
            .catch(error => console.log("error", error));
    } else {
        alert("PENCARIAN WAJIB DI ISI")
    }
    inputData.value = "";
});



