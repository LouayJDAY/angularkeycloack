import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Animal } from '../model/animal.model';
import { Groupe } from '../model/groupe.model';
import { AnimalService } from '../services/animal.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-recherche-par-groupe',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-groupe.component.html',
  styles: ``,
})
export class RechercheParGroupeComponent implements OnInit {
  animaux: Animal[] = [];
  groupes: Groupe[] = [];
  idGroupe!: number;

  constructor(private animalService: AnimalService) {}

  ngOnInit(): void {
    this.animalService.listeGroupes().subscribe((gs) => {
      this.groupes = Array.isArray(gs) ? gs : gs._embedded?.groupes ?? [];
    });
  }

  onChange() {
    this.animalService.rechercherParGroupe(this.idGroupe).subscribe((anims) => {
      this.animaux = anims;
    });
  }
}
