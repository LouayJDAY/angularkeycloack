import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Groupe } from '../model/groupe.model';
import { AnimalService } from '../services/animal.service';
import { UpdateGroupeComponent } from '../update-groupe/update-groupe.component';

@Component({
  selector: 'app-liste-groupes',
  standalone: true,
  imports: [CommonModule, FormsModule, UpdateGroupeComponent],
  templateUrl: './liste-groupes.component.html',
  styles: '',
})
export class ListeGroupesComponent implements OnInit {
  groupes: Groupe[] = [];
  updatedGroupe: Groupe = { codeGroupe: 0, nomGroupe: '' };
  ajout: boolean = true;

  constructor(private animalService: AnimalService) {}

  ngOnInit(): void {
    this.chargerGroupes();
  }

  chargerGroupes() {
    this.animalService.listeGroupes().subscribe((gs) => {
      this.groupes = Array.isArray(gs) ? gs : gs._embedded?.groupes ?? [];
    });
  }

  groupeUpdated(groupe: Groupe) {
    if (this.ajout) {
      this.animalService
        .ajouterGroupe(groupe)
        .subscribe(() => this.chargerGroupes());
    } else {
      this.animalService
        .updateGroupe(groupe)
        .subscribe(() => this.chargerGroupes());
      this.ajout = true;
      this.updatedGroupe = { codeGroupe: 0, nomGroupe: '' };
    }
  }

  updateGroupe(groupe: Groupe) {
    this.updatedGroupe = { ...groupe };
    this.ajout = false;
  }

  supprimerGroupe(groupe: Groupe) {
    let conf = confirm('Etes-vous sûr de vouloir supprimer ce groupe ?');
    if (conf) {
      this.animalService.supprimerGroupe(groupe.codeGroupe!).subscribe(() => {
        this.chargerGroupes();
      });
    }
  }

  trackByCode(index: number, groupe: Groupe) {
    return groupe.codeGroupe;
  }
}
