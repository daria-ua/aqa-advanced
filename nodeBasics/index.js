import chalk from 'chalk';
const author = chalk.bold.bgCyanBright;
const songName = chalk.underline.blue;
const song = chalk.italic.black;

console.log(author(`Frank Sinatra`));
console.log(songName(`Let It Snow! Let It Snow! Let It Snow!`));
console.log(song(`Oh, the weather outside is frightful
But the fire is so delightful
Since we've no place to go
Let it snow, let it snow, let it snow

It doesn't show signs of stopping
And I brought some corn for popping
The lights are turned down low
Let it snow, let it snow, let it snow`));





