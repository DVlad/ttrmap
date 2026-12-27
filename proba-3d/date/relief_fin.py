"""relief_fin.py <dosar de lucru> <lon0> <lat0> <lon1> <lat1>: relieful de 3 m pe punct (fără copaci și case) pentru dreptunghiul dat, în fin.npz, pe care comun.py îl folosește singur dacă îl găsește.
De la Mapterhorn (tiles.mapterhorn.com), care adună relieful institutelor: IGN în Franța, regiunile din Italia, swisstopo. De numit la surse."""
import io,math,sys,urllib.request,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
Z=14;N=2**Z;merc=lambda lon,lat:((lon+180)/360*N,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*N)
def placa(q):
    for k in range(4):
        try:
            r=urllib.request.Request(f'https://tiles.mapterhorn.com/{Z}/{q[0]}/{q[1]}.webp',headers={'User-Agent':'Mozilla/5.0'});a=np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(r,timeout=40).read())).convert('RGB')).astype('f4');return a[...,0]*256+a[...,1]+a[...,2]/256-32768
        except Exception as e:
            if k==3:raise
if __name__=='__main__':
    a0,b0,a1,b1=map(float,sys.argv[2:6]);x0,y0=map(int,merc(a0,b1));x1,y1=map(int,merc(a1,b0));q=[(x,y) for y in range(y0,y1+1) for x in range(x0,x1+1)]
    with ThreadPoolExecutor(6) as e:t=list(e.map(placa,q))
    n=t[0].shape[0];w=x1-x0+1;a=np.vstack([np.hstack(t[k:k+w]) for k in range(0,len(t),w)]);np.savez(sys.argv[1]+'/fin.npz',a=a,x=x0,y=y0,n=n,N=N);print('relief fin',a.shape,a.min(),a.max())
