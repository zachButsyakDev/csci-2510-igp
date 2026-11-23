class SpawnerGameObject extends GameObject {
    constructor() {
        super("Spawner", [], "default")
        this.addComponent(new EnemySpawner())
    }
}
