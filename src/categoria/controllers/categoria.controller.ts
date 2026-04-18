import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CategoriaService } from "../services/categoria.service";
import { Categoria } from "../entities/categoria.entity";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Categoria')
@Controller('/categorias')
export class CategoriaController{

    constructor(private readonly categoriaService: CategoriaService){}

    @Get()
    @ApiOperation({ summary: 'Listar todas as categorias' })
    @ApiResponse({ status: 200, description: 'Lista de categorias retornada com sucesso' })
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Categoria[]>{
        return this.categoriaService.findAll();
    }

    //PROCURAR POR DESCRICAO
    @Get('/nome/:nome')
    @ApiOperation({ summary: 'Listar categoria por nome' })
    @ApiResponse({ status: 200, description: 'categoria retornada com sucesso' })
    @HttpCode(HttpStatus.OK)
    findByNome(@Param('nome') nome: string): Promise<Categoria[]>{
        return this.categoriaService.findByNome(nome);
    }

  //PROCURAR POR ID
   @Get('/:id')
   @ApiOperation({ summary: 'Listar categoria por ID' })
   @ApiResponse({ status: 200, description: 'categoria retornada com sucesso' })
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.categoriaService.findById(id); 
  }

  //ATUALIZAR CATEGORIA
  @Put('/:id')
  @ApiOperation({ summary: 'Atualizar categoria' })
  @ApiResponse({ status: 200, description: 'categoria atuakizada com sucesso' })
  update(@Param('id', ParseIntPipe) id: number, @Body() categoria: Categoria) {
    return this.categoriaService.update(id, categoria);
  }

  //CRIAR CATEGORIA
  @Post()
  @ApiOperation({ summary: 'Criar categoria' })
  @ApiResponse({ status: 201, description: 'categoria criada com sucesso' })
  @HttpCode(HttpStatus.CREATED)
  create(@Body() categoria: Categoria): Promise<Categoria> {
      return this.categoriaService.create(categoria);
  }

  //DELETAR
  @Delete('/:id')
  @ApiOperation({ summary: 'Deletar categoria por ID' })
  @ApiResponse({ status: 200, description: 'categoria deletada com sucesso' })
  @HttpCode(HttpStatus.NO_CONTENT) 
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.categoriaService.remove(id);
  }

    


}