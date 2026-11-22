enum GamepadButton {
    //% block="A"
    A = 5,
    //% block="B"
    B = 11,   
     //% block="AB"
    AB = 11,
    //% block="C"
    C = 0,
    //% block="D"
    D = 2,
    //% block="CD"
    CD = 0,
}

//% color=#FF8000 icon="\uf11b" block="Gamepad"
namespace gamepad {
    let initialized = false

    function initPins() {
        if (initialized) return
        initialized = true
        pins.setPull(DigitalPin.P0, PinPullMode.PullUp)
        pins.setPull(DigitalPin.P2, PinPullMode.PullUp)      
        pins.setPull(DigitalPin.P5, PinPullMode.PullUp)
        pins.setPull(DigitalPin.P11, PinPullMode.PullUp)
    }

    function getDigitalPin(btn: GamepadButton): DigitalPin {
        switch (btn) {
            case GamepadButton.A: return DigitalPin.P5
            case GamepadButton.B: return DigitalPin.P11
            case GamepadButton.C: return DigitalPin.P0
            case GamepadButton.D: return DigitalPin.P2  
            case GamepadButton.AB: return DigitalPin.P5 & DigitalPin.P11
            case GamepadButton.CD: return DigitalPin.P0 & DigitalPin.P2
        }
    }

    /**
     * Runs code when a gamepad button is pressed (connected to GND)
     */
    //% blockId=gamepad_on_pressed
    //% block="on gamepad %btn pressed"
    export function onButtonPressed(btn: GamepadButton, handler: () => void) {
        initPins()
        const pin = getDigitalPin(btn)
        pins.onPulsed(pin, PulseValue.Low, handler)
        basic.pause(100)
    }

    /**
     * Checks if a gamepad button is currently being held down
     */
    //% blockId=gamepad_is_pressed
    //% block="gamepad %btn is pressed"
    export function isButtonPressed(btn: GamepadButton): boolean {
        initPins()
        return pins.digitalReadPin(getDigitalPin(btn)) == 0
        basic.pause(100)
    }
}
