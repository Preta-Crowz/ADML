import { Loader, registerLoader } from ".";
import LoadableObject from "../loadable-object";

@registerLoader
export class ObjectLoader extends Loader {
    static loadable = [LoadableObject];
    static load(target) {
        if (window[target.name]) {
            console.warn(`Global object with name ${target.name} already exists`);
            return;
        }
        window[target.name] = target;
        console.log(`Loaded object ${target.name}`);
    }
}