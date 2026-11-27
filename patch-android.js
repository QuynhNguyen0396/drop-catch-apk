// Locks the app to portrait and hides the system bars (full screen) after `cap add android`.
const fs = require('fs');
const m = 'android/app/src/main/AndroidManifest.xml';
let s = fs.readFileSync(m, 'utf8');
if (!s.includes('screenOrientation')) s = s.replace('<activity', '<activity android:screenOrientation="portrait"');
fs.writeFileSync(m, s);
const st = 'android/app/src/main/res/values/styles.xml';
let t = fs.readFileSync(st, 'utf8');
if (!t.includes('windowFullscreen')) t = t.replace('<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">', '<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">\n        <item name="android:windowFullscreen">true</item>');
fs.writeFileSync(st, t);
console.log('patched');
