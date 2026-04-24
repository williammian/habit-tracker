import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import { authOptions } from '@/lib/auth';
import Habit from '@/models/Habit';
import HabitCompletion from '@/models/HabitCompletion';

export async function GET(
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

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    thirtyDaysAgo.setHours(0, 0, 0, 0);

    const completions = await HabitCompletion.find({
      habitId: id,
      date: { $gte: thirtyDaysAgo },
    })
      .sort({ date: -1 })
      .lean();

    const streak = await calculateStreak(id);

    return NextResponse.json({
      habit,
      completions,
      streak,
    });
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching history' }, { status: 500 });
  }
}

async function calculateStreak(habitId: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let streak = 0;
  let checkDate = new Date(today);

  while (true) {
    const completion = await HabitCompletion.findOne({
      habitId,
      date: {
        $gte: checkDate,
        $lt: new Date(checkDate.getTime() + 24 * 60 * 60 * 1000),
      },
    });

    if (!completion) {
      if (streak > 0) break;

      checkDate.setDate(checkDate.getDate() - 1);
      const yesterdayCompletion = await HabitCompletion.findOne({
        habitId,
        date: {
          $gte: checkDate,
          $lt: new Date(checkDate.getTime() + 24 * 60 * 60 * 1000),
        },
      });

      if (!yesterdayCompletion) break;
    }

    streak++;
    checkDate.setDate(checkDate.getDate() - 1);
  }

  return streak;
}