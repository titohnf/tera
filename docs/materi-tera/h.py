def mk(mapel):
    def S(k,sem,topik,tujuan,konsep,rang,cek):
        return dict(topik=topik,kelas='Kelas '+str(k),semester=sem,tujuan=tujuan,konsep=[(j,'<p>'+t+'</p>') for j,t in konsep],contoh=[],rangkuman=rang,cek=cek)
    return S
