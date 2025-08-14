import AppAreaChart from "@/components/charts/area-chart";
import AppBarChart from "@/components/charts/bar-chart";
import AppPieChart from "@/components/charts/pie-chart";
import ListCard from "@/components/list-card";
import TodoList from "@/components/todo";

export default function Home() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-4">
      <div className="bg-primary-foreground rounded-lg p-4 lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <AppBarChart />
      </div>
      <div className="dashboard-card">
        <ListCard title="Latest Transactions" />
      </div>
      <div className="dashboard-card">
        <AppPieChart />
      </div>
      <div className="dashboard-card">
        <TodoList />
      </div>
      <div className="dashboard-card lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <AppAreaChart />
      </div>
      <div className="dashboard-card">
        <ListCard title="Popular Content" />
      </div>
    </div>
  );
}
