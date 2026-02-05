import PaiementInterface from "./Interface/PaiementInterface";

export default class Paypal implements PaiementInterface {
    login: string;
    password: string;
    constructor(login: string, password: string) {
        this.login = login;
        this.password = password;
    }

    pay(amount: number) {
        console.log('le paiement a été effectué, total :', amount)
        return true;
    }
}