import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAssignment extends Document {
  studentId: string;
  fileUrl: string;
  submittedAt: Date;
  fileName: string;
}

const AssignmentSchema: Schema<IAssignment> = new Schema(
  {
    studentId: {
      type: String,
      required: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Assignment: Model<IAssignment> =
  mongoose.models.Assignment || mongoose.model<IAssignment>("Assignment", AssignmentSchema);

export default Assignment;
