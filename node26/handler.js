const axios = require('axios');

module.exports = {
  main: async function(req, res) {
    const id = req.query.id || '1';
    const { data } = await axios.get(`https://swapi.dev/api/people/${id}`);
    res.json({ source: 'git', runtime: 'nodejs26', data });
  }
}
