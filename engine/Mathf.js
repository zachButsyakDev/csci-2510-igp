class Mathf {
    static lerpNumber(current, goal, percent) {
        return (goal - current) * percent + current;
    }
    static lerpVector(current, goal, percent) {
        return new Vector2((goal.x - current.x) * percent + current.x, (goal.y - current.y) * percent + current.y);
    }
}