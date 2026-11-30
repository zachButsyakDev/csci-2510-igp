class MissileGameObject extends GameObject {
    constructor() {
    super("Missile", ["Missile"], "weapons");
    this.addComponent(new MissileController());
    this.addComponent(new Polygon(), {points: Assets.triangle, fillStyle: "orange"});
    this.addComponent(new Collider(), { isTrigger: true });
    this.transform.scale = new Vector2(0.5, 0.5)

    }
}