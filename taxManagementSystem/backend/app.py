from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from datetime import datetime

app = Flask(__name__)
CORS(app) 

try:
    db = mysql.connector.connect(
        host="localhost",
        user="root",
        password="", 
        database="" 
    )
    cursor = db.cursor(dictionary=True)
    print("✅ MySQL Database connected successfully")
except mysql.connector.Error as err:
    print(f"❌ ERROR CONNECTING TO DATABASE: {err}")
    exit(1)


@app.before_request
def check_db_connection():
    if not db.is_connected():
        db.reconnect(attempts=1, delay=1)
        print("✅ Database reconnected successfully.")

@app.route('/register', methods=['POST'])
def register_user():
    data = request.json
    try:
        name = data.get('name', '').strip()
        email = data.get('email', '').strip()
        phone = data.get('phone', '').strip()
        address = data.get('address', '').strip()
        password = data.get('password', '').strip()

        if not all([name, email, phone, address, password]):
            return jsonify({"message": "Missing required fields"}), 400

        query = "INSERT INTO User (name, email, phone, address, password) VALUES (%s, %s, %s, %s, %s)"
        values = (name, email, phone, address, password)
        cursor.execute(query, values)
        db.commit()
        return jsonify({"message": "User registered successfully"}), 201
    except mysql.connector.Error as err:
        db.rollback()
        return jsonify({"message": f"Database error: {err}"}), 500

@app.route('/login', methods=['POST'])
def login_user():
    try:
        data = request.json
        
        email = data.get('email', '').strip()
        password = data.get('password', '').strip()

        if not all([email, password]):
            return jsonify({"message": "Email and password are required"}), 400

        query = "SELECT * FROM User WHERE email=%s AND password=%s"
        values = (email, password)
        cursor.execute(query, values)
        user = cursor.fetchone()
        if user:
            return jsonify({"message": "Login successful", "user": user})
        return jsonify({"message": "Invalid credentials"}), 401
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/api/accounts', methods=['POST'])
def create_tax_account():
    data = request.json
    try:
        query = "INSERT INTO TaxAccount (user_id, PAN_no, GSTIN_no, tax_category) VALUES (%s, %s, %s, %s)"
        values = (data['user_id'], data['PAN_no'], data.get('GSTIN_no'), data['tax_category'])
        cursor.execute(query, values)
        db.commit()
        return jsonify({"message": "Tax Account created successfully"}), 201
    except mysql.connector.Error as err:
        db.rollback()
        return jsonify({"message": f"Database error: {err}"}), 500

@app.route('/api/accounts/user/<int:user_id>', methods=['GET'])
def get_account_by_user(user_id):
    try:
        query = "SELECT * FROM TaxAccount WHERE user_id = %s"
        cursor.execute(query, (user_id,))
        accounts = cursor.fetchall() 
        return jsonify(accounts)
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/file_return', methods=['POST'])
def file_tax_return():
    data = request.json
    filing_date = datetime.now().strftime('%Y-%m-%d')
    try:
        query = """
            INSERT INTO TaxReturn (account_id, tax_type_id, return_no, financial_year, total_income, 
            tax_paid, tax_payable, filing_date, status) 
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        """
        values = (data['account_id'], data['tax_type_id'], data['return_no'], data['financial_year'],
                  data['total_income'], data['tax_paid'], data['tax_payable'], filing_date, data['status'])
        cursor.execute(query, values)
        db.commit()
        return jsonify({"message": "Tax return filed successfully", "filing_date": filing_date}), 201
    except mysql.connector.Error as err:
        db.rollback()
        return jsonify({"message": f"Database error: {err}"}), 500

