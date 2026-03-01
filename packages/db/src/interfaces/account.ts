import { Prisma } from "@prisma/client";

// ------------------------------------
// Base types
// ------------------------------------
export type TAccount = Prisma.AccountGetPayload<{}>;

/**
 * Common "client/account card" selection (scalars only)
 * (use in services to avoid repeating select blocks)
 */
export type TAccountCard = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    picture: true;
    phone: true;
    email: true;
    status: true;
    role: true;
  };
}>;

// ------------------------------------
// Responsable / Admin account response
// ------------------------------------
export type TAccountResp = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    picture: true;
    phone: true;
    email: true;
    status: true;
    role: true;

    // Optional "primary" enterprise link on Account
    enterprise: true;

    // Join table: enterprises_responsables
    // Lets you know which enterprises this responsable is linked to
    enterprises: {
      include: {
        enterprise: true;
        responsable: {
          select: {
            id: true;
            name: true;
            email: true;
            picture: true;
            role: true;
            status: true;
          };
        };
      };
    };

    // Notifications through join model
    notifications: {
      include: {
        notification: true;
      };
    };
  };
}>;

// ------------------------------------
// Client type (basic account info)
// ------------------------------------
// interfaces/account.ts
export type TClient = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    phone: true;
    picture: true;
    status: true;
    role: true;
  };
}>;


// ------------------------------------
// Notification toggles stored on Account
// ------------------------------------
export type TNotificationSettings = Prisma.AccountGetPayload<{
  select: {
    n_document: true;
    n_message: true;
    n_payment: true;
    n_track: true;
  };
}>;

// ------------------------------------
// User profile (fixed: addresses moved)
// ------------------------------------
export type TUserProfile = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    phone: true;
    role: true;
    sexe: true;
    birthDate: true;

    // employment/profile
    job: true;
    matricule: true;
    createdAt: true;
    updatedAt: true;
    picture: true;
    status: true;

    // NEW addresses model
    addresses: {
      select: {
        id: true;
        type: true;
        addressLine: true;
        city: true;
        region: true;
        country: true;
        postalCode: true;
        createdAt: true;
        updatedAt: true;
      };
    };
  };
}>;

// ------------------------------------
// User with Responsable mapping (no Responsable model anymore)
// Use enterprises join table: EnterpriseResponsable[]
// ------------------------------------
export type TUserWithResponsable = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    phone: true;
    role: true;

    // Enterprises this account is linked to as a responsable (if role=RESPONSABLE)
    enterprises: {
      include: {
        enterprise: true;
        responsable: {
          select: {
            id: true;
            name: true;
            email: true;
            picture: true;
            role: true;
            status: true;
          };
        };
      };
    };
  };
}>;

// ------------------------------------
// User with enterprise info (primary enterprise)
// ------------------------------------
export type TUserWithEnterprise = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    phone: true;
    role: true;
    enterprise: {
      select: {
        id: true;
        name: true;
        phone: true;
        address: true;
        email: true;
        registrationNumber: true;
      };
    };
  };
}>;

// ------------------------------------
// User with documents
// ------------------------------------
export type TUserWithDocuments = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    userDocuments: {
      select: {
        document: {
          select: {
            id: true;
            name: true;
            type: true;
            status: true;
            url: true;
          };
        };
      };
    };
  };
}>;

// ------------------------------------
// User with notifications (via join model NotificationUser)
// ------------------------------------
export type TUserWithNotifications = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    notifications: {
      select: {
        id: true;
        isSender: true;
        isRead: true;
        notification: {
          select: {
            id: true;
            content: true;
            isRead: true; // global flag
            status: true;
            type: true;
            createdAt: true;
            roomId: true;
          };
        };
      };
    };
  };
}>;

// ------------------------------------
// User with rooms
// ------------------------------------
export type TUserWithRooms = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    userRooms: {
      select: {
        room: {
          select: {
            id: true;
            lastMessage: true;
            createdAt: true;
          };
        };
      };
    };
  };
}>;

// ------------------------------------
// User with tickets
// ------------------------------------
export type TUserWithTickets = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    tickets: {
      select: {
        id: true;
        type: true;
        title: true;
        content: true;
        createdAt: true;
      };
    };
  };
}>;

// ------------------------------------
// User Notification Settings (your original type was wrong)
// If you want notification toggles: use n_document/n_message/n_payment/n_track
// If you want actual notifications: use TUserWithNotifications
// ------------------------------------
export type TUserNotificationSettings = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    n_document: true;
    n_message: true;
    n_payment: true;
    n_track: true;
  };
}>;

// ------------------------------------
// Responsable with enterprise + specimenLink
// specimenLink is scalar -> must be in select
// ------------------------------------
export type TResponsableWithEnterprise = Prisma.AccountGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    role: true;

    enterprise: true;
    specimenLink: true;

    enterprises: {
      include: {
        enterprise: {
          select: {
            phone: true,
            id: true,
            name: true,
          }
        }
      }
    };
  };
}>;
