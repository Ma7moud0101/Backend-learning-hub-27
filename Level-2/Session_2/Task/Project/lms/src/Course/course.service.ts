import { Injectable, NotFoundException } from '@nestjs/common';
import { create_course_DTO } from './DTOs/create.dto.js';
import { update_course_DTO } from './DTOs/update.dto.js';

export interface course {
    id:number;
    title:string;
    description:string;
    instructor:string;
    category:string;
    duration:number
}

@Injectable()
export class CoursesService {

    private courses : course[] = [
    {id:1,title:"Math",description:"Calculus",
        instructor:"dr:Hany",category:"Moderate",duration:30},

    {id:2,title:"Math2",description:"Calculus2",
        instructor:"dr:Ahmed",category:"Steeper",duration:45}
]

    create(body:create_course_DTO){
        const new_course : course ={
            id:this.courses.length + 1 ,
            title : body.title,
            description:body.description,
            instructor:body.instructor,
            category:body.category,
            duration:body.duration
        }
         this.courses.push(new_course);
         return new_course;
    }
   
    get_course(id : string){
        const course = this.courses.find ( course => course.id === parseInt(id));
        
        if (!course)
            throw new NotFoundException("Course not FOund");

        return course;
    }


    get_course_by_title(title?:string){
        if(!title)
        {
            return this.courses;
        }
        return this.courses.filter((course) =>
       course.title.toLowerCase().includes(title.toLowerCase()),
    );


    }

    

    update_course(id:string ,body:update_course_DTO
     ){
        const course = this.get_course(id);

     if (body.title !== undefined) course.title = body.title;
     if (body.description !== undefined) course.description = body.description;
     if (body.instructor !== undefined) course.instructor = body.instructor;
     if (body.category !== undefined) course.category = body.category;
     if (body.duration !== undefined) course.duration = body.duration;

    return course;
        
     }



    delete(id:string){
        const index = this.courses.findIndex (course => course.id === parseInt(id))


        if(index === -1)
            throw new NotFoundException("Course Not found");


        this.courses.splice(index,1);

        return {message:"course deleted "};
    }
}