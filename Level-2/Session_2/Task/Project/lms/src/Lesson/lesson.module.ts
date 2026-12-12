import { Module } from '@nestjs/common';
import { LessonsController } from './lesson.controllers.js';
import { LessonsService } from './Lesson.service.js';
import { CoursesService } from '../Course/course.service.js';
import { CoursesModule } from '../Course/course.module.js'; 

@Module({
  imports:[CoursesModule],
  controllers: [LessonsController],
  providers: [LessonsService]
})
export class LessonsModule {}