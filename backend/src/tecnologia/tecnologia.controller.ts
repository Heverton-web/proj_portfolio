import { Controller, Get } from "@nestjs/common"
import { TecnologiaProvider } from "./tecnologia.provider"

@Controller("tecnologias")
export class TecnologiaController {
	constructor(private readonly repo: TecnologiaProvider) {}

	@Get()
	async obterTodas() {
		return this.repo.obterTodas()
	}
}
