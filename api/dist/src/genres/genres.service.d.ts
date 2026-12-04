import { PrismaService } from '../prisma/prisma.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
export declare class GenresService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createGenreDto: CreateGenreDto): any;
    findAll(): any;
    findOne(id: number): any;
    update(id: number, updateGenreDto: UpdateGenreDto): any;
    remove(id: number): any;
}
