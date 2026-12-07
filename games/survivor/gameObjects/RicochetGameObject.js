class RicochetGameObject extends GameObject {
    constructor() {
        super("Ricochet", ["Weapon"], "weapons")
        this.addComponent(new Polygon(), { points: Assets.triangle, fillStyle: "cyan" })
        this.addComponent(new Collider(), { isTrigger: true })
        this.addComponent(new RicochetController())
        this.transform.scale = new Vector2(0.5, 0.5)
    }
}
