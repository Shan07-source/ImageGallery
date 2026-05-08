import reducer, {
  setUser,
  clearUser,
  selectUser,
  selectIsAuthenticated,
} from '@store/slices/authSlice';

// mock user data
const mockUser = {
  id: '1',
  name: 'Zee Shan',
  email: 'zee@test.com',
  phone: '1234567890',
  registeredAt: '2024-01-01T00:00:00.000Z',
};

describe('authSlice', () => {
  describe('reducer', () => {
    it('should return initial state when passed an empty action', () => {
      // verifies reducer default behavior
      const state = reducer(undefined, { type: 'unknown' });

      expect(state).toEqual({
        user: null,
        isAuthenticated: false,
      });
    });

    it('should handle setUser', () => {
      // verifies user is set and auth becomes true
      const state = reducer(undefined, setUser(mockUser));

      expect(state.user).toEqual(mockUser);
      expect(state.isAuthenticated).toBe(true);
    });

    it('should handle clearUser', () => {
      // verifies logout behavior
      const loggedInState = {
        user: mockUser,
        isAuthenticated: true,
      };

      const state = reducer(loggedInState, clearUser());

      expect(state.user).toBeNull();
      expect(state.isAuthenticated).toBe(false);
    });
  });

  describe('actions', () => {
    it('should create correct setUser action', () => {
      // ensures action creator returns correct structure
      const action = setUser(mockUser);

      expect(action).toEqual({
        type: 'auth/setUser',
        payload: mockUser,
      });
    });

    it('should create correct clearUser action', () => {
      // verifies clearUser action structure
      const action = clearUser();

      expect(action).toEqual({
        type: 'auth/clearUser',
      });
    });
  });

  describe('selectors', () => {
    it('should select user from state', () => {
      // verifies selectUser selector
      const state = {
        auth: {
          user: mockUser,
          isAuthenticated: true,
        },
      } as any;

      expect(selectUser(state)).toEqual(mockUser);
    });

    it('should return null user when not authenticated', () => {
      // edge case: no user
      const state = {
        auth: {
          user: null,
          isAuthenticated: false,
        },
      } as any;

      expect(selectUser(state)).toBeNull();
    });

    it('should select isAuthenticated correctly', () => {
      // verifies auth status selector
      const state = {
        auth: {
          user: mockUser,
          isAuthenticated: true,
        },
      } as any;

      expect(selectIsAuthenticated(state)).toBe(true);
    });

    it('should return false when user is not authenticated', () => {
      // edge case: logged out state
      const state = {
        auth: {
          user: null,
          isAuthenticated: false,
        },
      } as any;

      expect(selectIsAuthenticated(state)).toBe(false);
    });
  });
});
