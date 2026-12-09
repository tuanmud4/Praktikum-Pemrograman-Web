-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Versi server:                 8.4.3 - MySQL Community Server - GPL
-- OS Server:                    Win64
-- HeidiSQL Versi:               12.8.0.6908
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Membuang struktur basisdata untuk db_task_manager
CREATE DATABASE IF NOT EXISTS `db_task_manager` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `db_task_manager`;

-- membuang struktur untuk table db_task_manager.tasks
CREATE TABLE IF NOT EXISTS `tasks` (
  `id` int NOT NULL AUTO_INCREMENT,
  `judul` varchar(150) NOT NULL,
  `deskripsi` text,
  `kategori` varchar(50) DEFAULT 'Umum',
  `prioritas` enum('rendah','sedang','tinggi') DEFAULT 'sedang',
  `selesai` tinyint(1) DEFAULT '0',
  `tenggat` date DEFAULT NULL,
  `dibuat_pada` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Membuang data untuk tabel db_task_manager.tasks: ~3 rows (lebih kurang)
INSERT INTO `tasks` (`id`, `judul`, `deskripsi`, `kategori`, `prioritas`, `selesai`, `tenggat`, `dibuat_pada`) VALUES
	(1, 'Mengerjakan laporan praktikum', 'Bab 1 sampai Bab 3 format PDF', 'Kuliah', 'tinggi', 0, '2026-12-12', '2026-12-09 14:16:18'),
	(2, 'Beli kebutuhan bulanan', NULL, 'Pribadi', 'rendah', 1, '2026-12-10', '2026-12-09 14:16:18'),
	(3, 'Perbaiki bug tampilan mobile', 'Cek bagian navbar responsif', 'Project', 'sedang', 0, '2026-12-15', '2026-12-09 14:16:18');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
