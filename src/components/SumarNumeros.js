import { LitElement, html } from "lit";

export class SumarNumeros extends LitElement {
    static properties = {
        num1: { type: Number },
        num2: { type: Number },
        error: { type: Boolean }
    };

    constructor() {
        super();
        this.num1 = 0;
        this.num2 = 0;
        this.error = false;
    }

    actualizarSuma(e) {
        const input = e.target;
        if (input.validity.badInput) {
            this.error = true;
            return;
        }
        this.error = false;
        const valor = Number(input.value);

        
        if (input.id === "num1") this.num1 = valor;
        if (input.id === "num2") this.num2 = valor;
    }

    render() {
        return html`
            <input id="num1" @input="${this.actualizarSuma}" type="number" />
            <input id="num2" @input="${this.actualizarSuma}" type="number" />

            <p>
                ${this.error
                    ? html`<span style="color:red">Dato inválido</span>`
                    : html`La suma es: ${this.num1 + this.num2}`}
            </p>
        `;
    }
}

customElements.define("sumar-numeros", SumarNumeros);
