import flask
import requests

def main():
    id = flask.request.args.get('id', '1')
    r = requests.get(f'https://swapi.dev/api/people/{id}')
    data = r.json()
    data['source'] = 'git'
    data['runtime'] = 'python314'
    return flask.jsonify(data)
