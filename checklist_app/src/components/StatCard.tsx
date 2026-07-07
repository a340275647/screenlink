interface StatCardProps {
  icon: React.ReactNode;
  value: string | number;
  unit?: string;
  label: string;
  bgColor: string;
}

export function StatCard({ icon, value, unit, label, bgColor }: StatCardProps) {
  return (
    <div className={`${bgColor} rounded-2xl p-4 flex flex-col items-center justify-center text-center`}>
      <div className="mb-2">{icon}</div>
      <div className="text-xl font-bold text-gray-800">
        {value}
        {unit && <span className="text-xs font-normal ml-1">{unit}</span>}
      </div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  );
}
