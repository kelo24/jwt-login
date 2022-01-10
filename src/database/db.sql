CREATE DATABASE db_jwtver;

USE db_jwtver;

CREATE TABLE USER (
    user_id VARCHAR(150) DEFAULT(CONCAT('U-', UUID())),
    name VARCHAR(150) NOT NULL,
    username VARCHAR(150) NOT NULL,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,

    -- PRIMARY KEY
    CONSTRAINT PK_user_id_USER PRIMARY KEY (user_id),

    -- FOREIGN KEY

    -- UNIQUE
    CONSTRAINT UNI_username UNIQUE (username)

);

SHOW TABLES;
DESCRIBE USER;
