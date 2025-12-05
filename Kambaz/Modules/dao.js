// import { v4 as uuidv4 } from "uuid";
// import model from "./model.js";
// export default function ModulesDao(db) {
//  async function findModulesForCourse(courseId) {
//   const course = await model.findById(courseId);
//    return course.modules;
//  }

// //  async function createModule(courseId,module) {
// //   const newModule = { ...module, _id: uuidv4() };
// //    const status = await model.updateOne(
// //      { _id: courseId },
// //      { $push: { modules: newModule } }
// //    );
// //    return newModule;
// // }
// async function createModule(courseId, moduleData) {
//     const course = await CourseModel.findById(courseId);
//     if (!course) {
//         throw new Error(`Course with id ${courseId} not found`);
//     }

//     const newModule = new ModuleModel({
//         ...moduleData,
//         course: course._id
//     });

//     await newModule.save();

//     // Add module to course's modules array
//     course.modules.push(newModule._id);
//     await course.save();

//     return newModule;
// }


// function deleteModule(moduleId) {
//   const { modules } = db;
//   db.modules = modules.filter((module) => module._id !== moduleId);
// }

// async function updateModule(moduleId, moduleUpdates) {
//    const course = await model.findById(courseId);
//    const module = course.modules.id(moduleId);

//   Object.assign(module, moduleUpdates);
//   await course.save();
//   return module;
// }

//  return {
//    findModulesForCourse, createModule, deleteModule, updateModule
//  };
// }

import mongoose from "mongoose";
import coursemodel from "../Courses/model.js"; // Course model
import model from "./model.js" // module model
import { v4 as uuidv4 } from "uuid";

export default function ModulesDao() {
  async function findModulesForCourse(courseId) {
    const modules = await model.find({ course: courseId }).lean();
    console.log("findModulesForCourse output for courseId", courseId, ":", modules);
    return modules;
    
  }

  async function createModule(courseId, moduleData) {
    const course = await coursemodel.findById(courseId);
    if (!course) throw new Error("Course not found");

    // 2️⃣ Create a new module document in the modules collection
    const newModule = new model({
      ...moduleData,
      _id: uuidv4(),
      course: course._id,  // link to the course
      lessons: [],
      editing: false
    });

    await newModule.save(); 

    // 3️⃣ Optionally, keep reference in course.modules array
    course.modules.push(newModule._id);
    await course.save();

    return newModule;
  
  }

  async function updateModule(courseId, moduleId, moduleUpdates) {
    const course = await coursemodel.findById(courseId);
    if (!course) throw new Error("Course not found");

    const module = course.modules.id(moduleId);
    if (!module) throw new Error("Module not found");

    Object.assign(module, moduleUpdates);
    await course.save();
    return module;
  }

  async function deleteModule(courseId, moduleId) {
    await model.deleteOne({ _id: moduleId, course: courseId });

    const course = await coursemodel.findById(courseId);
    if (!course) throw new Error("Course not found");

    course.modules = course.modules.filter(id => id !== moduleId);
    await course.save();

    return { success: true };
    }

  return {
    findModulesForCourse,
    createModule,
    updateModule,
    deleteModule,
  };
}
