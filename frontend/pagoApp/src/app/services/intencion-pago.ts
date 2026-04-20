import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IntencionPago } from '../models/intencion-pago.model';
@Injectable({
  providedIn: 'root',
})
export class IntencionPagoService {
  private apiUrl = 'https://localhost:7042/IntencionPago';
  constructor(private http: HttpClient){}

  enviar(data: IntencionPago){
    return this.http.post(this.apiUrl,data);
  }
}
