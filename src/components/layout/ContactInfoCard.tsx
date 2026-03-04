export default function ContactInfoCard({
  icon,
  title,
  children,
}: any) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <div className="text-red-600 mb-3">{icon}</div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <div className="text-gray-600 text-sm">{children}</div>
    </div>
  );
}