import { Component, OnInit } from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reserva',
  standalone: false,
  templateUrl: './reserva.html',
  styleUrl: './reserva.css'
})
export class ReservaComponent implements OnInit {
  
 reservaForm!: FormGroup;
  destinos = ['Paris', 'Nova York', 'Tóquio', 'Rio de Janeiro'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reservaForm = this.fb.group({
      destino: ['', Validators.required],
      dataIda: ['', Validators.required],
      dataVolta: ['', Validators.required],
      passageiros: [1, [Validators.required, Validators.min(1), Validators.max(5)]],
      email: ['', [Validators.required, Validators.email]]
    }, {
      validators: (form: FormGroup) => {
        const ida = new Date(form.get('dataIda')?.value);
        const volta = new Date(form.get('dataVolta')?.value);
        return volta > ida ? null : { dataInvalida: true };
      }
    });

    const dadosSalvos = localStorage.getItem('reserva');
    if (dadosSalvos) {
      this.reservaForm.setValue(JSON.parse(dadosSalvos));
    }

    this.reservaForm.valueChanges.subscribe(val => {
      localStorage.setItem('reserva', JSON.stringify(val));
    });
  }

  submit(): void {
    if (this.reservaForm.valid) {
      console.log('Dados Reserva:',this.reservaForm.value);
      localStorage.removeItem('reserva');
      this.reservaForm.reset();
    }
  }

  get f():  { [key: string]: AbstractControl<any, any> } {
    return this.reservaForm.controls;
  }
}
