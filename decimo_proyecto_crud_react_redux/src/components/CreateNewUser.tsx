import {Badge,Button,Card,TextInput,Title} from '@tremor/react'
import {useUserActions} from '../hooks/useUserActions'
import { useState } from 'react';

export function CreateNewUser(){
    const {addUser}= useUserActions();
    const [result,setResult] = useState<'ok'|'ko'|null>(null)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const form =e.target as HTMLFormElement ;
        const formData= new FormData(form as HTMLFormElement);
        const name = formData.get('name') as string;
        const email = formData.get('email') as string;
        const github = formData.get('github') as string;

        if(!name || !email || !github){
            //validadciones de campos , o las que quieras agregar   
            return setResult('ko')
                    }

        addUser({name,email,github});
        setResult('ok');
        form.reset();
    }
    return <Card style={{marginTop : '16px'}}>
        <Title>crear nuevo usuario</Title>
        <form onSubmit={handleSubmit} className=''>
            <TextInput
            name='name'
            placeholder='Aqui el nombre'
            />
            <TextInput
            name='email'
            placeholder='Aqui el email'
            />
            <TextInput
            name='github'
            placeholder='Aqui el usuario de Github'
            />

            <div>
                <Button type='submit' style={{marginTop: '16px'}}>
                    Crear usuario
                </Button>
                <span style={{marginLeft: '8px'}}>
                    {result === 'ok' && <Badge color='green'>Guardado correctamente</Badge>}
                    {result === 'ko' && <Badge color='red'>Error con los campos</Badge>}
                </span>
            </div>
        </form>
    </Card>
}