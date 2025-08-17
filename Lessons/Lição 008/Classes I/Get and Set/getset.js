class Person {

    _firstName;
    _lastName;
    _age;

    constructor(firstName, lastName, age){
        this._firstName = firstName;  // Variável interna com o nome diferente
        this._lastName = lastName;
        this._age = age;
    }

    set firstName(newFirstName){
        if (typeof newFirstName === "string" && newFirstName.length > 0){
            this._firstName = newFirstName;  // Alterando a variável interna
        } else {
            console.error("First name must be a non-empty string");
        }
    }

    set lastName(newLastName){
        if (typeof newLastName === "string" && newLastName.length > 0){
            this._lastName = newLastName;
        } else {
            console.error("Last name must be a non-empty string");
        }
    }

    set age(newAge){
        if (typeof newAge === "number" && newAge >= 0){
            this._age = newAge;
        } else {
            console.error("Age must be a non-negative number");
        }
    }

    get firstName(){
        return this._firstName;  // Retornando a variável interna
    }

    get lastName(){
        return this._lastName;
    }

    get age(){
        return this._age;
    }

    get fullName(){
        return this._firstName + " " + this._lastName;
    }
}

const person = new Person("John", "Silver", 42);

console.log(person.firstName);  // "John"
console.log(person.lastName);   // "Silver"
