# Pembuat migrasi topik (hanya MENAMBAH). T = [(kelas, semester, tema, topik, CP)]
q=lambda s:"'"+s.replace("'","''")+"'"
def tulis(path,judul,mapel,T,sort0=100):
    o=["-- ============================================================",f"-- {judul}","-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang.","-- Usulan Tera dari CP resmi 046/H/KR/2025, bukan ATP resmi.","-- ============================================================","","do $$","declare v_subj uuid;","begin",
    f"  select id into v_subj from subjects where name = {q(mapel)};",f"  if v_subj is null then raise exception 'Mapel {mapel} tidak ditemukan'; end if;"]
    for i,(k,s,th,tp,cp) in enumerate(T):
        g=f"'Kelas {k}'"
        o.append(f"""  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, {g}, {s}, {q(th)}, {q(tp)}, {q(cp)}, {sort0+i},
         curriculum_group_id('Kurikulum Merdeka', v_subj, {g}, {s}, {q(th)}, {q(tp)})
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = {g} and t.semester = {s} and t.theme = {q(th)} and t.topic = {q(tp)});""")
    o.append("end $$;")
    open(path,'w').write('\n'.join(o)+'\n')
