import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import { authOptions } from '@/lib/auth';
import Habit from '@/models/Habit';
import HabitCompletion from '@/models/HabitCompletion';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    await dbConnect();

    const habit = await Habit.findOne({ _id: id, userId: session.user.id });

    if (!habit) {
      return NextResponse.json({ message: 'Habit not found' }, { status: 404 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await HabitCompletion.findOne({
      habitId: id,
      date: today,
    });

    if (existing) {
      return NextResponse.json({ message: 'Already completed today' }, { status: 400 });
    }

    const completion = await HabitCompletion.create({
      habitId: id,
      date: today,
    });

    return NextResponse.json(completion, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Error completing habit' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    await dbConnect();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    await HabitCompletion.findOneAndDelete({
      habitId: id,
      date: today,
    });

    return NextResponse.json({ message: 'Completion removed' });
  } catch (error) {
    return NextResponse.json({ message: 'Error removing completion' }, { status: 500 });
  }
}