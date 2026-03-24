// Sample data for demo purposes
export const sampleCheckIns = [
    {
        id: 1,
        date: new Date(2026, 1, 6).toISOString(), // Monday
        moodScore: 6,
        activities: ['Work/Study'],
        stressLevel: 'Medium',
        notes: 'Busy day at office',
        timestamp: new Date(2026, 1, 6, 20, 30).toISOString(),
    },
    {
        id: 2,
        date: new Date(2026, 1, 7).toISOString(), // Tuesday
        moodScore: 5,
        activities: ['Work/Study'],
        stressLevel: 'High',
        notes: 'Deadline pressure',
        timestamp: new Date(2026, 1, 7, 21, 0).toISOString(),
    },
    {
        id: 3,
        date: new Date(2026, 1, 8).toISOString(), // Wednesday
        moodScore: 7,
        activities: ['Exercise', 'Friends/Family'],
        stressLevel: 'Low',
        notes: 'Gym then dinner',
        timestamp: new Date(2026, 1, 8, 22, 15).toISOString(),
    },
    {
        id: 4,
        date: new Date(2026, 1, 9).toISOString(), // Thursday
        moodScore: 8,
        activities: ['Hobbies', 'Good Sleep'],
        stressLevel: 'Low',
        notes: 'Painted all evening',
        timestamp: new Date(2026, 1, 9, 20, 45).toISOString(),
    },
    {
        id: 5,
        date: new Date(2026, 1, 10).toISOString(), // Friday
        moodScore: 6,
        activities: ['Work/Study'],
        stressLevel: 'Medium',
        notes: 'Long meetings',
        timestamp: new Date(2026, 1, 10, 19, 30).toISOString(),
    },
    {
        id: 6,
        date: new Date(2026, 1, 11).toISOString(), // Saturday
        moodScore: 9,
        activities: ['Exercise', 'Friends/Family', 'Relaxation'],
        stressLevel: 'Low',
        notes: 'Perfect day!',
        timestamp: new Date(2026, 1, 11, 21, 0).toISOString(),
    },
    {
        id: 7,
        date: new Date(2026, 1, 12).toISOString(), // Sunday
        moodScore: 8,
        activities: ['Hobbies', 'Good Sleep'],
        stressLevel: 'Low',
        notes: 'Relaxing Sunday',
        timestamp: new Date(2026, 1, 12, 20, 0).toISOString(),
    },
];

export const ACTIVITY_OPTIONS = [
    'Work/Study',
    'Exercise',
    'Friends/Family',
    'Relaxation',
    'Hobbies',
    'Good Sleep',
];

export const STRESS_LEVELS = ['Low', 'Medium', 'High'];

export const motivationalQuotes = [
    'Progress, not perfection.',
    'One day at a time.',
    'You are stronger than you know.',
    'Small steps every day.',
    'Be kind to yourself today.',
    'Your mental health matters.',
    'Healing is not linear.',
    'You deserve peace and happiness.',
    'Every day is a fresh start.',
    'You\'re doing better than you think.',
];
