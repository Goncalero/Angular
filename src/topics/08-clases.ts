

export class Person {

    public name: string 
    public address: string

    constructor(name: string, address: string){

        this.name = name
        this.address = address
    }
}

// ESTA ES OTRA FORMA DE DECLARAR UNA CLASE EN TYPESCRIPT

// export class Person1 {
//     constructor(
//         public name: string,
//         public address: string
//     ) {}
// }

// export class Hero extends Person {

//     public alterEgo: string 
//     public age: number
//     public realName: string

//     constructor(
//         alterEgo: string, 
//         age: number,
//         realName: string,
//     ){
//         // es SUPER necesario ese 'super', para saber lo que se hereda
//         super( realName, 'New York' ) 

//         this.alterEgo = alterEgo
//         this.age = age
//         this.realName = realName
//     }
// }

export class Hero {

    public alterEgo: string 
    public age: number
    public realName: string

    public tony: Person

    constructor(
        alterEgo: string, 
        age: number,
        realName: string,
        tony: Person
    ){
        this.alterEgo = alterEgo
        this.age = age
        this.realName = realName
        this.tony = tony
    }
}


const tony = new Person('Tony Stark', 'New York')

const ironman = new Hero('Ironman',45,'Tony', tony)

console.log(ironman);



