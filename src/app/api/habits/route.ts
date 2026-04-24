import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import { authOptions } from '@/lib/auth';
import Habit from '@/models/Habit';
import HabitCompletion from '@/models/HabitCompletion';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const habits = await Habit.find({ userId: session.user.id, isActive: true })
      .sort({ createdAt: -1 })
      .lean();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const habitsWithCompletion = await Promise.all(
      habits.map(async (habit: any) => {
        const completion = await HabitCompletion.findOne({
          habitId: habit._id,
          date: {
            $gte: today,
            $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000),
          },
        });

        return {
          ...habit,
          completedToday: !!completion,
        };
      })
    );

    return NextResponse.json(habitsWithCompletion);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching habits' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { name, description } = await request.json();

    if (!name) {
      return NextResponse.json({ message: 'Name is required' }, { status: 400 });
    }

    await dbConnect();

    const habit = await Habit.create({
      userId: session.user.id,
      name,
      description,
    });

    return NextResponse.json(habit, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Error creating habit' }, { status: 500 });
  }
}