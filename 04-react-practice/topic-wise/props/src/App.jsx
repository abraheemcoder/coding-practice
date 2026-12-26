import DefaultProps from "./topics/DefaultProps";
import DynamicWrapper from "./topics/DynamicWrapper";
import Props from "./topics/Props";
import Wrapper from "./topics/Wrapper";

const App = () => {
  return (
    <div className="grid gap-2">
      {/* Props */}
      <Props name="Ali" />

      {/* Default props */}
      <DefaultProps />

      {/* Pass JSX with props */}
      <Wrapper>
        <h1>Hi, user</h1>
      </Wrapper>

      {/* Dynamic wrapper */}
      <DynamicWrapper color="red">
        <h1>Hello, user</h1>
      </DynamicWrapper>
    </div>
  );
};

export default App;
