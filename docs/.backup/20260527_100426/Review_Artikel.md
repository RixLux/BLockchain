# Tinjauan Komprehensif: Teknologi Blockchain dan Aplikasinya (Dong et al., 2023)

## Identitas Artikel
*   **Judul:** *Blockchain technology and application: an overview*
*   **Penulis:** Shi Dong, Khushnood Abbas, Meixi Li, dan Joarder Kamruzzaman.
*   **Publikasi:** *PeerJ Computer Science*, 29 November 2023.
*   **DOI:** 10.7717/peerj-cs.1705

## Abstrak dan Pendahuluan
Artikel ini menyajikan tinjauan holistik mengenai fundamental teknologi blockchain, evolusinya dari sektor kripto hingga aplikasi industri luas, serta tantangan teknis yang menyertainya. Fokus utama adalah pada karakteristik desentralisasi, transparansi, dan sifat *tamper-proof* yang ditawarkan oleh buku besar terdistribusi (*Distributed Ledger Technology* - DLT).

## Pembahasan

### 1. Arsitektur dan Teknologi Kunci
Analisis mendalam dilakukan terhadap komponen teknis yang membentuk ekosistem blockchain:
*   **Kriptografi:** Penggunaan fungsi *hash* (khususnya SHA-256) dan kriptografi kunci asimetris (ECC) sebagai fondasi integritas data dan keamanan transaksi.
*   **Struktur Data:** Pemanfaatan *Merkle Tree* untuk efisiensi verifikasi data dalam blok dan *Timestamping* untuk menjamin urutan kronologis yang tidak dapat diubah.
*   **Jaringan P2P:** Arsitektur desentralisasi yang mengeliminasi ketergantungan pada otoritas pusat, meningkatkan resiliensi terhadap *single point of failure*.

### 2. Mekanisme Konsensus
Dong et al. (2023) membandingkan berbagai algoritma konsensus yang menentukan validitas state jaringan:
*   **Proof of Work (PoW):** Keamanan tinggi namun konsumsi energi masif.
*   **Proof of Stake (PoS):** Alternatif hemat energi dengan pemilihan validator berdasarkan kepemilikan aset.
*   **Delegated Proof of Stake (DPoS):** Skalabilitas tinggi melalui sistem pemungutan suara perwakilan.
*   **Practical Byzantine Fault Tolerance (PBFT):** Efisiensi tinggi untuk jaringan *permissioned*.

### 3. Taksonomi Blockchain
Artikel mengklasifikasikan blockchain menjadi tiga kategori utama:
1.  **Public Blockchain:** Terbuka dan terdesentralisasi sepenuhnya.
2.  **Private Blockchain:** Terbatas dengan kendali akses terpusat pada satu entitas, namun tetap memiliki efisiensi transaksi yang sangat tinggi.
3.  **Consortium/Federated Blockchain:** Kontrol bersama oleh sekelompok organisasi, menawarkan keseimbangan antara efisiensi dan desentralisasi parsial.

### 4. Analisis Keamanan dan Serangan
Tinjauan ini mengidentifikasi berbagai vektor serangan yang mengancam integritas blockchain:
*   **51% attack:** Dominasi sumber daya komputasi untuk memanipulasi riwayat transaksi.
*   **Sybil Attack:** Penciptaan identitas palsu masif untuk mengontrol jaringan.
*   **Double-Spending:** Upaya penggunaan aset digital yang sama lebih dari satu kali.
*   **Kerentanan Lain:** Termasuk serangan DoS, *phishing*, *timejacking*, dan serangan pada kunci privat.

### 5. Spektrum Aplikasi Multidisiplin
Blockchain diproyeksikan sebagai katalisator transformasi di berbagai sektor:
*   **Internet of Things (IoT):** Pengamanan komunikasi antar perangkat dan eliminasi perantara.
*   **Kesehatan (Healthcare):** Manajemen rekam medis elektronik (EMR) yang aman dan terjaga privasitasnya.
*   **Energi:** Perdagangan energi *peer-to-peer* dan optimasi jaringan listrik.
*   **Finansial & Pemerintahan:** Inovasi dalam sistem pembayaran, e-voting, dan pendaftaran aset.
*   **Kecerdasan Buatan (AI):** Integrasi untuk transparansi model pelatihan AI dan desentralisasi data.

### 6. Limitasi dan Tantangan Masa Depan
Meskipun memiliki potensi besar, terdapat hambatan signifikan:
*   **Anonymity:** 
*   **Interoperabilitas:** Kurangnya standar komunikasi antar protokol blockchain yang berbeda.
*   **Regulasi:** Ketidakpastian hukum dan potensi penyalahgunaan untuk aktivitas ilegal (misal: pencucian uang).
*   **Biaya dan Kompleksitas:** Kebutuhan akan investasi infrastruktur tinggi dan tenaga ahli yang langka.

## Kesimpulan
Blockchain merupakan teknologi transformatif yang melampaui sekadar mata uang digital. Keberhasilannya di masa depan sangat bergantung pada penyelesaian masalah skalabilitas, penguatan regulasi, dan integrasi yang mulus dengan teknologi lain seperti AI dan IoT. Dong et al. (2023) menegaskan bahwa kolaborasi lintas disiplin sangat diperlukan untuk mematangkan ekosistem ini.

## Daftar Pustaka
