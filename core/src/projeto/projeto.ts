import tecnologia from "../tecnologia/tecnologia"
import { nivel } from "./nivel"
import { tipo } from "./tipo"

export default interface projeto {
	id: number
	nome: String
	descricao: String
	imagens: String[]
	tipo: tipo
	nivel: nivel
	repositorio: string
	destaque: boolean
	tecnologias: tecnologia[]
}
