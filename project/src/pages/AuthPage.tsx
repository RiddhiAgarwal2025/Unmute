import React, { useState } from 'react';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  // Extra fields for sign up
  const [name, setName] = useState('');
  const [callingName, setCallingName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [affiliation, setAffiliation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      if (!email || !password) {
        setError('Please fill in all fields.');
        return;
      }
      // For demo: load profile from localStorage if exists
      const profile = localStorage.getItem('userProfile');
      if (profile) {
        localStorage.setItem('isAuthenticated', 'true');
        window.location.reload();
        return;
      } else {
        setError('No account found. Please sign up.');
        return;
      }
    } else {
      if (!name || !callingName || !age || !email || !phone || !password || !affiliation) {
        setError('Please fill in all fields.');
        return;
      }
      if (isNaN(Number(age)) || Number(age) < 1) {
        setError('Please enter a valid age.');
        return;
      }
      // Save profile to localStorage
      const userProfile = {
        name,
        callingName,
        age,
        email,
        phone,
        password,
        affiliation
      };
      localStorage.setItem('userProfile', JSON.stringify(userProfile));
      localStorage.setItem('isAuthenticated', 'true');
      window.location.reload();
      return;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <div className="bg-gray-900/80 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-800">
        <h2 className="text-3xl font-extrabold mb-8 text-center text-white tracking-tight drop-shadow">{isLogin ? 'Log In' : 'Sign Up'}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <div className="mb-6">
                <label className="block mb-2 font-semibold text-gray-200">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="mb-6">
                <label className="block mb-2 font-semibold text-gray-200">Preferred Calling Name</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"
                  value={callingName}
                  onChange={e => setCallingName(e.target.value)}
                  placeholder="What should we call you?"
                />
              </div>
              <div className="mb-6">
                <label className="block mb-2 font-semibold text-gray-200">Age</label>
                <input
                  type="number"
                  min="1"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"
                  value={age}
                  onChange={e => setAge(e.target.value)}
                  placeholder="Enter your age"
                />
              </div>
              <div className="mb-6">
                <label className="block mb-2 font-semibold text-gray-200">Phone Number</label>
                <input
                  type="tel"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
                />
              </div>
            </>
          )}
          <div className="mb-6">
                          <div className="mb-6">
                            <label className="block mb-2 font-semibold text-gray-200">Affiliated Institution</label>
                            <input
                              type="text"
                              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"
                              value={affiliation}
                              onChange={e => setAffiliation(e.target.value)}
                              placeholder="Enter your institution name"
                            />
                          </div>
            <label className="block mb-2 font-semibold text-gray-200">Email</label>
            <input
              type="email"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-6">
            <label className="block mb-2 font-semibold text-gray-200">Password</label>
            <input
              type="password"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>
          {error && <div className="text-red-400 mb-4 text-center font-medium">{error}</div>}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold text-lg hover:bg-blue-700 transition shadow-lg"
          >
            {isLogin ? 'Log In' : 'Sign Up'}
          </button>
        </form>
        <div className="mt-6 text-center">
          <button
            className="text-blue-400 hover:underline font-medium"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Log In'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
