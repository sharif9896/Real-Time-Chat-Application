import useUserStatus from "./useUserStatus";

const UserLists = ({ users, currentUserId }) => {
  const onlineList = useUserStatus(currentUserId);

  return (
    <>
      {onlineList && (
        <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-gray-800">
          <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"></span>
        </span>
      )}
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

export default UserLists;
