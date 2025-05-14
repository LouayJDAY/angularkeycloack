import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Animal } from '../model/animal.model';
import { Groupe } from '../model/groupe.model';
import { AnimalService } from '../services/animal.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-animal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-animal.component.html',
  styleUrl: './add-animal.component.css',
})
export class AddAnimalComponent implements OnInit {
  newAnimal: Animal = {} as Animal;
  groupes: Groupe[] = [];
  newIdGroupe!: number;
  today = new Date().toISOString().split('T')[0];

  constructor(private animalService: AnimalService, private router: Router) {}

  ngOnInit(): void {
    this.animalService.listeGroupes().subscribe((gs) => {
      this.groupes = Array.isArray(gs) ? gs : gs._embedded?.groupes ?? [];
    });
  }

  addAnimal() {
    if (
      !this.newAnimal.nomAnimal ||
      this.newAnimal.nomAnimal.length < 3 ||
      !this.newAnimal.especeAnimal ||
      this.newAnimal.especeAnimal.length < 3 ||
      !this.newAnimal.poidsAnimal ||
      !this.newAnimal.dateNaissance
    ) {
      alert(
        'Tous les champs sont obligatoires et doivent respecter les contraintes de longueur.'
      );
      return;
    }
    this.newAnimal.codeGroupe = this.newIdGroupe;
    console.log('Animal envoyé au backend:', this.newAnimal);
    this.animalService.ajouterAnimal(this.newAnimal).subscribe((animal) => {
      console.log(animal);
      this.router.navigate(['animaux']);
    });
  }
}
