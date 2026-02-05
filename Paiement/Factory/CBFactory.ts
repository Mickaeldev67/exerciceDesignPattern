import { CB } from "../CB";

export default class CBFactory {
    nom: string;
    prenom: string;
    dateExpiration: string;
    cvv: number;
    numeroCarte: number;
    amount: number;
    
    constructor(nom: string, prenom: string, dateExpiration: string, cvv: number, numeroCarte: number, amount: number) {
        this.nom = nom;
        this.prenom = prenom;
        this.dateExpiration = dateExpiration;
        this.cvv = cvv;
        this.numeroCarte = numeroCarte;
        this.amount = amount;
    }

    create() {
        return new CB(this.nom, this.prenom, this.dateExpiration, this.cvv, this.numeroCarte, this.amount);
    }
}