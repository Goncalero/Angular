

interface AudioPlayer{

    audioVoulme: number
    songDuration: number
    song : string
    details: Details
}

interface Details{
    author: string
    year: number
}

const audioPlayer : AudioPlayer = {
    audioVoulme: 90,
    songDuration: 36,
    song: "Imagine",
    details: {
        author: "Jhon Lennon",
        year: 1989
    }
}

/*  
    Desectructurar el código sirve para poder coger una de las propiedades
    de un objeto para llamarla sin necesidad de estar llamando todas las veces
    a la propiedad audioplayer.(la propiedad que sea)
    Para ello creamos una constante y le decimos que parte queremos que se
    pueda desectructurar, en este caso es la canción(song) y luego
    la podemos llamar directamente
    También se le pone 'song:anotherSong' porque si quiero crear una 
    nueva 'song' va a haber conflictos de nombre, con lo cual para llamar
    a esa propiedad 'song' lo hacemos con 'anotherSong'
*/
const { song: anotherSong, songDuration: duration,  details } = audioPlayer
console.log(anotherSong, duration);

// Para extraer una propiedad de otra propiedad se hace de esta manera
const { author } = details
console.log(author);


console.log('Song: ', audioPlayer.song);
console.log('Duration: ', audioPlayer.songDuration);


//Para desdestructurar un array
const [ , , trunks = 'Not found']: string[] = ['Goku', 'Vegeta']
console.log('Personaje 3: ', trunks);

