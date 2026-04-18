import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { Produto } from '../entities/produto.entity';
import { ProdutoService } from '../services/produto.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Produtos')
@Controller('/produtos')
export class ProdutoController {
  constructor(private readonly produtoService: ProdutoService) {}

  //CRUD DE REQUISIÇÕES
  @Get()
  @ApiOperation({ summary: 'Listar todos os produtos' })
  @ApiResponse({ status: 200, description: 'Lista de produtos retornada com sucesso' })
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<Produto[]> {
    return this.produtoService.findAll();
  }


  //FILTRO EXTRA: QUANTIDADE CALORIA
  @Get('/calorias')
  @ApiOperation({ summary: 'Listar produto por categoria' })
  @ApiResponse({ status: 200, description: 'Produtos retornados com sucesso' })
  findAllByCaloria(
    @Query('maior') maior?: string,
    @Query('menor') menor?: string,
  ) {
    return this.produtoService.findAllByCaloria(
      maior ? Number(maior) : undefined,
      menor ? Number(menor) : undefined,
    );
  }

   // GET NOME
  @Get('nome/:nome')
  @ApiOperation({ summary: 'Listar produtos por nome' })
  @ApiResponse({ status: 200, description: 'Produto retornado com sucesso' })
  @HttpCode(HttpStatus.OK)
  findAllByNome(@Param('nome')nome: string):Promise<Produto[]>{
      return this.produtoService.findAllByNome(nome);
  }


  @Get('/:id')
  @ApiOperation({ summary: 'Listar produto por ID' })
  @ApiResponse({ status: 200, description: 'Produto retornado com sucesso' })
  @HttpCode(HttpStatus.OK)
  findById(@Param('id', ParseIntPipe) id: number): Promise<Produto> {
    return this.produtoService.findById(id);
  }


  @Post()
  @ApiOperation({ summary: 'Criar produto' })
  @ApiResponse({ status: 201, description: 'Produtos criado com sucesso' })
  @HttpCode(HttpStatus.CREATED)
  create(@Body() produto: Produto): Promise<Produto> {
    return this.produtoService.create(produto);
  }


  @Put()
  @ApiOperation({ summary: 'Atualizar produto' })
  @ApiResponse({ status: 200, description: 'Produto atualizado com sucesso' })
  @HttpCode(HttpStatus.OK)
  update(@Body() produto: Produto): Promise<Produto> {
    return this.produtoService.update(produto);
  }


  @Delete('/:id')
  @ApiOperation({ summary: 'Deletar produto por ID' })
  @ApiResponse({ status: 200, description: 'Produtos deletado com sucesso' })
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.produtoService.Delete(id);
  }
}
