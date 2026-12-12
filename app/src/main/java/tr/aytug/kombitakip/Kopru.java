package tr.aytug.kombitakip;
import android.content.*;import android.net.Uri;import android.os.Build;import android.webkit.JavascriptInterface;import java.io.*;
public class Kopru {
 final Main a;final SharedPreferences p;
 Kopru(Main a){this.a=a;p=a.getSharedPreferences("kombi",0);}
 @JavascriptInterface public String load(){return p.getString("data",null);}
 @JavascriptInterface public void save(String v){p.edit().putString("data",v).apply();}
 /* Gemini anahtarı ayrı dosyada: yedek kurallarıyla buluta ve cihaz aktarımına gitmez */
 @JavascriptInterface public String loadKey(){return a.getSharedPreferences("kombi_gizli",0).getString("gem",null);}
 @JavascriptInterface public void saveKey(String v){a.getSharedPreferences("kombi_gizli",0).edit().putString("gem",v).apply();}
 @JavascriptInterface public void setReminder(String t){p.edit().putString("hatir",t).apply();Hatirlatici.kur(a);}
 @JavascriptInterface public boolean saveFile(String ad,String veri){
  try{OutputStream o;
   if(Build.VERSION.SDK_INT>=29){ContentValues v=new ContentValues();v.put("_display_name",ad);v.put("mime_type","application/json");v.put("relative_path","Download/");
    Uri u=a.getContentResolver().insert(android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI,v);o=a.getContentResolver().openOutputStream(u);}
   else o=new FileOutputStream(new File(a.getExternalFilesDir(null),ad));
   o.write(veri.getBytes("UTF-8"));o.close();return true;}catch(Exception e){return false;}}
}
