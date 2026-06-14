export default async function handler(req, res) {
    if (req.method === 'GET') {
        const mode = req.query['hub.mode'];
        const token = req.query['hub.verify_token'];
        const challenge = req.query['hub.challenge'];

        if (mode && token === process.env.VERIFY_TOKEN) {
            return res.status(200).send(challenge);
        }
        return res.status(403).end();
    }

    if (req.method === 'POST') {
        const body = req.body;
        console.log("New Message Received:", JSON.stringify(body, null, 2));
        return res.status(200).send('EVENT_RECEIVED');
    }

    res.status(405).end();
}
