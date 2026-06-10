import { Component, Input, OnInit } from '@angular/core';
import { PetInfo } from 'src/app/Models/PetInfo';

@Component({
  selector: 'app-sheepdisplay',
  templateUrl: './sheepdisplay.component.html',
  styleUrls: ['./sheepdisplay.component.scss'],
  standalone: false
})
export class SheepdisplayComponent  implements OnInit {

  @Input({required: true}) sheepToDisplay!: PetInfo

  constructor() { }

  ngOnInit() {}

}
