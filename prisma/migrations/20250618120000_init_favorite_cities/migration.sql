-- CreateTable
CREATE TABLE "favorite_cities" (
    "id" TEXT NOT NULL,
    "city_name" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "favorite_cities_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "favorite_cities_user_id_city_name_key" ON "favorite_cities"("user_id", "city_name");
