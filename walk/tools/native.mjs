// מכין את פרויקטי האייפון והאנדרואיד מתוך www: מעתיק, ומחיל את ההגדרות שהאפליקציה צריכה (מיקום ושמע ברקע, לאורך בלבד, אייקון).
// הרצה: node tools/native.mjs (Node 24 ומעלה). אפשר להריץ שוב ושוב.
import fs from 'node:fs'; import { execSync } from 'node:child_process';
const R = new URL('../', import.meta.url), f = (p) => new URL(p, R), sh = (c) => execSync(c, { cwd: R, stdio: 'inherit' });
const edit = (p, fn) => { const a = fs.readFileSync(f(p), 'utf8'), b = fn(a); if (a !== b) fs.writeFileSync(f(p), b); };
const { version } = JSON.parse(fs.readFileSync(f('package.json'))), code = version.split('.').reduce((n, x) => n * 100 + +x, 0);
fs.mkdirSync(f('www/vendor'), { recursive: true });
fs.writeFileSync(f('www/vendor/capacitor.js'), fs.readFileSync(f('node_modules/@capacitor/core/dist/capacitor.js'), 'utf8').replace(/\n\/\/# sourceMappingURL.*/, ''));
sh('npx cap sync');

// אנדרואיד
const NEED = ['ACCESS_COARSE_LOCATION', 'ACCESS_FINE_LOCATION', 'FOREGROUND_SERVICE', 'FOREGROUND_SERVICE_LOCATION', 'POST_NOTIFICATIONS', 'WAKE_LOCK'];
edit('android/app/src/main/AndroidManifest.xml', (s) => {
  for (const p of NEED) if (!s.includes(`permission.${p}"`)) s = s.replace('</manifest>', `    <uses-permission android:name="android.permission.${p}" />\n</manifest>`);
  if (!s.includes('uses-feature')) s = s.replace('</manifest>', '    <uses-feature android:name="android.hardware.location.gps" android:required="false" />\n</manifest>');
  if (!s.includes('screenOrientation')) s = s.replace('android:launchMode="singleTask"', 'android:launchMode="singleTask"\n            android:screenOrientation="portrait"');
  return s.replace('android:allowBackup="true"', 'android:allowBackup="false"');   // המשפטים והמסלולים נשארים בטלפון, כמו שכתוב באפליקציה
});
edit('android/app/build.gradle', (s) => s.replace(/versionCode \d+/, `versionCode ${code}`).replace(/versionName "[^"]*"/, `versionName "${version}"`));
edit('android/app/src/main/res/values/strings.xml', (s) => (s.includes('capacitor_background_geolocation') ? s : s.replace('</resources>', `    <string name="capacitor_background_geolocation_notification_channel_name">הליכה פעילה</string>\n    <string name="capacitor_background_geolocation_notification_icon">drawable/ic_walk</string>\n    <string name="capacitor_background_geolocation_notification_color">#FF6B4A</string>\n</resources>`)));
fs.writeFileSync(f('android/app/src/main/res/drawable/ic_walk.xml'), `<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24">
    <path android:fillColor="#FFFFFFFF" android:pathData="M13.5,5.5c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM9.8,8.9L7,23h2.1l1.8,-8 2.1,2v6h2v-7.5l-2.1,-2 0.6,-3C14.8,12 16.8,13 19,13v-2c-1.9,0 -3.5,-1 -4.3,-2.4l-1,-1.6c-0.4,-0.6 -1,-1 -1.7,-1 -0.3,0 -0.5,0.1 -0.8,0.1L6,8.3V13h2V9.6l1.8,-0.7"/>
</vector>\n`);
// אייפון
const P = { NSLocationWhenInUseUsageDescription: 'כדי למדוד את המרחק, הקצב והמסלול של ההליכה. המידע נשאר בטלפון.', NSLocationAlwaysAndWhenInUseUsageDescription: 'כדי שהמדידה תימשך כשהמסך נעול בזמן הליכה. המידע נשאר בטלפון.' };
edit('ios/App/App/Info.plist', (s) => {
  for (const [k, v] of Object.entries(P)) if (!s.includes(`<key>${k}</key>`)) s = s.replace(/<\/dict>\s*<\/plist>/, `\t<key>${k}</key>\n\t<string>${v}</string>\n</dict>\n</plist>`);
  if (!s.includes('UIBackgroundModes')) s = s.replace(/<\/dict>\s*<\/plist>/, '\t<key>UIBackgroundModes</key>\n\t<array>\n\t\t<string>audio</string>\n\t\t<string>location</string>\n\t</array>\n</dict>\n</plist>');
  return s.replace(/\t\t<string>UIInterfaceOrientationLandscape(Left|Right)<\/string>\n/g, '').replace('<key>CFBundleDevelopmentRegion</key>\n\t<string>en</string>', '<key>CFBundleDevelopmentRegion</key>\n\t<string>he</string>').replace('<string>armv7</string>', '<string>arm64</string>');
});
edit('ios/App/App/AppDelegate.swift', (s) => (s.includes('AVAudioSession') ? s : s.replace('import Capacitor\n', 'import Capacitor\nimport AVFoundation\n').replace(/(didFinishLaunchingWithOptions[^{]*\{\n)/, '$1        // הקול והמוזיקה ממשיכים גם כשהמסך נעול וגם כשהמתג של הטלפון על שקט\n        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: [])\n')));
edit('ios/App/App.xcodeproj/project.pbxproj', (s) => s.replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${version};`).replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${code};`).replace(/TARGETED_DEVICE_FAMILY = "1,2"/g, 'TARGETED_DEVICE_FAMILY = 1'));
console.log('מוכן, גרסה', version, code);
