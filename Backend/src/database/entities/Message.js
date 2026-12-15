const { default: mongoose } = require("mongoose");
const validator = require("validator");

let MessageSchema = new mongoose.Schema(
  {
    roomId: {
      type: mongoose.Types.ObjectId,
      ref: 'RoomChat'
    },
    senderId: {
      type: mongoose.Types.ObjectId,
      ref: 'User'
    },
    content: String,
    attachment: {
      type: mongoose.Types.ObjectId,
      ref: 'File'
    },
    status: {
      type: String,
      validate: {
        validator: function(newStatus) {
          return ['SENT', 'DELIVERED', 'SEEN'].includes(newStatus);
      },
      message: "Invalid Status! Status must be 'SENT', DELIVERED or 'SEEN'"
    }
    }
},
{ timestamps: true }
)

MessageSchema.index({
  roomId: 1,
  createdAt: -1,
  _id: -1,
});

const MessageModel = mongoose.model("Message", MessageSchema);

module.exports = {
  MessageModel, MessageSchema
};