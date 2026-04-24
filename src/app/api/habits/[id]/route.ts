import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import { authOptions } from '@/lib/auth';
import Habit from '@/models/Habit';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const { name, description, isActive } = await request.json();

    await dbConnect();

    const habit = await Habit.findOne({ _id: id, userId: session.user.id });

    if (!habit) {
      return NextResponse.json({ message: 'Habit not found' }, { status: 404 });
    }

    if (name) habit.name = name;
    if (description !== undefined) habit.description = description;
    if (isActive !== undefined) habit.isActive = isActive;

    await habit.save();

    return NextResponse.json(habit);
  } catch (error) {
    return NextResponse.json({ message: 'Error updating habit' }, { status: 500 });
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

    const habit = await Habit.findOneAndDelete({ _id: id, userId: session.user.id });

    if (!habit) {
      return NextResponse.json({ message: 'Habit not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Habit deleted' });
  } catch (error) {
    return NextResponse.json({ message: 'Error deleting habit' }, { status: 500 });
  }
}