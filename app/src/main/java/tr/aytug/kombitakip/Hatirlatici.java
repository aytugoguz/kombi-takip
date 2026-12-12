package tr.aytug.kombitakip;
import android.app.*;import android.content.*;import android.graphics.*;import android.graphics.drawable.Icon;import android.os.Build;import java.util.Calendar;
public class Hatirlatici extends BroadcastReceiver {
 public void onReceive(Context c,Intent i){if(!"android.intent.action.BOOT_COMPLETED".equals(i.getAction()))bildir(c);kur(c);}
 static void kanal(Context c){if(Build.VERSION.SDK_INT>=26)((NotificationManager)c.getSystemService("notification")).createNotificationChannel(new NotificationChannel("hatir","Sayaç hatırlatması",4));}
 static void kur(Context c){try{String t=c.getSharedPreferences("kombi",0).getString("hatir","21:00");String[] hm=t.split(":");
  Calendar k=Calendar.getInstance();k.set(Calendar.HOUR_OF_DAY,Integer.parseInt(hm[0]));k.set(Calendar.MINUTE,Integer.parseInt(hm[1]));k.set(Calendar.SECOND,0);k.set(Calendar.MILLISECOND,0);
  if(k.getTimeInMillis()<=System.currentTimeMillis()+1000)k.add(Calendar.DAY_OF_MONTH,1);
  PendingIntent pi=PendingIntent.getBroadcast(c,1,new Intent(c,Hatirlatici.class),0x04000000|0x08000000);
  AlarmManager am=(AlarmManager)c.getSystemService("alarm");
  if(Build.VERSION.SDK_INT>=31&&!am.canScheduleExactAlarms())am.setAndAllowWhileIdle(0,k.getTimeInMillis(),pi);else if(Build.VERSION.SDK_INT>=23)am.setExactAndAllowWhileIdle(0,k.getTimeInMillis(),pi);else am.setExact(0,k.getTimeInMillis(),pi);}catch(Exception e){}}
 static void bildir(Context c){kanal(c);
  Bitmap b=Bitmap.createBitmap(64,64,Bitmap.Config.ARGB_8888);Paint p=new Paint(1);p.setColor(0xFFFFFFFF);new Canvas(b).drawCircle(32,36,22,p);
  Notification.Builder n=Build.VERSION.SDK_INT>=26?new Notification.Builder(c,"hatir"):new Notification.Builder(c);
  PendingIntent ac=PendingIntent.getActivity(c,2,new Intent(c,Main.class),0x04000000|0x08000000);
  n.setSmallIcon(Icon.createWithBitmap(b)).setContentTitle("Sayacı okuma zamanı").setContentText("Bugünkü doğalgaz endeksini gir.").setAutoCancel(true).setContentIntent(ac);
  ((NotificationManager)c.getSystemService("notification")).notify(1,n.build());}
}
