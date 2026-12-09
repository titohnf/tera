import sys;sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis_multi
M={
(1,1):"Numbers to 20; Counting and comparing; Addition and subtraction within 10; 2D shapes; Length and comparing",
(1,2):"Numbers to 100; Addition and subtraction within 20; Money and time; 3D shapes; Sorting and pictograms",
(2,1):"Place value to 100; Addition and subtraction; Multiplication and division (2, 5, 10); Fractions: halves and quarters; Time and measurement",
(2,2):"Numbers to 1000; Multiplication tables; Shapes and symmetry; Money and length; Data and tally charts",
(3,1):"Place value to 1000; Addition and subtraction; Multiplication and division; Fractions; Angles and lines",
(3,2):"Numbers to 10 000; Fractions and decimals; Perimeter and area; Time and calendars; Data and graphs",
(4,2):"Fractions and decimals; Multiplication and division of larger numbers; Area and perimeter; Angles and shapes; Data and graphs; Probability",
(5,1):"Place value and decimals; Fractions, decimals and percentages; Multiplication and division; Angles and 2D shapes; Averages and data",
(5,2):"Fractions operations; Negative numbers and sequences; Area, volume and capacity; Transformations and coordinates; Probability and line graphs",
(6,1):"Large numbers and rounding; Fractions, decimals and percentages; Ratio and proportion; Algebra and sequences; Angles in shapes",
(6,2):"Four operations with decimals; Area, volume and nets; Coordinates and transformations; Statistics: mean and pie charts; Probability and review for Checkpoint",
}
S={
(1,1):"Plants and animals; Our five senses; Materials around us; Light and dark",
(1,2):"Living things and their habitats; Weather and seasons; Pushes and pulls; Sound around us",
(2,1):"Parts of plants; Animals and their young; Properties of materials; Forces and movement",
(2,2):"Food chains and habitats; Water and weather; Light and shadows; Electricity in everyday life",
(3,1):"Plant growth and life cycles; Rocks and soils; Forces and magnets; Light and reflection",
(3,2):"Animals and their diets; Healthy bodies; Sound and vibration; Earth and the Sun",
(4,2):"Living things and their environment; States of matter; Electrical circuits; Sound; Earth and space",
(5,1):"Life cycles; Humans: growth and health; Properties of materials; Changing materials",
(5,2):"Forces and gravity; Earth, Sun and Moon; Ecosystems; Electricity and circuits",
(6,1):"Plant reproduction; Human body systems; Materials and separation; Chemical changes",
(6,2):"Forces and simple machines; Light and the eye; Habitats and adaptation; Review for Checkpoint",
}
def rows(d,sub):
    r=[]
    for (k,s),txt in sorted(d.items()):
        for t in [x.strip() for x in txt.split(';')]:
            r.append((k,s,f'Stage {k} - Semester {s}',t,f'Memahami dan menerapkan topik "{t}" pada {sub} Cambridge Primary (Kelas {k}); usulan Tera, perlu dicocokkan dengan buku yang dipakai.'))
    return r
p='supabase/migrations/254_topik_cambridge_math_science.sql'
tulis_multi(p,'Cambridge Math dan Science kelas 1-6 (usulan Tera), 9 Des 2026',{'Math':rows(M,'Mathematics'),'Science':rows(S,'Science')},sort0=700)
b=open(p).read().replace("'Kurikulum Merdeka'","'Kurikulum Cambridge'").replace('CP resmi 046/H/KR/2025, bukan ATP resmi','kerangka Cambridge Primary, bukan dokumen resmi')
open(p,'w').write(b)
print(len(rows(M,'x')),len(rows(S,'x')))
