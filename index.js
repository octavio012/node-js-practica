const lista = []

async function obtenerDatos(lista) {
    let respuesta = await fetch("https://rickandmortyapi.com/api/characte/" + lista)
    if (respuesta.status!== 200) {
        return false
    }
    let datos = await respuesta.json()
    

    return datos [3]
}


function getRandomIntInclusive(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1) + min);
}



async function principal() {
    for (let index = 0; index < 5; index++) {
        let numeroRandom = getRandomIntInclusive(1, 826)
        lista.push(numeroRandom)

    }


    let listaPersonajes = await obtenerDatos(lista)


    if (listaPersonajes) {
        console.log("nombre: " + listaPersonajes.name)
        console.log("especie: "+ listaPersonajes.species)
        console.log("origen: "+ listaPersonajes.origin.name)
        console.log("--------------------------------")
        
    }
    else {
        console.log("Hubor error en la busqueda")
    }
    
}

principal()

