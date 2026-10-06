# Tax Management System

A full-stack tax management application that provides a user-friendly interface for individuals to register, file tax returns, make payments, and view their history. The system also features an administrative dashboard for managing user accounts and overseeing all tax filings. It's a complete solution designed to streamline and digitize the entire tax management process.

---

## Features

### User Features
- **User Registration & Authentication** - Secure signup and login with email/password
- **Tax Account Management** - Create and manage tax accounts with PAN/GSTIN details
- **Tax Return Filing** - File tax returns with financial year, income, tax calculations
- **Payment Processing** - Make tax payments with multiple payment modes tracking
- **History & Tracking** - View filed returns, payment history, and status updates

### Admin Features
- **Admin Authentication** - Separate admin login system
- **Return Management** - View all tax returns across users
- **Status Updates** - Update return statuses (Pending, Approved, Rejected, etc.)
- **Admin Assignment** - Assign admins to manage specific returns

---

## Tech Stack

### Backend
- **Framework:** Flask (Python)
- **Database:** MySQL
- **API:** RESTful endpoints with JSON
- **CORS:** Enabled for frontend integration

### Frontend
- **Framework:** React 19 with Vite
- **Routing:** React Router DOM v7
- **HTTP Client:** Axios
- **Build Tool:** Vite
- **Linting:** ESLint with React hooks plugin

### Database Schema
- **User** - User accounts and profiles
- **Admin** - Administrator accounts with roles
- **TaxType** - Tax categories and rates
- **TaxAccount** - User tax accounts (PAN, GSTIN, category)
- **Transaction** - Income/expense transactions
- **TaxReturn** - Filed tax returns with status tracking
- **TaxPayment** - Payment records linked to returns
- **Admin_Manages_Returns** - Many-to-many admin-return assignments

---

## Project Structure

```
taxManagementSystem/
├── backend/
│   ├── app.py          # Flask application with all API endpoints
│   └── db.sql          # MySQL database schema
└── frontend/
    ├── src/            # React source code
    ├── public/         # Static assets
    ├── index.html      # Entry HTML
    ├── package.json    # Dependencies and scripts
    ├── vite.config.js  # Vite configuration
    └── eslint.config.js # ESLint configuration
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register new user |
| POST | `/login` | User login |
| POST | `/admin_login` | Admin login |

### Tax Accounts
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/accounts` | Create tax account |
| GET | `/api/accounts/user/:user_id` | Get user's tax accounts |

### Tax Returns
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/file_return` | File a new tax return |
| GET | `/get_returns/:account_id` | Get returns for an account |
| GET | `/api/admin/all_returns` | Admin: Get all returns |
| PUT | `/api/admin/return/:return_id` | Admin: Update return status |

### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/make_payment` | Record a tax payment |
| GET | `/get_payments/:return_id` | Get payments for a return |
| GET | `/api/payments/user/:user_id` | Get all payments for a user |

### Tax Types
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/taxtypes` | Get all tax types |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/assign_admin` | Assign admin to a return |

---

## Getting Started

### Prerequisites
- Python 3.8+
- MySQL Server
- Node.js 18+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd taxManagementSystem/backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install flask flask-cors mysql-connector-python
   ```

4. **Set up the database:**
   ```bash
   mysql -u root -p < db.sql
   ```
   
   Or manually run the SQL commands in `db.sql` to create the database and tables.

5. **Configure database connection** in `app.py`:
   ```python
   db = mysql.connector.connect(
       host="localhost",
       user="root",
       password="your_password",  # Update this
       database="TaxManagementSystem"
   )
   ```

6. **Run the Flask server:**
   ```bash
   python app.py
   ```
   Server starts at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd taxManagementSystem/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Frontend runs at `http://localhost:5173` (default Vite port)

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## Database Configuration

The system uses MySQL with the following default configuration in `app.py`:

```python
host="localhost"
user="root"
password=""  # Set your MySQL root password
database="TaxManagementSystem"
```

**Important:** Update the database credentials in `app.py` before running the application.

---

## Usage Flow

1. **User Registration** → Create account with personal details
2. **Login** → Authenticate to access dashboard
3. **Create Tax Account** → Add PAN/GSTIN and tax category
4. **File Returns** → Submit tax returns for financial years
5. **Make Payments** → Pay taxes due with payment tracking
6. **View History** → Track all returns and payments

**Admin Flow:**
1. **Admin Login** → Separate admin authentication
2. **View All Returns** → Dashboard of all user filings
3. **Update Status** → Approve/Reject/Process returns
4. **Assign Admins** → Delegate return management

---

## Security Notes

> ⚠️ **Current Implementation Notes:**
> - Passwords are stored in plain text (should be hashed with bcrypt)
> - No JWT token-based authentication implemented
> - SQL queries use parameterized statements (good practice)
> - CORS is enabled for all origins (configure for production)

**Recommended improvements for production:**
- Implement password hashing (bcrypt)
- Add JWT-based authentication
- Add input validation and sanitization
- Configure CORS for specific origins
- Add rate limiting
- Use environment variables for database credentials
- Enable HTTPS

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Support

For issues and feature requests, please open a GitHub issue.