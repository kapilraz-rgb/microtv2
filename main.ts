
gamepad.onButtonPressed(GamepadButton.B, function() {
   music.play(music.stringPlayable("CCD#DDE", 120), music.PlaybackMode.UntilDone) 
basic.showLeds(`
. . . . .
. . . . .
. . # . .
. . . . .
. . . . .
`)
})