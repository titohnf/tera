/* eslint-disable @next/next/no-img-element -- gambar kecil yang sudah diperkecil sendiri (public/tka) */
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
                <div className="f-layar" role="img" aria-label="Peragaan layar aplikasi: anak menjawab soal try out, mengirim jawaban, lalu melihat topik yang sudah dikuasai dan yang akan dikuatkan" data-s="14">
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
                    <div className="n-gulir" data-y="14:kuatkan">
                      <div className="n-atas">
                        <div>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6a7282" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 6-6 6 6 6" />
                          </svg>
                          <b>SiapTKA</b>
                        </div>
                      </div>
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
                            <b>5 topik sudah kamu kuasai</b>
                          </div>
                          <ul className="n-cek">
                            <li>Menghitung lama waktu</li>
                            <li>Pecahan sebagai bagian dari benda utuh</li>
                            <li>Luas permukaan dan volume kubus atau balok</li>
                          </ul>
                          <p className="n-lain">dan 2 topik lain</p>
                        </div>
                        <div className="n-kartu" data-ke="kuatkan">
                          <b>Yang akan kita kuatkan bersama</b>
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
                <div className="f-layar" role="img" aria-label="Peragaan layar aplikasi: beranda latihan dibuka, lalu halaman perjalanan menampilkan topik yang dilatih dan langkah menuju TKA" data-s="7">
                  <div className="n-hal" data-d="0" data-k="5">
                    <div className="n-gulir" data-y="2:kemajuan">
                      <div className="n-atas">
                        <div>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6a7282" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 6-6 6 6 6" />
                          </svg>
                          <b>SiapTKA</b>
                        </div>
                      </div>
                      <div className="n-isi">
                        <div className="n-antara">
                          <b>97 hari lagi menuju TKA</b>
                          <span>5 Apr</span>
                        </div>
                        <div className="n-garis">
                          <i style={{ width: '2%', minWidth: '5px' }} />
                        </div>
                        <div className="n-kepala">
                          <img loading="lazy" src="/tka/memo.webp" alt="" style={{ width: '52px', height: '52px' }} />
                          <div>
                            <b className="n-j20">Siap latihan hari ini?</b>
                            <p>Soalnya dipilih dari topik yang paling perlu kamu kuatkan.</p>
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
                          <div className="n-tombol n-putih">Mulai latihan</div>
                        </div>
                        <div className="n-kartu" data-ke="kemajuan">
                          <b>Kemajuanmu</b>
                          <div className="n-dua">
                            <span><b>5</b>soal dijawab benar</span>
                            <span><b>5</b>dari 19 topik sudah kuat</span>
                          </div>
                          <div className="n-tombol n-tepi" data-sasar="perjalanan">Lihat perjalananmu</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="n-hal" data-d="5" data-on="">
                    <div className="n-gulir" data-y="6:latih|7:langkah">
                      <div className="n-atas">
                        <div>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6a7282" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 6-6 6 6 6" />
                          </svg>
                          <b>Perjalananmu</b>
                        </div>
                      </div>
                      <div className="n-isi">
                        <div className="n-kartu">
                          <b className="n-abu">Nilai Try Out 1</b>
                          <div className="n-nilai">
                            <b>49<small> dari 100</small></b>
                            <span>6 poin lagi menuju Memadai</span>
                          </div>
                          <div className="n-garis" style={{ margin: '12px 0' }}>
                            <i style={{ width: '49%', background: '#0060f0' }} />
                          </div>
                          <p>Angka ini berubah sesudah Try Out 2. Kemajuan harianmu ada di bawah.</p>
                        </div>
                        <div className="n-kartu" data-ke="latih">
                          <b>Sedang kamu latih</b>
                          <div className="n-topik">
                            <b>Kelipatan dan faktor</b>
                            <div>
                              <span className="n-lima">
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i className="n-tdk" />
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i />
                                <i />
                              </span>
                              <span>2 dari 3 soal pertama benar</span>
                            </div>
                          </div>
                          <div className="n-topik">
                            <b>Membandingkan dan mengurutkan pecahan</b>
                            <div>
                              <span className="n-lima">
                                <i className="n-tdk" />
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i />
                                <i />
                                <i />
                              </span>
                              <span>1 dari 2 soal pertama benar</span>
                            </div>
                          </div>
                          <div className="n-topik">
                            <b>Operasi hitung bilangan cacah</b>
                            <div>
                              <span className="n-lima">
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i />
                                <i />
                                <i />
                              </span>
                              <span>2 dari 2 soal pertama benar</span>
                            </div>
                          </div>
                          <p>Topik menjadi kuat saat 4 dari 5 soal terakhirnya benar.</p>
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
                                <em>Try Out 2, 24 Jan</em>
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
                <div className="f-layar" role="img" aria-label="Peragaan layar aplikasi: satu soal latihan dijawab, diperiksa, dibahas, lalu muncul hasil latihan dan kemajuan tiap topik" data-s="8">
                  <div className="n-hal" data-d="0" data-k="11" data-on="">
                    <div className="n-gulir" data-y="1:tanya|8:bahas">
                      <div className="n-atas">
                        <div>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6a7282" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 6-6 6 6 6" />
                          </svg>
                          <b>Latihan hari ini</b>
                        </div>
                      </div>
                      <div className="n-isi">
                        <div className="n-antara n-abu">
                          <b>Pemanasan</b>
                          <b>Soal 3 dari 8</b>
                        </div>
                        <div className="n-garis">
                          <i style={{ width: '25%' }} />
                          <i className="n-naik" style={{ width: '37.5%' }} data-d="7" data-on="" />
                        </div>
                        <div className="n-kartu">
                          <b className="n-abu">Kelipatan dan faktor</b>
                          <p className="n-tanya" data-ke="tanya">Manakah dari bilangan berikut yang merupakan kelipatan 5?</p>
                          <div className="n-pil"><i />22</div>
                          <div className="n-pil" data-sasar="opsi"><i />20<div className="n-pil n-dipilih" data-d="4" data-on=""><i><svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg></i>20</div><div className="n-pil n-benar" data-d="7" data-on=""><i><svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg></i>20<span>✓ Benar</span></div></div>
                          <div className="n-pil"><i />13</div>
                          <div className="n-pil"><i />17</div>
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
                      <div className="n-atas">
                        <div>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6a7282" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 6-6 6 6 6" />
                          </svg>
                          <b>Latihan hari ini</b>
                        </div>
                      </div>
                      <div className="n-isi">
                        <div className="n-kartu n-tengah">
                          <img loading="lazy" src="/tka/star.webp" alt="" style={{ width: '80px', height: '80px' }} />
                          <b className="n-j24">Hebat, latihanmu selesai!</b>
                          <p>Sebagian besar soalnya sudah kamu kuasai.</p>
                          <b className="n-j20">6 dari 8 soal benar</b>
                        </div>
                        <div className="n-kartu" data-ke="topik">
                          <b>Topik yang sedang kamu latih</b>
                          <div className="n-topik">
                            <b>Kelipatan dan faktor</b>
                            <div>
                              <span className="n-lima">
                                <i className="n-tdk" />
                                <i className="n-tdk" />
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                              </span>
                              <span>3 dari 5 soal terakhir benar</span>
                            </div>
                          </div>
                          <div className="n-topik">
                            <b>Membandingkan dan mengurutkan pecahan</b>
                            <div>
                              <span className="n-lima">
                                <i className="n-tdk" />
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i className="n-tdk" />
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i />
                              </span>
                              <span>2 dari 4 soal pertama benar</span>
                            </div>
                          </div>
                          <div className="n-topik">
                            <b>Operasi hitung bilangan cacah</b>
                            <div>
                              <span className="n-lima">
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i className="n-tdk" />
                                <i className="n-ya">
                                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10.5l4 4 8-9" />
                                  </svg>
                                </i>
                                <i />
                              </span>
                              <span>3 dari 4 soal pertama benar</span>
                            </div>
                          </div>
                          <p>Topik menjadi kuat saat 4 dari 5 soal terakhirnya benar. Topik yang belum tepat akan muncul lagi dengan soal baru.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="f-sentuh" />
                </div>
                <div className="f-layar" role="img" aria-label="Peragaan layar aplikasi: anak membuka Try Out 2, lalu melihat hasilnya dibandingkan dengan try out awal" data-s="4">
                  <div className="n-hal" data-d="0" data-k="4">
                    <div className="n-gulir" data-y="1:tes">
                      <div className="n-atas">
                        <div>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6a7282" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 6-6 6 6 6" />
                          </svg>
                          <b>SiapTKA</b>
                        </div>
                      </div>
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
                            <div className="n-tombol" data-sasar="tes">Mulai Try Out 2</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="n-hal" data-d="4" data-on="">
                    <div className="n-gulir" data-y="5:kuatkan">
                      <div className="n-atas">
                        <div>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6a7282" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 6-6 6 6 6" />
                          </svg>
                          <b>SiapTKA</b>
                        </div>
                      </div>
                      <div className="n-isi">
                        <div className="n-kartu">
                          <b className="n-abu">Hasil Try Out 2</b>
                          <b className="n-j20" style={{ display: 'block', marginTop: '6px' }}>Naik 8 poin dari Try Out 1</b>
                          <p>Kamu mengerjakan soal-soal baru dan hasil kali ini lebih tinggi. Teruskan latihannya.</p>
                          <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
                            <span style={{ flex: '1', padding: '10px 12px', borderRadius: '12px', backgroundColor: '#f1f5f9', color: '#45556c', fontSize: '13px', fontWeight: '700', lineHeight: '18px' }}>Try Out 1<b style={{ display: 'block', fontSize: '26px', lineHeight: '32px' }}>49</b></span>
                            <span style={{ flex: '1', padding: '10px 12px', borderRadius: '12px', backgroundColor: '#eff6ff', color: '#0048b8', fontSize: '13px', fontWeight: '700', lineHeight: '18px' }}>Try Out 2<b style={{ display: 'block', fontSize: '26px', lineHeight: '32px' }}>57</b></span>
                          </div>
                        </div>
                        <div className="n-kartu" data-ke="kuatkan">
                          <b>Yang kita kuatkan berikutnya</b>
                          <ul className="n-titik">
                            <li>Membandingkan dan mengurutkan pecahan</li>
                            <li>Operasi hitung bilangan cacah</li>
                          </ul>
                          <p>Latihanmu berikutnya kita arahkan ke sini.</p>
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
