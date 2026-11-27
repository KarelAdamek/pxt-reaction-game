let actualLight: number = 0;
let referenceLight: number = 0;
let thresholdLight: number = 35;
let start: number;

basic.pause(1000)
for (let i: number = 1; i < 6; i += 1) {
    referenceLight += input.lightLevel()
}
referenceLight /= 5;

basic.forever(function () {
    actualLight = input.lightLevel()
    if (referenceLight < actualLight + thresholdLight) {
        //console.logValue("pressed", 0)
    } else {
        //console.logValue("pressed", 1)
        endGame();
    }
    //basic.pause(100)
})

input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . . . . .
        . # # # .
        . # . # .
        . # # # .
        . . . . .
        `)
    basic.pause(200)
    basic.clearScreen()
    start = control.millis()
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    basic.pause(randint(300, 3000))
    basic.clearScreen()
    start = control.millis()



})


function endGame(): void {

    let duration = control.millis() - start
    basic.showLeds(`
        . . . . .
        . . . . #
        . . . # .
        # . # . .
        . # . . .
        `)
    basic.showNumber(duration)
}