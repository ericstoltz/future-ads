export interface GoalCardData {
  id: string;
  iconName: string;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
  tags?: string[];
}

export const GOAL_CARDS: GoalCardData[] = [
  {
    id: 'increase-sales',
    iconName: 'DollarCircle',
    iconBg: '#EDF5FF',
    iconColor: '#0053E2',
    title: 'Increase sales',
    description: 'Maximize revenue. Best when purchases are the priority.',
    tags: ['Competing in a high-demand category', 'Promoting your best-converting products'],
  },
  {
    id: 'promote-products',
    iconName: 'Rocket',
    iconBg: '#EDF5FF',
    iconColor: '#0053E2',
    title: 'Promote new products',
    description: 'Boost discovery. Best for launches or seasonal products.',
    tags: ['Launching new or seasonal products', 'Boosting visibility across your catalog'],
  },
  {
    id: 'acquire-customers',
    iconName: 'Users',
    iconBg: '#EDF5FF',
    iconColor: '#0053E2',
    title: 'Acquire new customers',
    description: 'Reach first-time buyers. Best when growth matters most.',
    tags: ['Reaching first-time buyers in your category', 'Growing your customer base quickly'],
  },
  {
    id: 'brand-awareness',
    iconName: 'Eye',
    iconBg: '#EDF5FF',
    iconColor: '#0053E2',
    title: 'Grow brand awareness',
    description: 'Build recognition. Best when shoppers do not know you yet.',
    tags: ['Building recognition in your category', 'Reaching shoppers unfamiliar with your brand'],
  },
];

export const MORE_WAYS_CARDS: GoalCardData[] = [
  {
    id: 'media-channel',
    iconName: 'Location',
    iconBg: '#EDF5FF',
    iconColor: '#0053E2',
    title: 'Target a specific media channel',
    description: 'Choose where to advertise. Best for specific strategies.',
  },
  {
    id: 'previous-campaign',
    iconName: 'Copy',
    iconBg: '#EDF5FF',
    iconColor: '#0053E2',
    title: 'Use a previous campaign',
    description: 'Start from a past campaign setup. Best for proven strategies.',
  },
  {
    id: 'describe-goal',
    iconName: 'Smiley',
    iconBg: '#EDE8FF',
    iconColor: '#6B2EE6',
    title: 'Describe your campaign goal',
    description: 'Start with your goal in plain language, and Marty will tailor your campaign.',
  },
];
