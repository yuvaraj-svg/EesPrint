import React, { useContext } from 'react';
import { AuthContext } from '../context/auth';

export default function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext);

  return user ? children : <div>Please login first</div>;
}
