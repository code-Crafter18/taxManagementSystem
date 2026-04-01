CREATE DATABASE TaxManagementSystem;
USE TaxManagementSystem;

CREATE TABLE User (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) NOT NULL,
    address TEXT NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE Admin (
    admin_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL
);

CREATE TABLE TaxType (
    tax_type_id INT PRIMARY KEY AUTO_INCREMENT,
    type_name VARCHAR(100) NOT NULL,
    rate DECIMAL(5,2) NOT NULL
);

CREATE TABLE TaxAccount (
    account_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    PAN_no VARCHAR(20) UNIQUE NOT NULL,
    GSTIN_no VARCHAR(20),
    tax_category VARCHAR(50) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES User(user_id)
);

CREATE TABLE Transaction (
    transaction_id INT PRIMARY KEY AUTO_INCREMENT,
    account_id INT NOT NULL,
    type VARCHAR(50) NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    date DATE NOT NULL,
    source_of_income VARCHAR(100) NOT NULL,
    FOREIGN KEY (account_id) REFERENCES TaxAccount(account_id)
);

CREATE TABLE TaxReturn (
    return_id INT PRIMARY KEY AUTO_INCREMENT,
    account_id INT NOT NULL,
    tax_type_id INT NOT NULL,
    return_no VARCHAR(50) UNIQUE NOT NULL,
    financial_year VARCHAR(15) NOT NULL,
    total_income DECIMAL(12,2) NOT NULL,
    tax_paid DECIMAL(12,2) NOT NULL,
    tax_payable DECIMAL(12,2) NOT NULL,
    filing_date DATE NOT NULL,
    status VARCHAR(30) NOT NULL,
    FOREIGN KEY (account_id) REFERENCES TaxAccount(account_id),
    FOREIGN KEY (tax_type_id) REFERENCES TaxType(tax_type_id)
);

CREATE TABLE TaxPayment (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    return_id INT NOT NULL,
    payment_date DATE NOT NULL,
    amount_paid DECIMAL(12,2) NOT NULL,
    mode VARCHAR(30) NOT NULL,
    status VARCHAR(30) NOT NULL,
    FOREIGN KEY (return_id) REFERENCES TaxReturn(return_id)
);

CREATE TABLE Admin_Manages_Returns (
    admin_id INT NOT NULL,
    return_id INT NOT NULL,
    PRIMARY KEY (admin_id, return_id),
    FOREIGN KEY (admin_id) REFERENCES Admin(admin_id),
    FOREIGN KEY (return_id) REFERENCES TaxReturn(return_id)
);
