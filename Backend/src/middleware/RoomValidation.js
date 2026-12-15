
const { RoomChatModel } = require("../database/entities/RoomChat");
const { UserModel } = require("../database/entities/User");
const { ProfileModel } = require("../database/entities/Profile");
const { MessageModel } = require("../database/entities/Message");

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

    // Fetch conversations belonging to the authenticated user
    const rooms = await RoomChatModel.find({
      participants: requestUserId,
    })
      .select("_id name type participants creationDate")
      .populate("participants", "username")
      .lean()
      .exec();

    const getOtherParticipant = (room) =>
      room.participants.find(
        (participant) =>
          participant &&
          String(participant._id) !== String(requestUserId)
      );

    const participantIds = rooms
      .filter((room) => room.type === "DIRECT")
      .map((room) => getOtherParticipant(room)?._id)
      .filter(Boolean);

    const roomIds = rooms.map((room) => room._id);

    // Fetch profiles and latest messages in parallel
    const [profiles, latestMessages] = await Promise.all([
      ProfileModel.find({
        userId: { $in: participantIds },
      })
        .select("userId image")
        .lean()
        .exec(),

      MessageModel.aggregate([
        {
          $match: {
            roomId: { $in: roomIds },
          },
        },
        {
          $sort: {
            roomId: 1,
            createdAt: -1,
            _id: -1,
          },
        },
        {
          $group: {
            _id: "$roomId",
            content: { $first: "$content" },
            senderId: { $first: "$senderId" },
            createdAt: { $first: "$createdAt" },
          },
        },
      ]),
    ]);

    const profileMap = new Map(
      profiles.map((profile) => [
        String(profile.userId),
        profile,
      ])
    );

    const messageMap = new Map(
      latestMessages.map((message) => [
        String(message._id),
        message,
      ])
    );

    // Format conversation data for the frontend
    const formattedRooms = rooms.map((room) => {
      const otherParticipant =
        room.type === "DIRECT"
          ? getOtherParticipant(room)
          : null;

      const profile = otherParticipant
        ? profileMap.get(String(otherParticipant._id))
        : null;

      const lastMessage = messageMap.get(String(room._id));

      const sender = lastMessage
        ? room.participants.find(
            (participant) =>
              participant &&
              String(participant._id) ===
                String(lastMessage.senderId)
          )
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

        lastMessage: lastMessage
          ? {
              content: lastMessage.content,
              senderName: sender?.username || "Unknown user",
              createdAt: lastMessage.createdAt,
              isOwnMessage:
                String(lastMessage.senderId) ===
                String(requestUserId),
            }
          : null,

        lastActivity:
          lastMessage?.createdAt ||
          room.creationDate ||
          null,
      };
    });

    // Sort conversations by most recent activity
    formattedRooms.sort(
      (a, b) =>
        new Date(b.lastActivity).getTime() -
        new Date(a.lastActivity).getTime()
    );

    return response.json(formattedRooms);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  viewAllRooms,
};
