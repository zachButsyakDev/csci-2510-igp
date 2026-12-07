class WeaponSpawnerGameObject extends GameObject {
    constructor() {
        super("WeaponSpawner", [], "default")
        this.addComponent(new WeaponSpawner())
    }
}
