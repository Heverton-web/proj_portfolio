import { Module } from "@nestjs/common"
import { DbModule } from "../db/db.module"
import { TecnologiaController } from "./tecnologia.controller"
import { TecnologiaProvider } from './tecnologia.provider';

@Module({
	imports: [DbModule],
	controllers: [TecnologiaController],
	providers: [TecnologiaProvider],
})
export class TecnologiaModule {}
