class TestScene extends Scene {
    constructor() {
        super();
        this.instantiate(new PlayerGameObject(), new Vector2(0, 0), 0);
        this.instantiate(new EnemyGameObject(), new Vector2(10, 10), 0);
       // this.instantiate(new HUDGameObject(), new Vector2(0, 0), 0);
        this.instantiate(new RefSquare(), new Vector2(50, 50), 0);
        // this.instantiate(new SpawnerGameObject(), new Vector2(100, 100), 0);
        this.instantiate(new MissileGameObject(), new Vector2(150, 300), 0);
    }
}
