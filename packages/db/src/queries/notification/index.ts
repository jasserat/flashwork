import { PrismaClient } from "@prisma/client";
import { TCreateNotification } from "@repo/types";

const prisma = new PrismaClient();

/**
 * Creates a new notification in the database.
 *
 * @param payload - The notification data (content, status, type, roomId, etc.)
 * @param senderId - Account ID sending the notification
 * @param receiverId - Account ID receiving the notification
 */
export const createNotification = async (
  payload: TCreateNotification,
  senderId: string,
  receiverId: string
) => {
  return prisma.notification.create({
    data: {
      ...(payload as Required<TCreateNotification>),

      // Notification has a global isRead field in your schema.
      // Usually you keep it false and use NotificationUser.isRead for per-user read state.
      isRead: false,

      notificationUsers: {
        create: [
          {
            Account: { connect: { id: senderId } },
            isSender: true,
            isRead: true, // sender already "read" it (optional but typical)
          },
          {
            Account: { connect: { id: receiverId } },
            isSender: false,
            isRead: false,
          },
        ],
      },
    },
    include: {
      room: true,
      notificationUsers: {
        include: {
          Account: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              picture: true,
              role: true,
              status: true,
            },
          },
        },
      },
    },
  });
};

/**
 * Mark a notification as read for ONE user (recommended approach).
 *
 * @param notificationId - Notification ID
 * @param accountId - Account ID marking it as read
 */
export const markNotificationAsReadForUser = async (
  notificationId: string,
  accountId: string
) => {
  // Find the pivot row (NotificationUser) for this user+notification
  const pivot = await prisma.notificationUser.findFirst({
    where: {
      notificationId,
      AccountId: accountId,
    },
    select: { id: true },
  });

  if (!pivot) {
    throw new Error("NotificationUser row not found for this account");
  }

  // Update pivot read state
  const updatedPivot = await prisma.notificationUser.update({
    where: { id: pivot.id },
    data: { isRead: true },
    include: {
      notification: {
        include: {
          room: true,
          notificationUsers: {
            include: {
              Account: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                  phone: true,
                  picture: true,
                  role: true,
                  status: true,
                },
              },
            },
          },
        },
      },
    },
  });

  return updatedPivot;
};

/**
 * OPTIONAL: Mark notification as globally read (rarely what you want).
 * Keeps this only if you truly use Notification.isRead as global.
 */
export const updateNotification = async (notificationId: string) => {
  return prisma.notification.update({
    where: { id: notificationId },
    data: {
      isRead: true,
    },
    include: {
      room: true,
      notificationUsers: {
        include: {
          Account: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              picture: true,
              role: true,
              status: true,
            },
          },
        },
      },
    },
  });
};

/**
 * Retrieves unread notifications for one Account.
 * Unread is determined by NotificationUser.isRead = false for that user.
 */
export const getNotifications = async (accountId: string) => {
  return prisma.notification.findMany({
    where: {
      notificationUsers: {
        some: {
          AccountId: accountId,
          isRead: false,
        },
      },
    },
    include: {
      room: true,
      notificationRooms: true,
      _count: true,

      // Show all participants of the notification (sender/receiver), including their accounts
      notificationUsers: {
        include: {
          Account: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              picture: true,
              role: true,
              status: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
};

/**
 * (Optional) Get ALL notifications for one account (read + unread), useful for history.
 */
export const getAllNotificationsForAccount = async (accountId: string) => {
  return prisma.notification.findMany({
    where: {
      notificationUsers: {
        some: {
          AccountId: accountId,
        },
      },
    },
    include: {
      room: true,
      notificationRooms: true,
      _count: true,
      notificationUsers: {
        include: {
          Account: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              picture: true,
              role: true,
              status: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
};
