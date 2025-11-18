import { Component, OnInit } from '@angular/core';
import { ServiceCubos } from '../../services/ServiceCubos';
import { User } from '../../models/User';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil.component',
  imports: [CommonModule],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css',
})
export class PerfilComponent  implements OnInit{
  public perfil!: User;
  constructor(private _service: ServiceCubos) {
  }
  ngOnInit(): void {
  const token = localStorage.getItem("token");
    if (token !== "" && token !== null) {
      this._service.GetPerfilEmpleado(token).subscribe(response => {
        this.perfil = response
      })
    }
  }
}