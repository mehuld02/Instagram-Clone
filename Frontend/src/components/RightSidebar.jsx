import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import SuggestedUsers from "./SuggestedUsers";

const RightSidebar = () => {
  const { user } = useSelector((store) => store.auth);

  return (
    <div className="p-4">
      {/* USER INFO CARD */}
      <div className="flex items-center gap-3 mb-6">
        <Link to={`/profile/${user?._id}`}>
          <Avatar className="h-11 w-11">
            <AvatarImage src={user?.profilePicture} alt="profile" />
            <AvatarFallback className="bg-gray-200 font-semibold">
              {user?.username?.[0]?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
        </Link>

        <div className="flex flex-col leading-tight">
          <Link
            to={`/profile/${user?._id}`}
            className="font-semibold text-sm text-gray-900 hover:underline"
          >
            {user?.username}
          </Link>
          <span className="text-xs text-gray-500 truncate max-w-[180px]">
            {user?.bio || "Add a bio to your profile"}
          </span>
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-500">
            Suggested for you
          </h2>
        </div>
        <SuggestedUsers />
      </div>
    </div>
  );
};

export default RightSidebar;
