class HomingBombGameObject extends GameObject {
    constructor() {
        super("HomingBomb", ["Weapon"], "weapons")
        this.addComponent(new Polygon(), { points: Assets.triangle, fillStyle: "yellow" })
        this.addComponent(new Collider(), { isTrigger: true })
        this.addComponent(new HomingBombController())
    }
}
