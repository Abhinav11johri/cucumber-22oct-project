export class Logger{
    static info(message:string):void{
        console.log('[INFO] [${new Date().toISOstring()}] ${message})');
    }

    static error(message:string):void{
        console.log('[ERROR] [${new Date().toISOstring()}] ${message})');

    }
}