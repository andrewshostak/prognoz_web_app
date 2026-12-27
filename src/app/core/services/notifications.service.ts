import { Injectable } from '@angular/core';
import { IndividualConfig, ToastrService } from 'ngx-toastr';

@Injectable({ providedIn: 'root' })
export class NotificationsService {
   constructor(private toastr: ToastrService) {}

   public success(title: string, message?: string, override?: Partial<IndividualConfig>): void {
      this.toastr.success(message, title, this.normalizeOverride(override));
   }

   public error(title: string, message?: string, override?: Partial<IndividualConfig>): void {
      this.toastr.error(message, title, this.normalizeOverride(override));
   }

   public info(title: string, message?: string, override?: Partial<IndividualConfig>): void {
      this.toastr.info(message, title, this.normalizeOverride(override));
   }

   // old library used `timeOut: 0` to mean "never auto-dismiss"; ngx-toastr needs `disableTimeOut: true` for that
   private normalizeOverride(override?: Partial<IndividualConfig>): Partial<IndividualConfig> {
      if (!override) {
         return override;
      }

      if (override.timeOut === 0) {
         const { timeOut, ...rest } = override;

         return { ...rest, disableTimeOut: true };
      }

      return override;
   }
}
