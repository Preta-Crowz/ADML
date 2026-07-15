import { Currency, DecimalCurrency, NumberCurrency } from "@/core/currency";
import { Loader, registerLoader } from ".";

@registerLoader
export class CurrencyLoader extends Loader {
    static loadable = [Currency, DecimalCurrency, NumberCurrency];
    static load(target) {
        if (Currency[target.name]) {
            throw TypeError(`Currency with name ${target.name} already exists`);
        }
        Currency[target.name] = target;
        console.log(`Loaded currency ${target.name}`);
    }
}