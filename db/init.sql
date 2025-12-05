DROP DATABASE IF EXISTS dbEcole;

CREATE DATABASE dbEcole CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE dbEcole;

SET NAMES utf8mb4;

GRANT ALL PRIVILEGES ON dbEcole.* TO 'appuser' @'%';

FLUSH PRIVILEGES;

-- Table des utilisateurs
CREATE TABLE t_user (
    pk_user INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    lastname VARCHAR(100) NOT NULL,
    firstname VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    last_connection DATETIME NULL,
    role ENUM(
        'student',
        'professor',
        'administrator',
        'director'
    ) NOT NULL
);

-- Table des comments
CREATE TABLE t_comment (
    pk_comment INT AUTO_INCREMENT PRIMARY KEY,
    comment VARCHAR(200) NOT NULL,
    student_id INT NOT NULL,
    professor_id INT NOT NULL,
    date_creation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_comment_student FOREIGN KEY (student_id) REFERENCES t_user (pk_user) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_comment_prof FOREIGN KEY (professor_id) REFERENCES t_user (pk_user) ON DELETE CASCADE ON UPDATE CASCADE
);

INSERT INTO
    t_user (
        email,
        lastname,
        firstname,
        password,
        last_connection,
        role
    )
VALUES
    -- Élèves
    (
        'alice.durand@monecole.ch',
        'Durand',
        'Alice',
        'alice123',
        NULL,
        'student'
    ),
    (
        'marc.lemaire@monecole.ch',
        'Lemaire',
        'Marc',
        'marc123',
        NULL,
        'student'
    ),
    (
        'sara.bernard@monecole.ch',
        'Bernard',
        'Sara',
        'sara123',
        NULL,
        'student'
    ),

-- professors
(
    'paul.martin@monecole.ch',
    'Martin',
    'Paul',
    'paul123',
    NULL,
    'professor'
),
(
    'julie.rochat@monecole.ch',
    'Rochat',
    'Julie',
    'julie123',
    NULL,
    'professor'
),

-- administrator
(
    'admin@monecole.ch',
    'Jacquets',
    'Pascal',
    'admin123',
    NULL,
    'administrator'
),

-- director
(
    'director@monecole.ch',
    'Dupont',
    'Claire',
    'director123',
    NULL,
    'director'
);

INSERT INTO
    t_comment (
        comment,
        student_id,
        professor_id
    )
VALUES
    -- Alice (1)
    (
        'Très impliquée en classe et participe régulièrement aux discussions.',
        1,
        4
    ),
    (
        'Travail parfois rendu en retard, doit améliorer sa gestion du temps.',
        1,
        5
    ),

-- Marc (2)
(
    'Bon niveau technique mais manque de concentration sur certaines séances.',
    2,
    4
),
(
    'A fortement progressé ces dernières semaines, attitude très positive.',
    2,
    5
),

-- Sara (3)
(
    'Excellente autonameie et travail toujours soigné.',
    3,
    4
),
(
    'Difficultés à rester attentive en fin de journée, doit faire un effort.',
    3,
    5
),

-- Divers
(
    'Aide souvent ses camarades, comportement exemplaire.',
    1,
    4
),
(
    'Manque d’organisation dans son cahier, doit structurer ses notes.',
    2,
    5
);
