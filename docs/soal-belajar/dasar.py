import random, json
from fractions import Fraction
def rng(seed): return random.Random(seed)
def Q(r, prompt, ans, wrong, why=''):
    ws=[]
    for w in wrong:
        w=str(w)
        if w!=str(ans) and w not in ws: ws.append(w)
    assert len(ws)>=3,(prompt,ans,wrong)
    o=[str(ans)]+ws[:3]; r.shuffle(o)
    return {'prompt':prompt,'choices':o,'answer':str(ans),'why':why}
def frac(f): return f"{f.numerator}/{f.denominator}" if f.denominator!=1 else str(f.numerator)
def near(r,v,k=3,lo=1,span=10):
    s=set()
    while len(s)<k:
        d=r.randint(1,span)*r.choice([-1,1]); 
        if v+d!=v and v+d>=lo-100000: s.add(v+d)
    return sorted(s)
OUT={}
