import re,sys,subprocess,os
from PIL import Image
for f in sys.argv[1:]:
    s=open(f+'.svg').read(); W,H=map(float,re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"',s).groups())
    S=1600; subprocess.run(['qlmanage','-t','-s',str(S),'-o','.',f+'.svg'],capture_output=True)
    im=Image.open(f+'.svg.png').convert('RGB'); sc=S/max(W,H)
    im.crop((0,0,round(W*sc),round(H*sc))).save(f+'.png'); os.remove(f+'.svg.png')
    print(f,round(W*sc),round(H*sc))
