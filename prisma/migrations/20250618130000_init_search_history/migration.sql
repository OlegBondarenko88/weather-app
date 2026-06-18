-- CreateTable
CREATE TABLE "search_history" (
    "id" TEXT NOT NULL,
    "search_term" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "search_history_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "search_history_user_id_search_term_key" ON "search_history"("user_id", "search_term");
