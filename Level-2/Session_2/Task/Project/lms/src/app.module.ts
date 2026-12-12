import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CoursesModule } from './Course/course.module.js';
import { LessonsModule } from './Lesson/lesson.module.js';

@Module({
  imports: [CoursesModule,LessonsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
