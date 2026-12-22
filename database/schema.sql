IF DB_ID('candidate_management') IS NULL
    CREATE DATABASE candidate_management;
GO
USE candidate_management;
GO

-- Run this schema once on a new database. It does not drop existing tables.
CREATE TABLE Users (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    email NVARCHAR(150) NOT NULL UNIQUE,
    password NVARCHAR(255) NOT NULL,
    role NVARCHAR(20) NOT NULL CONSTRAINT DF_Users_Role DEFAULT 'RECRUITER',
    isActive BIT NOT NULL CONSTRAINT DF_Users_Active DEFAULT 1,
    createdAt DATETIME2 NOT NULL CONSTRAINT DF_Users_Created DEFAULT GETDATE(),
    updatedAt DATETIME2 NOT NULL CONSTRAINT DF_Users_Updated DEFAULT GETDATE(),
    CONSTRAINT CK_Users_Role CHECK (role IN ('ADMIN','RECRUITER'))
);
CREATE TABLE Candidates (
    id INT IDENTITY(1,1) PRIMARY KEY,
    firstName NVARCHAR(100) NOT NULL,
    lastName NVARCHAR(100) NOT NULL,
    email NVARCHAR(150) NOT NULL UNIQUE,
    phone NVARCHAR(20) NOT NULL,
    experience DECIMAL(4,1) NOT NULL,
    currentCompany NVARCHAR(150) NULL,
    status NVARCHAR(30) NOT NULL CONSTRAINT DF_Candidates_Status DEFAULT 'ACTIVE',
    createdAt DATETIME2 NOT NULL CONSTRAINT DF_Candidates_Created DEFAULT GETDATE(),
    updatedAt DATETIME2 NOT NULL CONSTRAINT DF_Candidates_Updated DEFAULT GETDATE(),
    CONSTRAINT CK_Candidates_Experience CHECK (experience >= 0 AND experience <= 99.9),
    CONSTRAINT CK_Candidates_Status CHECK (status IN ('ACTIVE','INACTIVE','SHORTLISTED','REJECTED'))
);
CREATE TABLE Skills (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL UNIQUE,
    createdAt DATETIME2 NOT NULL CONSTRAINT DF_Skills_Created DEFAULT GETDATE(),
    updatedAt DATETIME2 NOT NULL CONSTRAINT DF_Skills_Updated DEFAULT GETDATE()
);
CREATE TABLE CandidateSkills (
    id INT IDENTITY(1,1) PRIMARY KEY,
    candidateId INT NOT NULL,
    skillId INT NOT NULL,
    CONSTRAINT FK_CandidateSkills_Candidates FOREIGN KEY (candidateId)
        REFERENCES Candidates(id) ON DELETE CASCADE,
    CONSTRAINT FK_CandidateSkills_Skills FOREIGN KEY (skillId)
        REFERENCES Skills(id) ON DELETE CASCADE,
    CONSTRAINT UQ_CandidateSkills UNIQUE (candidateId, skillId)
);
CREATE INDEX IX_Candidates_Status ON Candidates(status);
CREATE INDEX IX_CandidateSkills_SkillId ON CandidateSkills(skillId);
GO

INSERT INTO Skills (name)
VALUES ('JavaScript'),('TypeScript'),('Angular'),('React.js'),('Node.js'),
       ('Express.js'),('MongoDB'),('SQL Server'),('MySQL'),('Python');
GO
