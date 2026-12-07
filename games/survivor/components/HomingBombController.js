class HomingBombController extends Component {
    speed = 120
    explosionRadius = 60
    _targetPos = null
    _exploded = false

    start() {
        const enemies = GameObject.findGameObjectsWithTag("Enemy")
        if (enemies.length === 0) {
            this.gameObject.destroy()
            return
        }
        const picked = enemies[Math.floor(Math.random() * enemies.length)]
        this._targetPos = picked.transform.position.clone()
    }

    update() {
        if (Globals.dead) return
        if (this._exploded) return
        if (!this._targetPos) return

        const dir = this._targetPos.minus(this.transform.position)
        if (dir.magnitude < 2) {
            this._explode()
            return
        }

        const movement = dir.normalized().scaled(this.speed * Time.deltaTime)
        this.transform.position.plusEquals(movement)
    }

    onTriggerStay(other) {
        if (this._exploded) return
        if (!other.tags.includes("Enemy")) return
        this._explode()
    }

    _explode() {
        this._exploded = true
        instantiate(new ExplosionGameObject(this.explosionRadius), this.transform.position.clone())
        this.gameObject.destroy()
    }
}
