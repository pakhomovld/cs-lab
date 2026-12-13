import machine, time

led = machine.Pin(2, machine.Pin.OUT)

for i in range(10):
  led.toggle()
  time.sleep(1)