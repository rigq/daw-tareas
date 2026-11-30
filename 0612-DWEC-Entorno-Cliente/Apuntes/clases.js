// clases


class Person {



    constructor(name, age, alias) {
        this.name = name
        this.age = age
        this.alias = alias
    }
}

// Sintaxis

let person = new Person("Juan", 30, "El Juanelo")
console.log(person)
console.log(typeof person)

// valores por defecto

class DefaultPerson {

    constructor(name = "Juan", age = 30, alias = "El Juanelo") {
        this.name = name
        this.age = age
        this.alias = alias
    }   
}

let person3 = new DefaultPerson("Jorge", 47)

console.log(person3)


//acceso a las propiedades

console.log(person3.alias = "JorgitoQLQ")
console.log(person3)


console.log(person3["alias"])
person3.alias = "Georgie"

//funcion dentro de la clase

class PersonWithMethod {

    constructor(name, age, alias) {
        this.name = name
        this.age = age
        this.alias = alias
    }
    
    walk() {
        console.log(`${this.name} está caminando`)
    }
}

let person4 = new PersonWithMethod("Jorge", 47, "JorgitoQLQ")
person4.walk()

// Propiedades privadas

class PrivatePerson {
    #banco
    #name
    #age
    #alias

    constructor(name, age, alias, banco) {
        this.#name = name
        this.#age = age
        this.#alias = alias
        this.#banco = banco
    }



    get banco() {
        return this.#banco
    }

    set banco(newBanco) {
        this.#banco = newBanco
    }
}



let person5 = new PrivatePerson("Jorge", 47, "JorgitoQLQ", "IDENTDIADADBANCO2e35434232")

console.log(person5)

//para mostrarlo usamos el getter
console.log(person5.banco)



class Animal {

    constructor(name) {
        this.name = name

    }

    sound(){
        console.log("este sonido es generico")
    }
}


class Dog extends Animal{

    sound(){
        console.log("guau guau")
    }

    run(){
        console.log("el perro está corriendo")
    }   

}


class fish extends Animal{

    constructor(name, size) {
        super(name)
        this.size = size
    }
    swim(){
        console.log("el pez está nadando")
    }

}

let myDog = new Dog("Canelita")

myDog.sound()
myDog.run()


let myFish = new fish("Nemo", "small")
myFish.sound()
myFish.swim()
