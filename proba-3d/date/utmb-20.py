"""UTMB, secțiunea 20: Grand Col Ferret – La Peule. Ce e la fel la toate e în utmb.py.
Linia comună e bună peste tot (altitudinea de pe film se potrivește la ±3 m). Poza din satelit e din august, cu iarba uscată; filmul e din iulie, cu verde crud: aici iarba cafenie din poză se înverzește, iar piatra rămâne cum e."""
import utmb
ORIGINE=utmb.mijlocul('20');SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
import comun as c
np=c.np;_scrie,_sat=c.scrie,c.sat
def verde(*a):
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    q=np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1);return q.clip(0,255).astype('u1')
def scrie(nume,**k):
    c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("20")
