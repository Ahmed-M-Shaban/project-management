import Image from "next/image";

type Props = {
  user: User;
};

const index = ({ user }: Props) => {
  return (
    <div className="mb-3 flex items-center rounded border p-4 shadow">
      {user.profilePictureUrl && (
        <Image
          src={`/${user.profilePictureUrl}`}
          alt={user.username}
          width={32}
          height={32}
          className="mr-2 h-8 w-8 rounded-full object-cover"
        />
      )}

      <div>
        <h3>{user.username}</h3>
        <p>{user.email}</p>
      </div>
    </div>
  );
};

export default index;
