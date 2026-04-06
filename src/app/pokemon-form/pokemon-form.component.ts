import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Pokemon } from '../pokemon.service';

@Component({
  standalone: true,
  selector: 'app-pokemon-form',
  imports: [ReactiveFormsModule],
  templateUrl: './pokemon-form.component.html',
  styleUrl: './pokemon-form.component.css'
})
export class PokemonForm implements OnInit {
  private formBuilder = inject(FormBuilder);
  pokemonService = inject(Pokemon);

  pokemonForm = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    type: ['', Validators.required],
    level: [1, [Validators.required, Validators.min(1)]],
    nature: ['', Validators.required],
  });

  ngOnInit() {
    this.pokemonService.fetchPokemon(); 
  }

  onSubmit() {
    if(this.pokemonForm.invalid) return;
    const data = this.pokemonForm.getRawValue();
    this.pokemonService.savePokemon(data).subscribe({
      next: () =>{
        this.pokemonService.fetchPokemon();
        this.pokemonForm.reset();
      },
      error:(err) => console.error("Save Failed", err)
    });
    
  }
}