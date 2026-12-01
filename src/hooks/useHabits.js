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
    request(`/users/${user.id}`)
      .then((data) => setHabits(data.habits || []))
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [user.id]);

  async function saveHabits(newHabits) {
    const updated = await request(`/users/${user.id}`, {
      method: 'PUT',
      body: JSON.stringify({ habits: newHabits }),
    });

    setHabits(updated.habits);
  }

  async function addHabit(title, goal) {
    const habit = { id: String(Date.now()), title, goal, doneDates: [] };
    await saveHabits([...habits, habit]);
  }

  async function toggleHabit(habit) {
    const today = toDateKey(new Date());
    const doneDates = habit.doneDates.includes(today)
      ? habit.doneDates.filter((date) => date !== today)
      : [...habit.doneDates, today];

    await saveHabits(
      habits.map((item) =>
        item.id === habit.id ? { ...item, doneDates } : item,
      ),
    );
  }

  async function deleteHabit(id) {
    await saveHabits(habits.filter((item) => item.id !== id));
  }

  return { habits, isLoading, error, addHabit, toggleHabit, deleteHabit };
}
