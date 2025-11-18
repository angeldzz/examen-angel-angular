import { Component, OnInit } from '@angular/core';
import { ServiceCubos } from '../../services/ServiceCubos';
import { Compra } from '../../models/Compra';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-compra-user.component',
  imports: [RouterLink,CommonModule],
  templateUrl: './compra-user.component.html',
  styleUrl: './compra-user.component.css',
})
export class CompraUserComponent implements OnInit{
  public compras!: Array<Compra>;
  constructor(private _service: ServiceCubos) {
  }
  ngOnInit(): void {
  const token = localStorage.getItem("token");
    if (token !== "" && token !== null) {
      this._service.GetCompras(token).subscribe(response => {
        this.compras = response
      })
    }
  }
}