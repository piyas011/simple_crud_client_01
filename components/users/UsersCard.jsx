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

const UsersCard = ({ user }) => {
  const handleDeleteUser = (id) => {
    console.log(id)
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
          <Link href={`/users/${user._id}`}>
            <Button className="w-full">View User</Button>
          </Link>
          {/*  */}
          <Button className="mx-4">Edit</Button>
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
