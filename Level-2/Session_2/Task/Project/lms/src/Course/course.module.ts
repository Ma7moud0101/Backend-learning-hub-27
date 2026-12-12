import { Module } from '@nestjs/common';
import { CoursesController } from './course.controllers.js';
import { CoursesService } from './course.service.js';

@Module({
  controllers: [CoursesController],
  providers: [CoursesService],
  exports:[CoursesService]
})
export class CoursesModule {}