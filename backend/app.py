from flask import Flask
from flask_cors import CORS

from routes.task_routes import task_bp
from routes.analytics_routes import analytics_bp
from routes.ai_routes import ai_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(task_bp)
app.register_blueprint(analytics_bp)
app.register_blueprint(ai_bp)


@app.route('/')
def home():
    return {
        "message": "TaskFlow Anime Backend Running"
    }


if __name__ == '__main__':
    app.run(debug=True)