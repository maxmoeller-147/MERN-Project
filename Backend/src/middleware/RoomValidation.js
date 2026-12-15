
const { RoomChatModel } = require("../database/entities/RoomChat");
const { UserModel } = require("../database/entities/User");
const { ProfileModel } = require("../database/entities/Profile");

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

    const getOtherParticipant = (room) =>
      room.participants.find(
        (participant) =>
          participant &&
          String(participant._id) !== String(requestUserId)
      );

    // Collect direct conversation participant IDs
    const participantIds = rooms
      .filter((room) => room.type === "DIRECT")
      .map((room) => getOtherParticipant(room)?._id)
      .filter(Boolean);

    // Fetch participant profiles in a single query
    const profiles = await ProfileModel.find({
      userId: { $in: participantIds },
    })
      .select("userId image")
      .lean()
      .exec();

    const profileMap = new Map(
      profiles.map((profile) => [
        String(profile.userId),
        profile,
      ])
    );

    const formattedRooms = rooms.map((room) => {
      const otherParticipant =
        room.type === "DIRECT"
          ? getOtherParticipant(room)
          : null;

      const profile = otherParticipant
        ? profileMap.get(String(otherParticipant._id))
        : null;

      return {
        _id: room._id,
        name:
          room.type === "DIRECT"
            ? otherParticipant?.username || "Unknown user"
            : room.name || "Group conversation",
        type: room.type,
        image:
          typeof profile?.image === "string"
            ? profile.image
            : null,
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
