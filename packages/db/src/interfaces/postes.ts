import { Prisma } from "@prisma/client";

// ----------------------------- Poste (Job Position) -----------------------------

export type TPoste = Prisma.PosteGetPayload<undefined>;

export type TPosteWithParent = Prisma.PosteGetPayload<{
    include: { parent: true };
}>;

// --------------------------- Poste Parent (Snapshot) ---------------------------

export type TPosteParent = Prisma.PosteParentGetPayload<undefined>;

export type TPosteParentWithPostes = Prisma.PosteParentGetPayload<{
    include: { postes: true };
}>;

export type TPosteParentFull = Prisma.PosteParentGetPayload<{
    include: {
        postes: true;
        documents: { include: { template: true } };
    };
}>;

// ------------------------------ Document Templates -----------------------------

export type TDocumentTemplate = Prisma.DocumentTemplateGetPayload<undefined>;

export type TPosteParentDocument = Prisma.PosteParentDocumentGetPayload<{
    include: { template: true };
}>;

export type TCreatePosteInput = {
    code: string;
    description: string;
    div?: number | null;
    serv?: number | null;
    dept?: number | null;
    sDept?: number | null;
    enterpriseId?: string | null;
    parentId?: string | null;
};

export type TUpdatePosteInput = Partial<TCreatePosteInput>;

export type TCreatePosteParentInput = {
    name: string;
    description?: string | null;
    enterpriseId?: string | null;
};

export type TUpdatePosteParentInput = Partial<TCreatePosteParentInput>;

export type TCreateDocumentTemplateInput = {
    name: string;
    type: any; // use your DocumentType enum from Prisma in calling code
    language?: any; // use PayrollLanguage enum
    url?: string | null;
};

export type TUpdateDocumentTemplateInput = Partial<TCreateDocumentTemplateInput>;

export type TAddTemplateToPosteParentInput = {
    posteParentId: string;
    templateId: string;
    required?: boolean;
    order?: number;
};

export type TReorderPosteParentTemplatesInput = {
    posteParentId: string;
    items: { id: string; order: number }[];
};
