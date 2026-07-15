import { Loader, registerLoader } from ".";
import Mod from "../mod";

@registerLoader
export class ModLoader extends Loader {
    static loadable = [Mod];
    static load(target) {
        if (window.LoadedMods.includes(target.name)) {
            throw TypeError(`Mod with name ${target.name} already exists`);
        }
        window.LoadedMods.push(target.name);
        window.Mods[target.name] = target.convertToObject();
        console.log(`Loaded mod info ${target.name}`);
    }
}