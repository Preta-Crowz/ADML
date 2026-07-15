import Mod from "@/modloader/mod";

export * as content from "./antimatter-dimension.js";

export default class AntimatterDimensionsModInfo extends Mod {
    static name = "Antimatter Dimensions";
    static description = "Part of Vanilla Generators"
    static requirements = ["Antimatter"];
}