import * as dotenv from 'dotenv';


let env = process.env.ENV||'qa';

dotenv.config({path:`.env.${env}`});


function required(key:string):string{

    let value = process.env[key];
    if(!value){
        throw new Error(`Missing env  variable: ${key} `);
    }

    return value;

}

type Envconfig={
    username:string,
    password:string,
    baseurl:string
}


export let ENV : Envconfig ={
    username:required('USERNAME'),
    password:required('PASSWORD'),
    baseurl:required('BASEURL')
}