import { DimensionState } from "../../core/dimensions/dimension";
import { Loader, registerLoader } from ".";

@registerLoader
export class GeneratorLoader extends Loader {
    static loadable = [DimensionState];
    static load(target) {
        // idk what to do..
        console.log(`Loaded generator ${target.name}`);
    }
}