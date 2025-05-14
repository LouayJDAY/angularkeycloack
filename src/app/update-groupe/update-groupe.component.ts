import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Groupe } from '../model/groupe.model';

@Component({
  selector: 'app-update-groupe',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './update-groupe.component.html',
  styles: '',
})
export class UpdateGroupeComponent implements OnInit {
  @Input()
  groupe!: Groupe;

  @Input()
  ajout!: boolean;

  @Output()
  groupeUpdated = new EventEmitter<Groupe>();

  constructor() {}

  ngOnInit(): void {
    console.log('ngOnInit du composant UpdateGroupe', this.groupe);
  }

  saveGroupe() {
    this.groupeUpdated.emit(this.groupe);
  }
}
