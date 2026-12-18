import time
import machine

led = machine.Pin(2, machine.Pin.OUT)
period_us = 10000
cycles = 2
asc = list(range(1, 100))
desc = list(range(98, 1, -1))
levels = asc + desc

try:
    while True:
        for high in levels:
            t = (high * period_us) // 100
            for _ in range(cycles):
                led.on()
                time.sleep_us(t)
                led.off()
                time.sleep_us(period_us - t)
finally:
    led.off()
    print("LED turned off")
