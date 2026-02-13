import { Injectable } from '@nestjs/common';

interface Data {
  name : String,
  age : Number,
  env : String | undefined
}
@Injectable()
export class AppService {

  getHello(): Object {
    const data:Data = {
      name : 'Abhishek',
      age : 7,
      env : process.env.DB_NAME,
    }
    console.log(data);
    return data;
  }
}
