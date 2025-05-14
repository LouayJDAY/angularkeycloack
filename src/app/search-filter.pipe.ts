import { Pipe, PipeTransform } from '@angular/core';
import { Animal } from './model/animal.model';

@Pipe({
  name: 'searchFilter',
  standalone: true,
})
export class SearchFilterPipe implements PipeTransform {
  transform(animaux: Animal[], filterText: string): Animal[] {
    if (!animaux || !filterText) {
      return animaux;
    }
    return animaux.filter((animal) =>
      animal.nomAnimal.toLowerCase().includes(filterText.toLowerCase())
    );
  }
}
