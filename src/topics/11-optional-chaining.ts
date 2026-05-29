

export interface Passenger {

    name: string
    children?: string[]
}

const passenger1: Passenger = {
    name: 'Calero'
}

 const passenger2: Passenger = {
    name: 'Urko',
    children: ['Natalia', 'Elisabeth'],
}


const printChildren = ( passenger : Passenger ) => {

    /*
    PARA DECIRLE QUE UNA PROPIEDAD QUE NO CONOCE Y QUE ES 'undefinied'
    LO TRATE COMO SI FUERA UN '0', SE COLOCA UN 'or' '||'
    POR EJEMPLO 'children?' 
    */
    const howManyChildren = passenger.children?.length || 0

    console.log(passenger.name, howManyChildren);
}

printChildren(passenger1)
printChildren(passenger2)
