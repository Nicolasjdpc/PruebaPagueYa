import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IntencionPagoService } from '../../services/intencion-pago';
import { IntencionPago } from '../../models/intencion-pago.model';


@Component({
  selector: 'app-intencion-pago',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './intencion-pago.html',
  styleUrl: './intencion-pago.css',
})
export class IntencionPagoComponent {
  model: IntencionPago = {
    identificacion: '',
    monto:0,
    telefono:''
  };
  constructor(private service: IntencionPagoService){}

  enviar(){
    console.log('Datos a enviar',this.model);

    this.service.enviar(this.model).subscribe({
      next: (resp) => {
        console.log('Respuesta backend',resp)
        this.model = {identificacion:'',monto:0, telefono:''}
        alert('Enviado correctamente');
       
      },
      error:(err)=> {
        console.error('Error',err)
        alert('Error al enviar');
      }
    });

  }
}
