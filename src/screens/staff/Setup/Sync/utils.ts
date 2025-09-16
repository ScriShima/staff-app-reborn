export function wrapServiceEnable(
  syncPackage: {
    enable: any;
    disable?: (() => Promise<void>) | (() => Promise<void>);
    isEnabled?: (() => Promise<boolean>) | (() => Promise<boolean>);
  },
  callback: { (): Promise<void>; (): Promise<void>; (): any },
) {
  return {
    ...syncPackage,
    enable: async () => {
      const hasEnabled = await syncPackage.enable();
      if (hasEnabled) {
        await callback();
        return true;
      }
      return false;
    },
  };
}
