import mongoose from "mongoose";

const assignmentsSchema = new mongoose.Schema(
    {

        _id:String,
        title: String,
        description : String,
        course: String,
        availableDate:String,
        untilDate:String,
        dueDate: String,
        points:Number
    },
    {collection:"assignments"}
);
export default assignmentsSchema;