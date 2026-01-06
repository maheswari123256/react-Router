import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://reqres.in/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Users Page</h1>
      {users.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <Link to={`/users/${user.id}`}>
                {user.first_name} {user.last_name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Users;