@app.route('/get_returns/<int:account_id>', methods=['GET'])
def get_returns(account_id):
    try:
        query = "SELECT * FROM TaxReturn WHERE account_id=%s"
        cursor.execute(query, (account_id,))
        returns = cursor.fetchall()
        return jsonify(returns)
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/api/taxtypes', methods=['GET'])
def get_tax_types():
    try:
        query = "SELECT * FROM TaxType"
        cursor.execute(query)
        types = cursor.fetchall()
        return jsonify(types)
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/make_payment', methods=['POST'])
def make_payment():
    data = request.json
    payment_date = datetime.now().strftime('%Y-%m-%d')
    
    return_id = data.get('return_id')
    amount_paid = data.get('amount_paid')
    mode = data.get('mode')
    status = data.get('status')

    if not all([return_id, amount_paid, mode, status]):
        return jsonify({"message": "Missing required payment data"}), 400

    try:
        update_query = "UPDATE TaxReturn SET tax_paid = tax_paid + %s WHERE return_id = %s"
        cursor.execute(update_query, (amount_paid, return_id))
        
        insert_query = "INSERT INTO TaxPayment (return_id, payment_date, amount_paid, mode, status) VALUES (%s, %s, %s, %s, %s)"
        values = (return_id, payment_date, amount_paid, mode, status)
        cursor.execute(insert_query, values)
        
        db.commit()
        
        return jsonify({"message": "Payment recorded successfully", "payment_date": payment_date}), 201
        
    except mysql.connector.Error as err:
        db.rollback()
        return jsonify({"message": f"Database error: {err}"}), 500
    except Exception as e:
        db.rollback()
        return jsonify({"message": str(e)}), 500

@app.route('/get_payments/<int:return_id>', methods=['GET'])
def get_payments(return_id):
    try:
        query = "SELECT * FROM TaxPayment WHERE return_id=%s"
        cursor.execute(query, (return_id,))
        payments = cursor.fetchall()
        return jsonify(payments)
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/api/payments/user/<int:user_id>', methods=['GET'])
def get_all_user_payments(user_id):
    try:
        query = """
            SELECT p.*, r.return_no, r.financial_year
            FROM TaxPayment p
            JOIN TaxReturn r ON p.return_id = r.return_id
            JOIN TaxAccount a ON r.account_id = a.account_id
            WHERE a.user_id = %s
            ORDER BY p.payment_date DESC
        """
        cursor.execute(query, (user_id,))
        payments = cursor.fetchall()
        return jsonify(payments)
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/admin_login', methods=['POST'])
def admin_login():
    try:
        data = request.json
        
        email = data.get('email', '').strip()
        password = data.get('password', '').strip()
        
        if not all([email, password]):
            return jsonify({"message": "Email and password are required"}), 400

        query = "SELECT * FROM Admin WHERE email=%s AND password=%s"
        values = (email, password)
        
        cursor.execute(query, values)
        admin = cursor.fetchone()
        
        if admin:
            return jsonify({"message": "Admin login successful", "admin": admin})
            
        return jsonify({"message": "Invalid admin credentials"}), 401
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/api/admin/all_returns', methods=['GET'])
def get_all_returns():
    try:
        query = "SELECT * FROM TaxReturn ORDER BY filing_date DESC"
        cursor.execute(query)
        returns = cursor.fetchall()
        return jsonify(returns)
    except Exception as e:
        return jsonify({"message": str(e)}), 500
        
@app.route('/api/admin/return/<int:return_id>', methods=['PUT'])
def update_return_status(return_id):
    data = request.json
    try:
        if 'status' not in data:
            return jsonify({"message": "Missing 'status' in request body"}), 400
            
        query = "UPDATE TaxReturn SET status = %s WHERE return_id = %s"
        values = (data['status'], return_id)
        cursor.execute(query, values)
        db.commit()
        
        if cursor.rowcount == 0:
            return jsonify({"message": "No return found with that ID"}), 404
            
        return jsonify({"message": f"Return {return_id} status updated to {data['status']}"})
    except mysql.connector.Error as err:
        db.rollback()
        return jsonify({"message": f"Database error: {err}"}), 500
    except Exception as e:
        db.rollback()
        return jsonify({"message": str(e)}), 500

@app.route('/assign_admin', methods=['POST'])
def assign_admin():
    data = request.json
    try:
        query = "INSERT INTO Admin_Manages_Returns (admin_id, return_id) VALUES (%s, %s)"
        values = (data['admin_id'], data['return_id'])
        cursor.execute(query, values)
        db.commit()
        return jsonify({"message": "Admin assigned to manage tax return"})
    except mysql.connector.Error as err:
        db.rollback()
        return jsonify({"message": f"Database error: {err}"}), 500

if __name__ == "__main__":
    print("🚀 Flask server starting...")
    app.run(debug=True)