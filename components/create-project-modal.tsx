import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

export default function CreateProjectModal() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <div className="flex cursor-pointer items-center gap-1 rounded-md p-2 hover:bg-gray-400/20">
            <Plus />
            <span className="text-sm">Add Project</span>
          </div>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle>Create Project</DialogTitle>
            <DialogDescription>
              Define your new project details below. Click create when
              you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="project-name">Project Name</Label>
              <Input
                id="project-name"
                name="name"
                placeholder="e.g. Website Redesign"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="project-key">Project Key</Label>
              <Input id="project-key" name="key" placeholder="e.g. WEB" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="owner">Owner</Label>
              <Input id="owner" name="owner" placeholder="e.g. Jane Doe" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="due-date">Due Date</Label>
              <Input id="due-date" name="dueDate" type="date" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Create Project</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
