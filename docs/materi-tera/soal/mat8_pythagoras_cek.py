# Pemeriksa kode untuk kartu materi Matematika 8 Penerapan Pythagoras: tiap angka kartu dihitung ulang.
from math import hypot, sqrt, isclose
def miring(a,b): return hypot(a,b)
def sisi(c,a): return sqrt(c*c-a*a)
cek = {
 'kartu2 6,8->10': miring(6,8)==10,
 'kartu3 contoh 12,16->20': miring(12,16)==20, 'kartu3 coba 5,12->13': miring(5,12)==13,
 'kartu4 contoh 10,6->8': sisi(10,6)==8, 'kartu4 coba 17,8->15': sisi(17,8)==15,
 'kartu5 coba 9,12->15': miring(9,12)==15,
 'kartu6 coba 15,20->25': miring(15,20)==25 and 15==3*5 and 20==4*5,
 'kartu6 tripel': all(a*a+b*b==c*c for a,b,c in [(3,4,5),(5,12,13),(8,15,17),(7,24,25),(6,8,10),(9,12,15),(12,16,20),(15,20,25),(10,24,26),(16,30,34),(14,48,50)]),
 'kartu7 A,B': (3-(-5))==8 and (-4-3)**2==49 and isclose(hypot(8,7),sqrt(113)),
 'kartu7 coba (1,2)-(4,6)': hypot(3,4)==5,
 'kartu8 contoh 9,12->15, 30 km/jam -> 30 menit': miring(9,12)==15 and 15/30*60==30,
 'kartu8 coba 6,8, 40 km/jam -> 15 menit': miring(6,8)==10 and 10/40*60==15 and isclose(14/40*60,21),
 'kartu9 contoh tangga 25': sisi(25,7)==24 and sisi(25,15)==20 and 24-20==4,
 'kartu9 coba tangga 13': sisi(13,5)==12 and sisi(13,12)==5 and 12-5==7,
 'kartu10 13,5 -> 12': sisi(13,5)==12 and 9*9+12*12==15*15,
 'kartu11 coba 9,12 -> 15': miring(9,12)==15,
 'kartu kebalikan: 7,9,12 bukan; 7,24,25 siku; lainnya bukan': 7**2+9**2==130 and 12**2==144 and 7**2+24**2==25**2 and 6**2+8**2!=11**2 and 5**2+6**2!=9**2 and 9**2+12**2!=16**2,
 'kartu7 satuan 120 cm = 1,2 m': 120/100==1.2,
}
if __name__=='__main__':
    gagal=[k for k,v in cek.items() if not v]
    print('LULUS' if not gagal else 'GAGAL: '+str(gagal), len(cek),'pemeriksaan')
