/*
const incremental = <HTMLButtonElement | null>document.querySelector('button')
let i: number = 0

function handleIncrement(e: MouseEvent): void {
    const span = document.querySelector('span') as HTMLSpanElement | null

    if (span) {
        span.innerText = (++i).toString()
    }
}

incremental?.addEventListener('click', handleIncrement)


function log(msg: string | number){
    if(typeof msg === "string"){
        console.log(msg)
    } else {
        console.log(msg.toString())
    }
}

function returnType(a: any): a is Date {
    return a !instanceof Date
}

function example(a: string | Date) {
    if (returnType(a)) {
        console.log(a)
    }
}
*/

// function testDecorator(){
//     return function(target: Rectangle, key: keyof Rectangle){
//         let val = target[key] as any
//         console.log(typeof val)

//         const setter = (newV: unknown) => {
//             console.log("yes")
//             if (typeof val == 'number' && val > 0) {
//                 val = newV
//                 return
//             } else {
//                 throw new Error(`La valeur de ${key} doit étre supérieur a 0`);
//             } 
//         }

//         const getter = () => console.log("getter"); val

//         Object.defineProperty(target, key, {
//             set: setter,
//             get: getter
//         })
//     }
// }

// class Rectangle {

//     @testDecorator()
//     L: number = 0

//     @testDecorator()
//     l: number = 3

//     calculAir(): number {
//         return this.L * this.l
//     }

//     cl(){
//         console.log()
//     }
// }

// const rect = new Rectangle()
// rect.L = 5; rect.l = 8
// console.log(rect.L, rect.l)

// function CustomElementD(name: string){
//     return function(construtor: typeof HTMLElement){
//         customElements.define(name, construtor)
//     }
// }

// @CustomElementD('demo-hello')
// class Demo extends HTMLElement {
//     connectedCallback(){
//         this.innerHTML = 'Hello World'
//     }
// }

interface User {
    name: string
    email: string
    age: number
}
function showInformation(user: User){
    console.log(`je m'appelle ${user.name} et j'ai ${user.age}`)
}
let user: User = {name: 'charly', email: 'kouasseu@gmail.com', age: 50}
// showInformation(user)

function showStatus(status: string | boolean){
    if (typeof status == 'string') {
        console.log("ton status est ", status)
    } else {
        console.log("ton status est", status ? 'actif' : 'echec')
    }
}
// showStatus(false)
// showStatus('actif')

function showNumberPositive(tab: number[]){
    return tab.filter(val => val > 0)
}
// console.log(showNumberPositive([1, 5, 0, -4, -9, 8, -3]))

function inverceTableau<T>(tab: T[]){
    return tab.reverse()
}
console.log(inverceTableau([1, 2, 3, 4, 5]))
console.log(inverceTableau(['1', '2', '3', '4', '5']))