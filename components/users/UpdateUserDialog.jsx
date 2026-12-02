import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

const UpdateUserDialog = ({ user }) => {
  const router = useRouter()
  const handleUpdateUser = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const updateUser = Object.fromEntries(formData.entries())
    // console.log(updateUser)

    const res = await fetch(`http://localhost:8000/users/${user._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateUser),
    })
    const afterUpdate = await res.json()
    // console.log(afterUpdate)
    if (afterUpdate.modifiedCount > 0) {
      router.refresh()
    }
  }

  return (
    <Dialog>
      <DialogTrigger
        className="mx-2"
        render={<Button variant="outline">Edit User</Button>}
      />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleUpdateUser}>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" name="name" defaultValue={user.name} />
            </Field>
            <Field>
              <Label htmlFor="email-1">Your Email</Label>
              <Input
                id="email-1"
                name="email"
                type="email"
                defaultValue={user.email}
              />
            </Field>
            <Field>
              <Label htmlFor="phoneNumber-1">Your Phone Number</Label>
              <Input
                id="phoneNumber-1"
                name="phoneNumber"
                type="number"
                defaultValue={user.phoneNumber}
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <DialogClose render={<Button type="submit">Save changes</Button>} />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default UpdateUserDialog
