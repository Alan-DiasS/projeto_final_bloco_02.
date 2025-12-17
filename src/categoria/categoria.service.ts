import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Categoria } from './entities/categoria.entity';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
  ) {}

  create(createCategoriaDto: CreateCategoriaDto) {
    return this.categoriaRepository.save(createCategoriaDto);
  }

  findAll() {
    return this.categoriaRepository.find();
  }

  findOne(id: number) {
    return this.categoriaRepository.findOneBy({ id });
  }

  findByNome(nome: string) {
    return this.categoriaRepository.find({
      where: {
        nome: Like(`%${nome}%`),
      },
    });
  }

  update(updateCategoriaDto: UpdateCategoriaDto) {
    return this.categoriaRepository.save(updateCategoriaDto);
  }

  async remove(id: number) {
    return this.categoriaRepository.delete(id);
  }
}
