
/* 
    <T> ES PARA UN TIPO DE DATOS GENÉRICO, EN EL QUE NO SABEMOS EL TIPO DE 
    DATO QUE LE VAMOS A DAR, EL "argument" VA A SER UN TIPO DE DATO GENÉRICO
    <T> Y LUEGO NOS MOSTRARÁ UN TIPO DE DATO <T>
*/
export function whatsMyType<T>( argument: T) :T{
    return argument
}

/*
    PARA TIPAR MAS AÚN EL TIPO DE DATO, SE SEÑALA COMO QUEREMOS QUE SEA
    ESE TIPO DE DATO, Y ASÍ SEA TODO MUCHO MEJOR TIPADO Y PODAMOS UTILIZAR
    CADA UNO DE LOS MÉTODOS ASIGNADOS A CADA UNO DE ESE TIPO DE DATO.

    ejemplo: PARA HACER UN split(DIVIDIR UNA PALABRA) A UN STRING, NECESITAMOS
    SU MÉTODO ".split", ESO SOLO SE PUEDE SACAR SI LE DECIMOS QUE ES UN STRING
    CON LO CUAL NO SIRVE CON DECIRLE QUE ES UN TIPO DE DATO GENÉRICO <T>
*/
const amIString = whatsMyType<string>('Hola Mundo')
const amINumber = whatsMyType<number>(100)
const amIArray  = whatsMyType<number[]>([1,2,3,4,5])


console.log( amIString.split(' ') );
console.log( amINumber.toFixed() );
console.log( amIArray.join('-') );






