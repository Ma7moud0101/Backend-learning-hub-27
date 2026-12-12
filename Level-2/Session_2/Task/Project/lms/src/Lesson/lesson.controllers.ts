import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { LessonsService } from './Lesson.service.js';
import { create_lesson_DTO } from './DTOs/create.dto.js';
import { update_lesson_DTO } from './DTOs/update.dto.js';

@Controller()
export class LessonsController {

    constructor(private readonly lesson_service :LessonsService){}

    @Post (`/courses/:courseId/lessons`)
    create_lesson (@Param (`courseId`) courseId:string ,  @Body () body: create_lesson_DTO){
        return this.lesson_service.create(courseId,body);
    }



    @Get(`/courses/:courseId/lessons`)
    get_all_lessons (@Param(`courseId`) courseId  :string){
         return this.lesson_service.get_all_lessons(courseId);
    }


    @Delete(`/lessons/:id`)
    delete_lesson(@Param(`id`) id : string){
        return this.lesson_service.delete_lesson(id);
    }

    @Patch(`courses/:courseId/lessons/reorder`)
    reorder(@Param (`courseId`)courseId:string, @Body() body : update_lesson_DTO){
        return this.lesson_service.reorder(courseId,body)

    }


}
