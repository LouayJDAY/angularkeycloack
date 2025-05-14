import { Routes } from '@angular/router';
import { AnimauxComponent } from './animaux/animaux.component';
import { AddAnimalComponent } from './add-animal/add-animal.component';
import { UpdateAnimalComponent } from './update-animal/update-animal.component';
import { RechercheParGroupeComponent } from './recherche-par-groupe/recherche-par-groupe.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ListeGroupesComponent } from './liste-groupes/liste-groupes.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { AdminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: 'animaux', component: AnimauxComponent },
  {
    path: 'add-animal',
    component: AddAnimalComponent,
    canActivate: [AdminGuard],
  },
  { path: 'update-animal/:id', component: UpdateAnimalComponent },
  { path: 'recherche-par-groupe', component: RechercheParGroupeComponent },
  { path: 'recherche-par-nom', component: RechercheParNomComponent },
  { path: 'liste-groupes', component: ListeGroupesComponent },
  { path: 'login', component: LoginComponent },
  { path: 'app-forbidden', component: ForbiddenComponent },
  { path: '', redirectTo: 'animaux', pathMatch: 'full' },
  { path: '**', redirectTo: 'animaux' },
];
