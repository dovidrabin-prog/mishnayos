// Disabled on purpose (security): the site's "ask" panel searches locally and never calls this endpoint.
module.exports = (req, res) => { res.statusCode = 410; res.setHeader("Content-Type", "application/json"); res.end('{"error":"gone"}'); };
