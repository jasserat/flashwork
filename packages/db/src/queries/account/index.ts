import { PrismaClient, Sexe } from "@prisma/client";
import { TAccountStatus, TCreateAccount, TUpdateAccount, TUpdateNotification } from "@repo/types";
import {
    TAccount,
    TNotificationSettings,
    TUserNotificationSettings,
    TUserProfile,
    TUserWithDocuments,
    TUserWithEnterprise,
    TUserWithNotifications,
    TUserWithResponsable,
    TUserWithRooms,
    TUserWithTickets
} from "../../interfaces";

/**
 * NOTE:
 * - Schema fixes applied:
 *   - addressLine1/addressLine2/city/state/postalCode/country -> moved to AccountAddress[] (addresses)
 *   - SpecimenLink -> specimenLink
 *   - matricule is Int (number), not string
 *   - responsable model removed; RESPONSABLE is Account + EnterpriseResponsable join
 *   - responsableId field removed from Account
 *   - updateResponsable hireDate cannot be "" (must be Date | undefined)
 */

const prisma = new PrismaClient();

/**
 * Retrieves a basic user by their ID.
 */
export const getUser = async (userId: string): Promise<TAccount | null> => {
  return prisma.account.findUnique({ where: { id: userId } }) as any;
};

/**
 * Profile info (fixed to new schema).
 * - Includes addresses (instead of legacy addressLine1/city/etc)
 * - specimenLink (instead of SpecimenLink)
 * - notifications now returns NotificationUser[] rows, including Notification if needed
 */
export const getProfileInfo = async (id: string) => {
  return prisma.account.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      picture: true,

      email: true,
      phone: true,
      homePhone: true,

      status: true,
      employmentStatus: true,
      employeeType: true,

      job: true,
      matricule: true,

      createdAt: true,
      updatedAt: true,
      role: true,

      birthDate: true,
      sexe: true,
      nas: true,

      // docs
      documents: true,
      userDocuments: {
        include: { document: true },
      },

      // Notification toggles on Account
      n_document: true,
      n_message: true,
      n_payment: true,
      n_track: true,

      // Notification relation rows (NotificationUser[])
      notifications: {
        include: {
          notification: true,
        },
        orderBy: { notification: { createdAt: "desc" } },
      },

      sevenshiftUserId: true,
      companyId: true,

      enterpriseId: true,
      enterprise: true,

      // fixed field name
      specimenLink: true,

      // NEW addresses table (replaces addressLine1/addressLine2/city/state/postalCode/country)
      addresses: {
        orderBy: { createdAt: "desc" },
      },

      // join table mapping responsable <-> enterprises
      enterprises: {
        include: {
          enterprise: true,
          responsable: true, // this is Account (role RESPONSABLE) referenced by responsableId
        },
      },
    },
  });
};

/**
 * Client info for document generation (fixed matricule type + addresses).
 * matricule is Int in schema.
 */
export const getClinetInforforDocument = async (matricule: number) => {
  return prisma.account.findFirst({
    where: {
      matricule,
    },
    select: {
      id: true,
      name: true,
      picture: true,
      email: true,
      phone: true,
      homePhone: true,

      status: true,
      job: true,
      matricule: true,

      createdAt: true,
      updatedAt: true,
      role: true,

      birthDate: true,
      sexe: true,
      nas: true,

      documents: true,
      userDocuments: { include: { document: true } },

      // Notification toggles
      n_document: true,
      n_message: true,
      n_payment: true,
      n_track: true,

      // If you still want the link rows, keep this
      notifications: {
        include: { notification: true },
          orderBy: { notification: { createdAt: "desc" } },
      },

      enterpriseId: true,
      enterprise: true,

      // NEW addresses
      addresses: true,
    },
  });
};

/**
 * Retrieves the relations of a user by their ID.
 */
const isDefined = <T>(v: T | undefined | null): v is T => v != null;

