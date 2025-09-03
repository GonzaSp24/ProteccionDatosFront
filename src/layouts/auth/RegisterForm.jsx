import * as Yup from 'yup'

import {ErrorMessage, Field, Form, Formik} from 'formik'

import { AuthContext } from "../../context/AuthContext"
import { Button } from "primereact/button"
import { Card } from "primereact/card"
import {InputNumber} from 'primereact/inputnumber';
import { InputText } from "primereact/inputtext"
import { Password } from 'primereact/password';
import { useContext } from "react"

const RegisterForm = () =>{

    const {register} = useContext(AuthContext),

    initialValuesUser = {
        nombre:'',
        email:'',
        password:'',
        edad:null
    }

    const validationSchemaUser = Yup.object({
        nombre: Yup.string().required('Campo requerido'),
        email: Yup.string().email('Email invalido').required('Campo requerido'),
        password: Yup.string().min(6, 'La contraseña debe tener al menos 6 caracteres').required('Campo requerido'),
        edad: Yup.string().min(1).required('Campo requerido')
    })

    const onSubmitRegister = async (values) => {
        await register(values)
    }

    return(
        <Card title='Registrarse'>
            <Formik initialValues={initialValuesUser} validationSchema={validationSchemaUser} onSubmit={onSubmitRegister}>
            {({handleChange, values, setFieldValue})=>(
                <Form>
                    <label>Nombre</label>
                    <InputText name='nombre' value={values.nombre} onChange={handleChange}/>
                    <span className="text-danger"> <ErrorMessage name='nombre' /> </span>

                    <label>Email</label>
                    <InputText name='email' value={values.email} onChange={handleChange}/>
                    <span className="text-danger"> <ErrorMessage name='email' /> </span>

                    <label>Contraseña</label> 
                    <Password name='password' value={values.password} onChange={handleChange}/>
                    <span className="text-danger"> <ErrorMessage name='password' /> </span>

                    <label>Edad</label>
                    <InputNumber name='edad'
                    value={values.edad} 
                    onValueChange={(e) => setFieldValue('edad', e.value)}  
                    min={1} max={100}/>
                    <span> <ErrorMessage name='edad' /> </span>

                    <Button label="Registrarse" type='submit' icon="pi pi-user-plus" className="p-button-rounded p-button-success" />
                </Form>
            )}
            </Formik>
        </Card>
    )
}

export default RegisterForm