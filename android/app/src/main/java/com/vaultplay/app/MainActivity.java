package com.vaultplay.app;
import android.app.Activity;import android.os.Bundle;import android.webkit.WebView;import android.webkit.WebSettings;
public class MainActivity extends Activity{
  private WebView web;
  // Replace with the live VaultPlay URL after deployment if it changes.
  private static final String URL="https://vaultplay-playix.vercel.app";
  @Override protected void onCreate(Bundle b){super.onCreate(b);
    web=new WebView(this);WebSettings s=web.getSettings();
    s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setMediaPlaybackRequiresUserGesture(false);
    web.loadUrl(URL);setContentView(web);}
  @Override public void onBackPressed(){if(web!=null&&web.canGoBack())web.goBack();else super.onBackPressed();}
}