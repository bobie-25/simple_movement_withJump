let x = 2
let y = 0
let vy = 0
let grounded = false

function isOnPlatform(x: number, y: number): boolean {
    return (y == 4) || (y == 2 && (x == 1 || x == 2 || x == 3))
}

input.onButtonPressed(Button.A, function () {
    if (x > 0) x--
})
input.onButtonPressed(Button.B, function () {
    if (x < 4) x++
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (grounded) {
        vy = -2
        grounded = false
    }
})

basic.forever(function () {
    // Gravity
    vy += 1
    y += vy

    // Collision check
    if (y > 4) y = 4
    if (isOnPlatform(x, y)) {
        y = Math.floor(y)
        vy = 0
        grounded = true
    } else {
        grounded = false
    }

    // Draw
    basic.clearScreen()
    led.plot(x, y)
    basic.pause(200)
})
