from flask import Flask, render_template

# Minimal Flask app that only serves templates. No database or business logic here.
app = Flask(__name__, template_folder='templates', static_folder='static')


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/players')
def players():
    return render_template('players.html')


@app.route('/game')
def game():
    return render_template('game.html')


@app.route('/wheel')
def wheel():
    return render_template('wheel.html')


@app.route('/stats')
def stats():
    return render_template('stats.html')


if __name__ == '__main__':
    # Development server. In production use a proper WSGI server.
    app.run(debug=True, host='0.0.0.0')

