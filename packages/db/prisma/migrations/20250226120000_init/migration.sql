-- CreateEnum
CREATE TYPE "Sexe" AS ENUM ('HOMME', 'FEMME', 'AUTRE');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('SUPER_ADMIN', 'RESPONSABLE', 'USER');

-- CreateEnum
CREATE TYPE "PayrollLanguage" AS ENUM ('FR', 'EN');

-- CreateEnum
CREATE TYPE "AddressType" AS ENUM ('PRIMARY', 'SECONDARY');

-- CreateEnum
CREATE TYPE "EmploymentStatus" AS ENUM ('ACTIF', 'INACTIF', 'TERMINE', 'CONGE');

-- CreateEnum
CREATE TYPE "EmployeeType" AS ENUM ('TEMPS_PLEIN', 'TEMPS_PARTIEL');

-- CreateEnum
CREATE TYPE "DocumentType" AS ENUM ('CONTRAT_DE_TRAVAIL', 'T4_RELEVE1');

-- CreateEnum
CREATE TYPE "DocumentStatus" AS ENUM ('SIGNED', 'PENDING', 'CANCELED');

-- CreateEnum
CREATE TYPE "TicketType" AS ENUM ('PLAINTE', 'DEMANDE');

-- CreateEnum
CREATE TYPE "TicketCategory" AS ENUM ('PAIE', 'COLLEGUE', 'IDEE', 'AUTRE');

-- CreateEnum
CREATE TYPE "AccountStatus" AS ENUM ('PENDING', 'AVAILABLE', 'BLOCKED');

-- CreateEnum
CREATE TYPE "NewsType" AS ENUM ('ANNOUNCEMENT', 'UPDATE', 'OTHER');

