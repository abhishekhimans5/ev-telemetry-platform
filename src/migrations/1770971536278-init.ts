import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1770971536278 implements MigrationInterface {
    name = 'Init1770971536278'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "meters" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "location" character varying(100), CONSTRAINT "PK_0a71b52dbb545fa36efaf070583" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "vehicles" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "model" character varying(100), "meter_id" uuid, CONSTRAINT "UQ_3e5699874eb63128baf2182a3e8" UNIQUE ("meter_id"), CONSTRAINT "REL_3e5699874eb63128baf2182a3e" UNIQUE ("meter_id"), CONSTRAINT "PK_18d8646b59304dce4af3a9e35b6" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "vehicle_readings" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "soc" numeric NOT NULL, "kwhDeliveredDc" numeric NOT NULL, "batteryTemp" numeric NOT NULL, "timestamp" TIMESTAMP NOT NULL, "vehicleId" uuid, CONSTRAINT "PK_36b5e1b7203320533724d2da5b3" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_64eef739c880d2cfe0661273cd" ON "vehicle_readings" ("vehicleId", "timestamp") `);
        await queryRunner.query(`CREATE TABLE "vehicle_live" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "lastSoc" numeric NOT NULL, "lastKwhDeliveredDc" numeric NOT NULL, "lastBatteryTemp" numeric NOT NULL, "lastUpdatedAt" TIMESTAMP NOT NULL, "vehicle_id" uuid, CONSTRAINT "REL_b9326375c5248a5e8897a5ee59" UNIQUE ("vehicle_id"), CONSTRAINT "PK_03cf5784600cad78c48eec40598" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "meter_readings" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "kwhConsumedAc" numeric NOT NULL, "voltage" numeric NOT NULL, "timestamp" TIMESTAMP NOT NULL, "meterId" uuid, CONSTRAINT "PK_e1a17bbc8bfc32c9d70adc7c2bc" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_4688ebe09975490fbf605e21c3" ON "meter_readings" ("meterId", "timestamp") `);
        await queryRunner.query(`CREATE TABLE "meter_live" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "lastKwhConsumedAc" numeric NOT NULL, "lastVoltage" numeric NOT NULL, "lastUpdatedAt" TIMESTAMP NOT NULL, "meter_id" uuid, CONSTRAINT "REL_b39237eaf79b5ac971962087ce" UNIQUE ("meter_id"), CONSTRAINT "PK_ec5aa904a9d35619bd5f2ef9792" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "vehicles" ADD CONSTRAINT "FK_3e5699874eb63128baf2182a3e8" FOREIGN KEY ("meter_id") REFERENCES "meters"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "vehicle_readings" ADD CONSTRAINT "FK_ad9e3fa179e6921643587484535" FOREIGN KEY ("vehicleId") REFERENCES "vehicles"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "vehicle_live" ADD CONSTRAINT "FK_b9326375c5248a5e8897a5ee598" FOREIGN KEY ("vehicle_id") REFERENCES "vehicles"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "meter_readings" ADD CONSTRAINT "FK_7b38c2bbd133dd2ec81724eec11" FOREIGN KEY ("meterId") REFERENCES "meters"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "meter_live" ADD CONSTRAINT "FK_b39237eaf79b5ac971962087ce9" FOREIGN KEY ("meter_id") REFERENCES "meters"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "meter_live" DROP CONSTRAINT "FK_b39237eaf79b5ac971962087ce9"`);
        await queryRunner.query(`ALTER TABLE "meter_readings" DROP CONSTRAINT "FK_7b38c2bbd133dd2ec81724eec11"`);
        await queryRunner.query(`ALTER TABLE "vehicle_live" DROP CONSTRAINT "FK_b9326375c5248a5e8897a5ee598"`);
        await queryRunner.query(`ALTER TABLE "vehicle_readings" DROP CONSTRAINT "FK_ad9e3fa179e6921643587484535"`);
        await queryRunner.query(`ALTER TABLE "vehicles" DROP CONSTRAINT "FK_3e5699874eb63128baf2182a3e8"`);
        await queryRunner.query(`DROP TABLE "meter_live"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4688ebe09975490fbf605e21c3"`);
        await queryRunner.query(`DROP TABLE "meter_readings"`);
        await queryRunner.query(`DROP TABLE "vehicle_live"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_64eef739c880d2cfe0661273cd"`);
        await queryRunner.query(`DROP TABLE "vehicle_readings"`);
        await queryRunner.query(`DROP TABLE "vehicles"`);
        await queryRunner.query(`DROP TABLE "meters"`);
    }

}
