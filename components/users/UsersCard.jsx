"use client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from "next/link"
import { useRouter } from "next/navigation"
import UpdateUserDialog from "./UpdateUserDialog"

const UsersCard = ({ user }) => {
  const { _id } = user
  const router = useRouter()
  //
  const handleDeleteUser = async (id) => {
    const res = await fetch(`http://localhost:8000/users/${id}`, {
      method: "DELETE",
    })

    const afterDelete = await res.json()
    if (afterDelete.deletedCount > 0) {
      router.refresh()
    }
  }

  return (
    <div className="mt-5">
      <Card className="relative mx-auto w-full max-w-sm py-4">
        <CardHeader>
          <CardAction>
            {/* <Badge variant="secondary">Featured</Badge> */}
          </CardAction>
          <CardTitle>{user.name}</CardTitle>
          <CardDescription>Email : {user.email}</CardDescription>
          <CardDescription>Phone : {user.phoneNumber}</CardDescription>
        </CardHeader>
        <CardFooter>
          {/*  */}
          <Link href={`/users/${_id}`}>
            <Button className="w-full">View User</Button>
          </Link>
          {/*  */}
          {/* <Button className="mx-4">Edit</Button> */}
          <UpdateUserDialog user={user} />
          {/*  */}
          <Button
            onClick={() => {
              handleDeleteUser(user._id)
            }}
            variant="destructive"
          >
            Delete
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

export default UsersCard
