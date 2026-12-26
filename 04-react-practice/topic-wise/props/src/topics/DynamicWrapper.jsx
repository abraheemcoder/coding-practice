const DynamicWrapper = ({ children, color }) => {
  return (
    <div
      className={`w-fit px-2 border-2 rounded-xl font-semibold`}
      style={{ color: color }}
    >
      {children}
    </div>
  );
};

export default DynamicWrapper;