export const getRelations = async (user_id: string) => {
  const rows = await prisma.userRelation.findMany({
    where: { user_id },
    select: {
      relation: {
        select: {
          relation: {
            where: { NOT: { user_id } },
            select: {
              account: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                  phone: true,
                  picture: true,
                  status: true,
                  role: true,
                },
              },
            },
          },
        },
      },
    },
  });

  const accounts = rows
    .flatMap((r) => r.relation.relation.map((x) => x.account))
    .filter(isDefined); // ✅ no custom TClient predicate needed

  // dedupe
  const unique = new Map<string, (typeof accounts)[number]>();
  for (const a of accounts) unique.set(a.id, a);

  return Array.from(unique.values()); // inferred as TClient[]
};


export const getUserProfile = async (userId: string): Promise<TUserProfile | null> => {
  return prisma.account.findUnique({ where: { id: userId } }) as any;
};

export const getUserWithResponsable = async (
  userId: string
): Promise<TUserWithResponsable | null> => {
  return prisma.account.findUnique({ where: { id: userId } }) as any;
};

export const getUserWithEnterprise = async (
  userId: string
): Promise<TUserWithEnterprise | null> => {
  return prisma.account.findUnique({ where: { id: userId } }) as any;
};

export const getUserWithDocuments = async (userId: string): Promise<TUserWithDocuments | null> => {
  return prisma.account.findUnique({ where: { id: userId } }) as any;
};

export const getUserWithNotifications = async (
  userId: string
): Promise<TUserWithNotifications | null> => {
  return prisma.account.findUnique({ where: { id: userId } }) as any;
};

export const getUserWithRooms = async (userId: string): Promise<TUserWithRooms | null> => {
  return prisma.account.findUnique({ where: { id: userId } }) as any;
};

export const getUserWithTickets = async (userId: string): Promise<TUserWithTickets | null> => {
  return prisma.account.findUnique({ where: { id: userId } }) as any;
};

export const getUserNotificationSettings = async (
  userId: string
): Promise<TUserNotificationSettings | null> => {
  return prisma.account.findUnique({
    where: { id: userId },
    select: {
      id: true,
      n_document: true,
      n_message: true,
      n_payment: true,
      n_track: true,
    },
  }) as any;
};

export const getCountAccounts = async () => {
  return prisma.account.count();
};

export const getAccountByEmail = async (email: string) => {
  const user = await prisma.account.findFirst({
    where: { email },
    select: {
      id: true,
      email: true,
      name: true,
      phone: true,
      picture: true,
      role: true,
      status: true,
      password: true,
      tauxhoraire: true,
    },
  });

  if (user?.status === "BLOCKED") throw new Error("Compte bloque");
  if (user?.status === "PENDING") throw new Error("Compte en revue");
  return user;
};

/**
 * Create account + optional bidirectional relation with creator.
 * - Removed include.responsable (no Responsable model anymore)
 */
export const createAccount = async (
  data: Required<TCreateAccount>,
  creator_id?: string
): Promise<any> => {
  const account = await prisma.account.create({
    data: data as any,
    include: {
      enterprise: true,
      enterprises: {
        include: { enterprise: true, responsable: true },
      },
    },
  });

  if (creator_id) {
    const creatorExists = await prisma.account.findUnique({ where: { id: creator_id } });
    if (!creatorExists) throw new Error(`Creator account with ID ${creator_id} does not exist.`);

    const relation = await prisma.relation.create({ data: {} });

    await prisma.userRelation.create({
      data: { user_id: account.id, relation_id: relation.id },
    });

    await prisma.userRelation.create({
      data: { user_id: creator_id, relation_id: relation.id },
    });
  }

  return account;
};

export const getAllSuperAdmins = async (): Promise<TAccount[]> => {
  return prisma.account.findMany({
    where: { role: "SUPER_ADMIN" },
    include: { enterprise: true },
    orderBy: { createdAt: "desc" },
  }) as any;
};

