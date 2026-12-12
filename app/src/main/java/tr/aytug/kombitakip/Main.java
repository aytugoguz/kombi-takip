package tr.aytug.kombitakip;
import android.app.Activity;import android.content.*;import android.net.Uri;import android.os.*;import android.webkit.*;import java.io.*;
public class Main extends Activity {
 WebView w; ValueCallback<Uri[]> fcb; PermissionRequest bekleyen; GeolocationPermissions.Callback konumCb; String konumKaynak;
 static String mime(String p){p=p.toLowerCase();if(p.endsWith(".html"))return "text/html";if(p.endsWith(".js"))return "application/javascript";
  if(p.endsWith(".wasm"))return "application/wasm";if(p.endsWith(".json"))return "application/json";if(p.endsWith(".png"))return "image/png";return "application/octet-stream";}
 protected void onCreate(Bundle b){super.onCreate(b);
  w=new WebView(this);WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setMediaPlaybackRequiresUserGesture(false);
  w.setWebViewClient(new WebViewClient(){
   public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){Uri u=r.getUrl();
    if("app.kombi".equals(u.getHost())){String p=u.getPath();if(p==null||p.equals("/"))p="/index.html";
     try{String m=mime(p);java.util.Map<String,String> h=new java.util.HashMap<String,String>();h.put("Access-Control-Allow-Origin","*");h.put("Cache-Control","no-cache");
      return new WebResourceResponse(m,m.startsWith("text/")||m.endsWith("javascript")?"utf-8":null,200,"OK",h,getAssets().open("www"+p));}
     catch(IOException e){return new WebResourceResponse("text/plain","utf-8",404,"Not Found",null,new java.io.ByteArrayInputStream(new byte[0]));}}
    return null;}
   public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){Uri u=r.getUrl();if("app.kombi".equals(u.getHost()))return false;
    try{startActivity(new Intent("android.intent.action.VIEW",u));}catch(Exception e){}return true;}});
  w.setWebChromeClient(new WebChromeClient(){
   public void onPermissionRequest(final PermissionRequest r){runOnUiThread(new Runnable(){public void run(){
    if(Build.VERSION.SDK_INT<23||checkSelfPermission("android.permission.CAMERA")==0)r.grant(r.getResources());
    else{bekleyen=r;requestPermissions(new String[]{"android.permission.CAMERA"},5);}}});}
   public void onGeolocationPermissionsShowPrompt(String origin,GeolocationPermissions.Callback cb){
    if(origin==null||!origin.contains("app.kombi")){cb.invoke(origin,false,false);return;}
    if(Build.VERSION.SDK_INT<23||checkSelfPermission("android.permission.ACCESS_COARSE_LOCATION")==0)cb.invoke(origin,true,false);
    else{konumCb=cb;konumKaynak=origin;requestPermissions(new String[]{"android.permission.ACCESS_COARSE_LOCATION"},8);}}
   public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> cb,FileChooserParams p){
    if(fcb!=null)fcb.onReceiveValue(null);fcb=cb;String tip="*/*";String[] t=p.getAcceptTypes();
    if(t!=null)for(String x:t)for(String y:x.split(","))if(y.trim().equals("application/pdf"))tip="application/pdf";
    Intent i=new Intent("android.intent.action.GET_CONTENT");i.addCategory("android.intent.category.OPENABLE");i.setType(tip);
    try{startActivityForResult(Intent.createChooser(i,"Dosya seç"),7);}catch(Exception e){fcb=null;return false;}return true;}});
  w.addJavascriptInterface(new Kopru(this),"Android");
  setContentView(w);w.loadUrl("https://app.kombi/index.html");
  Hatirlatici.kanal(this);Hatirlatici.kur(this);
  if(Build.VERSION.SDK_INT>=33&&checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=0)requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},6);
 }
 public void onRequestPermissionsResult(int rq,String[] p,int[] g){if(rq==5&&bekleyen!=null){if(g.length>0&&g[0]==0)bekleyen.grant(bekleyen.getResources());else bekleyen.deny();bekleyen=null;}
  if(rq==8&&konumCb!=null){konumCb.invoke(konumKaynak,g.length>0&&g[0]==0,false);konumCb=null;}}
 protected void onActivityResult(int rq,int rs,Intent d){if(rq==7&&fcb!=null){Uri[] r=null;if(rs==-1&&d!=null&&d.getData()!=null)r=new Uri[]{d.getData()};fcb.onReceiveValue(r);fcb=null;}}
 public void onBackPressed(){w.evaluateJavascript("window.geri?String(window.geri()):'false'",new ValueCallback<String>(){public void onReceiveValue(String v){if(v==null||!v.contains("true"))finish();}});}
}
