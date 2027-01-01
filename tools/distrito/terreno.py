"""Metros, Z para cima. Retângulos xmin, ymin, xmax, ymax."""
from math import hypot,sin,cos
from random import Random

def terreno(x,y,plano,transicao=15,amplitude=3,seed=7):
    a,b,c,d=plano
    if transicao<=0 or a>c or b>d: raise ValueError('Limites ou transição inválidos')
    t=min(1,hypot(max(a-x,0,x-c),max(b-y,0,y-d))/transicao)
    u=x+.15*y+seed
    v=y+3*sin(.13*x+seed)
    return amplitude*t*t*(3-2*t)*(.46+.29*sin(.18*u+.13*v)+.22*cos(.25*v)+.08*sin(.46*u-.31*v))

def distribuir(limites,livres,n,raio,seed=7):
    """Amostre até n centros. Reserve raio em torno de áreas livres e das bordas."""
    a,b,c,d=limites
    if raio<=0 or min(c-a,d-b)<2*raio or n<0: raise ValueError('Área, raio ou contagem inválidos')
    rng=Random(seed)
    pontos=[]
    for _ in range(60*n):
        x,y=rng.uniform(a+raio,c-raio),rng.uniform(b+raio,d-raio)
        if any(l-raio<=x<=r+raio and s-raio<=y<=t+raio for l,s,r,t in livres):continue
        if all(hypot(x-u,y-v)>=2*raio for u,v in pontos):
            pontos.append((x,y))
            if len(pontos)==n:break
    return pontos
