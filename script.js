async function getPokemon(id){

    const response =
    await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

    const data =
    await response.json();

    let totalPower = 0;

    data.stats.forEach(function(stat){
        totalPower += stat.base_stat;
    });

    return{
        name:data.name,
        image:data.sprites.front_default,
        power:totalPower
    };
}

async function startBattle(){

    let random1 =
    Math.floor(Math.random()*151)+1;

    let random2 =
    Math.floor(Math.random()*151)+1;

    let pokemon1 =
    await getPokemon(random1);

    let pokemon2 =
    await getPokemon(random2);

    document.getElementById("name1").innerHTML =
    pokemon1.name;

    document.getElementById("name2").innerHTML =
    pokemon2.name;

    document.getElementById("img1").src =
    pokemon1.image;

    document.getElementById("img2").src =
    pokemon2.image;

    document.getElementById("power1").innerHTML =
    "Power : " + pokemon1.power;

    document.getElementById("power2").innerHTML =
    "Power : " + pokemon2.power;

    if(pokemon1.power > pokemon2.power){

        document.getElementById("battleLog").innerHTML =
        pokemon1.name +
        " wins against " +
        pokemon2.name +
        " with power " +
        pokemon1.power;

    }
    else if(pokemon2.power > pokemon1.power){

        document.getElementById("battleLog").innerHTML =
        pokemon2.name +
        " wins against " +
        pokemon1.name +
        " with power " +
        pokemon2.power;
    }
    else{

        document.getElementById("battleLog").innerHTML =
        "Battle Draw!";
    }
}