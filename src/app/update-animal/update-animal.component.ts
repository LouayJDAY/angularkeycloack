import { Component, OnInit } from '@angular/core';
import { Animal } from '../model/animal.model';
import { Groupe } from '../model/groupe.model';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimalService } from '../services/animal.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-animal',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-animal.component.html',
  styles: '',
})
export class UpdateAnimalComponent implements OnInit {
  currentAnimal: Animal = {} as Animal;
  groupes: Groupe[] = [];
  updatedGroupeId!: number;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private animalService: AnimalService
  ) {}

  ngOnInit(): void {
    this.animalService.listeGroupes().subscribe((gs) => {
      this.groupes = Array.isArray(gs) ? gs : gs._embedded?.groupes ?? [];
    });
    this.animalService
      .consulterAnimal(+this.activatedRoute.snapshot.params['id'])
      .subscribe((animal) => {
        this.currentAnimal = animal;
        this.updatedGroupeId = animal.codeGroupe!;
      });
  }

  updateAnimal() {
    this.currentAnimal.codeGroupe = this.updatedGroupeId;
    this.animalService.updateAnimal(this.currentAnimal).subscribe((animal) => {
      this.router.navigate(['animaux']);
    });
  }
}
