-- phpMyAdmin SQL Dump
-- version 4.9.0.1
-- https://www.phpmyadmin.net/
--
-- Host: sql100.infinityfree.com
-- Generation Time: Dec 25, 2025 at 02:33 AM
-- Server version: 10.6.22-MariaDB
-- PHP Version: 7.2.22

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `if0_40604426_sima_2024d`
--

-- --------------------------------------------------------

--
-- Table structure for table `anggota_kelas`
--

CREATE TABLE `anggota_kelas` (
  `id` int(11) NOT NULL,
  `nim` varchar(20) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `foto` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `anggota_kelas`
--

INSERT INTO `anggota_kelas` (`id`, `nim`, `nama`, `email`, `foto`) VALUES
(1, '24091397105', 'Muhammad Ikbar Nur Irsyad', '24091397105@mhs.unesa.ac.id', NULL),
(2, '24091397106', 'Muhammad Ibnu Tsalits', '24091397106@mhs.unesa.ac.id', NULL),
(3, '24091397107', 'Shevi Kusuma Wardani', '24091397107@mhs.unesa.ac.id', NULL),
(4, '24091397108', 'Janatul Fitri', '24091397108@mhs.unesa.ac.id', NULL),
(5, '24091397109', 'Nuria Fatih Annisa', '24091397109@mhs.unesa.ac.id', NULL),
(6, '24091397110', 'Fikro Nabila', '24091397110@mhs.unesa.ac.id', NULL),
(7, '24091397112', 'Sindy Febriana', '24091397112@mhs.unesa.ac.id', NULL),
(8, '24091397113', 'Septiana Dwi Lestari', '24091397113@mhs.unesa.ac.id', NULL),
(9, '24091397115', 'Risqon Abdy Pratama', '24091397115@mhs.unesa.ac.id', NULL),
(10, '24091397117', 'Fitrya Chalifatus Zahro', '24091397117@mhs.unesa.ac.id', NULL),
(11, '24091397118', 'Agnesia Hega Putri', '24091397118@mhs.unesa.ac.id', NULL),
(12, '24091397119', 'Zaldi Putra Pradani', '24091397119@mhs.unesa.ac.id', NULL),
(13, '24091397120', 'El Syifa Sawitri', '24091397120@mhs.unesa.ac.id', NULL),
(14, '24091397122', 'Tesalonika Agri Uli Elisabeth Hutajulu', '24091397122@mhs.unesa.ac.id', NULL),
(15, '24091397123', 'Anggun Amaylia Abdillah', '24091397123@mhs.unesa.ac.id', NULL),
(16, '24091397125', 'Anatoly Aquila Katimin', '24091397125@mhs.unesa.ac.id', NULL),
(17, '24091397126', 'Allen Deviana Ayu', '24091397126@mhs.unesa.ac.id', NULL),
(18, '24091397127', 'Nur Isma Ulaiyah', '24091397127@mhs.unesa.ac.id', NULL),
(19, '24091397128', 'Alida Nayla Faizah', '24091397128@mhs.unesa.ac.id', NULL),
(20, '24091397129', 'Firman Ardiansyah', '24091397129@mhs.unesa.ac.id', NULL),
(21, '24091397131', 'Naufal Ihsan Awari', '24091397131@mhs.unesa.ac.id', NULL),
(22, '24091397134', 'Pramudya Danish Ersyandi', '24091397134@mhs.unesa.ac.id', NULL),
(23, '24091397135', 'Muhammad Musonnif Aminuddin', '24091397135@mhs.unesa.ac.id', NULL),
(24, '24091397136', 'Alifah Nurul Fitriyani', '24091397136@mhs.unesa.ac.id', NULL),
(25, '24091397137', 'Syafira Aulia Hidayat', '24091397137@mhs.unesa.ac.id', NULL),
(26, '24091397138', 'Aditya Nur Firmansyah', '24091397138@mhs.unesa.ac.id', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `jadwal_kuliah`
--

CREATE TABLE `jadwal_kuliah` (
  `id` int(11) NOT NULL,
  `hari` enum('Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu') DEFAULT NULL,
  `jam` varchar(20) DEFAULT NULL,
  `mata_kuliah` varchar(100) DEFAULT NULL,
  `dosen` varchar(100) DEFAULT NULL,
  `ruang` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `jadwal_kuliah`
--

INSERT INTO `jadwal_kuliah` (`id`, `hari`, `jam`, `mata_kuliah`, `dosen`, `ruang`) VALUES
(1, 'Senin', '07:00-08:40', 'Basis Data Lanjut', 'Asmunin', 'K20104'),
(2, 'Senin', '08:40-10:20', 'Praktikum Basis Data Lanjut', 'Asmunin', 'K20104'),
(3, 'Senin', '14:40-16:20', 'Pemrograman Berorientasi Objek', 'Binti Kholifah', 'K20103'),
(4, 'Senin', '16:20-18:00', 'Praktikum Pemrograman Berorientasi Objek', 'Binti Kholifah', 'K20103'),
(5, 'Selasa', '14:40-16:20', 'Pemrograman Game', 'Dodik Arwin Dermawan', 'Lab Komputer'),
(6, 'Selasa', '16:20-18:00', 'Praktikum Pemrograman Game', 'Dodik Arwin Dermawan', 'Lab Komputer'),
(7, 'Rabu', '13:00-15:30', 'Kecerdasan Buatan', 'Salamun Rohman Nudin', 'K20103'),
(8, 'Kamis', '07:00-08:40', 'Analisis dan Disain Perangkat Lunak', 'M. Adamu Islam Mashuri', 'K20104'),
(9, 'Kamis', '08:40-09:30', 'Praktikum ADPL', 'M. Adamu Islam Mashuri', 'K20104'),
(10, 'Kamis', '10:20-12:00', 'Pemrograman Web', 'Faris Abdi El Hakim', 'K20105'),
(11, 'Kamis', '13:00-14:40', 'Praktikum Pemrograman Web', 'Faris Abdi El Hakim', 'K20105'),
(12, 'Jumat', '08:40-10:20', 'Kewarganegaraan', 'Muhammad Ilyas Marzuki', 'Virtual'),
(13, 'Senin', '07:00-08:40', 'Basis Data Lanjut', 'Asmunin', 'K20104'),
(14, 'Senin', '08:40-10:20', 'Praktikum Basis Data Lanjut', 'Asmunin', 'K20104');

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `id` int(11) NOT NULL,
  `text` varchar(500) DEFAULT NULL,
  `timestamp` datetime DEFAULT current_timestamp()
) ENGINE=MyISAM DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pengumuman`
--

CREATE TABLE `pengumuman` (
  `id` int(11) NOT NULL,
  `judul` varchar(255) DEFAULT NULL,
  `isi` text DEFAULT NULL,
  `tanggal` date DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pengumuman`
--

INSERT INTO `pengumuman` (`id`, `judul`, `isi`, `tanggal`, `created_at`) VALUES
(1, 'UTS Semester Ganjil 2025', 'Ujian Tengah Semester (UTS) Semester Ganjil Tahun Akademik 2025/2026 akan dilaksanakan mulai tanggal 13 Oktober 2025. Silakan persiapkan diri dengan baik.', '2025-09-01', '2025-11-26 05:06:30'),
(2, 'Pengumpulan Tugas Besar Pemrograman Web', 'Deadline pengumpulan tugas besar mata kuliah Pemrograman Web adalah tanggal 18 Oktober 2025 pukul 23:59 WIB. Pengumpulan melalui LMS.', '2025-09-15', '2025-11-26 05:06:30'),
(3, 'Pembatalan Kuliah Hari Kamis', 'Kuliah hari Kamis, 16 Oktober 2025 ditiadakan karena dosen berhalangan hadir. Perkuliahan akan diganti di lain waktu.', '2025-10-10', '2025-11-26 05:06:30'),
(4, 'Seminar Teknologi Informasi', 'Seminar kelas dengan tema \"Trend Teknologi Informasi 2025\" akan diadakan pada tanggal 25 Oktober 2025 di Gedung K02.01.03. Daftarkan diri ke ketua kelas.', '2025-10-18', '2025-11-26 05:06:30'),
(5, 'Deadline Ujian Akhir Semester', 'Batas akhir pelaksanaan Ujian Akhir Semester (UAS) adalah tanggal 15 Desember 2025. Jadwal lengkap akan diumumkan kemudian.', '2025-11-01', '2025-11-26 05:06:30'),
(6, 'Workshop Persiapan Karir', 'Workshop \"Persiapan Karir di Bidang IT\" akan diadakan pada tanggal 30 November 2025. Gratis untuk mahasiswa aktif 2024D.', '2025-11-10', '2025-11-26 05:06:30'),
(7, 'Perpanjangan Masa Perwalian', 'Masa perwalian akademik diperpanjang hingga tanggal 20 September 2025. Segera lakukan perwalian dengan dosen wali masing-masing.', '2025-09-12', '2025-11-26 05:06:30'),
(8, 'UTS Semester Ganjil 2025', 'UTS akan dilaksanakan mulai tanggal 13 Oktober 2025', '2025-09-01', '2025-11-26 05:22:18'),
(9, 'Pengumpulan Tugas Besar', 'Deadline pengumpulan tugas besar Pemrograman Web: 18 Oktober 2025', '2025-09-15', '2025-11-26 05:22:18'),
(10, 'Libur Nasional – Maulid Nabi 2025', 'Perkuliahan tanggal 5 September 2025 ditiadakan dalam rangka memperingati Maulid Nabi Muhammad SAW.', '2025-09-05', '2025-11-26 05:35:00'),
(11, 'Pengisian KRS Semester Genap 2025/2026', 'Pengisian KRS akan dibuka mulai tanggal 20 Januari 2026. Harap seluruh mahasiswa melakukan pengisian tepat waktu.', '2026-01-20', '2025-11-26 05:35:20'),
(12, 'Pemberitahuan Perubahan Ruang Kuliah', 'Mulai tanggal 3 Oktober 2025, mata kuliah Basis Data dipindahkan ke ruang Lab K10 Lantai 2', '2025-10-03', '2025-11-26 05:35:40'),
(13, 'Pengumuman Rapat Koordinasi Akademik', 'Rapat koordinasi akademik akan dilaksanakan pada hari Senin, 15 Desember 2025 di ruang rapat lantai 2. Dimohon seluruh ketua kelas hadir tepat waktu.', '2025-12-15', '2025-12-11 14:01:13'),
(14, 'Pengumuman Rapat Koordinasi Akademik', 'Rapat koordinasi akademik akan dilaksanakan pada hari Senin, 15 Desember 2025 di ruang rapat lantai 2. Dimohon seluruh ketua kelas hadir tepat waktu.', '2025-12-15', '2025-12-11 14:01:14'),
(15, 'Pengambilan Kartu Ujian Akhir Semester', 'Pengambilan kartu Ujian Akhir Semester (UAS) dapat dilakukan mulai tanggal 20 November 2025 melalui bagian administrasi akademik.', '2025-11-20', '2025-12-23 12:22:55'),
(16, 'Pengumuman Pengumpulan Laporan Praktikum', 'Seluruh laporan praktikum mata kuliah Sistem Basis Data dikumpulkan paling lambat tanggal 25 Oktober 2025.', '2025-10-25', '2025-12-23 12:22:55'),
(17, 'Libur Akademik Akhir Tahun', 'Libur akademik akhir tahun dimulai pada tanggal 23 Desember 2025 hingga 2 Januari 2026. Kegiatan perkuliahan akan aktif kembali setelah periode tersebut.', '2025-12-23', '2025-12-23 12:22:55'),
(18, 'Pendaftaran Seminar Proposal', 'Pendaftaran seminar proposal bagi mahasiswa yang telah memenuhi persyaratan dibuka mulai tanggal 5 Januari 2026.', '2026-01-05', '2025-12-23 12:22:55'),
(19, 'Perubahan Jadwal Kuliah Pemrograman Web', 'Jadwal kuliah Pemrograman Web hari Selasa dipindahkan ke hari Rabu pukul 10.00–12.00 WIB.', '2025-10-22', '2025-12-23 12:22:55');

-- --------------------------------------------------------

--
-- Table structure for table `pesan_kontak`
--

CREATE TABLE `pesan_kontak` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `pesan` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pesan_kontak`
--

INSERT INTO `pesan_kontak` (`id`, `nama`, `email`, `pesan`, `created_at`) VALUES
(1, 'Budi Santoso', 'budi.santoso@example.com', 'Selamat pagi, saya ingin menanyakan tentang jadwal UTS yang akan datang. Apakah sudah ada jadwal pasti?', '2025-11-26 05:06:30'),
(2, 'Sari Indah', 'sari.indah@email.com', 'Mohon informasi mengenai tugas besar Pemrograman Web, apakah boleh dikerjakan berkelompok?', '2025-11-26 05:06:30'),
(3, 'Ahmad Fauzi', 'ahmad.fauzi@student.com', 'Saya mengalami kendala dalam mengakses LMS untuk pengumpulan tugas. Apakah ada solusinya?', '2025-11-26 05:06:30'),
(4, 'SHEVI KUSUMA WARDANI', '24091397107@mhs.unesa.ac.id', 'selamat pagi, saya ingin bertanya terkait PPT materi Pak Asmunin ada di mana ya? di LMS kah', '2025-11-26 07:22:25'),
(5, 'aditya', 'aditya@gmail.com', 'sangat bagus websitenya', '2025-11-29 11:08:20'),
(6, 'shevi', 'shevi4985@gmail.com', 'sangatttt kerennnnnnnnnnn', '2025-11-29 13:14:31');

-- --------------------------------------------------------

--
-- Table structure for table `tasks`
--

CREATE TABLE `tasks` (
  `id` int(11) NOT NULL,
  `user_nim` varchar(20) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `deadline` date NOT NULL,
  `priority` enum('low','medium','high') DEFAULT 'medium',
  `completed` tinyint(1) DEFAULT 0,
  `completed_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tasks`
--

INSERT INTO `tasks` (`id`, `user_nim`, `title`, `description`, `deadline`, `priority`, `completed`, `completed_at`, `created_at`, `updated_at`) VALUES
(1, '24091397107', 'PROJEK UAS PEMROGRAMAN WEB', 'Membuat website terkoneksi dengan database serta terdapat authentication dan authorization', '2025-12-15', 'high', 0, NULL, '2025-11-29 08:36:57', '2025-11-29 08:36:57'),
(2, '24091397107', 'PROJEK UAS ADPL', 'Membuat dokumen Software Requirement Specification (SRS) dari software yang sedang dirancang', '2025-12-15', 'medium', 1, '2025-11-29 15:38:40', '2025-11-29 08:38:34', '2025-11-29 08:38:40'),
(4, '24091397107', 'PROJEK UAS PEMROGRAMAN BERORIENTASI OBJEK', 'Membuat website berbasis pygame atau tkinter dengan mengimplementasikan OOP', '2025-12-15', 'high', 0, NULL, '2025-11-29 08:41:43', '2025-11-29 08:41:43'),
(6, '24091397138', 'uas pemweb', 'membuat website', '2025-12-15', 'medium', 0, NULL, '2025-11-29 11:32:05', '2025-11-29 11:32:05');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `nim` varchar(20) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `profile_picture` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `nim`, `name`, `email`, `phone`, `bio`, `profile_picture`, `password`, `created_at`, `updated_at`) VALUES
(1, '24091397105', 'Muhammad Ikbar Nur Irsyad', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(2, '24091397106', 'Muhammad Ibnu Tsalits', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(3, '24091397107', 'Shevi Kusuma Wardani', NULL, NULL, NULL, 'profile_24091397107_1764412848.jpg', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 10:40:48'),
(4, '24091397108', 'Janatul Fitri', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(5, '24091397109', 'Nuria Fatih Annisa', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(6, '24091397110', 'Fikro Nabila', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(7, '24091397112', 'Sindy Febriana', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(8, '24091397113', 'Septiana Dwi Lestari', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(9, '24091397115', 'Risqon Abdy Pratama', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(10, '24091397117', 'Fitrya Chalifatus Zahro', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(11, '24091397118', 'Agnesia Hega Putri', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(12, '24091397119', 'Zaldi Putra Pradani', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(13, '24091397120', 'El Syifa Sawitri', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(14, '24091397122', 'Tesalonika Agri Uli Elisabeth Hutajulu', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(15, '24091397123', 'Anggun Amaylia Abdillah', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(16, '24091397125', 'Anatoly Aquila Katimin', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(17, '24091397126', 'Allen Deviana Ayu', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(18, '24091397127', 'Nur Isma Ulaiyah', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(19, '24091397128', 'Alida Nayla Faizah', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(20, '24091397129', 'Firman Ardiansyah', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(21, '24091397131', 'Naufal Ihsan Awari', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(22, '24091397134', 'Pramudya Danish Ersyandi', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(23, '24091397135', 'Muhammad Musonnif Aminuddin', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(24, '24091397136', 'Alifah Nurul Fitriyani', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(25, '24091397137', 'Syafira Aulia Hidayat', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40'),
(26, '24091397138', 'Aditya Nur Firmansyah', NULL, NULL, NULL, NULL, '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-26 05:06:30', '2025-11-29 09:29:40');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `anggota_kelas`
--
ALTER TABLE `anggota_kelas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nim` (`nim`);

--
-- Indexes for table `jadwal_kuliah`
--
ALTER TABLE `jadwal_kuliah`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pengumuman`
--
ALTER TABLE `pengumuman`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pesan_kontak`
--
ALTER TABLE `pesan_kontak`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tasks`
--
ALTER TABLE `tasks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_nim` (`user_nim`),
  ADD KEY `idx_deadline` (`deadline`),
  ADD KEY `idx_completed` (`completed`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nim` (`nim`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `anggota_kelas`
--
ALTER TABLE `anggota_kelas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `jadwal_kuliah`
--
ALTER TABLE `jadwal_kuliah`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `messages`
--
ALTER TABLE `messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pengumuman`
--
ALTER TABLE `pengumuman`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `pesan_kontak`
--
ALTER TABLE `pesan_kontak`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `tasks`
--
ALTER TABLE `tasks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `tasks`
--
ALTER TABLE `tasks`
  ADD CONSTRAINT `tasks_ibfk_1` FOREIGN KEY (`user_nim`) REFERENCES `users` (`nim`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
