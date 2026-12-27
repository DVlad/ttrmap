"""UTMB, secțiunea 07: Notre-Dame de la Gorge – La Balme. Ce e la fel la toate e în utmb.py.
Linia comună e chiar drumul din film (podul de lemn, podul roman, casele și pâraiele se potrivesc), deci rămâne cum e."""
from utmb import sectiune
PODURI=[(56,78),(1340,1366),(4035,4051)] # [de la, până la]: între capete drumul merge drept, nu coboară în albie; unde e hăul de sub pod arată relieful fin
def cota(s,y):
    import numpy as np
    for a,b in PODURI:
        i=(s>a)&(s<b);k=np.interp([a,b],s,y);y=np.where(i,np.interp(s,[a,b],k),y)
    return y
if __name__=='__main__':sectiune("07",cota=cota,neted=6,rau=("Le Bon Nant",1354))