/**
 * Create SUPER_ADMIN
 * enterpriseId param kept for signature compatibility; not required by schema.
 */
export const createAccountSuperAdmin = async (
  data: Required<TCreateAccount>,
  enterpriseId: string,
  creatorId?: string
): Promise<TAccount> => {
  const account = await prisma.account.create({
    data: {
      ...(data as any),
      role: "SUPER_ADMIN",
      // optional: set primary enterprise if you want
      ...(enterpriseId ? { enterpriseId } : {}),
    } as any,
  });

  if (creatorId) {
    await prisma.relation.create({
      data: {
        relation: {
          createMany: {
            data: [account.id, creatorId].map((id) => ({ user_id: id })),
          },
        },
      },
    });
  }

  return account as any;
};

/**
 * Create RESPONSABLE (Account) + link to enterprise via EnterpriseResponsable join table.
 * - Removed prisma.responsable.create
 * - Removed Account.responsableId usage (doesn't exist)
 */
export const createAccountWithEnterpriseAdmin = async (
  data: Required<TCreateAccount>,
  enterpriseId: string,
  creatorId?: string
): Promise<TAccount> => {
  // 1) create responsable account
  const account = await prisma.account.create({
    data: {
      ...(data as any),
      role: "RESPONSABLE",
      // optional "primary" enterprise link
      enterpriseId,
    } as any,
  });

  // 2) link responsable to enterprise via join table (many-to-many)
  await prisma.enterpriseResponsable.create({
    data: {
      responsableId: account.id,
      enterpriseId,
    },
  });

  // 3) optional relation with creator
  if (creatorId) {
    await prisma.relation.create({
      data: {
        relation: {
          createMany: {
            data: [account.id, creatorId].map((id) => ({ user_id: id })),
          },
        },
      },
    });
  }

  return account as any;
};

export const updateAccount = async (id: string, payload: Required<TUpdateAccount>, picture?: string) => {
  return prisma.account.update({
    where: { id },
    data: {
      ...(payload as any),
      ...(picture && { picture }),
    },
  });
};

export const updateAccountPicture = async (id: string, picture: string) => {
  return prisma.account.update({
    where: { id },
    data: { picture },
  });
};

/**
 * Fixed specimenLink field name.
 */
export const updateAccountSpecimenLink = async (id: string, link: string) => {
  return prisma.account.update({
    where: { id },
    data: {
      specimenLink: link,
    },
  });
};

export const updateAdminUpdate = async (payload: Required<TUpdateAccount>) => {
  return prisma.account.update({
    where: { id: (payload as any).id },
    data: { ...(payload as any) },
  });
};

export const updateAccountStatus = async (user_id: string, status: TAccountStatus) => {
  return prisma.account.update({
    where: { id: user_id },
    data: { status: status as any },
  });
};

export const updateNotificationById = async (
  id: string,
  notification: TUpdateNotification
): Promise<TNotificationSettings> => {
  return prisma.account.update({
    where: { id },
    data: {
      n_document: notification.n_document,
      n_message: notification.n_message,
      n_payment: notification.n_payment,
      n_track: notification.n_track,
    },
    select: {
      n_document: true,
      n_message: true,
      n_payment: true,
      n_track: true,
    },
  }) as any;
};

export const updatePassword = async (password: string, id: string) => {
  return prisma.account.update({
    where: { id },
    data: { password },
  });
};

export const updatePasswordservice = async (password: string, email: string) => {
  return prisma.account.update({
    where: { email },
    data: { password },
  });
};

