import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ReactNode } from "react";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  icon?: ReactNode;
  onActionClick?: () => void;
  isLoading?: boolean;
};

export default function StatCard({ title, value, icon, onActionClick, isLoading }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon && !onActionClick && <div className="h-4 w-4 text-muted-foreground">{icon}</div>}
      </CardHeader>
      <CardContent>
        {onActionClick ? (
          <Button onClick={onActionClick} disabled={isLoading} variant="outline" className="w-full">
            {isLoading ? <Loader2 className="animate-spin" /> : (
              <>
                {icon && <div className="mr-2 h-4 w-4">{icon}</div>}
                {value}
              </>
            )}
          </Button>
        ) : (
          <div className="text-2xl font-bold">{value}</div>
        )}
      </CardContent>
    </Card>
  );
}
