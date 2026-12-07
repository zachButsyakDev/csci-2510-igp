class WeaponSpawner extends Component {
    _bombTimer = 0
    _bombInterval = 4.0
    _ricochetTimer = 0
    _ricochetInterval = 2.5

    update() {
        if (Globals.dead) return

        const player = GameObject.find("Player")
        if (!player) return
        const pos = player.transform.position.clone()

        this._bombTimer += Time.deltaTime
        if (this._bombTimer >= this._bombInterval) {
            this._bombTimer = 0
            instantiate(new HomingBombGameObject(), pos)
        }

        this._ricochetTimer += Time.deltaTime
        if (this._ricochetTimer >= this._ricochetInterval) {
            this._ricochetTimer = 0
            instantiate(new RicochetGameObject(), pos)
        }
    }
}
