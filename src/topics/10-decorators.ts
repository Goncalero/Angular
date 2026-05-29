

function classDecorator<T extends { new (...args:any[]): {} }> 
(constructor: T) {

    return class extends constructor{
        newProperty = 'New Property'
        hello = 'overrride'
    }
}

/*
    SE PUEDEN USAR DECORADORES DE TODO TIPO
    SON FUNCIONES QUE PUEDEN MODIFICAR COMPORTAMIENTOS DE:
    CLASES, MÉTODOS Y PROPIEDADES
*/
@classDecorator 
export class SuperClass{

    public myProperty: string = 'Abc123'

    print(){
        console.log('Hola mundo');
    }
}

console.log( SuperClass );

const myClass = new SuperClass()
console.log( myClass );

