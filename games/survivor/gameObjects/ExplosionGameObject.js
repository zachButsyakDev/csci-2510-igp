class ExplosionGameObject extends GameObject {
    constructor(radius = 60) {
        super("Explosion", [], "weapons")
        const ctrl = new ExplosionController()
        ctrl.radius = radius
        this.addComponent(ctrl)
    }
}
