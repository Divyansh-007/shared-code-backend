import { PartialType } from "@nestjs/swagger";
import { CreatePasteDto } from "./create-paste.dto";

export class UpdatePasteDto extends PartialType(CreatePasteDto) {}
