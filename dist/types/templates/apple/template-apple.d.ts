import { WebAppManifest } from 'web-app-manifest';
import { PWAInstallTheme } from '../../types/types';
declare const template: (name: string, description: string, installDescription: string, disableDescription: boolean, disableScreenshots: boolean, disableClose: boolean, manualHowTo: boolean | undefined, icon: string, manifest: WebAppManifest, installAvailable: any, hideDialog: any, howToForApple: any, howToRequested: boolean, toggleGallery: any, galleryRequested: boolean, isRTL?: boolean, isApple26Plus?: boolean, isDesktop?: boolean, customStyles?: Record<string, string>, colorScheme?: PWAInstallTheme) => import("lit-html").TemplateResult<1>;
export default template;