export const getEmployeesByResponsableId = async (responsableId: string) => {
  const account = await prisma.account.findUnique({
    where: { id: responsableId },
  });

  if (!account) throw new Error("Responsable account not found");
  if (account.role === "USER") throw new Error("Account is not a responsable");

  if (account.role === "RESPONSABLE") {
    const links = await prisma.enterpriseResponsable.findMany({
      where: { responsableId },
      select: { enterpriseId: true },
    });

    const enterpriseIds = links.map((link) => link.enterpriseId);

    const employees = await prisma.account.findMany({
      where: {
        role: "USER",
        enterpriseId: { in: enterpriseIds },
      },
      include: {
        enterprise: true,
        enterprises: {
          include: {
            enterprise: true,
            responsable: true,
          },
        },
      },
    });

    return employees;
  }

  if (account.role === "SUPER_ADMIN") {
    const employees = await prisma.account.findMany({
      where: { role: "USER" },
      include: {
        enterprise: true,
        enterprises: {
          include: {
            enterprise: true,
            responsable: true,
          },
        },
      },
    });

    return employees;
  }

  return [];
};

export const getAllResponsablesWithEnterprise = async () => {
  return prisma.account.findMany({
    where: { role: "RESPONSABLE" },
    include: { enterprise: true,},
  });
};

export const getAllUsers = async () => {
  return prisma.account.findMany({
    where: {
      NOT: { role: "SUPER_ADMIN" },
    },
    include: { enterprise: true },
  });
};

export const getResponsableByAccountId = async (accountId: string) => {
  return prisma.account.findUnique({
    where: { id: accountId },
    include: {
      enterprise: true,
      enterprises: {
        include: {
          enterprise: true,
          responsable: true,
        },
      },
    },
  });
};

/**
 * updateResponsable fixed:
 * - removed legacy address fields (must use AccountAddress table if needed)
 * - matricule should be number if you ever update it
 * - hireDate cannot be "" (must be Date | undefined)
 */
export const updateResponsable = async (
  accountId: string,
  data: Partial<{
    enterpriseId: string;
    name: string;
    birthDate: Date;
    sexe: "HOMME" | "FEMME" | "AUTRE";
    tauxhoraire: number;
    nas: string;
    hireDate: string; // ISO string
  }>
) => {
  const account = await prisma.account.findUnique({
    where: { id: accountId },
  });

  if (!account || account.role !== "RESPONSABLE") {
    throw new Error("Account not found or not a responsable");
  }

  if (data.enterpriseId) {
    await prisma.enterpriseResponsable.upsert({
      where: {
        enterpriseId_responsableId: {
          enterpriseId: data.enterpriseId,
          responsableId: accountId,
        },
      },
      create: {
        enterpriseId: data.enterpriseId,
        responsableId: accountId,
      },
      update: {},
    });
  }

  const updatedAccount = await prisma.account.update({
    where: { id: accountId },
    data: {
      name: data.name,
      birthDate: data.birthDate,
      sexe: data.sexe as Sexe | undefined,
      tauxhoraire:
        data.tauxhoraire !== undefined && data.tauxhoraire !== null
          ? Number(data.tauxhoraire)
          : undefined,
      hireDate: data.hireDate ? new Date(data.hireDate) : undefined,
      nas: data.nas,
    },
  });

  return { updatedAccount };
};

/**
 * Responsable model removed -> delete responsable means delete the Account.
 * Join table rows cascade.
 */
export const deleteResponsable = async (responsableAccountId: string) => {
  return prisma.account.delete({
    where: { id: responsableAccountId },
  });
};

export const deletUser = async (userId: string) => {
  return prisma.account.delete({
    where: { id: userId },
  });
};

export const saveSevenShift = async (enterpriseId: string, sevenShift: string, companyId: string) => {
  return prisma.enterprise.update({
    where: { id: enterpriseId },
    data: {
      companyId,
      sevenshift: sevenShift,
    },
  });
};

export const saveSevenShiftUserID = async (sevenshiftUserId: string, userId: string) => {
  return prisma.account.update({
    where: { id: userId },
    data: { sevenshiftUserId },
  });
};

export const getSevenShift = async (enterpriseId: string) => {
  return prisma.enterprise.findUnique({
    where: { id: enterpriseId },
    select: {
      companyId: true,
      sevenshift: true,
    },
  });
};
