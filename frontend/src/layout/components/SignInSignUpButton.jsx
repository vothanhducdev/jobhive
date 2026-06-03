import { Nav, Button } from "react-bootstrap";

const SignInSignUpButton = () => {
  return (
    <>
      <Nav.Link href="/login">
        <Button variant="success" type="button" size="md">
          Sign-in
        </Button>
      </Nav.Link>
      <Nav.Link href="/register">
        <Button variant="outline-success" type="button" size="md">
          Sign-up
        </Button>
      </Nav.Link>
    </>
  );
};

export default SignInSignUpButton;
