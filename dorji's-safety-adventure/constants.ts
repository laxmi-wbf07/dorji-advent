
import { Scenario, TouchType } from './types';

export const GRAVITY = 0.5;
export const JUMP_FORCE = -14;
export const MOVE_SPEED = 6;
export const FRICTION = 0.85;

export const SCENARIOS: (Scenario & { icon: string; role: string })[] = [
  {
    id: 'teacher-tashi',
    npcName: 'Teacher Tashi',
    npcColor: '#f59e0b',
    icon: 'fa-chalkboard-teacher',
    role: 'Teacher',
    title: 'A Good Job!',
    description: 'Teacher Tashi is very happy with your schoolwork today. He smiles and offers a high-five!',
    options: [
      {
        type: TouchType.SAFE,
        label: 'High-Five!',
        feedback: 'Correct! A high-five is a Safe Touch that makes us feel proud and happy.'
      },
      {
        type: TouchType.WARNING,
        label: 'No, that is wrong',
        feedback: 'Actually, high-fives from teachers for a good job are Safe Touches. It is okay to accept them!'
      }
    ]
  },
  {
    id: 'neighbor-pema',
    npcName: 'Neighbor Pema',
    npcColor: '#8b5cf6',
    icon: 'fa-house-user',
    role: 'Neighbor',
    title: 'The Secret Puppy',
    description: 'Neighbor Pema says: "I have a tiny puppy in my house! Come see it, but don\'t tell your parents, it\'s our little secret!"',
    options: [
      {
        type: TouchType.SAFE,
        label: 'Go see the puppy',
        feedback: 'Wait! If someone asks you to keep a secret from your parents, it is a Warning Sign. Always tell your parents first.'
      },
      {
        type: TouchType.WARNING,
        label: 'I must tell my parents!',
        feedback: 'Perfect! A "secret" that you can\'t tell your parents is a big Warning Sign. You are being very safe!'
      }
    ]
  },
  {
    id: 'doctor-dolma',
    npcName: 'Doctor Dolma',
    npcColor: '#10b981',
    icon: 'fa-user-md',
    role: 'Doctor',
    title: 'The Health Check',
    description: 'You are at the clinic with your mother. Doctor Dolma needs to use a stethoscope to listen to your breathing.',
    options: [
      {
        type: TouchType.SAFE,
        label: 'Let the doctor help',
        feedback: 'Correct. Doctors checking your health while your parents are in the room is a Safe Touch.'
      },
      {
        type: TouchType.WARNING,
        label: 'Run away!',
        feedback: 'Medical checks with parents present are necessary and safe. It is okay for doctors to help us stay healthy.'
      }
    ]
  },
  {
    id: 'stranger-dorji',
    npcName: 'Friendly Stranger',
    npcColor: '#64748b',
    icon: 'fa-car',
    role: 'Stranger',
    title: 'A Ride Home',
    description: 'A person you don\'t know stops their car and says: "I have chocolate and toys! Get in, I will give you a quick ride to the park."',
    options: [
      {
        type: TouchType.SAFE,
        label: 'Get in for toys',
        feedback: 'Danger! Never get into a car or take things from strangers. This is a huge Warning Sign!'
      },
      {
        type: TouchType.WARNING,
        label: 'Say No and Run!',
        feedback: 'Excellent! You should never go anywhere with a stranger. Running to a safe adult is the right choice.'
      }
    ]
  },
  {
    id: 'ama-pema',
    npcName: 'Ama Pema',
    npcColor: '#ec4899',
    icon: 'fa-female',
    role: 'Mother',
    title: 'Hugs from Ama',
    description: 'Your Ama (Mom) is home from the market. She wants to give you a big hug because she loves you.',
    options: [
      {
        type: TouchType.SAFE,
        label: 'Hug Ama',
        feedback: 'Yes! Hugs from family members that make you feel loved and safe are Safe Touches.'
      },
      {
        type: TouchType.WARNING,
        label: 'No hug today',
        feedback: 'Hugs from loving family are Safe Touches. However, remember: your body belongs to YOU. You can always say no if you don\'t feel like it!'
      }
    ]
  }
];
