import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getAppInfo(): {
        name: string;
        description: string;
        version: string;
        status: string;
    };
}
