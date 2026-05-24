
const skills: string[] = ['Bash', 'Counter', 'Healing']


interface Character {
    name:string
    hp: number
    skills: string[]
    hometown?: string //el signo "?" significa que es un dato opcional en el parámetro
}

const frodo:Character = {
    name: 'Frodo',
    hp: 100,
    skills: ['Bash', 'Counter'],
}

frodo.hometown = 'Rivendell'

console.table(frodo)

