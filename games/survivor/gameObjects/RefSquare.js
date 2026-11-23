class RefSquare extends GameObject {
    constructor() {
        super("refSquare", [], "background");
        this.addComponent(new Polygon(), {points: Assets.square});
        this.transform.scale = new Vector2(3, 3);
    }
}
