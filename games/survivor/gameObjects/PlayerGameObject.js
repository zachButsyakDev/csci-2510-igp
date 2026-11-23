class PlayerGameObject extends GameObject {
    constructor() {
        super("Player", [], "default");
        this.addComponent(new Polygon(), {fillStyle: "purple", points: Assets.square});
        this.addComponent(new PlayerController());
        this.addComponent(new Collider(), {points: Assets.triangle});

    }
}
