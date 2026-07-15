export default class Mod {
    static name = null;
    static description = null;
    static requirements = [];

    static convertToObject() {
        return {
            name: this.name,
            description: this.description,
            requirements: this.requirements
        }
    }
}