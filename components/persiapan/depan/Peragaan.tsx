/* eslint-disable @next/next/no-img-element -- gambar kecil yang sudah diperkecil sendiri (public/tka) */
const Centang = () => (
  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 10.5l4 4 8-9" />
  </svg>
)

const Atas = ({ judul }: { judul: string }) => (
  <div className="n-atas">
    <div>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6a7282" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m15 6-6 6 6 6" />
      </svg>
      <b>{judul}</b>
    </div>
  </div>
)

const EmpatStatus = () => (
  <div className="n-empat">
    {([[16, 'Belum mulai'], [3, 'Sedang dilatih'], [0, 'Lulus latihan'], [0, 'Sudah kuat']] as const).map(([n, nama]) => (
      <span key={nama} data-kini={nama === 'Sedang dilatih' || undefined}><b>{n}</b>{nama}</span>
    ))}
  </div>
)

/** Topik yang sedang dilatih dengan bar putarannya: hijau benar, merah belum tepat, abu-abu belum dikerjakan. */
const TigaTopik = ({ panah = false }: { panah?: boolean }) => (
  <>
    {([['Kelipatan dan faktor', 3, 0], ['Operasi hitung bilangan cacah', 2, 0], ['Membandingkan dan mengurutkan pecahan', 1, 2]] as const).map(([nama, benar, salah]) => (
      <div key={nama} className="n-putaran">
        <b>{nama}{panah && <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#62748e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 5l5 5-5 5" /></svg>}</b>
        <span><span>Putaran 1</span><span><b>{benar} benar</b> dari {benar + salah} soal</span></span>
        <div>
          <i style={{ flex: benar, background: '#00786f' }} />
          {salah > 0 && <i style={{ flex: salah, background: '#ef6b6b' }} />}
          <i style={{ flex: 10 - benar - salah, background: '#dbe3ec' }} />
        </div>
      </div>
    ))}
  </>
)

/** Peragaan tablet empat langkah. Markup saja; yang menggerakkannya `gerak-peragaan.ts`. Isinya meniru layar anak yang sebenarnya. */
export default function Peragaan() {
  return (
    <div className="a-alur" role="group" aria-label="Empat langkah belajar di SiapTKA">
      <div className="a-alat">
        <div className="a-tablet">
          <div className="f-bungkus">
            <div className="f-dalam">
              <div className="f-tab" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>tka.bimbeltera.com</span>
              </div>
              <div className="f-rel">
                <div className="f-layar" role="img" aria-label="Peragaan layar aplikasi: anak menjawab soal try out, mengirim jawaban, lalu melihat topik yang sudah benar dan yang akan dilatih" data-s="14">
                  <div className="n-hal" data-d="0" data-k="7">
                    <div className="n-gulir" data-y="1:soal">
                      <div className="n-biru">
                        <img loading="lazy" src="/tka/logo-tera.webp" alt="" />
                        <div>
                          <b>BIMBEL TERA</b>
                          <span>Try Out TKA Matematika SD Kelas 6</span>
                        </div>
                      </div>
                      <div className="n-lembar">
                        <div className="n-bar">
                          <b className="n-no">Soal nomor 8</b>
                          <span className="n-waktu"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Sisa waktu <b>51:26</b></span>
                          <span className="n-daftar"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M1 1h5v5H1zM8 1h5v5H8zM1 8h5v5H1zM8 8h5v5H8z" /></svg>Daftar soal<em><span data-d="0" data-k="4" style={{ position: 'absolute', right: '6px' }}>7/30</span><span data-d="4" data-on="">8/30</span></em></span>
                        </div>
                        <div className="n-soal" data-ke="soal">
                          <p>Sebuah film dimulai pukul 15.45 dan berlangsung selama 95 menit. Pukul berapa film itu selesai?</p>
                          <div className="n-radio">
                            <i />
                            <span>17.10</span>
                          </div>
                          <div className="n-radio" data-sasar="jawab">
                            <i />
                            <i className="n-dot" data-d="4" data-on="" />
                            <span>17.20</span>
                          </div>
                          <div className="n-radio">
                            <i />
                            <span>17.30</span>
                          </div>
                          <div className="n-radio">
                            <i />
                            <span>18.20</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="n-kaki n-cbt">
                      <span>‹ Sebelumnya</span>
                      <span className="n-ragu"><i />Ragu-ragu</span>
                      <span className="n-lanjut" data-sasar="lanjut1">Berikutnya ›</span>
                    </div>
                  </div>
                  <div className="n-hal" data-d="7" data-k="13">
                    <div className="n-gulir" data-y="7:soal">
                      <div className="n-biru">
                        <img loading="lazy" src="/tka/logo-tera.webp" alt="" />
                        <div>
                          <b>BIMBEL TERA</b>
                          <span>Try Out TKA Matematika SD Kelas 6</span>
                        </div>
                      </div>
                      <div className="n-lembar">
                        <div className="n-bar">
                          <b className="n-no">Soal nomor 30</b>
                          <span className="n-waktu"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Sisa waktu <b>12:40</b></span>
                          <span className="n-daftar"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M1 1h5v5H1zM8 1h5v5H8zM1 8h5v5H1zM8 8h5v5H8z" /></svg>Daftar soal<em><span>30/30</span></em></span>
                        </div>
                        <div className="n-soal" data-ke="soal">
                          <p>Sebuah kotak berbentuk kubus memiliki panjang rusuk 5 cm. Berapa volume kotak itu?</p>
                          <div className="n-radio">
                            <i />
                            <span>25 cm³</span>
                          </div>
                          <div className="n-radio">
                            <i />
                            <span>75 cm³</span>
                          </div>
                          <div className="n-radio">
                            <i />
                            <i className="n-dot" data-d="7" data-on="" />
                            <span>125 cm³</span>
                          </div>
                          <div className="n-radio">
                            <i />
                            <span>150 cm³</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="n-kaki n-cbt">
                      <span>‹ Sebelumnya</span>
                      <span className="n-ragu"><i />Ragu-ragu</span>
                      <span className="n-selesai" data-sasar="selesai">Selesai</span>
                    </div>
                  </div>
                  <div className="n-hal n-gelap" data-d="10" data-k="13">
                    <div className="n-dialog">
                      <b className="n-j18">Kirim jawaban sekarang?</b>
                      <p>Periksa kembali sebelum mengirim. Setelah dikirim, jawaban tidak bisa diubah.</p>
                      <div className="n-tiga">
                        <span style={{ background: '#f0fdf4', borderColor: '#b9f8cf', color: '#016630' }}><b>30</b>Sudah dijawab</span>
                        <span style={{ background: '#fefce8', borderColor: '#fff085', color: '#894b00' }}><b>0</b>Ragu-ragu</span>
                        <span style={{ background: '#fef2f2', borderColor: '#ffc9c9', color: '#9f0712' }}><b>0</b>Belum dijawab</span>
                      </div>
                      <div className="n-tombol n-hijau" data-sasar="kirim">Ya, kirim jawaban</div>
                    </div>
                  </div>
                  <div className="n-hal" data-d="13" data-on="">
                    <div className="n-gulir" data-y="14:latihan">
                      <Atas judul="SiapTKA" />
                      <div className="n-isi">
                        <div className="n-kepala">
                          <img loading="lazy" src="/tka/memo.webp" alt="" style={{ width: '56px', height: '56px' }} />
                          <div>
                            <b className="n-j20">Latihan harian menuju TKA</b>
                            <p>Khusus Matematika SD, sekitar 15 menit sehari, disusun dari hasil try out-mu.</p>
                          </div>
                        </div>
                        <div className="n-kartu">
                          <div className="n-kepala" style={{ marginBottom: '12px' }}>
                            <img loading="lazy" src="/tka/star.webp" alt="" style={{ width: '36px', height: '36px' }} />
                            <b>5 topik sudah benar di try out</b>
                          </div>
                          <ul className="n-cek">
                            <li>Menghitung lama waktu</li>
                            <li>Pecahan sebagai bagian dari benda utuh</li>
                            <li>Menghitung besar sudut</li>
                          </ul>
                          <p className="n-lain">dan 2 topik lain</p>
                        </div>
                        <div className="n-kartu" data-ke="latihan">
                          <b>Yang akan kita latih bersama</b>
                          <ul className="n-titik">
                            <li>Kelipatan dan faktor</li>
                            <li>Membandingkan dan mengurutkan pecahan</li>
                            <li>Operasi hitung bilangan cacah</li>
                          </ul>
                          <p>Tiap topik hanya diuji beberapa soal, jadi ini gambaran awal.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="f-sentuh" />
                </div>
                <div className="f-layar" role="img" aria-label="Peragaan layar aplikasi: beranda latihan dibuka, lalu halaman Detail Progres menampilkan topik yang dilatih dan langkah menuju TKA" data-s="7">
                  <div className="n-hal" data-d="0" data-k="5">
                    <div className="n-gulir" data-y="2:kemajuan">
                      <Atas judul="SiapTKA" />
                      <div className="n-isi">
                        <p className="n-hitung">
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="9.5" stroke="#fdb913" />
                            <path d="M12 7v5.3l3.3 2" stroke="#0f2344" />
                          </svg>
                          <span><b>97 hari lagi</b> menuju TKA</span>
                        </p>
                        <div className="n-kepala">
                          <img loading="lazy" src="/tka/memo.webp" alt="" style={{ width: '52px', height: '52px' }} />
                          <div>
                            <b className="n-j20">Siap latihan hari ini?</b>
                            <p>Soalnya dipilih dari topik yang perlu kamu latih.</p>
                          </div>
                        </div>
                        <div className="n-kartu n-birumuda" data-ke="hariini">
                          <b className="n-j24">Latihan hari ini</b>
                          <b>8 soal, sekitar 15 menit</b>
                          <ul className="n-titik">
                            <li>Kelipatan dan faktor</li>
                            <li>Membandingkan dan mengurutkan pecahan</li>
                            <li>Operasi hitung bilangan cacah</li>
                          </ul>
                          <div className="n-tombol n-putih">Mulai Latihan</div>
                        </div>
                        <div className="n-kartu" data-ke="kemajuan">
                          <b className="n-judul">Progres topik</b>
                          <EmpatStatus />
                          <div className="n-tombol n-tepi" data-sasar="perjalanan">Lihat Detail Progres</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="n-hal" data-d="5" data-on="">
                    <div className="n-gulir" data-y="6:latih|7:langkah">
                      <Atas judul="Detail Progres" />
                      <div className="n-isi">
                        <div className="n-kartu">
                          <b className="n-antara"><span>Total hari latihan</span><span>1 hari</span></b>
                        </div>
                        <div className="n-kartu">
                          <b className="n-judul"><span>Nilai try out</span><small>dari 100</small></b>
                          <svg aria-hidden="true" viewBox="0 12 310 144" style={{ display: 'block', width: '100%', height: 'auto', marginTop: '12px' }}>
                            <line x1="0" y1="150" x2="310" y2="150" stroke="#cbd5e1" strokeWidth="1.5" />
                            {([[78.5, 'Memadai 55'], [59, 'Baik 70'], [39.5, 'Istimewa 85']] as const).map(([y, nama]) => (
                              <g key={nama}>
                                <line x1="0" y1={y} x2="310" y2={y} stroke="#cbd5e1" strokeDasharray="4 4" />
                                <text x="0" y={y - 5} fill="#45556c" fontSize="12">{nama}</text>
                              </g>
                            ))}
                            <circle cx="81.7" cy="86.3" r="7" fill="#0060f0" stroke="#fff" strokeWidth="2" />
                            <text x="81.7" y="116.3" textAnchor="middle" fill="#0048b8" fontSize="24" fontWeight="800">49</text>
                          </svg>
                          <div className="n-to" style={{ paddingLeft: '11.6%' }}><b>Try Out 1</b><span>Try Out 2</span><span>Try Out 3</span></div>
                          <p style={{ paddingTop: '12px', borderTop: '1px solid #e2e8f0', fontWeight: '700' }}>6 poin lagi menuju Memadai</p>
                        </div>
                        <div className="n-kartu" data-ke="latih">
                          <b className="n-judul">Progres topik</b>
                          <EmpatStatus />
                          <span className="n-pisah">Topik yang sedang dilatih</span>
                          <TigaTopik panah />
                          <p>1 putaran = 10 soal. Target lulus: 8 soal benar.</p>
                        </div>
                        <div className="n-kartu" data-ke="langkah">
                          <b>Langkah menuju TKA, 5 Apr</b>
                          <div style={{ marginTop: '12px' }}>
                            <div className="n-tahap">
                              <div>
                                <i className="n-kini">1</i>
                                <u />
                              </div>
                              <div>
                                <b>Menguatkan dasar<em> · kamu di sini</em></b>
                                <span>28 Des – 10 Jan</span>
                                <p>Kita mulai dari dasar yang dipakai di banyak soal.</p>
                              </div>
                            </div>
                            <div className="n-tahap">
                              <div>
                                <i>2</i>
                                <u />
                              </div>
                              <div>
                                <b>Membuka topik lanjutan</b>
                                <span>11 Jan – 24 Jan</span>
                                <em>Try Out 2, sekitar 24 Jan</em>
                              </div>
                            </div>
                            <div className="n-tahap">
                              <div>
                                <i>3</i>
                                <u />
                              </div>
                              <div>
                                <b>Latihan soal format TKA</b>
                                <span>25 Jan – 24 Mar</span>
                                <em>Try Out 3, sekitar 20 Mar</em>
                              </div>
                            </div>
                            <div className="n-tahap">
                              <div>
                                <i>4</i>
                              </div>
                              <div>
                                <b>Tenang menuju TKA</b>
                                <span>25 Mar – 4 Apr</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="f-sentuh" />
                </div>
                <div className="f-layar" role="img" aria-label="Peragaan layar aplikasi: satu soal latihan dijawab, diperiksa, dibahas, lalu muncul hasil latihan tiap topik" data-s="8">
                  <div className="n-hal" data-d="0" data-k="11" data-on="">
                    <div className="n-gulir" data-y="1:tanya|8:bahas">
                      <Atas judul="Latihan hari ini" />
                      <div className="n-isi">
                        <b style={{ display: 'block', lineHeight: '24px' }}>No. 3 Kelipatan dan faktor</b>
                        <div className="n-kotak">
                          <i className="n-ya"><Centang /></i>
                          <i className="n-ya"><Centang /></i>
                          <i className="n-kini"><i className="n-ya" data-d="7" data-on=""><Centang /></i></i>
                          <i /><i /><i /><i /><i />
                        </div>
                        <div className="n-kartu">
                          <p className="n-tanya" data-ke="tanya" style={{ marginTop: '0' }}>Manakah dari bilangan berikut yang merupakan kelipatan 5?</p>
                          <div className="n-radio"><i /><span>22</span></div>
                          <div className="n-radio" data-sasar="opsi">
                            <i />
                            <i className="n-dot" data-d="4" data-on="" />
                            <span>20</span>
                            <b data-d="7" data-on="" style={{ color: '#016630', fontSize: '14px' }}>✓ Jawaban benar</b>
                          </div>
                          <div className="n-radio"><i /><span>13</span></div>
                          <div className="n-radio"><i /><span>17</span></div>
                        </div>
                        <div data-ke="bahas" data-d="7" data-on="">
                          <div className="n-kartu">
                            <b>Pembahasan</b>
                            <p className="n-tanya">Kelipatan 5 adalah hasil perkalian 5 dengan bilangan bulat. Karena 5&nbsp;×&nbsp;4&nbsp;=&nbsp;20, maka 20 adalah kelipatan 5.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="n-kaki" data-d="0" data-k="7">
                      <div className="n-tombol" data-sasar="periksa">Periksa</div>
                    </div>
                    <div className="n-kaki n-betul" data-d="7" data-on="">
                      <div className="n-antara">
                        <b className="n-j18"><i>✓</i>Benar!</b>
                        <u>Pembahasan</u>
                      </div>
                      <div className="n-tombol" data-sasar="lanjut">Lanjut</div>
                    </div>
                  </div>
                  <div className="n-hal" data-d="11">
                    <div className="n-gulir" data-y="12:topik">
                      <Atas judul="Latihan hari ini" />
                      <div className="n-isi">
                        <div className="n-kartu n-tengah">
                          <img loading="lazy" src="/tka/star.webp" alt="" style={{ width: '80px', height: '80px' }} />
                          <b className="n-j24">Hebat, latihanmu selesai!</b>
                          <p>Sebagian besar jawabanmu tepat.</p>
                          <b className="n-j20">6 dari 8 soal benar</b>
                        </div>
                        <div className="n-kartu" data-ke="topik">
                          <b className="n-judul">Latihanmu tadi</b>
                          <TigaTopik />
                          <p>1 putaran = 10 soal. Target lulus: 8 soal benar.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="f-sentuh" />
                </div>
                <div className="f-layar" role="img" aria-label="Peragaan layar aplikasi: anak membuka Try Out 2, lalu melihat nilainya naik dan topik yang perlu dilatih" data-s="4">
                  <div className="n-hal" data-d="0" data-k="4">
                    <div className="n-gulir" data-y="1:tes">
                      <Atas judul="SiapTKA" />
                      <div className="n-isi">
                        <div className="n-kepala">
                          <img loading="lazy" src="/tka/star.webp" alt="" style={{ width: '52px', height: '52px' }} />
                          <div>
                            <b className="n-j20">Saatnya melihat kemajuanmu</b>
                            <p>Hari ini cukup Try Out 2, tanpa latihan lain.</p>
                          </div>
                        </div>
                        <div className="n-kartu" data-ke="tes">
                          <b className="n-abu">Try Out 2</b>
                          <b className="n-j18" style={{ display: 'block', marginTop: '6px' }}>Yuk, kerjakan soal baru untuk melihat kemajuanmu</b>
                          <p>Ada 30 soal yang belum pernah kamu lihat. Tidak ada lulus atau gagal.</p>
                          <div style={{ marginTop: '12px' }}>
                            <div className="n-tombol" data-sasar="tes">Kerjakan Try Out 2</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="n-hal" data-d="4" data-on="">
                    <div className="n-gulir" data-y="5:latihan">
                      <Atas judul="SiapTKA" />
                      <div className="n-isi">
                        <div className="n-kartu">
                          <div style={{ textAlign: 'center' }}>
                            <b className="n-abu">Nilai Try Out 2</b>
                            <b style={{ display: 'block', color: '#0048b8', fontSize: '52px', lineHeight: '56px' }}>57</b>
                            <span style={{ color: '#45556c', fontSize: '14px' }}>dari 100</span>
                            <b className="n-j18" style={{ display: 'block', marginTop: '8px', color: '#016630' }}>Naik 8 poin dari Try Out 1</b>
                          </div>
                          <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid #d1d5dc' }}>
                            <b>Sudah benar di try out</b>
                            <ul className="n-cek" style={{ marginTop: '8px' }}>
                              <li>Operasi hitung bilangan cacah</li>
                              <li>Pecahan sebagai bagian dari benda utuh</li>
                              <li>Menghitung besar sudut</li>
                            </ul>
                            <p className="n-lain">dan 2 topik lain</p>
                          </div>
                        </div>
                        <div className="n-kartu" data-ke="latihan">
                          <b>Perlu dilatih</b>
                          <ul className="n-titik" style={{ marginTop: '8px' }}>
                            <li>Satuan panjang, volume, dan berat</li>
                            <li>Bilangan prima, KPK, dan FPB</li>
                            <li>Membandingkan dan mengurutkan pecahan</li>
                          </ul>
                          <p style={{ marginTop: '4px', paddingLeft: '18px', fontWeight: '700' }}>dan 7 topik lain</p>
                          <p>Latihanmu berikutnya kita arahkan ke topik yang perlu dilatih.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="f-sentuh" />
                </div>
              </div>
            </div>
            <button type="button" className="f-jeda" aria-label="Jeda peragaan">
              <span>
                <svg aria-hidden="true" width="9" height="9" viewBox="0 0 12 12" fill="currentColor">
                  <path className="f-henti" d="M2 1h3v10H2zM7 1h3v10H7z" />
                  <path className="f-putar" d="M3 1l8 5-8 5z" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
      <div className="a-atur">
        <button type="button" className="a-panah" aria-label="Langkah sebelumnya">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12.5 4l-6 6 6 6" />
          </svg>
        </button>
        <div className="a-baris">
          <button type="button" className="a-titik" aria-label="Langkah 1: Mulai dari try out" data-aktif="">
            <span className="a-no">1</span>
            <span className="a-garis">
              <i />
            </span>
          </button>
          <button type="button" className="a-titik" aria-label="Langkah 2: Dapat rencana belajar">
            <span className="a-no">2</span>
            <span className="a-garis">
              <i />
            </span>
          </button>
          <button type="button" className="a-titik" aria-label="Langkah 3: Latihan 15 menit sehari">
            <span className="a-no">3</span>
            <span className="a-garis">
              <i />
            </span>
          </button>
          <button type="button" className="a-titik" aria-label="Langkah 4: Lihat kemajuannya">
            <span className="a-no">4</span>
            <span className="a-garis">
              <i />
            </span>
          </button>
        </div>
        <button type="button" className="a-panah" aria-label="Langkah berikutnya">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7.5 4l6 6-6 6" />
          </svg>
        </button>
      </div>
      <div className="a-kata">
        <div data-aktif="">
          <h3><span className="a-no" aria-hidden="true">1</span>Mulai dari try out</h3>
          <div className="a-buka">
            <div>
              <p>Hasilnya menunjukkan topik yang perlu dilatih.</p>
            </div>
          </div>
          <span className="a-garis a-laju" aria-hidden="true">
            <i />
          </span>
          <button type="button" className="a-pilih" aria-label="Tampilkan langkah 1: Mulai dari try out" />
        </div>
        <div>
          <h3><span className="a-no" aria-hidden="true">2</span>Dapat rencana belajar</h3>
          <div className="a-buka">
            <div>
              <p>Anak tahu harus belajar apa setiap hari.</p>
            </div>
          </div>
          <span className="a-garis a-laju" aria-hidden="true">
            <i />
          </span>
          <button type="button" className="a-pilih" aria-label="Tampilkan langkah 2: Dapat rencana belajar" />
        </div>
        <div>
          <h3><span className="a-no" aria-hidden="true">3</span>Latihan 15 menit sehari</h3>
          <div className="a-buka">
            <div>
              <p>8 soal, lengkap dengan pembahasan.</p>
            </div>
          </div>
          <span className="a-garis a-laju" aria-hidden="true">
            <i />
          </span>
          <button type="button" className="a-pilih" aria-label="Tampilkan langkah 3: Latihan 15 menit sehari" />
        </div>
        <div>
          <h3><span className="a-no" aria-hidden="true">4</span>Lihat kemajuannya</h3>
          <div className="a-buka">
            <div>
              <p>Bandingkan hasil Try Out 1, 2, dan 3.</p>
            </div>
          </div>
          <span className="a-garis a-laju" aria-hidden="true">
            <i />
          </span>
          <button type="button" className="a-pilih" aria-label="Tampilkan langkah 4: Lihat kemajuannya" />
        </div>
      </div>
    </div>
  )
}
