from flask import Blueprint, jsonify
from database.db import get_connection

analytics_bp = Blueprint('analytics', __name__)


@analytics_bp.route('/analytics', methods=['GET'])
def analytics():
    conn = get_connection()

    completed = conn.execute(
        'SELECT COUNT(*) as count FROM tasks WHERE completed = 1'
    ).fetchone()['count']

    pending = conn.execute(
        'SELECT COUNT(*) as count FROM tasks WHERE completed = 0'
    ).fetchone()['count']

    total = completed + pending

    productivity = 0

    if total > 0:
        productivity = round((completed / total) * 100)

    conn.close()

    return jsonify({
        'completed': completed,
        'pending': pending,
        'productivity': productivity
    })