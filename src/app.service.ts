import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {

  getAppInfo() {
    return {
      name: 'EventPulse',
      description: 'Event reservation and ticket booking platform',
      version: '1.0.0',
      status: 'running',
    };
  }

}