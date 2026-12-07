class RicochetController extends Component {
    speed = 200
    bouncesLeft = 2
    _dir = null
    _hitEnemies = []

    start() {
        const enemies = GameObject.findGameObjectsWithTag("Enemy")
        const nearest = this._nearestEnemy(enemies)
        if (!nearest) {
            this.gameObject.destroy()
            return
        }
        this._hitEnemies.push(nearest)
        const dir = nearest.transform.position.minus(this.transform.position)
        this._dir = dir.normalized()
    }

    update() {
        if (Globals.dead) return
        if (!this._dir) return

        const movement = this._dir.scaled(this.speed * Time.deltaTime)
        this.transform.position.plusEquals(movement)
    }

    onTriggerStay(other) {
        if (!other.tags.includes("Enemy")) return
        if (this._hitEnemies.includes(other)) return

        this._hitEnemies.push(other)

        if (this.bouncesLeft <= 0) {
            this.gameObject.destroy()
            return
        }

        this.bouncesLeft--

        const enemies = GameObject.findGameObjectsWithTag("Enemy").filter(e => !this._hitEnemies.includes(e))
        const next = this._nearestEnemy(enemies)
        if (!next) {
            this.gameObject.destroy()
            return
        }

        this._hitEnemies.push(next)
        const dir = next.transform.position.minus(this.transform.position)
        this._dir = dir.normalized()
    }

    _nearestEnemy(enemies) {
        let nearest = null
        let nearestDist = Infinity
        for (const e of enemies) {
            const dist = e.transform.position.minus(this.transform.position).magnitude
            if (dist < nearestDist) {
                nearestDist = dist
                nearest = e
            }
        }
        return nearest
    }
}
