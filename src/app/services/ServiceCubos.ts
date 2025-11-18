import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../environments/environment.development";
import { Cubo } from "../models/Cubo";
import { User } from "../models/User";
import { Compra } from "../models/Compra";

@Injectable()
export class ServiceCubos{
    constructor(private _http: HttpClient) {
    }
    Login(user: string, pass: string): Observable<any>{
        let url = environment.url + "api/Manage/Login"
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });
        return this._http.post(url, JSON.stringify(
            {
                email: user,
                password: pass,
            }
        ),{headers:headers})
    }
    GetPerfilEmpleado(token: string):Observable<User>{
        let url = environment.url + "/api/Manage/PerfilUsuario"
        const headers = new HttpHeaders({
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token,
        });
        return this._http.get<User>(url,{headers:headers})
    }
    GetCompras(token: string):Observable<Array<Compra>>{
        let url = environment.url + "/api/Compra/ComprasUsuario"
        const headers = new HttpHeaders({
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token,
        });
        return this._http.get<Array<Compra>>(url,{headers:headers})
    }
    postCompra(token: string, id: string):Observable<any>{
            let url = environment.url + "/api/Compra/InsertarPedido/" + id
            const data: Array<any> = []
            const config = {
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            }
        return this._http.post(url,data,config)
    }
    getCubos(): Observable<Array<Cubo>>{
        let url = environment.url + "api/Cubos"
        return this._http.get<Array<Cubo>>(url)
    }
    getMarcas(): Observable<Array<string>>{
        let url = environment.url + "api/Cubos/Marcas"
        return this._http.get<Array<string>>(url)
    }
    getCubosMarca(marca: String): Observable<Array<Cubo>>{
        let url = environment.url + "/api/Cubos/CubosMarca/" + marca
        return this._http.get<Array<Cubo>>(url)
    }
    
}