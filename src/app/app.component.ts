

import { Component, signal } from '@angular/core'; 
import { RouterOutlet } from '@angular/router';
import { PokemonForm } from './pokemon-form/pokemon-form.component';
@Component({
standalone: true,
selector: 'app-root',
imports: [PokemonForm],
templateUrl: './app.component.html', 
styleUrl: './app.component.css'
})
export class AppComponent {

protected readonly title = signal('pokemon-app');
}