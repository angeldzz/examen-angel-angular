import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ServiceCubos } from '../../services/ServiceCubos';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit{
  public marcas!: Array<string>
  public estado: boolean = false;
  constructor(
    private _service: ServiceCubos,
    private _router: Router
  ){}
  ngOnInit(): void {
    this._service.getMarcas().subscribe(response => {
      this.marcas = response
      if(localStorage.getItem("token") !== null){
        this.estado = true
      }
    })
  }
  Logout():void {
    console.log("borrando token...");
    localStorage.removeItem("token")
    this._router.navigate(["/"]).then(()=>{window.location.reload()})
  }
}
