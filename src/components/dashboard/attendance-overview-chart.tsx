"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"

type AttendanceOverviewChartProps = {
  data: { date: string; Present: number; Absent: number }[]
}

export default function AttendanceOverviewChart({ data }: AttendanceOverviewChartProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Attendance Overview</CardTitle>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <XAxis
              dataKey="date"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}%`}
            />
            <Bar
              dataKey="Present"
              fill="hsl(var(--primary))"
              radius={[4, 4, 0, 0]}
            />
             <Bar
              dataKey="Absent"
              fill="hsl(var(--destructive) / 0.5)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
