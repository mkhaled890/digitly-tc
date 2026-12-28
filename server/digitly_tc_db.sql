-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 28, 2026 at 09:15 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `digitly_tc_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `components`
--

CREATE TABLE `components` (
  `id` varchar(20) NOT NULL,
  `category` enum('cpus','motherboards','ram','gpus','storage','psus') NOT NULL,
  `name` varchar(120) NOT NULL,
  `socket` varchar(20) DEFAULT NULL,
  `ramType` varchar(10) DEFAULT NULL,
  `wattage` int(11) DEFAULT NULL,
  `maxWattage` int(11) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `components`
--

INSERT INTO `components` (`id`, `category`, `name`, `socket`, `ramType`, `wattage`, `maxWattage`, `price`) VALUES
('cpu-1', 'cpus', 'AMD Ryzen 5 5600', 'AM4', NULL, 65, NULL, 119.00),
('cpu-10', 'cpus', 'AMD Ryzen 9 9950X3D', 'AM5', NULL, 170, NULL, 599.00),
('cpu-11', 'cpus', 'Intel Core i5-14400F', 'LGA1700', NULL, 65, NULL, 165.00),
('cpu-12', 'cpus', 'Intel Core i5-14600K', 'LGA1700', NULL, 125, NULL, 249.00),
('cpu-13', 'cpus', 'Intel Core i7-14700K', 'LGA1700', NULL, 190, NULL, 309.00),
('cpu-14', 'cpus', 'Intel Core Ultra 5 245K', 'LGA1851', NULL, 125, NULL, 199.00),
('cpu-15', 'cpus', 'Intel Core Ultra 7 265K', 'LGA1851', NULL, 125, NULL, 329.00),
('cpu-16', 'cpus', 'Intel Core Ultra 9 285K', 'LGA1851', NULL, 125, NULL, 429.00),
('cpu-2', 'cpus', 'AMD Ryzen 7 5700X3D', 'AM4', NULL, 105, NULL, 209.00),
('cpu-3', 'cpus', 'AMD Ryzen 5 7500F', 'AM5', NULL, 65, NULL, 155.00),
('cpu-4', 'cpus', 'AMD Ryzen 5 7600', 'AM5', NULL, 65, NULL, 185.00),
('cpu-5', 'cpus', 'AMD Ryzen 5 9600X', 'AM5', NULL, 65, NULL, 215.00),
('cpu-6', 'cpus', 'AMD Ryzen 7 7700X', 'AM5', NULL, 105, NULL, 245.00),
('cpu-7', 'cpus', 'AMD Ryzen 7 9700X', 'AM5', NULL, 65, NULL, 285.00),
('cpu-8', 'cpus', 'AMD Ryzen 7 7800X3D', 'AM5', NULL, 120, NULL, 349.00),
('cpu-9', 'cpus', 'AMD Ryzen 7 9800X3D', 'AM5', NULL, 120, NULL, 449.00),
('gpu-1', 'gpus', 'AMD Radeon RX 6600 8GB', NULL, NULL, 132, NULL, 199.00),
('gpu-10', 'gpus', 'NVIDIA GeForce RTX 4070 Super 12GB', NULL, NULL, 220, NULL, 599.00),
('gpu-11', 'gpus', 'AMD Radeon RX 9070 16GB', NULL, NULL, 220, NULL, 629.00),
('gpu-12', 'gpus', 'NVIDIA GeForce RTX 5070 12GB', NULL, NULL, 250, NULL, 649.00),
('gpu-13', 'gpus', 'AMD Radeon RX 9070 XT 16GB', NULL, NULL, 304, NULL, 729.00),
('gpu-14', 'gpus', 'NVIDIA GeForce RTX 5070 Ti 16GB', NULL, NULL, 300, NULL, 899.00),
('gpu-15', 'gpus', 'NVIDIA GeForce RTX 4080 Super 16GB', NULL, NULL, 320, NULL, 999.00),
('gpu-16', 'gpus', 'NVIDIA GeForce RTX 5080 16GB', NULL, NULL, 360, NULL, 1199.00),
('gpu-2', 'gpus', 'Intel Arc B580 12GB', NULL, NULL, 190, NULL, 249.00),
('gpu-3', 'gpus', 'AMD Radeon RX 7600 XT 16GB', NULL, NULL, 190, NULL, 279.00),
('gpu-4', 'gpus', 'NVIDIA GeForce RTX 4060 8GB', NULL, NULL, 115, NULL, 299.00),
('gpu-5', 'gpus', 'NVIDIA GeForce RTX 5060 8GB', NULL, NULL, 150, NULL, 379.00),
('gpu-6', 'gpus', 'AMD Radeon RX 7700 XT 12GB', NULL, NULL, 245, NULL, 389.00),
('gpu-7', 'gpus', 'AMD Radeon RX 9060 XT 16GB', NULL, NULL, 170, NULL, 429.00),
('gpu-8', 'gpus', 'AMD Radeon RX 7800 XT 16GB', NULL, NULL, 263, NULL, 499.00),
('gpu-9', 'gpus', 'NVIDIA GeForce RTX 5060 Ti 16GB', NULL, NULL, 180, NULL, 549.00),
('mb-1', 'motherboards', 'MSI B550M PRO-VDH WiFi', 'AM4', 'DDR4', NULL, NULL, 99.00),
('mb-10', 'motherboards', 'ASUS ROG Strix X670E-A', 'AM5', 'DDR5', NULL, NULL, 349.00),
('mb-11', 'motherboards', 'MSI PRO B760M-P DDR4', 'LGA1700', 'DDR4', NULL, NULL, 109.00),
('mb-12', 'motherboards', 'MSI PRO B760M-A WiFi DDR5', 'LGA1700', 'DDR5', NULL, NULL, 129.00),
('mb-13', 'motherboards', 'ASUS TUF Gaming Z790-Plus WiFi', 'LGA1700', 'DDR5', NULL, NULL, 229.00),
('mb-14', 'motherboards', 'ASRock B860 Pro RS WiFi', 'LGA1851', 'DDR5', NULL, NULL, 149.00),
('mb-15', 'motherboards', 'GIGABYTE Z890 AERO G', 'LGA1851', 'DDR5', NULL, NULL, 270.00),
('mb-16', 'motherboards', 'ASUS TUF Gaming Z890-PLUS WiFi', 'LGA1851', 'DDR5', NULL, NULL, 280.00),
('mb-2', 'motherboards', 'ASUS TUF Gaming B550-PLUS WiFi II', 'AM4', 'DDR4', NULL, NULL, 139.00),
('mb-3', 'motherboards', 'ASRock B650M Pro RS WiFi', 'AM5', 'DDR5', NULL, NULL, 125.00),
('mb-4', 'motherboards', 'GIGABYTE B650 EAGLE AX', 'AM5', 'DDR5', NULL, NULL, 140.00),
('mb-5', 'motherboards', 'MSI B650 Tomahawk Wi-Fi', 'AM5', 'DDR5', NULL, NULL, 199.00),
('mb-6', 'motherboards', 'ASUS TUF Gaming B850M-PLUS WiFi', 'AM5', 'DDR5', NULL, NULL, 189.00),
('mb-7', 'motherboards', 'ASUS ROG Strix B850-A Gaming WiFi', 'AM5', 'DDR5', NULL, NULL, 195.00),
('mb-8', 'motherboards', 'MSI MAG B850 Tomahawk MAX WiFi', 'AM5', 'DDR5', NULL, NULL, 215.00),
('mb-9', 'motherboards', 'GIGABYTE X870E AORUS PRO', 'AM5', 'DDR5', NULL, NULL, 309.00),
('psu-1', 'psus', 'MSI MAG A550BN 550W 80+ Bronze', NULL, NULL, NULL, 550, 52.00),
('psu-10', 'psus', 'MSI MAG A850GL PCIE5 850W 80+ Gold', NULL, NULL, NULL, 850, 119.00),
('psu-11', 'psus', 'NZXT C850 Gold ATX 3.1 850W', NULL, NULL, NULL, 850, 125.00),
('psu-12', 'psus', 'MSI MPG A850G 850W PCIe 5.0 80+ Gold', NULL, NULL, NULL, 850, 139.00),
('psu-13', 'psus', 'Seasonic Focus GX-850 ATX 3.0 850W', NULL, NULL, NULL, 850, 139.00),
('psu-14', 'psus', 'NZXT C1000 Gold ATX 3.1 1000W', NULL, NULL, NULL, 1000, 155.00),
('psu-15', 'psus', 'Corsair RM1000x 1000W ATX 3.1 80+ Gold', NULL, NULL, NULL, 1000, 189.00),
('psu-16', 'psus', 'Corsair HX1200i 1200W 80+ Platinum', NULL, NULL, NULL, 1200, 249.00),
('psu-2', 'psus', 'Corsair CX650 650W 80+ Bronze', NULL, NULL, NULL, 650, 62.00),
('psu-3', 'psus', 'MSI MAG A650BN 650W 80+ Bronze', NULL, NULL, NULL, 650, 65.00),
('psu-4', 'psus', 'Corsair RM650 650W 80+ Gold', NULL, NULL, NULL, 650, 89.00),
('psu-5', 'psus', 'Cooler Master MWE Gold 750 V2 750W', NULL, NULL, NULL, 750, 84.00),
('psu-6', 'psus', 'Thermaltake Toughpower GF1 750W 80+ Gold', NULL, NULL, NULL, 750, 89.00),
('psu-7', 'psus', 'MSI MAG A750GL PCIE5 750W 80+ Gold', NULL, NULL, NULL, 750, 95.00),
('psu-8', 'psus', 'Corsair RM750e 750W ATX 3.0 80+ Gold', NULL, NULL, NULL, 750, 109.00),
('psu-9', 'psus', 'be quiet! Pure Power 12 M 750W 80+ Gold', NULL, NULL, NULL, 750, 114.00),
('ram-1', 'ram', 'Corsair Vengeance LPX 16GB (2x8GB) DDR4-3200', NULL, 'DDR4', NULL, NULL, 42.00),
('ram-10', 'ram', 'G.Skill Flare X5 32GB (2x16GB) DDR5-6000', NULL, 'DDR5', NULL, NULL, 159.00),
('ram-11', 'ram', 'Corsair Vengeance RGB 32GB (2x16GB) DDR5-6000', NULL, 'DDR5', NULL, NULL, 165.00),
('ram-12', 'ram', 'G.Skill Trident Z5 Neo RGB 32GB (2x16GB) DDR5-6400', NULL, 'DDR5', NULL, NULL, 185.00),
('ram-13', 'ram', 'TeamGroup T-Force Delta RGB 48GB (2x24GB) DDR5-6400', NULL, 'DDR5', NULL, NULL, 229.00),
('ram-14', 'ram', 'G.Skill Trident Z5 Neo 64GB (2x32GB) DDR5-6000', NULL, 'DDR5', NULL, NULL, 209.00),
('ram-15', 'ram', 'Corsair Vengeance 64GB (2x32GB) DDR5-6000', NULL, 'DDR5', NULL, NULL, 295.00),
('ram-16', 'ram', 'Corsair Vengeance 96GB (2x48GB) DDR5-6000', NULL, 'DDR5', NULL, NULL, 429.00),
('ram-2', 'ram', 'Corsair Vengeance LPX 32GB (2x16GB) DDR4-3200', NULL, 'DDR4', NULL, NULL, 68.00),
('ram-3', 'ram', 'G.Skill Ripjaws V 32GB (2x16GB) DDR4-3600', NULL, 'DDR4', NULL, NULL, 74.00),
('ram-4', 'ram', 'Crucial Pro 16GB (2x8GB) DDR5-5600', NULL, 'DDR5', NULL, NULL, 79.00),
('ram-5', 'ram', 'Kingston FURY Beast 16GB (2x8GB) DDR5-5600', NULL, 'DDR5', NULL, NULL, 89.00),
('ram-6', 'ram', 'Corsair Vengeance 32GB (2x16GB) DDR5-6000', NULL, 'DDR5', NULL, NULL, 115.00),
('ram-7', 'ram', 'TeamGroup T-Force Vulcan 32GB (2x16GB) DDR5-6000', NULL, 'DDR5', NULL, NULL, 135.00),
('ram-8', 'ram', 'TeamGroup T-Create Expert 32GB (2x16GB) DDR5-6000', NULL, 'DDR5', NULL, NULL, 145.00),
('ram-9', 'ram', 'Kingston FURY Beast RGB 32GB (2x16GB) DDR5-6000', NULL, 'DDR5', NULL, NULL, 155.00),
('ssd-1', 'storage', 'Crucial P3 Plus 500GB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 49.00),
('ssd-10', 'storage', 'Lexar NM790 2TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 169.00),
('ssd-11', 'storage', 'Kingston KC3000 2TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 179.00),
('ssd-12', 'storage', 'Samsung 990 PRO 2TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 199.00),
('ssd-13', 'storage', 'Crucial T700 2TB PCIe 5.0 NVMe', NULL, NULL, NULL, NULL, 249.00),
('ssd-14', 'storage', 'Crucial T705 2TB PCIe 5.0 NVMe', NULL, NULL, NULL, NULL, 259.00),
('ssd-15', 'storage', 'WD Black SN8100 2TB PCIe 5.0 NVMe', NULL, NULL, NULL, NULL, 279.00),
('ssd-16', 'storage', 'Samsung 990 PRO 4TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 349.00),
('ssd-2', 'storage', 'TeamGroup MP44L 1TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 69.00),
('ssd-3', 'storage', 'Kingston NV3 1TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 79.00),
('ssd-4', 'storage', 'Crucial P310 1TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 85.00),
('ssd-5', 'storage', 'Samsung 990 PRO 1TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 99.00),
('ssd-6', 'storage', 'WD Black SN850X 1TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 105.00),
('ssd-7', 'storage', 'SK hynix Platinum P41 1TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 109.00),
('ssd-8', 'storage', 'WD Black SN850X 2TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 159.00),
('ssd-9', 'storage', 'Crucial T500 2TB PCIe 4.0 NVMe', NULL, NULL, NULL, NULL, 165.00);

-- --------------------------------------------------------

--
-- Table structure for table `inquiries`
--

CREATE TABLE `inquiries` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `inquiry_type` varchar(80) NOT NULL,
  `message` text NOT NULL,
  `status` enum('New','Reviewed','Resolved') DEFAULT 'New',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `saved_builds`
--

CREATE TABLE `saved_builds` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `build_name` varchar(100) DEFAULT 'Custom Build',
  `cpu_id` varchar(20) DEFAULT NULL,
  `mobo_id` varchar(20) DEFAULT NULL,
  `ram_id` varchar(20) DEFAULT NULL,
  `gpu_id` varchar(20) DEFAULT NULL,
  `storage_id` varchar(20) DEFAULT NULL,
  `psu_id` varchar(20) DEFAULT NULL,
  `total_price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `status` enum('Saved','Requested','In Progress','Completed') DEFAULT 'Saved',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`) VALUES
(1, 'Digitly Admin', 'admin@digitlytc.com', 'admin123', 'admin', '2026-12-25 17:36:42'),
(2, 'Demo User', 'user@digitlytc.com', 'user123', 'user', '2026-12-25 17:36:42'),
(3, 'Layal', 'layal@digitlytc.com', '123456', 'user', '2026-12-28 20:05:29');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `components`
--
ALTER TABLE `components`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `inquiries`
--
ALTER TABLE `inquiries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `saved_builds`
--
ALTER TABLE `saved_builds`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `cpu_id` (`cpu_id`),
  ADD KEY `mobo_id` (`mobo_id`),
  ADD KEY `ram_id` (`ram_id`),
  ADD KEY `gpu_id` (`gpu_id`),
  ADD KEY `storage_id` (`storage_id`),
  ADD KEY `psu_id` (`psu_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `inquiries`
--
ALTER TABLE `inquiries`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `saved_builds`
--
ALTER TABLE `saved_builds`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `inquiries`
--
ALTER TABLE `inquiries`
  ADD CONSTRAINT `inquiries_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `saved_builds`
--
ALTER TABLE `saved_builds`
  ADD CONSTRAINT `saved_builds_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `saved_builds_ibfk_2` FOREIGN KEY (`cpu_id`) REFERENCES `components` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `saved_builds_ibfk_3` FOREIGN KEY (`mobo_id`) REFERENCES `components` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `saved_builds_ibfk_4` FOREIGN KEY (`ram_id`) REFERENCES `components` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `saved_builds_ibfk_5` FOREIGN KEY (`gpu_id`) REFERENCES `components` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `saved_builds_ibfk_6` FOREIGN KEY (`storage_id`) REFERENCES `components` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `saved_builds_ibfk_7` FOREIGN KEY (`psu_id`) REFERENCES `components` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
