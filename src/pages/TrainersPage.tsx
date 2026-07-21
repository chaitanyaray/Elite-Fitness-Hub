import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from '../components/common/SocialIcons';

interface TrainersPageProps {
  onOpenJoinModal: () => void;
}

interface Trainer {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialization: string[];
  certifications: string[];
  image: string;
  instagram: string;
  facebook: string;
}

const trainersData: Trainer[] = [
  {
    id: '1',
    name: 'Vikram Singh',
    role: 'Head Strength Coach & Master Trainer',
    experience: '8+ Years Exp',
    specialization: ['Heavy Powerlifting', 'Body Transformation', 'Hypertrophy'],
    certifications: ['ACE Certified Personal Trainer', 'ISSA Sports Nutritionist'],
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  {
    id: '2',
    name: 'Ananya Reddy',
    role: 'CrossFit & Fat Loss Specialist',
    experience: '6+ Years Exp',
    specialization: ['High Intensity HIIT', 'Postural Alignment', 'Female Transformation'],
    certifications: ['Level 2 CrossFit Certified', 'K11 Functional Specialist'],
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=800&q=80',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  {
    id: '3',
    name: 'Karthik Varma',
    role: 'Biomechanical & Rehabilitation Coach',
    experience: '7+ Years Exp',
    specialization: ['Injury Rehab', 'Mobility & Stretching', 'Cardiovascular Fitness'],
    certifications: ['NASM Certified Master Trainer', 'CPR & First Aid Specialist'],
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  {
    id: '4',
    name: 'Rajesh Kumar',
    role: 'Senior Functional Coach',
    experience: '5+ Years Exp',
    specialization: ['Kettlebell Conditioning', 'Calisthenics', 'Core Explosiveness'],
    certifications: ['IKFF Kettlebell Coach', 'Group Fitness Certified'],
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
];

export const TrainersPage: React.FC<TrainersPageProps> = ({ onOpenJoinModal }) => {
  return (
    <div className="pt-28 pb-20 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-4 py-1 rounded-full bg-[#9EFF00]/10 border border-[#9EFF00]/30 text-xs font-bold uppercase tracking-widest text-[#9EFF00]">
          WORLD-CLASS COACHING
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading uppercase text-white tracking-tight">
          MEET OUR <span className="text-[#9EFF00]">TRAINERS</span>
        </h1>
        <p className="text-zinc-400 text-base max-w-2xl mx-auto">
          Our certified fitness coaches in Hyderabad are dedicated to guiding your form, nutrition, and discipline every step of the way.
        </p>
      </section>

      {/* Trainers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainersData.map((trainer) => (
            <motion.div
              key={trainer.id}
              whileHover={{ y: -8 }}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#9EFF00]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#9EFF00] text-black font-extrabold text-[10px] uppercase tracking-wider shadow-lg">
                  {trainer.experience}
                </span>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black font-heading uppercase text-white group-hover:text-[#9EFF00] transition-colors">
                    {trainer.name}
                  </h3>
                  <p className="text-xs text-[#9EFF00] font-bold uppercase mt-0.5">
                    {trainer.role}
                  </p>

                  {/* Certifications Badges */}
                  <div className="pt-3 space-y-1.5">
                    {trainer.certifications.map((cert, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-[11px] text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#9EFF00] shrink-0" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <a
                      href={trainer.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#9EFF00] hover:bg-zinc-800 transition-colors"
                    >
                      <InstagramIcon className="w-4 h-4" />
                    </a>
                    <a
                      href={trainer.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#9EFF00] hover:bg-zinc-800 transition-colors"
                    >
                      <FacebookIcon className="w-4 h-4" />
                    </a>
                  </div>

                  <button
                    onClick={onOpenJoinModal}
                    className="px-4 py-2 rounded-full bg-[#9EFF00] text-black font-extrabold text-[10px] uppercase tracking-wider hover:bg-[#b4ff33] transition-colors"
                  >
                    Book Session
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};
