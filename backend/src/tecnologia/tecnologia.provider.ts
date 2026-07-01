import { Injectable } from "@nestjs/common"
import { Tecnologia } from "@prisma/client"
import { PrismaProvider } from "../db/prisma.provider"

@Injectable()
export class TecnologiaProvider {
	constructor(private readonly prisma: PrismaProvider) {}

	async obterTodas(): Promise<Tecnologia[]> {
		return this.prisma.tecnologia.findMany()
	}
}
