
// import { registerAs } from '@nestjs/config';

// export default registerAs('database', () => ({
//   host: process.env.DB_HOST,
//   port: parseInt(process.env.DB_PORT || '5432', 10),
//   username: process.env.DB_USERNAME,
//   password: process.env.DB_PASSWORD,
//   name: process.env.DB_NAME,
// }));

import { registerAs } from '@nestjs/config';

export default registerAs('database', () => {
  // Log the host so we know what NestJS sees
  console.log('Connecting to DB host:', process.env.DB_HOST);

  return {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
  };
});


