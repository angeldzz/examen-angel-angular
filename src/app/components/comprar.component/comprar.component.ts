import { Component, OnInit } from '@angular/core';
import { Cubo } from '../../models/Cubo';
import { ServiceCubos } from '../../services/ServiceCubos';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-comprar.component',
  imports: [FormsModule],
  templateUrl: './comprar.component.html',
  styleUrl: './comprar.component.css',
})
export class ComprarComponent implements OnInit{
  public cubos!: Array<Cubo>
  public select!: string;
  constructor(
    private _service: ServiceCubos,
    private _router: Router
  ){}
  ngOnInit(): void {
    this._service.getCubos().subscribe(response => {
      this.cubos = response
    })
  }
  RealizarCompra():void{
    const token = localStorage.getItem("token");
    if (token !== "" && token !== null) {
      this._service.postCompra(token, this.select).subscribe(() => {
        console.log("Compra Creada");
        this._router.navigate(["/compras"])
      })
    }
  }
}
