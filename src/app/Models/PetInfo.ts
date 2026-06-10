export class PetInfo {
    // class variables
    image: string
    name: string
    ownerName: string
    breed: string
    age: number
    sex: string
    notes: string
    //constructor
    constructor(imageIn: string, nameIn: string, ownerNameIn: string, breedIn: string, ageIn: number, sexIn: string, notesIn: string) {
        this.image = imageIn
        this.name = nameIn
        this.ownerName = ownerNameIn
        this.breed = breedIn
        this.age = ageIn
        this.sex = sexIn
        this.notes = notesIn
    }
    //class custom functions
}