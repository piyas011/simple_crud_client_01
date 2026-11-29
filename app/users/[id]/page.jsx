import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const UserDetailsPage = async ({ params }) => {
  const { id } = await params

  const res = await fetch(`http://localhost:8000/users/${id}`)
  const user = await res.json()

  return (
    <div>
      <Card>
        <CardHeader>
          <CardAction>
            {/* <Badge variant="secondary">Featured</Badge> */}
          </CardAction>
          <CardTitle>Name : {user.name}</CardTitle>
          <CardDescription>Email : {user.email}</CardDescription>
          <CardDescription>Phone : {user.phoneNumber}</CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}

export default UserDetailsPage
