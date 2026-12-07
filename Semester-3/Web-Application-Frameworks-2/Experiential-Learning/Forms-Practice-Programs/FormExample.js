import 'bootstrap/dist/css/bootstrap.css';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
function FormExample(){
    return(
<Form>
    <Form.Group controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" 
        placeholder="Enter email" />
        <Form.Text className="text-muted">
            your email is secured
        </Form.Text>
    </Form.Group>
    <Button variant="primary" type="submit">
        Submit
    </Button>
</Form>
);
}
export default FormExample;
