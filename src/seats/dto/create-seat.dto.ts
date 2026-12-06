import{
    IsArray,
    ArrayNotEmpty,
    IsString,
    IsNotEmpty,
    MaxLength,
} from 'class-validator';

export class CreateSeatsDto{
    @IsArray()
    @ArrayNotEmpty()
    @IsString({each:true})
    @IsNotEmpty({each:true})
    @MaxLength(20, { each: true })
    seatNumbers: string[];

}
