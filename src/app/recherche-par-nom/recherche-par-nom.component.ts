import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Animal } from '../model/animal.model';
import { AnimalService } from '../services/animal.service';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-nom.component.html',
  styles: ``,
})
export class RechercheParNomComponent implements OnInit {
  animaux: Animal[] = [];
  allAnimaux: Animal[] = [];

  constructor(private animalService: AnimalService) {}

  ngOnInit(): void {
    this.chargerAnimaux();
  }

  chargerAnimaux() {
    this.animalService.listeAnimaux().subscribe((anims) => {
      this.animaux = anims;
      this.allAnimaux = anims;
    });
  }

  onKeyUp(filterText: string) {
    this.animaux = this.allAnimaux.filter((animal) =>
      animal.nomAnimal.toLowerCase().includes(filterText.toLowerCase())
    );
  }
}
