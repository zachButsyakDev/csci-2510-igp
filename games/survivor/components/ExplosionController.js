class ExplosionController extends Component {
    radius = 60
    duration = 6.0
    _elapsed = 0

    draw(ctx) {
        const t = this._elapsed / this.duration
        const alpha = Math.max(0, 0.55 * (1 - t))

        ctx.save()
        ctx.beginPath()
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 120, 0, ${alpha.toFixed(3)})`
        ctx.fill()
        ctx.strokeStyle = `rgba(255, 60, 0, ${(alpha * 1.5).toFixed(3)})`
        ctx.lineWidth = 3
        ctx.stroke()
        ctx.restore()
    }

    update() {
        this._elapsed += Time.deltaTime
        if (this._elapsed >= this.duration) {
            this.gameObject.destroy()
        }
    }
}
