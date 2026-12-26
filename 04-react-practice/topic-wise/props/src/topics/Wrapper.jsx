const Wrapper = ({ children }) => {
  return (
    <div className="w-fit px-2 text-green-500 border-2 rounded-xl font-semibold">
      {children}
    </div>
  );
};

export default Wrapper;
