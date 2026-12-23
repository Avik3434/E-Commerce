import { useAuth } from "../../auth/hooks/useAuth";

function ProfilePage() {
  const { user, logout } = useAuth();

  if (!user) {
    return <p>No user data available.</p>;
  }

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div>
      <h1>My Profile</h1>

      <div>
        <p>
          <strong>User ID:</strong> {user.id}
        </p>

        <p>
          <strong>First Name:</strong> {user.firstName}
        </p>

        <p>
          <strong>Last Name:</strong> {user.lastName}
        </p>

        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </div>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default ProfilePage;