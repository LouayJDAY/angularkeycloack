import { Injectable } from '@angular/core';
import { Animal } from '../model/animal.model';
import { Groupe } from '../model/groupe.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { GroupeWrapper } from '../model/groupe-wrapper.model';
import { AuthService } from './auth.service';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};

@Injectable({ providedIn: 'root' })
export class AnimalService {
  apiURL: string = 'http://localhost:8082/users/animaux/api';
  apiURLGroupes: string = 'http://localhost:8082/users/api/groupes';

  constructor(private http: HttpClient, private authService: AuthService) {}

  listeAnimaux(): Observable<Animal[]> {
    return this.http.get<Animal[]>(this.apiURL);
  }

  ajouterAnimal(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(this.apiURL, animal);
  }

  supprimerAnimal(id: number): Observable<void> {
    const url = `${this.apiURL}/${id}`;
    return this.http.delete<void>(url);
  }

  consulterAnimal(id: number): Observable<Animal> {
    const url = `${this.apiURL}/${id}`;
    return this.http.get<Animal>(url);
  }

  updateAnimal(animal: Animal): Observable<Animal> {
    return this.http.put<Animal>(this.apiURL, animal);
  }

  listeGroupes(): Observable<GroupeWrapper> {
    return this.http.get<GroupeWrapper>(this.apiURLGroupes);
  }

  rechercherParGroupe(idGroupe: number): Observable<Animal[]> {
    const url = `${this.apiURLGroupes}/${idGroupe}/animaux`;
    return this.http.get<Animal[]>(url);
  }

  rechercherParNom(nom: string): Observable<Animal[]> {
    const url = `${this.apiURL}/nom/${nom}`;
    return this.http.get<Animal[]>(url);
  }

  ajouterGroupe(groupe: Groupe): Observable<Groupe> {
    return this.http.post<Groupe>(this.apiURLGroupes, groupe, httpOptions);
  }

  supprimerGroupe(id: number): Observable<void> {
    const url = `${this.apiURLGroupes}/${id}`;
    return this.http.delete<void>(url, httpOptions);
  }

  consulterGroupe(id: number): Observable<Groupe> {
    const url = `${this.apiURLGroupes}/${id}`;
    return this.http.get<Groupe>(url);
  }

  updateGroupe(groupe: Groupe): Observable<Groupe> {
    return this.http.put<Groupe>(this.apiURLGroupes, groupe, httpOptions);
  }
}
