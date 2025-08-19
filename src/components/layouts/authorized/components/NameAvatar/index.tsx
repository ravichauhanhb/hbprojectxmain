import React from "react";

interface NameAvatarProps {
  name: string;
  size?: number;
}

const NameAvatar = React.memo(({ name, size = 32 }: NameAvatarProps) => {
  const initials = name
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
    .substring(0, 2);

  // Generate a consistent color based on the name
  const colors = [
    "bg-blue-100 text-blue-700",
    "bg-green-100 text-green-700",
    "bg-purple-100 text-purple-700",
    "bg-pink-100 text-pink-700",
    "bg-yellow-100 text-yellow-700",
    "bg-indigo-100 text-indigo-700",
  ];

  const colorIndex =
    name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    colors.length;
  const colorClass = colors[colorIndex];

  return (
    <div
      className={`flex items-center justify-center rounded-full ${colorClass} font-medium`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        fontSize: `${size * 0.4}px`,
        lineHeight: 1,
      }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
});

NameAvatar.displayName = 'NameAvatar';

export default NameAvatar;
