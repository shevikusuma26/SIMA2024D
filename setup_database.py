import mysql.connector
import bcrypt

def setup_database():
    try:
        # Koneksi ke MySQL
        conn = mysql.connector.connect(
            host='localhost',
            user='root',
            password=''  # Sesuaikan dengan password MySQL Anda
        )
        cursor = conn.cursor()
        
        # Buat database jika belum ada
        cursor.execute("CREATE DATABASE IF NOT EXISTS sima_2024d")
        cursor.execute("USE sima_2024d")
        
        print("✅ Database created successfully")
        
        # Buat tabel users
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nim VARCHAR(20) UNIQUE NOT NULL,
                name VARCHAR(100) NOT NULL,
                password VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        
        print("✅ Users table created successfully")
        
        # Insert data users dengan password yang di-hash
        default_password = "password123"
        hashed_password = bcrypt.hashpw(default_password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        
        # Insert satu user untuk testing
        test_user = ('24091397107', 'Shevi Kusuma Wardani', hashed_password)
        
        cursor.execute(
            "INSERT IGNORE INTO users (nim, name, password) VALUES (%s, %s, %s)",
            test_user
        )
        
        conn.commit()
        print("✅ Test user inserted successfully")
        print(f"✅ Default password: {default_password}")
        
        # Verifikasi
        cursor.execute("SELECT COUNT(*) as count FROM users")
        result = cursor.fetchone()
        print(f"✅ Total users: {result[0]}")
        
    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        if 'cursor' in locals():
            cursor.close()
        if conn:
            conn.close()

if __name__ == '__main__':
    setup_database()