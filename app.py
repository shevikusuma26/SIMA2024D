from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import mysql.connector
import bcrypt
from datetime import datetime, timedelta
import os

app = Flask(__name__)
app.secret_key = 'sima2024d_secret_key'

# Enable CORS dengan konfigurasi yang lebih permisif
CORS(app, origins=["*"], methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"])

# Database configuration
db_config = {
    'host': 'localhost',
    'user': 'root',
    'password': '',  # Sesuaikan dengan MySQL Anda
    'database': 'sima_2024d'
}

def get_db_connection():
    try:
        conn = mysql.connector.connect(**db_config)
        return conn
    except mysql.connector.Error as err:
        print(f"Database connection error: {err}")
        return None

# ===== STATIC FILE ROUTES =====
@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    if os.path.exists(path):
        return send_from_directory('.', path)
    else:
        return "File not found", 404

@app.route('/assets/<path:path>')
def serve_assets(path):
    return send_from_directory('assets', path)

# ===== API ROUTES =====
@app.route('/api/test')
def test_api():
    return jsonify({
        'message': 'SIMA 2024D API is working!',
        'status': 'OK',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/login', methods=['POST', 'OPTIONS'])
def login():
    if request.method == 'OPTIONS':
        response = jsonify({'status': 'preflight'})
        response.headers.add('Access-Control-Allow-Origin', '*')
        response.headers.add('Access-Control-Allow-Headers', 'Content-Type')
        response.headers.add('Access-Control-Allow-Methods', 'POST, OPTIONS')
        return response
    
    try:
        if not request.is_json:
            return jsonify({'success': False, 'message': 'Content-Type must be application/json'}), 400
            
        data = request.get_json()
        print(f"Received login data: {data}")
        
        if not data:
            return jsonify({'success': False, 'message': 'No data received'}), 400
            
        nim = data.get('nim')
        password = data.get('password')
        
        if not nim or not password:
            return jsonify({'success': False, 'message': 'NIM dan password harus diisi'}), 400
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'success': False, 'message': 'Database connection failed'}), 500
        
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("SELECT * FROM users WHERE nim = %s", (nim,))
        user = cursor.fetchone()
        
        print(f"User found: {user}")
        
        if user:
            # Verifikasi password
            stored_password = user['password']
            if isinstance(stored_password, str):
                stored_password = stored_password.encode('utf-8')
            
            if bcrypt.checkpw(password.encode('utf-8'), stored_password):
                return jsonify({
                    'success': True,
                    'message': 'Login berhasil',
                    'user': {
                        'id': user['id'],
                        'nim': user['nim'],
                        'name': user['name']
                    }
                })
            else:
                return jsonify({'success': False, 'message': 'Password salah'}), 401
        else:
            return jsonify({'success': False, 'message': 'NIM tidak ditemukan'}), 404
            
    except Exception as e:
        print(f"Login error: {e}")
        return jsonify({'success': False, 'message': f'Server error: {str(e)}'}), 500
    finally:
        if 'cursor' in locals():
            cursor.close()
        if conn:
            conn.close()

# ===== TASK MANAGEMENT API =====
@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    """Get semua tasks untuk user yang login"""
    try:
        user_nim = request.args.get('user_nim')
        print(f"🔍 Fetching tasks for user: {user_nim}")
        
        if not user_nim:
            return jsonify({'success': False, 'message': 'User NIM required'}), 400
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'success': False, 'message': 'Database connection failed'}), 500
        
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("""
            SELECT * FROM tasks 
            WHERE user_nim = %s 
            ORDER BY 
                completed ASC,
                FIELD(priority, 'high', 'medium', 'low'),
                deadline ASC
        """, (user_nim,))
        
        tasks = cursor.fetchall()
        print(f"✅ Found {len(tasks)} tasks for user {user_nim}")
        
        # Format dates untuk response
        for task in tasks:
            if task['deadline']:
                task['deadline'] = task['deadline'].isoformat()
            if task['created_at']:
                task['created_at'] = task['created_at'].isoformat()
            if task['completed_at']:
                task['completed_at'] = task['completed_at'].isoformat()
            if task['updated_at']:
                task['updated_at'] = task['updated_at'].isoformat()
        
        return jsonify({'success': True, 'tasks': tasks})
        
    except Exception as e:
        print(f"❌ Get tasks error: {e}")
        return jsonify({'success': False, 'message': f'Server error: {str(e)}'}), 500
    finally:
        if 'cursor' in locals():
            cursor.close()
        if conn:
            conn.close()
