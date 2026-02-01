import useUserStatus from "./useUserStatus";

const UserList = ({ users, currentUserId }) => {
  const onlineList = useUserStatus(currentUserId);

  return (
    <>
      <div className="flex items-center gap-2">
        <div
          className={`w-2 h-2 rounded-full ${onlineList ? "bg-green-500" : "bg-gray-500"}`}
        ></div>
        <span
          className={`text-sm font-medium ${onlineList ? "text-green-500" : "text-gray-400"}`}
        >
          {onlineList ? "Online" : "Offline"}
        </span>
      </div>
    </>
    // <ul>
    //   {users.map(user => (
    //     <li key={user._id}>
    //       {user.name}
    //       <span style={{ color: onlineList.includes(user._id) ? 'green' : 'gray' }}>
    //         ● {onlineList.includes(user._id) ? 'Online' : 'Offline'}
    //       </span>
    //     </li>
    //   ))}
    // </ul>
  );
};

export default UserList;
