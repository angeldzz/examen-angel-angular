import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { ServiceCubos } from '../../services/ServiceCubos';
import { Cubo } from '../../models/Cubo';

@Component({
  selector: 'app-marca.component',
  imports: [],
  templateUrl: './marca.component.html',
  styleUrl: './marca.component.css',
})
export class MarcaComponent implements OnInit {
  public marca!: string;
  public cubos!: Array<Cubo>;
  constructor(
    private _activeRoute: ActivatedRoute, 
    private _service: ServiceCubos
  ) {}

  ngOnInit(): void {
    // Nos subscribimos a la escucha de parámetros
    this._activeRoute.params.subscribe((parametros: Params) => {
      if (parametros['marca'] != null) {
        this.marca = parametros['marca'];
        this._service.getCubosMarca(this.marca).subscribe(response => {
            this.cubos = response
        })
      }
    });
  }
}