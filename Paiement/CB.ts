import PaiementInterface from "./Interface/PaiementInterface";
export class CB implements PaiementInterface {
    nom: string;
    prenom: string;
    dateExpiration: string;
    cvv: number;
    numeroCarte: number;
    constructor(nom: string, prenom: string, dateExpiration: string, cvv: number, numeroCarte: number, amount: number) {
        this.nom = nom;
        this.prenom = prenom;
        this.dateExpiration = dateExpiration;
        this.cvv = cvv;
        this.numeroCarte = numeroCarte;
    }

    pay(amount: number) {
        console.log('le paiement a été effectué, total :', amount)
        return true;
    }
}