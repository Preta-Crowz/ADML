import { Loader, registerLoader } from ".";

@registerLoader
export class FunctionLoader extends Loader {
    static loadable = [Function];
    static load(target) {
        if (window[target.name]) {
            console.warn(`Global function with name ${target.name} already exists`);
            return;
        }
        window[target.name] = target;
        console.log(`Loaded function ${target.name}`);
    }
}