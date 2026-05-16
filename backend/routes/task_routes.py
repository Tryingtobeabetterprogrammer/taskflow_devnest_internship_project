# pyrefly: ignore [missing-import]
from flask import Blueprint, request, jsonify
from database.db import get_connection
from services.xp_service import calculate_xp


task_bp = Blueprint('tasks', __name__)


@task_bp.route('/tasks', methods=['GET'])
def get_tasks():
    conn = get_connection()
    tasks = conn.execute('SELECT * FROM tasks').fetchall()
    conn.close()

    return jsonify([dict(task) for task in tasks])


@task_bp.route('/tasks', methods=['POST'])
def add_task():
    data = request.json

    title = data.get('title')
    priority = data.get('priority')
    deadline = data.get('deadline')
    xp = data.get('xp', 10)

    conn = get_connection()

    conn.execute(
        'INSERT INTO tasks(title, priority, deadline, xp) VALUES (?, ?, ?, ?)',
        (title, priority, deadline, xp)
    )

    conn.commit()
    conn.close()

    return jsonify({
        'message': 'Task Added'
    })


@task_bp.route('/tasks/<int:id>', methods=['PUT'])
def complete_task(id):
    conn = get_connection()

    # Fetch task priority to calculate XP in Python
    task = conn.execute('SELECT priority FROM tasks WHERE id = ?', (id,)).fetchone()
    final_xp = calculate_xp(task['priority']) if task else 10

    conn.execute(
        'UPDATE tasks SET completed = 1, completed_at = CURRENT_TIMESTAMP, xp = ? WHERE id = ?',
        (final_xp, id)
    )


    conn.commit()
    conn.close()

    return jsonify({
        'message': 'Task Completed'
    })


@task_bp.route('/tasks/<int:id>', methods=['DELETE'])
def delete_task(id):
    conn = get_connection()

    conn.execute(
        'DELETE FROM tasks WHERE id = ?',
        (id,)
    )

    conn.commit()
    conn.close()

    return jsonify({
        'message': 'Task Deleted'
    })
