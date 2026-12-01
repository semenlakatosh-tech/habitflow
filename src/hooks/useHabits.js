import { useEffect, useState } from 'react';
import { request } from '../api/request.js';
import { useAuth } from './useAuth.js';
import { toDateKey } from '../utils/dates.js';

export function useHabits() {
  const { user } = useAuth();
  const [habits, setHabits] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    request(`/habits?userId=${user.id}`)
      .then((data) => setHabits(data))
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [user.id]);

  async function addHabit(title, goal) {
    const created = await request('/habits', {
      method: 'POST',
      body: JSON.stringify({ userId: user.id, title, goal, doneDates: [] }),
    });

    setHabits([...habits, created]);
  }

  async function toggleHabit(habit) {
    const today = toDateKey(new Date());
    const doneDates = habit.doneDates.includes(today)
      ? habit.doneDates.filter((date) => date !== today)
      : [...habit.doneDates, today];

    const updated = await request(`/habits/${habit.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ doneDates }),
    });

    setHabits(habits.map((item) => (item.id === habit.id ? updated : item)));
  }

  async function deleteHabit(id) {
    await request(`/habits/${id}`, { method: 'DELETE' });
    setHabits(habits.filter((item) => item.id !== id));
  }

  return { habits, isLoading, error, addHabit, toggleHabit, deleteHabit };
}