-- CreateEnum
CREATE TYPE "NewsState" AS ENUM ('PUBLISHED', 'DRAFT', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "NotificationStatus" AS ENUM ('ACTIVE', 'DISABLED');

-- CreateEnum
CREATE TYPE "NotificationType" AS ENUM ('GENERAL', 'ALERT');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,
    "sexe" "Sexe",
    "birthDate" TIMESTAMP(3),
    "nas" TEXT,
    "includeMobileDir" BOOLEAN NOT NULL DEFAULT false,
    "email" TEXT NOT NULL,
    "payEmail" TEXT,
    "password" TEXT NOT NULL,
    "phone" TEXT,
    "homePhone" TEXT,
    "picture" TEXT,
    "status" "AccountStatus" NOT NULL DEFAULT 'AVAILABLE',
    "employmentStatus" "EmploymentStatus" NOT NULL DEFAULT 'ACTIF',
    "employeeType" "EmployeeType",
    "hireDate" TIMESTAMP(3),
    "job" TEXT,
    "matricule" SERIAL NOT NULL,
    "payrollLanguage" "PayrollLanguage" NOT NULL DEFAULT 'FR',
    "sevenshiftUserId" TEXT,
    "companyId" TEXT,
    "n_track" BOOLEAN NOT NULL DEFAULT false,
    "n_payment" BOOLEAN NOT NULL DEFAULT false,
    "n_document" BOOLEAN NOT NULL DEFAULT false,
    "n_message" BOOLEAN NOT NULL DEFAULT false,
    "specimenLink" TEXT,
    "tipAttribution" TEXT,
    "tauxhoraire" DOUBLE PRECISION,
    "hoursPerPay" DOUBLE PRECISION,
    "pourboire" BOOLEAN NOT NULL DEFAULT false,
    "pointage" INTEGER,
    "role" "Role" NOT NULL,
    "enterpriseId" UUID,
    "posteId" UUID,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "account_addresses" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "accountId" UUID NOT NULL,
    "type" "AddressType" NOT NULL DEFAULT 'PRIMARY',
    "addressLine" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "region" TEXT,
    "postalCode" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "account_addresses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "written_warnings" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "title" TEXT,
    "description" TEXT NOT NULL,
    "fileUrl" TEXT,
    "accountId" UUID NOT NULL,

    CONSTRAINT "written_warnings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "codes" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "code" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "expiration_date" TIMESTAMP(3) NOT NULL,
    "consumed" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "codes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "poste_parents" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "enterpriseId" UUID,

    CONSTRAINT "poste_parents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "postes" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "code" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "div" INTEGER,
    "serv" INTEGER,
    "dept" INTEGER,
    "s_dept" INTEGER,
    "enterpriseId" UUID,
    "parentId" UUID,

    CONSTRAINT "postes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "document_templates" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,
    "type" "DocumentType" NOT NULL,
    "language" "PayrollLanguage" NOT NULL DEFAULT 'FR',
    "url" TEXT,

    CONSTRAINT "document_templates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "poste_parent_documents" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "posteParentId" UUID NOT NULL,
    "templateId" UUID NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "required" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "poste_parent_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "enterprises" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "address" TEXT,
    "email" TEXT,
    "registrationNumber" TEXT,
    "sevenshift" TEXT,
    "companyId" TEXT,
    "picture" TEXT,
    "tipPolicyUrl" TEXT,

    CONSTRAINT "enterprises_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "enterprises_responsables" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "enterpriseId" UUID NOT NULL,
    "responsableId" UUID NOT NULL,

    CONSTRAINT "enterprises_responsables_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users_enterprises" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "userId" UUID NOT NULL,
    "enterpriseId" UUID NOT NULL,

    CONSTRAINT "users_enterprises_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "documents" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,
    "signNeeded" BOOLEAN NOT NULL,
    "status" "DocumentStatus",
    "type" "DocumentType" NOT NULL,
    "url" TEXT NOT NULL,
    "AccountId" UUID,
    "enterpriseId" UUID,

    CONSTRAINT "documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users_documents" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "AccountId" UUID NOT NULL,
    "documentId" UUID NOT NULL,

    CONSTRAINT "users_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "news" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "title" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "AccountId" UUID,

    CONSTRAINT "news_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "news_recipient" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "newsId" UUID NOT NULL,
    "accountId" UUID NOT NULL,

    CONSTRAINT "news_recipient_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "enterprises_news" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "enterpriseId" UUID NOT NULL,
    "newsId" UUID NOT NULL,

    CONSTRAINT "enterprises_news_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "content" TEXT NOT NULL,
    "isRead" BOOLEAN NOT NULL,
    "status" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "roomId" UUID,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications_users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "AccountId" UUID NOT NULL,
    "notificationId" UUID NOT NULL,
    "isSender" BOOLEAN,
    "isRead" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "notifications_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications_rooms" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "notificationId" UUID NOT NULL,
    "roomId" UUID NOT NULL,

    CONSTRAINT "notifications_rooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rooms" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "lastMessage" TEXT,

    CONSTRAINT "rooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users_rooms" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "AccountId" UUID NOT NULL,
    "roomId" UUID NOT NULL,

    CONSTRAINT "users_rooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tickets" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "type" "TicketType" NOT NULL,
    "category" "TicketCategory",
    "title" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "ticketUrl" TEXT,
    "AccountId" UUID,
    "enterpriseId" UUID,

    CONSTRAINT "tickets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "relations" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),

    CONSTRAINT "relations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users_relations" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "relation_id" UUID NOT NULL,
    "created_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_relations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tutorials" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "link" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "desc" TEXT NOT NULL,
    "enterpriseId" UUID,

    CONSTRAINT "tutorials_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tuto_files" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "link" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "tutorialId" UUID NOT NULL,

    CONSTRAINT "tuto_files_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tutorial_status" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "status" INTEGER NOT NULL,
    "tutorialId" UUID NOT NULL,

    CONSTRAINT "tutorial_status_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users_tutorial_progress" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "userId" UUID NOT NULL,
    "tutorialId" UUID NOT NULL,
    "progress" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_tutorial_progress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tutorial_exams" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "tutorialId" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "passScore" INTEGER NOT NULL DEFAULT 70,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "tutorial_exams_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tutorial_exam_questions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "examId" UUID NOT NULL,
    "prompt" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "multiple" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "tutorial_exam_questions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tutorial_exam_choices" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "questionId" UUID NOT NULL,
    "label" TEXT NOT NULL,
    "isCorrect" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "tutorial_exam_choices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tutorial_exam_attempts" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "examId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "score" INTEGER NOT NULL,
    "passed" BOOLEAN NOT NULL,
    "answers" JSONB NOT NULL,

    CONSTRAINT "tutorial_exam_attempts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sevenshifts_snapshots" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fetchedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "companyId" INTEGER NOT NULL,
    "locationId" INTEGER,
    "periodStart" TIMESTAMP(3) NOT NULL,
    "periodEnd" TIMESTAMP(3) NOT NULL,
    "payload" JSONB NOT NULL,
    "payloadSha1" TEXT NOT NULL,
    "source" TEXT NOT NULL DEFAULT '7shifts',
    "note" TEXT,

    CONSTRAINT "sevenshifts_snapshots_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_matricule_key" ON "users"("matricule");

-- CreateIndex
CREATE INDEX "account_addresses_accountId_type_idx" ON "account_addresses"("accountId", "type");

-- CreateIndex
CREATE INDEX "written_warnings_accountId_createdAt_idx" ON "written_warnings"("accountId", "createdAt");

-- CreateIndex
CREATE INDEX "codes_email_consumed_idx" ON "codes"("email", "consumed");

-- CreateIndex
CREATE UNIQUE INDEX "poste_parents_name_enterpriseId_key" ON "poste_parents"("name", "enterpriseId");

-- CreateIndex
CREATE INDEX "postes_parentId_idx" ON "postes"("parentId");

-- CreateIndex
CREATE UNIQUE INDEX "postes_code_enterpriseId_key" ON "postes"("code", "enterpriseId");

-- CreateIndex
CREATE INDEX "document_templates_type_idx" ON "document_templates"("type");

-- CreateIndex
CREATE INDEX "poste_parent_documents_posteParentId_idx" ON "poste_parent_documents"("posteParentId");

-- CreateIndex
CREATE UNIQUE INDEX "poste_parent_documents_posteParentId_templateId_key" ON "poste_parent_documents"("posteParentId", "templateId");

-- CreateIndex
CREATE UNIQUE INDEX "enterprises_responsables_enterpriseId_responsableId_key" ON "enterprises_responsables"("enterpriseId", "responsableId");

-- CreateIndex
CREATE INDEX "users_enterprises_userId_idx" ON "users_enterprises"("userId");

-- CreateIndex
CREATE INDEX "users_enterprises_enterpriseId_idx" ON "users_enterprises"("enterpriseId");

-- CreateIndex
CREATE INDEX "documents_enterpriseId_idx" ON "documents"("enterpriseId");

-- CreateIndex
CREATE UNIQUE INDEX "users_documents_AccountId_documentId_key" ON "users_documents"("AccountId", "documentId");

-- CreateIndex
CREATE UNIQUE INDEX "news_recipient_newsId_accountId_key" ON "news_recipient"("newsId", "accountId");

-- CreateIndex
CREATE UNIQUE INDEX "enterprises_news_newsId_key" ON "enterprises_news"("newsId");

-- CreateIndex
CREATE INDEX "notifications_users_AccountId_isRead_idx" ON "notifications_users"("AccountId", "isRead");

-- CreateIndex
CREATE INDEX "users_relations_user_id_idx" ON "users_relations"("user_id");

-- CreateIndex
CREATE INDEX "tuto_files_tutorialId_idx" ON "tuto_files"("tutorialId");

-- CreateIndex
CREATE UNIQUE INDEX "tutorial_status_tutorialId_key" ON "tutorial_status"("tutorialId");

-- CreateIndex
CREATE UNIQUE INDEX "users_tutorial_progress_userId_tutorialId_key" ON "users_tutorial_progress"("userId", "tutorialId");

-- CreateIndex
CREATE UNIQUE INDEX "tutorial_exams_tutorialId_key" ON "tutorial_exams"("tutorialId");

-- CreateIndex
CREATE INDEX "tutorial_exam_questions_examId_idx" ON "tutorial_exam_questions"("examId");

-- CreateIndex
CREATE INDEX "tutorial_exam_choices_questionId_idx" ON "tutorial_exam_choices"("questionId");

-- CreateIndex
CREATE INDEX "tutorial_exam_attempts_userId_createdAt_idx" ON "tutorial_exam_attempts"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "tutorial_exam_attempts_examId_idx" ON "tutorial_exam_attempts"("examId");

-- CreateIndex
CREATE INDEX "sevenshifts_snapshots_companyId_locationId_periodStart_peri_idx" ON "sevenshifts_snapshots"("companyId", "locationId", "periodStart", "periodEnd");

-- CreateIndex
CREATE INDEX "sevenshifts_snapshots_createdAt_idx" ON "sevenshifts_snapshots"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "sevenshifts_snapshots_companyId_locationId_periodStart_peri_key" ON "sevenshifts_snapshots"("companyId", "locationId", "periodStart", "periodEnd", "payloadSha1");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_enterpriseId_fkey" FOREIGN KEY ("enterpriseId") REFERENCES "enterprises"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_posteId_fkey" FOREIGN KEY ("posteId") REFERENCES "postes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "account_addresses" ADD CONSTRAINT "account_addresses_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "written_warnings" ADD CONSTRAINT "written_warnings_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "poste_parents" ADD CONSTRAINT "poste_parents_enterpriseId_fkey" FOREIGN KEY ("enterpriseId") REFERENCES "enterprises"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "postes" ADD CONSTRAINT "postes_enterpriseId_fkey" FOREIGN KEY ("enterpriseId") REFERENCES "enterprises"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "postes" ADD CONSTRAINT "postes_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "poste_parents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "poste_parent_documents" ADD CONSTRAINT "poste_parent_documents_posteParentId_fkey" FOREIGN KEY ("posteParentId") REFERENCES "poste_parents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "poste_parent_documents" ADD CONSTRAINT "poste_parent_documents_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "document_templates"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "enterprises_responsables" ADD CONSTRAINT "enterprises_responsables_enterpriseId_fkey" FOREIGN KEY ("enterpriseId") REFERENCES "enterprises"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "enterprises_responsables" ADD CONSTRAINT "enterprises_responsables_responsableId_fkey" FOREIGN KEY ("responsableId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users_enterprises" ADD CONSTRAINT "users_enterprises_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users_enterprises" ADD CONSTRAINT "users_enterprises_enterpriseId_fkey" FOREIGN KEY ("enterpriseId") REFERENCES "enterprises"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documents" ADD CONSTRAINT "documents_AccountId_fkey" FOREIGN KEY ("AccountId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documents" ADD CONSTRAINT "documents_enterpriseId_fkey" FOREIGN KEY ("enterpriseId") REFERENCES "enterprises"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users_documents" ADD CONSTRAINT "users_documents_AccountId_fkey" FOREIGN KEY ("AccountId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users_documents" ADD CONSTRAINT "users_documents_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "documents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "news" ADD CONSTRAINT "news_AccountId_fkey" FOREIGN KEY ("AccountId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "news_recipient" ADD CONSTRAINT "news_recipient_newsId_fkey" FOREIGN KEY ("newsId") REFERENCES "news"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "news_recipient" ADD CONSTRAINT "news_recipient_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "enterprises_news" ADD CONSTRAINT "enterprises_news_enterpriseId_fkey" FOREIGN KEY ("enterpriseId") REFERENCES "enterprises"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "enterprises_news" ADD CONSTRAINT "enterprises_news_newsId_fkey" FOREIGN KEY ("newsId") REFERENCES "news"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "rooms"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications_users" ADD CONSTRAINT "notifications_users_AccountId_fkey" FOREIGN KEY ("AccountId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications_users" ADD CONSTRAINT "notifications_users_notificationId_fkey" FOREIGN KEY ("notificationId") REFERENCES "notifications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications_rooms" ADD CONSTRAINT "notifications_rooms_notificationId_fkey" FOREIGN KEY ("notificationId") REFERENCES "notifications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications_rooms" ADD CONSTRAINT "notifications_rooms_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "rooms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users_rooms" ADD CONSTRAINT "users_rooms_AccountId_fkey" FOREIGN KEY ("AccountId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users_rooms" ADD CONSTRAINT "users_rooms_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "rooms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tickets" ADD CONSTRAINT "tickets_AccountId_fkey" FOREIGN KEY ("AccountId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tickets" ADD CONSTRAINT "tickets_enterpriseId_fkey" FOREIGN KEY ("enterpriseId") REFERENCES "enterprises"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users_relations" ADD CONSTRAINT "users_relations_relation_id_fkey" FOREIGN KEY ("relation_id") REFERENCES "relations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users_relations" ADD CONSTRAINT "users_relations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tutorials" ADD CONSTRAINT "tutorials_enterpriseId_fkey" FOREIGN KEY ("enterpriseId") REFERENCES "enterprises"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tuto_files" ADD CONSTRAINT "tuto_files_tutorialId_fkey" FOREIGN KEY ("tutorialId") REFERENCES "tutorials"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tutorial_status" ADD CONSTRAINT "tutorial_status_tutorialId_fkey" FOREIGN KEY ("tutorialId") REFERENCES "tutorials"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users_tutorial_progress" ADD CONSTRAINT "users_tutorial_progress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users_tutorial_progress" ADD CONSTRAINT "users_tutorial_progress_tutorialId_fkey" FOREIGN KEY ("tutorialId") REFERENCES "tutorials"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tutorial_exams" ADD CONSTRAINT "tutorial_exams_tutorialId_fkey" FOREIGN KEY ("tutorialId") REFERENCES "tutorials"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tutorial_exam_questions" ADD CONSTRAINT "tutorial_exam_questions_examId_fkey" FOREIGN KEY ("examId") REFERENCES "tutorial_exams"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tutorial_exam_choices" ADD CONSTRAINT "tutorial_exam_choices_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "tutorial_exam_questions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tutorial_exam_attempts" ADD CONSTRAINT "tutorial_exam_attempts_examId_fkey" FOREIGN KEY ("examId") REFERENCES "tutorial_exams"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tutorial_exam_attempts" ADD CONSTRAINT "tutorial_exam_attempts_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
