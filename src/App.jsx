  
import Student from "./Student.jsx"

function App() {

  return(
    <>
      <Student name="Spongebob" age={30} isStudent={true}/>
      <Student name="Patrick" age={40} isStudent={false}/>
      <Student name="Squidward" age={60} isStudent={false}/>
      <Student name="Sandy" age={27} isStudent={true}/>
      <Student />
    </>
  );
}

export default App

// PropTypes = a mechanism that ensures that the passed value
//             is of the correct datatype.
//             age: PropTypes.number

// DefaultProps = default values for props in case they are
//                not passed from the parent component
//                name: "Guest"