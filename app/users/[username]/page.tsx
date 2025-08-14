import ListCard from "@/components/list-card";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import EditUser from "@/components/edit-user";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AppLineChart from "@/components/charts/line-chart";
import { ReactNode } from "react";

export default function SingleUserPage() {
  const userName = "John Doe";
  const username = "john.doe";
  const email = "john.doe@gmail.com";
  const phone = "+1 234 5678";
  const location = "New York, NY";

  const userBadges = [
    {
      Icon: BadgeCheck,
      className: "rounded-full border-1 border-blue-500/50 bg-blue-500/30 p-2",
      title: "Verified User",
      description: "This user has been verified by the admin.",
    },
    {
      Icon: Shield,
      className:
        "rounded-full border-1 border-green-800/50 bg-green-800/30 p-2",
      title: "Admin",
      description:
        "Admin users have access to all features and can manage users.",
    },
    {
      Icon: Candy,
      className:
        "rounded-full border-1 border-yellow-500/50 bg-yellow-500/30 p-2",
      title: "Awarded",
      description: "This user has been awarded for their contributions.",
    },
    {
      Icon: Citrus,
      className:
        "rounded-full border-1 border-orange-500/50 bg-orange-500/30 p-2",
      title: "Popular",
      description: "This user has been popular in the community.",
    },
  ];

  const infoRows: { label: string; value: ReactNode }[] = [
    { label: "Username:", value: username },
    { label: "Email:", value: email },
    { label: "Phone:", value: phone },
    { label: "Location:", value: location },
  ];

  const InfoRow = ({ label, value }: { label: string; value: ReactNode }) => {
    return (
      <div className="flex items-center gap-2">
        <span className="font-bold">{label}</span>
        {typeof value === "string" ? (
          <span className="text-green-400">{value}</span>
        ) : (
          value
        )}
      </div>
    );
  };

  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/users">Users</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{userName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mt-4 flex flex-col gap-8 xl:flex-row">
        <div className="w-full space-y-6 xl:w-1/3">
          <div className="dashboard-card">
            <h1 className="text-xl font-semibold">User Badges</h1>
            <div className="mt-4 flex gap-4">
              {userBadges.map(({ Icon, className, title, description }) => (
                <HoverCard key={title}>
                  <HoverCardTrigger>
                    <Icon size={36} className={className} />
                  </HoverCardTrigger>
                  <HoverCardContent>
                    <h1 className="mb-2 font-bold">{title}</h1>
                    <p className="text-muted-foreground text-sm">
                      {description}
                    </p>
                  </HoverCardContent>
                </HoverCard>
              ))}
            </div>
          </div>
          <div className="dashboard-card">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold">User Information</h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button>Edit User</Button>
                </SheetTrigger>
                <EditUser />
              </Sheet>
            </div>
            <div className="mt-4 space-y-4">
              <div className="mb-8 flex flex-col gap-2">
                <p className="text-muted-foreground text-sm">
                  Profile completion
                </p>
                <Progress value={66} />
              </div>
              {infoRows.map(({ label, value }) => (
                <InfoRow key={label} label={label} value={value} />
              ))}
              <div className="flex items-center gap-2">
                <span className="font-bold">Role:</span>
                <Badge className="bg-green-400 text-green-900">Admin</Badge>
              </div>
            </div>
            <p className="text-muted-foreground mt-4 text-sm">Joined 2y ago</p>
          </div>
          <div className="dashboard-card">
            <ListCard title="Recent Transactions" />
          </div>
        </div>
        <div className="w-full space-y-6 xl:w-2/3">
          <div className="dashboard-card space-y-2">
            <div className="flex items-center gap-2">
              <Avatar className="size-12">
                <AvatarImage src="https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <h1 className="text-xl font-semibold">{userName}</h1>
            </div>
            <p className="text-muted-foreground text-sm">
              John Doe is a software engineer at Google. He is a master of
              JavaScript and React. He is also a master of Node.js and
              Express.js. He is also a master of MongoDB and MySQL. He is also a
              master of Docker and Kubernetes. He is also a master of AWS and
              Azure. He is also a master of Linux and Windows. He is also a
              master of Git and GitHub. He is also a master of VS Code and
              WebStorm.
            </p>
          </div>
          <div className="dashboard-card">
            <h1 className="text-xl font-semibold">User Activity</h1>
            <AppLineChart />
          </div>
        </div>
      </div>
    </div>
  );
}
