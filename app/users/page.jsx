import UsersCard from "../../components/users/UsersCard"

const UsersPage = async () => {
  const res = await fetch("http://localhost:8000/users")
  const usersData = await res.json()

  return (
    <div>
      users page : {usersData.length}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {usersData.map((user) => (
          <UsersCard key={user._id} user={user}></UsersCard>
        ))}
      </div>
    </div>
  )
}

export default UsersPage
