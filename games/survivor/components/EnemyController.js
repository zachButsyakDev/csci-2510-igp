class EnemyController extends Component {
    speed = 60
    damage = 10

    update() {
        if (Globals.dead) return

        const player = GameObject.find("Player")
        if (!player) return

        const dir = player.transform.position.minus(this.transform.position)
        if (dir.magnitude < 1) return

        const movement = dir.normalized().scaled(this.speed * Time.deltaTime)
        this.transform.position.plusEquals(movement)
    }

    onTriggerStay(other) {
        if (!other.tags.includes("Player")) return
        if (Globals.invulnTimer > 0) return

        Globals.health -= this.damage
        Globals.invulnTimer = Globals.invulnDuration

        if (Globals.health <= 0) {
            Globals.health = 0
            Globals.dead = true
        }
    }
}
