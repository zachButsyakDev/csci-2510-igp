class PlayerController extends Component {
    speed = 150
    weapons = []
    update() {
        if (Globals.dead) return

        if (Globals.invulnTimer > 0) {
            Globals.invulnTimer -= Time.deltaTime
            if (Globals.invulnTimer < 0) Globals.invulnTimer = 0
        }

        let moveX = 0
        let moveY = 0

        if (Input.keysDown.includes("KeyD")) moveX += 1
        if (Input.keysDown.includes("KeyA")) moveX -= 1
        if (Input.keysDown.includes("KeyW")) moveY -= 1
        if (Input.keysDown.includes("KeyS")) moveY += 1
        //vectorize
        if (moveX !== 0 && moveY !== 0) {
            const len = Math.hypot(moveX, moveY)
            moveX /= len
            moveY /= len
        }

        this.transform.position.x += moveX * this.speed * Time.deltaTime
        this.transform.position.y += moveY * this.speed * Time.deltaTime

        const camera = Camera.main
        camera.transform.position = this.transform.position.clone()
    }
}
