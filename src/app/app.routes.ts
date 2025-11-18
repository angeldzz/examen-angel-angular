import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component/home.component';
import { MarcaComponent } from './components/marca.component/marca.component';
import { LoginComponent } from './components/login.component/login.component';
import { PerfilComponent } from './components/perfil.component/perfil.component';
import { CompraUserComponent } from './components/compra-user.component/compra-user.component';
import { ComprarComponent } from './components/comprar.component/comprar.component';

export const routes: Routes = [
    {path:"", component:HomeComponent},
    {path:"cubos/:marca", component:MarcaComponent},
    {path:"login", component:LoginComponent},
    {path:"perfil", component:PerfilComponent},
    {path:"compras", component:CompraUserComponent},
    {path:"comprar", component:ComprarComponent},
];
