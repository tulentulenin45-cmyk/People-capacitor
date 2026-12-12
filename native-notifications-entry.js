import { LocalNotifications } from '@capacitor/local-notifications';

window.PeopleNativeNotifications = {
  async checkPermission() {
    const status = await LocalNotifications.checkPermissions();
    return status.display;
  },
  async requestPermission() {
    const status = await LocalNotifications.requestPermissions();
    return status.display;
  },
  async show(title, body, id) {
    const status = await LocalNotifications.checkPermissions();
    if (status.display !== 'granted') return status.display;
    await LocalNotifications.schedule({
      notifications: [{
        id: Math.max(1, Number(id) % 2147483000 || Date.now() % 2147483000),
        title: String(title || 'People'),
        body: String(body || ''),
        schedule: { at: new Date(Date.now() + 1000) }
      }]
    });
    return 'granted';
  }
};
