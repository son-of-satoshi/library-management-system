import { GenresService } from './genres.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
export declare class GenresController {
    private readonly genresService;
    constructor(genresService: GenresService);
    create(createGenreDto: CreateGenreDto): any;
    findAll(): any;
    findOne(id: string): any;
    update(id: string, updateGenreDto: UpdateGenreDto): any;
    remove(id: string): any;
}
