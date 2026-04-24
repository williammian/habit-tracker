import mongoose, { Schema, models, model } from 'mongoose';

const habitCompletionSchema = new Schema({
  habitId: {
    type: Schema.Types.ObjectId,
    ref: 'Habit',
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

habitCompletionSchema.index({ habitId: 1, date: 1 }, { unique: true });

const HabitCompletion =
  models.HabitCompletion || model('HabitCompletion', habitCompletionSchema);

export default HabitCompletion;