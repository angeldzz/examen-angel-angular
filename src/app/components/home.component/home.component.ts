import { Component, OnInit } from '@angular/core';
import { ServiceCubos } from '../../services/ServiceCubos';
import { Cubo } from '../../models/Cubo';

@Component({
  selector: 'app-home.component',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit{
  public cubos!: Array<Cubo>
  constructor(
    private _service: ServiceCubos
  ){}
  ngOnInit(): void {
    this._service.getCubos().subscribe(response => {
      this.cubos = response
    })
  }
}
