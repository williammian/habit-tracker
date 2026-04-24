'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';

interface Habit {
  _id: string;
  name: string;
  description?: string;
  completedToday: boolean;
}

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (status === 'authenticated') {
      fetchHabits();
    }
  }, [status]);

  const fetchHabits = async () => {
    try {
      const res = await fetch('/api/habits');
      const data = await res.json();
      setHabits(data);
    } catch (error) {
      console.error('Error fetching habits:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleCompletion = async (habitId: string, completed: boolean) => {
    try {
      if (completed) {
        await fetch(`/api/habits/${habitId}/complete`, { method: 'DELETE' });
      } else {
        await fetch(`/api/habits/${habitId}/complete`, { method: 'POST' });
      }
      fetchHabits();
    } catch (error) {
      console.error('Error toggling completion:', error);
    }
  };

  const createHabit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;

    setCreating(true);
    try {
      await fetch('/api/habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newHabitName }),
      });
      setNewHabitName('');
      setShowModal(false);
      fetchHabits();
    } catch (error) {
      console.error('Error creating habit:', error);
    } finally {
      setCreating(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">Meus Hábitos</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors"
        >
          + Novo
        </button>
      </div>

      {habits.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="mb-4">Você ainda não tem hábitos</p>
          <button
            onClick={() => setShowModal(true)}
            className="text-blue-600 hover:underline"
          >
            Criar primeiro hábito
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {habits.map((habit) => (
            <div
              key={habit._id}
              className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between"
            >
              <Link href={`/habits/${habit._id}`} className="flex-1">
                <p className="font-medium text-gray-800">{habit.name}</p>
                {habit.description && (
                  <p className="text-sm text-gray-500">{habit.description}</p>
                )}
              </Link>
              <button
                onClick={() => toggleCompletion(habit._id, habit.completedToday)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  habit.completedToday
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                }`}
              >
                {habit.completedToday ? '✓' : '○'}
              </button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold mb-4">Novo Hábito</h3>
            <form onSubmit={createHabit}>
              <input
                type="text"
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                placeholder="Ex: Exercitar-se"
                className="w-full px-3 py-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="flex-1 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  {creating ? 'Criando...' : 'Criar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}