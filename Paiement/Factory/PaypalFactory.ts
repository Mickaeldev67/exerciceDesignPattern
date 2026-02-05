import Paypal from "../Paypal";

export default class PaypalPaiementFactory {
    login: string;
    password: string;
    constructor(login: string, password: string) {
        this.login = login;
        this.password = password;
    }
    
    create() {
        return new Paypal(this.login, this.password);
    }
}