@app.route('/api/tasks', methods=['POST'])
def create_task():
    """Buat task baru"""
    print("=" * 50)
    print("📝 CREATE TASK API CALLED")
    
    try:
        if not request.is_json:
            print("❌ ERROR: Not JSON")
            return jsonify({'success': False, 'message': 'Content-Type must be application/json'}), 400
            
        data = request.get_json()
        print(f"📦 Received data: {data}")
        
        # Extract data dengan default values
        user_nim = data.get('user_nim')
        title = data.get('title')
        description = data.get('description', '')
        deadline = data.get('deadline')
        priority = data.get('priority', 'medium')
        
        print(f"📋 Parsed data - NIM: {user_nim}, Title: {title}, Deadline: {deadline}")
        
        # Validasi required fields
        if not user_nim:
            print("❌ ERROR: user_nim required")
            return jsonify({'success': False, 'message': 'User NIM required'}), 400
            
        if not title or not title.strip():
            print("❌ ERROR: title required")
            return jsonify({'success': False, 'message': 'Title required'}), 400
            
        if not deadline:
            print("❌ ERROR: deadline required")
            return jsonify({'success': False, 'message': 'Deadline required'}), 400
        
        # Koneksi database
        conn = get_db_connection()
        if not conn:
            print("❌ ERROR: Database connection failed")
            return jsonify({'success': False, 'message': 'Database connection failed'}), 500
        
        cursor = conn.cursor()
        
        print("💾 Inserting into database...")
        
        # Insert ke database
        cursor.execute("""
            INSERT INTO tasks (user_nim, title, description, deadline, priority, created_at, updated_at)
            VALUES (%s, %s, %s, %s, %s, NOW(), NOW())
        """, (user_nim, title.strip(), description.strip(), deadline, priority))
        
        conn.commit()
        task_id = cursor.lastrowid
        
        print(f"✅ SUCCESS: Task created with ID: {task_id}")
        
        return jsonify({
            'success': True,
            'message': 'Task berhasil dibuat',
            'task_id': task_id
        })
        
    except mysql.connector.Error as err:
        print(f"❌ DATABASE ERROR: {err}")
        return jsonify({'success': False, 'message': f'Database error: {str(err)}'}), 500
        
    except Exception as e:
        print(f"❌ SERVER ERROR: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'success': False, 'message': f'Server error: {str(e)}'}), 500
        
    finally:
        if 'cursor' in locals():
            cursor.close()
        if 'conn' in locals() and conn:
            conn.close()
        print("=" * 50)
@app.route('/api/tasks/<int:task_id>/complete', methods=['PUT'])
def complete_task(task_id):
    """Tandai task sebagai selesai"""
    try:
        print(f"✅ Completing task ID: {task_id}")
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'success': False, 'message': 'Database connection failed'}), 500
        
        cursor = conn.cursor()
        
        cursor.execute("""
            UPDATE tasks 
            SET completed = TRUE, completed_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
            WHERE id = %s
        """, (task_id,))
        
        conn.commit()
        
        if cursor.rowcount == 0:
            return jsonify({'success': False, 'message': 'Task tidak ditemukan'}), 404
        
        print(f"✅ Task {task_id} marked as completed")
        return jsonify({'success': True, 'message': 'Task berhasil diselesaikan'})
        
    except Exception as e:
        print(f"❌ Complete task error: {e}")
        return jsonify({'success': False, 'message': f'Server error: {str(e)}'}), 500
    finally:
        if 'cursor' in locals():
            cursor.close()
        if conn:
            conn.close()
