const Message = require('../models/Message');
const Pusher = require('pusher');

// Production Security: Load runtime keys via process.env
const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID,
  key: process.env.PUSHER_KEY,
  secret: process.env.PUSHER_SECRET,
  cluster: process.env.PUSHER_CLUSTER,
  useTLS: true
});

const startChangeStream = () => {
  // Resilient Event Streaming: Watch for insert events
  const messageStream = Message.watch([
    { $match: { operationType: 'insert' } }
  ]);

  messageStream.on('change', async (change) => {
    const doc = change.fullDocument;
    
    // Broadcast full document _id for stable React keys
    await pusher.trigger(`room-${doc.roomId}`, 'chat-message', {
      _id: doc._id.toString(),
      text: doc.text,
      senderName: doc.senderName,
      role: doc.role,
      createdAt: doc.createdAt
    });
  });

  console.log('MongoDB Change Stream started');
};

module.exports = startChangeStream;