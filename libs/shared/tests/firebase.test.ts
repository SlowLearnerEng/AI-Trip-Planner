import { firestore } from '../integrations/firebase';

describe('Firebase Integration', () => {
  it('should initialize without errors', () => {
    expect(firestore).toBeDefined();
  });
});
