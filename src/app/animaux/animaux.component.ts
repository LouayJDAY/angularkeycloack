import { Component, OnInit } from '@angular/core';
import { Animal } from '../model/animal.model';
import { AnimalService } from '../services/animal.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-animaux',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './animaux.component.html',
  styleUrl: './animaux.component.css',
})
export class AnimauxComponent implements OnInit {
  animaux: Animal[] = [];

  constructor(private animalService: AnimalService) {}

  ngOnInit(): void {
    this.chargerAnimaux();
  }

  chargerAnimaux() {
    this.animalService.listeAnimaux().subscribe((anims) => {
      this.animaux = anims;
    });
  }

  supprimerAnimal(a: Animal) {
    let conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.animalService.supprimerAnimal(a.codeAnimal!).subscribe(() => {
        this.chargerAnimaux();
      });
    }
  }
}
