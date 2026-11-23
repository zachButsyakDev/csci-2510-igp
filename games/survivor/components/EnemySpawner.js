class EnemySpawner extends Component {
    interval = 1.5
    spawnRadius = 350
    _timer = 0

    update() {
        if (Globals.dead) return

        this._timer += Time.deltaTime
        if (this._timer < this.interval) return
        this._timer = 0

        const player = GameObject.find("Player")
        const center = player ? player.transform.position : new Vector2(0, 0)

        const angle = Math.random() * Math.PI * 2
        const pos = new Vector2(
            center.x + Math.cos(angle) * this.spawnRadius,
            center.y + Math.sin(angle) * this.spawnRadius
        )
        instantiate(new EnemyGameObject(), pos)
    }
}
