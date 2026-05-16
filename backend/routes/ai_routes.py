from flask import Blueprint, jsonify
from database.db import get_connection

ai_bp = Blueprint('ai', __name__)


@ai_bp.route('/ai-feedback', methods=['GET'])
def ai_feedback():
    conn = get_connection()

    completed = conn.execute(
        'SELECT COUNT(*) as count FROM tasks WHERE completed = 1'
    ).fetchone()['count']

    pending = conn.execute(
        'SELECT COUNT(*) as count FROM tasks WHERE completed = 0'
    ).fetchone()['count']

    conn.close()

    if completed > pending:
        message = 'Amazing work, Hunter! Your productivity is increasing!'
    elif pending > completed:
        message = 'Too many pending quests! Complete your missions!'
    else:
        message = 'Balanced progress. Keep moving forward!'

    return jsonify({
        'message': message
    })