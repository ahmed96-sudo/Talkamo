-- Talkamo database schema + seed data.
-- Usage: mysql -u <user> -p < backend/schema.sql

CREATE DATABASE IF NOT EXISTS `talkamo` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `talkamo`;

CREATE TABLE `authors` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `author_name` text NOT NULL,
  `author_email` varchar(255) NOT NULL,
  `author_pass` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `author_email` (`author_email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `categories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_name_eng` text NOT NULL,
  `category_name_arabic` text NOT NULL,
  `category_icon` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `emails` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `posts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` text NOT NULL,
  `excerpt` mediumtext NOT NULL,
  `category` int(11) NOT NULL,
  `status` text NOT NULL,
  `featured` tinyint(1) NOT NULL,
  `content` longtext NOT NULL,
  `creation_date` datetime NOT NULL,
  `views` int(11) NOT NULL DEFAULT 0,
  `Author` int(11) NOT NULL,
  `reading_time` int(11) NOT NULL,
  `image` text NOT NULL,
  PRIMARY KEY (`id`),
  KEY `Author` (`Author`),
  KEY `category` (`category`),
  CONSTRAINT `Author` FOREIGN KEY (`Author`) REFERENCES `authors` (`id`),
  CONSTRAINT `category` FOREIGN KEY (`category`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `categories` VALUES
(1,'grammar','قواعد','📝'),
(2,'vocabulary','مفردات','📚'),
(3,'conversation','محادثة','💬'),
(4,'tips','نصائح','💡'),
(5,'experiences','تجارب','⭐'),
(6,'speaking','النطق','🎵');

-- Create your first author. Generate a hash with:
--   php -r "echo password_hash('your-password', PASSWORD_DEFAULT);"
-- INSERT INTO `authors` (author_name, author_email, author_pass)
-- VALUES ('Your Name', 'you@example.com', '<paste hash here>');
