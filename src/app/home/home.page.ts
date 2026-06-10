import { Component } from '@angular/core';
import { PetInfo } from '../Models/PetInfo';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})

export class HomePage {
  // Variables
  bernaPet: PetInfo = new PetInfo('../../assets/Berna.jpg', "Berna", "Bernadette", "Valais Blacknose", 4, "Female", "Loves to play and jump.")
  arrayOfSheep: PetInfo[] = [
    this.bernaPet,
    new PetInfo('../../assets/Lily.jpg', "Lily", "Mill Jones", "Merino", 6, "Female", "Hates everyone!")
  ]
  // Constructor

  constructor() {}

}
