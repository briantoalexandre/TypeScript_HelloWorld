let message = "Hello World !";
console.log(message);

// classes
class CompteCourant {
    public _numCompte: number;
    private _solde: number;
    public _limiteDecouvert: number; 
    public _historique: Operation[];

    constructor(
        numCompte: number,
        solde: number, 
        limiteDecouvert: number,
        historique?: Operation[] //https://stackoverflow.com/questions/12702548/constructor-overload-in-typescript
    ) {
        this._numCompte = numCompte;
        this._solde = solde;
        this._limiteDecouvert = limiteDecouvert;
        this._historique = historique ?? [];
    }

    get solde(): number {
        return this._solde;
    }

    crediter(montant: number): void {
        this._solde += montant;
        this._historique.push(new Operation(new Date(), montant, "Crédit"));
    }

    debiter(montant: number): boolean {
        if (this._solde - montant >= -this._limiteDecouvert) {
            this._solde -= montant;
            this._historique.push(new Operation(new Date(), montant, "Débit"));
            return true;
        } else {
            return false;
        }
    }
}

class Personne {
    public _nom: string;
    public _prenom: string;
    public _dateNaissance: Date;

    constructor(nom: string, prenom: string, dateNaissance: Date) {
        this._nom = nom;
        this._prenom = prenom;
        this._dateNaissance = dateNaissance;
    }
}

class Client extends Personne {
    public _idClient: number;
    public comptes: Map<number, CompteCourant>;
        
    constructor(idClient: number, nom: string, prenom: string, dateNaissance: Date) {
        super(nom, prenom, dateNaissance);
        this._idClient = idClient;
        this.comptes = new Map<number, CompteCourant>();
    }

    associerCompte(compte: CompteCourant): void {
        this.comptes.set(compte._numCompte, compte);
    }

    age(): number {
        const today = new Date();
        let age = today.getFullYear() - this._dateNaissance.getFullYear();
        const monthDiff = today.getMonth() - this._dateNaissance.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < this._dateNaissance.getDate())) {
            age--;
        }

        return age;
    }
}

class Operation {
    public date: Date;
    public montant: number;
    public description: string;

    constructor(date: Date, montant: number, description: string) {
        this.date = date;
        this.montant = montant;
        this.description = description;
    }
}

// main
let client1: Client = new Client(1, "Doe", "John", new Date("01/01/1990"));
let compte1: CompteCourant = new CompteCourant(123456, 1000, 500);
let compte2: CompteCourant = new CompteCourant(654321, 2000, 1000);


let client2: Client = new Client(2, "Smith", "Jane", new Date("01/01/1990"));
let compte3: CompteCourant = new CompteCourant(292929, 1020, 501);
let compte4: CompteCourant = new CompteCourant(666666, 2500, 1760);

let clients: Client[] = [client1, client2];

client1.associerCompte(compte1);
client1.associerCompte(compte2);
client2.associerCompte(compte3);
client2.associerCompte(compte4);


clients.forEach((client) => {
    console.log(`Comptes associés à ${client._prenom} ${client._nom} :`);
    client.comptes.forEach((compte) => {
        console.log(`Numéro de compte: ${compte._numCompte}, Solde: ${compte.solde}, Limite de découvert: ${compte._limiteDecouvert}`);
    });
})

