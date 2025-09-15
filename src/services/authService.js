// authService.js
// Simple localStorage-based authentication/profile service

export const AuthService = {
  register(user) {
    // user: {fullname, email, username, password}
    localStorage.setItem('user_' + user.username, JSON.stringify(user));
    localStorage.setItem('currentUser', user.username);
    return true;
  },
  login(username, password) {
    const user = JSON.parse(localStorage.getItem('user_' + username));
    if (user && user.password === password) {
      localStorage.setItem('currentUser', username);
      return user;
    }
    return null;
  },
  logout() {
    localStorage.removeItem('currentUser');
  },
  getCurrentUser() {
    const username = localStorage.getItem('currentUser');
    if (!username) return null;
    return JSON.parse(localStorage.getItem('user_' + username));
  },
  updateProfile(newProfile) {
    // newProfile: {fullname, email, username, password}
    localStorage.setItem('user_' + newProfile.username, JSON.stringify(newProfile));
    localStorage.setItem('currentUser', newProfile.username);
    return true;
  },
  isLoggedIn() {
    return !!localStorage.getItem('currentUser');
  }
};
