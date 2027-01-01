import { Injectable } from '@angular/core';

import { Device } from '@models/device.model';

declare const Fingerprint2: any;
declare const UAParser: any;

@Injectable()
export class DeviceService {
   public static readonly emptyDevice: Device = { fingerprint: 'unknown', info: {} };

   public getDevice(): Promise<Device> {
      return new Promise((resolve, reject) => {
         async function getHash() {
            const options = {
               excludes: {
                  plugins: true,
                  localStorage: true,
                  adBlock: true,
                  screenResolution: true,
                  availableScreenResolution: true,
                  enumerateDevices: true,
                  pixelRatio: true,
                  doNotTrack: true
               },
               preprocessor: (key, value) => {
                  if (key === 'userAgent') {
                     const parser = new UAParser(value);
                     // return customized user agent (without browser version)
                     return `${parser.getOS().name} :: ${parser.getBrowser().name} :: ${parser.getEngine().name}`;
                  }
                  return value;
               }
            };

            try {
               let components = await Fingerprint2.getPromise(options);
               const omittedKeys = ['canvas', 'webgl'];
               components = components.filter(component => !omittedKeys.includes(component.key));
               const values = components.map(component => component.value);

               const fingerprint = Fingerprint2.x64hash128(values.join(''), 31);
               const info = components.reduce((acc, item) => {
                  return { ...acc, [item.key]: item.value };
               }, {});

               return { fingerprint, info };
            } catch (e) {
               reject(e);
            }
         }

         if (window.requestIdleCallback) {
            window.requestIdleCallback(async () => resolve(await getHash()));
         } else {
            setTimeout(async () => resolve(await getHash()), 500);
         }
      });
   }
}
