async function getData(URL) {
    try{
        const response = await fetch(URL);
        const data = await response.json();
        return data;
    }
    catch(TypeError){
        alert("Pokemon not found!");
    }
}

async function getSpecieData(URL) {
    try{
        const response = await fetch(URL);
        const specieData = await response.json();
        return specieData;
    }
    catch(error){
        console.log("Error fetching specie data")
    }

}

function playAudio(data){
    const audioNode = document.getElementById("pokePlayer");
    audioNode.src = data.cries.latest;
    audioNode.play();
}

function displaySpirit(data){
    const imageNode = document.querySelector("#pokeImg");
    imageNode.src = data.sprites.other.dream_world.front_default || data.sprites.other["official-artwork"].front_default;
    imageNode.style.visibility = "visible";
}

function displayDetails(data, specieData){
    const detailsNode = document.querySelector("#pokeDetails");
    let evolvesFrom = "None";
    if (specieData.evolves_from_species !== null){
        evolvesFrom = specieData.evolves_from_species.name;
    }
    const name = data.name;
    let details = specieData.flavor_text_entries[0].flavor_text;
    for (let entry of specieData.flavor_text_entries){
        if (entry.language.name === "en"){
            details = entry.flavor_text;
            break;
        }
    }
    const color = specieData.color.name;
    const type = data.types[0].type.name;
    const height = Number(data.height) / 10;
    const weight = Number(data.weight) / 10;

    detailsNode.innerHTML = `
    <p><b>Name:</b> ${name}</p>
    <p><b>Details:</b> ${details}</p>
    <p><b>Color:</b> ${color}</p>
    <p><b>Type:</b> ${type}</p>
    <p><b>Evolves from:</b> ${evolvesFrom}</p>
    <p><b>Height:</b> ${height} m</p>
    <p><b>Weight:</b> ${weight} Kg</p>
`;
}

document.querySelector("#pokeForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const pokeName = document.querySelector("#pokeName").value.trim().toLowerCase();
    const URL = `https://pokeapi.co/api/v2/pokemon/${pokeName}`
    const data = await getData(URL);
    const specieData = await getSpecieData(data.species.url);
    console.log(specieData);
    console.log(data);
    displaySpirit(data);
    displayDetails(data, specieData);
    playAudio(data);
})