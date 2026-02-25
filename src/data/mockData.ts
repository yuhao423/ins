import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export interface User {
  id: string;
  username: string;
  avatar: string;
  isStoryActive?: boolean;
}

export interface Post {
  id: string;
  user: User;
  image: string;
  likes: number;
  caption: string;
  comments: number;
  timestamp: string;
  isLiked?: boolean;
  isSaved?: boolean;
}

export const MOCK_USERS: User[] = [
  { id: '1', username: 'alex_travels', avatar: 'https://picsum.photos/seed/alex/150/150', isStoryActive: true },
  { id: '2', username: 'foodie_jane', avatar: 'https://picsum.photos/seed/jane/150/150', isStoryActive: true },
  { id: '3', username: 'tech_guru', avatar: 'https://picsum.photos/seed/tech/150/150', isStoryActive: false },
  { id: '4', username: 'art_daily', avatar: 'https://picsum.photos/seed/art/150/150', isStoryActive: true },
  { id: '5', username: 'fitness_mike', avatar: 'https://picsum.photos/seed/mike/150/150', isStoryActive: false },
  { id: '6', username: 'nature_lover', avatar: 'https://picsum.photos/seed/nature/150/150', isStoryActive: true },
];

export const MOCK_POSTS: Post[] = [
  {
    id: '101',
    user: MOCK_USERS[0],
    image: 'https://picsum.photos/seed/travel1/800/800',
    likes: 1243,
    caption: 'Sunset vibes in Bali 🌅 #travel #sunset',
    comments: 45,
    timestamp: '2 hours ago',
    isLiked: false,
  },
  {
    id: '102',
    user: MOCK_USERS[1],
    image: 'https://picsum.photos/seed/food1/800/800',
    likes: 856,
    caption: 'Best ramen in town! 🍜',
    comments: 23,
    timestamp: '5 hours ago',
    isLiked: true,
  },
  {
    id: '103',
    user: MOCK_USERS[3],
    image: 'https://picsum.photos/seed/art1/800/1000', // Portrait aspect ratio
    likes: 3421,
    caption: 'Working on a new piece. What do you think?',
    comments: 128,
    timestamp: '1 day ago',
    isLiked: false,
  },
];
