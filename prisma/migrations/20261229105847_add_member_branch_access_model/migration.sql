/*
  Warnings:

  - A unique constraint covering the columns `[id,organizationId]` on the table `Branch` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id,organizationId]` on the table `OrganizationMember` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateTable
CREATE TABLE "MemberBranchAccess" (
    "id" TEXT NOT NULL,
    "organizationMemberId" TEXT NOT NULL,
    "branchId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MemberBranchAccess_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MemberBranchAccess_organizationId_idx" ON "MemberBranchAccess"("organizationId");

-- CreateIndex
CREATE INDEX "MemberBranchAccess_branchId_idx" ON "MemberBranchAccess"("branchId");

-- CreateIndex
CREATE UNIQUE INDEX "MemberBranchAccess_organizationMemberId_branchId_key" ON "MemberBranchAccess"("organizationMemberId", "branchId");

-- CreateIndex
CREATE UNIQUE INDEX "Branch_id_organizationId_key" ON "Branch"("id", "organizationId");

-- CreateIndex
CREATE UNIQUE INDEX "OrganizationMember_id_organizationId_key" ON "OrganizationMember"("id", "organizationId");

-- AddForeignKey
ALTER TABLE "MemberBranchAccess" ADD CONSTRAINT "MemberBranchAccess_organizationMemberId_organizationId_fkey" FOREIGN KEY ("organizationMemberId", "organizationId") REFERENCES "OrganizationMember"("id", "organizationId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberBranchAccess" ADD CONSTRAINT "MemberBranchAccess_branchId_organizationId_fkey" FOREIGN KEY ("branchId", "organizationId") REFERENCES "Branch"("id", "organizationId") ON DELETE CASCADE ON UPDATE CASCADE;
