import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DashboardSidebar } from './components/DashboardSidebar';
import { Footer } from './components/Footer';
import { TeamMember, SignupFormState } from './types';

export default function App() {
  // Shared state (in a real app, this might be in Context or Redux)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  
  const [teamData] = useState<TeamMember[]>([
    { id: 1, name: 'You', level: 0, status: 'active', avatar: 'https://picsum.photos/100/100?random=1' },
    { id: 2, name: 'Amit Sharma', level: 1, status: 'active', avatar: 'https://picsum.photos/100/100?random=2' },
    { id: 3, name: 'Priya Patel', level: 1, status: 'active', avatar: 'https://picsum.photos/100/100?random=3' },
    { id: 4, name: 'Ravi Kumar', level: 2, status: 'pending', avatar: 'https://picsum.photos/100/100?random=4' },
    { id: 5, name: 'Sneha Gupta', level: 2, status: 'active', avatar: 'https://picsum.photos/100/100?random=5' },
  ]);

  const handleLoginToggle = () => setIsLoggedIn(!isLoggedIn);

  const handleSignupSubmit = (data: SignupFormState) => {
    console.log('Signup Data:', data);
    alert(`Welcome to X-Tag Growth, ${data.name}! Account created successfully.`);
    setIsLoggedIn(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Header isLoggedIn={isLoggedIn} onLoginClick={handleLoginToggle} />
      
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Content Area (Marketing & Tools) */}
          <div className="lg:col-span-8 space-y-8">
            <HeroSection />
          </div>

          {/* Right Sidebar (Action & Dashboard) */}
          <div className="lg:col-span-4">
            <div className="sticky top-6">
              <DashboardSidebar 
                isLoggedIn={isLoggedIn} 
                team={teamData} 
                onSignup={handleSignupSubmit} 
              />
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}