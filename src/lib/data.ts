export type AttendanceRecord = {
  id: string;
  name: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
  checkInTime?: string;
  method: 'Facial' | 'QR Code' | 'Manual';
};

export const attendanceRecords: AttendanceRecord[] = [
  { id: '1', name: 'Liam Johnson', date: '2024-07-22', status: 'Present', checkInTime: '09:02 AM', method: 'Facial' },
  { id: '2', name: 'Olivia Smith', date: '2024-07-22', status: 'Present', checkInTime: '09:05 AM', method: 'QR Code' },
  { id: '3', name: 'Noah Williams', date: '2024-07-22', status: 'Absent', method: 'Manual' },
  { id: '4', name: 'Emma Brown', date: '2024-07-22', status: 'Present', checkInTime: '08:58 AM', method: 'Facial' },
  { id: '5', name: 'Ava Jones', date: '2024-07-22', status: 'Late', checkInTime: '09:15 AM', method: 'QR Code' },
  { id: '6', name: 'Charlotte Garcia', date: '2024-07-21', status: 'Present', checkInTime: '09:01 AM', method: 'Facial' },
  { id: '7', name: 'William Miller', date: '2024-07-21', status: 'Present', checkInTime: '09:03 AM', method: 'QR Code' },
  { id: '8', name: 'James Davis', date: '2024-07-21', status: 'Present', checkInTime: '08:55 AM', method: 'Facial' },
  { id: '9', name: 'Isabella Rodriguez', date: '2024-07-20', status: 'Absent', method: 'Manual' },
  { id: '10', name: 'Sophia Martinez', date: '2024-07-20', status: 'Present', checkInTime: '09:00 AM', method: 'Facial' },
];

export const attendanceOverviewData = [
  { date: 'Jul 16', Present: 88, Absent: 12 },
  { date: 'Jul 17', Present: 92, Absent: 8 },
  { date: 'Jul 18', Present: 91, Absent: 9 },
  { date: 'Jul 19', Present: 95, Absent: 5 },
  { date: 'Jul 20', Present: 89, Absent: 11 },
  { date: 'Jul 21', Present: 93, Absent: 7 },
  { date: 'Jul 22', Present: 90, Absent: 10 },
];
