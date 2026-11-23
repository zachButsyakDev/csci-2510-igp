class EnemyGameObject extends GameObject {
    constructor() {
        super("Enemy", ["Enemy"], "units")
        this.addComponent(new Polygon(), { fillStyle: "red", points: Assets.triangle })
        this.addComponent(new Collider(), { isTrigger: true })
        this.addComponent(new EnemyController())
    }
}
