import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`/api/users/${id}`) // <- use proxy
      .then((res) => res.json())
      .then((data) => setUser(data.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!user) return <p>Loading user details...</p>;

  return (
    <div>
      <h1>User Details</h1>
      <img src={user.avatar} alt={user.first_name} width="100" />
      <p>
        <strong>Name:</strong> {user.first_name} {user.last_name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
    </div>
  );
};

export default UserDetails;
