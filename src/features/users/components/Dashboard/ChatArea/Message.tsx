import { UserOutlined, RobotOutlined } from "@ant-design/icons";
import { Message as MessageType } from "./index";

type MessageProps = {
  message: MessageType;
};

const Message = ({ message }: MessageProps) => {
  return (
    <div className={`flex p-4 ${message.isUser ? "bg-white" : "bg-gray-50"}`}>
      <div className="mr-3 flex-shrink-0">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center ${
            message.isUser
              ? "bg-blue-100 text-blue-600"
              : "bg-gray-200 text-gray-600"
          }`}
        >
          {message.isUser ? (
            <UserOutlined className="text-lg" />
          ) : (
            <RobotOutlined className="text-lg" />
          )}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between mb-1">
          <span className="font-medium text-gray-900">
            {message.isUser ? "You" : "ChatGPT"}
          </span>
          <span className="text-xs text-gray-500 ml-2">
            {message.timestamp.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
        <div className="text-gray-800 whitespace-pre-wrap">
          {message.content.split("\n").map((paragraph, i) => (
            <p key={i} className="mb-2 last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Message;
