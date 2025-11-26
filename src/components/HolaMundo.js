import { LitElement, html, css } from "lit";

export class HolaMundo extends LitElement {
    nombre = "CESAR ANDRES";
    apellido = "GONZALEZ TOBAR";
    
    nombresCompletos = this.nombre + " " + this.apellido;
    nombreCompleto2= `${this.nombre} ${this.apellido}`;
    nombreCompleto3 = `${this.nombre} ${this.apellido}`
    render(){
        return html`


            <p>Hola Mundo, tu nombre es ${this.nombresCompletos}</p>
            <p>Hola Mundo, tu nombre es ${this.nombreCompleto2}</p>
            <p>Hola Mundo, tu nombre es ${this.nombreCompleto3}</p>
        `;
    }

}

customElements.define("hola-mundo", HolaMundo);