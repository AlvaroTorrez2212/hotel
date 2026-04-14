import math

class Punto2D:
    def __init__(self, x: float, y: float):
        """Constructor para inicializar las coordenadas X e Y."""
        self.x = x
        self.y = y

    def reiniciar(self):
        """Asigna el valor de 0.0 a ambos atributos."""
        self.x = 0.0
        self.y = 0.0

    def distanciaAlOrigen(self) -> float:
        """Retorna la distancia euclidiana aplicando la raíz cuadrada."""
        return math.sqrt(self.x**2 + self.y**2)

    def estaEnMismoCuadrante(self, x2: float, y2: float) -> bool:
        """Determina si el nuevo punto (x2, y2) está en el mismo cuadrante que (x, y)."""
        mismo_signo_x = (self.x >= 0 and x2 >= 0) or (self.x < 0 and x2 < 0)
        mismo_signo_y = (self.y >= 0 and y2 >= 0) or (self.y < 0 and y2 < 0)
        
        return mismo_signo_x and mismo_signo_y

