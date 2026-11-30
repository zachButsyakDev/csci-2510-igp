class SpawnerGameObject extends GameObject {
    constructor() {
        super("Spawner", [], "default")
        this.addComponent(new EnemySpawner())
        // this.addComponent(new Polygon(), {points: Assets.square});
        this.transform.scale = new Vector2(3, 3);
    }
}
