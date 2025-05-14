import { Groupe } from './groupe.model';

export interface Animal {
  codeAnimal?: number;
  nomAnimal: string;
  especeAnimal: string;
  poidsAnimal: number;
  dateNaissance: Date;
  groupe?: Groupe;
  codeGroupe?: number | null;
  nomGroupe?: string | null;
  _links?: {
    self: { href: string };
    animal: { href: string };
  };
}

export class AnimalWrapper {
  _embedded!: { animaux: Animal[] };
}

