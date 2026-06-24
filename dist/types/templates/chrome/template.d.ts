import { WebAppManifest } from 'web-app-manifest';
import { PWAInstallTheme } from '../../types/types';
declare const template: (name: string, description: string, installDescription: string, disableDescription: boolean, disableScreenshots: boolean, disableClose: boolean, icon: string, manifest: WebAppManifest, installAvailable: any, hideDialog: any, install: any, toggleGallery: any, galleryRequested: boolean, toggleHowTo: any, howToRequested: boolean, isAndroidFallback: boolean, isRTL?: boolean, colorScheme?: PWAInstallTheme) => import("lit-html").TemplateResult<1>;
export default template;
