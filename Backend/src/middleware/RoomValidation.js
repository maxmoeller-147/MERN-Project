
const { RoomChatModel } = require("../database/entities/RoomChat");
const { UserModel } = require("../database/entities/User");

async function viewAllRooms(request, response, next) {
  try {
    const requestUserId = request.authentication?.id;

    if (!requestUserId) {
      return next(new Error("No user ID found"));
    }

    const user = await UserModel.findById(requestUserId).exec();

    if (!user) {
      return next(new Error("Invalid jwt/userID"));
    }

    const rooms = await RoomChatModel.find({
      participants: requestUserId,
    })
      .select("_id name type participants")
      .populate("participants", "username")
      .lean()
      .exec();

    const formattedRooms = rooms.map((room) => {
      const otherParticipant = room.participants.find(
        (participant) =>
          String(participant._id) !== String(requestUserId)
      );

      return {
        _id: room._id,
        name:
          room.type === "DIRECT"
            ? otherParticipant?.username || "Unknown user"
            : room.name || "Group conversation",
        type: room.type,
      };
    });

    return response.json(formattedRooms);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  viewAllRooms,
};