@app.route('/api/tasks/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    """Update task details"""
    try:
        if not request.is_json:
            return jsonify({'success': False, 'message': 'Content-Type must be application/json'}), 400
            
        data = request.get_json()
        print(f"✏️ Updating task {task_id} with data: {data}")
        
        user_nim = data.get('user_nim')
        title = data.get('title')
        description = data.get('description', '')
        deadline = data.get('deadline')
        priority = data.get('priority', 'medium')
        
        if not user_nim or not title or not deadline:
            return jsonify({'success': False, 'message': 'User NIM, title, dan deadline harus diisi'}), 400
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'success': False, 'message': 'Database connection failed'}), 500
        
        cursor = conn.cursor()
        
        cursor.execute("""
            UPDATE tasks 
            SET title = %s, description = %s, deadline = %s, priority = %s, updated_at = CURRENT_TIMESTAMP
            WHERE id = %s AND user_nim = %s
        """, (title, description, deadline, priority, task_id, user_nim))
        
        conn.commit()
        
        if cursor.rowcount == 0:
            return jsonify({'success': False, 'message': 'Task tidak ditemukan'}), 404
        
        print(f"✅ Task {task_id} updated successfully")
        return jsonify({'success': True, 'message': 'Task berhasil diperbarui'})
        
    except Exception as e:
        print(f"❌ Update task error: {e}")
        return jsonify({'success': False, 'message': f'Server error: {str(e)}'}), 500
    finally:
        if 'cursor' in locals():
            cursor.close()
        if conn:
            conn.close()
@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    """Hapus task"""
    try:
        print(f"🗑️ Deleting task ID: {task_id}")
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'success': False, 'message': 'Database connection failed'}), 500
        
        cursor = conn.cursor()
        
        cursor.execute("DELETE FROM tasks WHERE id = %s", (task_id,))
        
        conn.commit()
        
        if cursor.rowcount == 0:
            return jsonify({'success': False, 'message': 'Task tidak ditemukan'}), 404
        
        print(f"✅ Task {task_id} deleted successfully")
        return jsonify({'success': True, 'message': 'Task berhasil dihapus'})
        
    except Exception as e:
        print(f"❌ Delete task error: {e}")
        return jsonify({'success': False, 'message': f'Server error: {str(e)}'}), 500
    finally:
        if 'cursor' in locals():
            cursor.close()
        if conn:
            conn.close()

@app.route('/api/tasks/stats', methods=['GET'])
def get_task_stats():
    """Get statistik tasks untuk user"""
    try:
        user_nim = request.args.get('user_nim')
        print(f"📊 Getting stats for user: {user_nim}")
        
        if not user_nim:
            return jsonify({'success': False, 'message': 'User NIM required'}), 400
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'success': False, 'message': 'Database connection failed'}), 500
        
        cursor = conn.cursor()
        
        # Total tasks
        cursor.execute("SELECT COUNT(*) FROM tasks WHERE user_nim = %s", (user_nim,))
        total_tasks = cursor.fetchone()[0]
        
        # Pending tasks
        cursor.execute("SELECT COUNT(*) FROM tasks WHERE user_nim = %s AND completed = FALSE", (user_nim,))
        pending_tasks = cursor.fetchone()[0]
        
        # Completed tasks
        cursor.execute("SELECT COUNT(*) FROM tasks WHERE user_nim = %s AND completed = TRUE", (user_nim,))
        completed_tasks = cursor.fetchone()[0]
        
        # Urgent tasks (deadline <= 3 hari dan belum selesai)
        urgent_date = (datetime.now() + timedelta(days=3)).date()
        cursor.execute("""
            SELECT COUNT(*) FROM tasks 
            WHERE user_nim = %s AND completed = FALSE AND deadline <= %s
        """, (user_nim, urgent_date))
        urgent_tasks = cursor.fetchone()[0]
        
        stats = {
            'total': total_tasks,
            'pending': pending_tasks,
            'completed': completed_tasks,
            'urgent': urgent_tasks
        }
        
        print(f"✅ Stats for {user_nim}: {stats}")
        
        return jsonify({
            'success': True,
            'stats': stats
        })
        
    except Exception as e:
        print(f"❌ Get task stats error: {e}")
        return jsonify({'success': False, 'message': f'Server error: {str(e)}'}), 500
    finally:
        if 'cursor' in locals():
            cursor.close()
        if conn:
            conn.close()

if __name__ == '__main__':
    print("=" * 50)
    print("SIMA 2024D Server Starting...")
    print("Server will serve both API and Static Files")
    print("Access at: http://localhost:5000")
    print("API Test: http://localhost:5000/api/test")
    print("=" * 50)
    app.run(debug=True, port=5000, host='0.0.0.0')