import PropTypes from "prop-types";

function UserGreeting(props) {
    
    // FIRST METHOD
    // if (props.isLoggedIn) {
    //     return <h2>Welcome {props.username}</h2>
    // }
    // else{
    //     return<h2>Please log in to continue</h2>
    // }

    // SECOND METHOD
    // return(props.isLoggedIn ? 
    // <h2 className="welcome-message">Welcome {props.username}</h2> :
    // <h2 className="login-prompt">Please log in to continue</h2>
    // );
    
    // BELOW IS THE BEST PRACTICE OF USING PROPS
    const welcomeMessage = <h2 className="welcome-message">
                            Welcome {props.username}
                            </h2>
    const loginPrompt = <h2 className="login-prompt">
                        Please log in to continue
                        </h2>

    return(props.isLoggedIn ? welcomeMessage : loginPrompt
    );
}

// how to use proptypes for degugging purposes
UserGreeting.proptypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
}

UserGreeting.defaultProps = {
    isLoggedIn: false,
    username: "Guest",
}

export default UserGreeting