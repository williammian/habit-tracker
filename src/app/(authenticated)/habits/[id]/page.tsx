'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface Completion {
  _id: string;
  date: string;
}

interface Habit {
  _id: string;
  name: string;
  description?: string;
}

interface HistoryData {
  habit: Habit;
  completions: Completion[];
  streak: number;
}

export default function HabitDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { status } = useSession();
  const [data, setData] = useState<HistoryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [completedToday, setCompletedToday] = useState(false);

  useEffect(() => {
    if (status === 'authenticated' && id) {
      fetchHistory();
    }
  }, [status, id]);

  const fetchHistory = async () => {
    try {
      const res = await fetch(`/api/habits/${id}/history`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayStr = today.toISOString().split('T')[0];
        setCompletedToday(
          json.completions.some(
            (c: Completion) => c.date.split('T')[0] === todayStr
          )
        );
      }
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleCompletion = async () => {
    try {
      if (completedToday) {
        await fetch(`/api/habits/${id}/complete`, { method: 'DELETE' });
      } else {
        await fetch(`/api/habits/${id}/complete`, { method: 'POST' });
      }
      fetchHistory();
    } catch (error) {
      console.error('Error toggling completion:', error);
    }
  };

  const deleteHabit = async () => {
    if (!confirm('Tem certeza que deseja excluir este hábito?')) return;

    try {
      await fetch(`/api/habits/${id}`, { method: 'DELETE' });
      router.push('/');
    } catch (error) {
      console.error('Error deleting habit:', error);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Hábito não encontrado</p>
        <Link href="/" className="text-blue-600 hover:underline mt-4 block">
          Voltar
        </Link>
      </div>
    );
  }

  const getDaysInMonth = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const completed = data.completions.some(
        (c) => c.date.split('T')[0] === dateStr
      );
      days.push({
        date: dateStr,
        day: date.getDate(),
        completed,
      });
    }
    
    return days;
  };

  const monthDays = getDaysInMonth();

  return (
    <div>
      <Link href="/" className="text-blue-600 hover:underline text-sm mb-4 block">
        ← Voltar
      </Link>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">{data.habit.name}</h2>
            {data.habit.description && (
              <p className="text-gray-500 text-sm mt-1">{data.habit.description}</p>
            )}
          </div>
          <button
            onClick={toggleCompletion}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              completedToday
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
            }`}
          >
            {completedToday ? '✓' : '○'}
          </button>
        </div>

        <div className="flex gap-4">
          <div className="flex-1 bg-blue-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-blue-600">{data.streak}</p>
            <p className="text-xs text-blue-600">dias seguidos</p>
          </div>
          <div className="flex-1 bg-gray-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-gray-600">
              {data.completions.length}
            </p>
            <p className="text-xs text-gray-600">total</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="font-semibold text-gray-800 mb-3">Últimos 30 dias</h3>
        <div className="grid grid-cols-10 gap-1">
          {monthDays.map((day) => (
            <div
              key={day.date}
              className={`aspect-square rounded flex items-center justify-center text-xs ${
                day.completed
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {day.day}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={deleteHabit}
        className="w-full mt-6 py-2 text-red-600 border border-red-200 rounded-md hover:bg-red-50 transition-colors"
      >
        Excluir Hábito
      </button>
    </div>
  );
}