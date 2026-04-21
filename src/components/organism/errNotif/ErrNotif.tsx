type ErrNotif = {
  error: string;
};

const ErrNotif = ({ error }: ErrNotif) => {
  return (
    <>
      <div className="w-screen h-screen bg-black flex justify-center items-center">
        <p className="text-6xl text-red-600">{error}</p>
      </div>
    </>
  );
};

export default ErrNotif;
