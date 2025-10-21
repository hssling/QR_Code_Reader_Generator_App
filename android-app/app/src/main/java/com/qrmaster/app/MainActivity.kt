package com.qrmaster.app

import android.Manifest
import android.content.pm.PackageManager
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private val CAMERA_PERMISSION_REQUEST_CODE = 100

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Create WebView programmatically
        webView = WebView(this)
        setContentView(webView)

        // Configure WebView for PWA
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            mediaPlaybackRequiresUserGesture = false
            allowFileAccess = true
            allowContentAccess = true
            useWideViewPort = true
            loadWithOverviewMode = true
            setSupportMultipleWindows(false)
        }

        // Handle external links
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val url = request?.url?.toString() ?: return false

                // Handle different URL schemes
                when {
                    url.startsWith("http://") || url.startsWith("https://") -> {
                        if (url.contains("your-app-domain.com") || url.contains("localhost")) {
                            return false // Load in WebView
                        }
                        // Open external URLs in browser
                        return true
                    }
                    url.startsWith("tel:") -> {
                        // Handle phone calls
                        return true
                    }
                    url.startsWith("mailto:") -> {
                        // Handle email
                        return true
                    }
                    else -> return false
                }
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            // Handle camera permission requests
            override fun onPermissionRequest(request: android.webkit.PermissionRequest) {
                val resources = request.resources
                for (resource in resources) {
                    if (android.webkit.PermissionRequest.RESOURCE_VIDEO_CAPTURE == resource) {
                        if (ContextCompat.checkSelfPermission(this@MainActivity,
                                Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
                            ActivityCompat.requestPermissions(this@MainActivity,
                                arrayOf(Manifest.permission.CAMERA), CAMERA_PERMISSION_REQUEST_CODE)
                        }
                    }
                }
                request.grant(request.resources)
            }
        }

        // Request camera permission on startup
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA)
            != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(this,
                arrayOf(Manifest.permission.CAMERA), CAMERA_PERMISSION_REQUEST_CODE)
        } else {
            loadApp()
        }
    }

    private fun loadApp() {
        // Load the QRMaster PWA
        // For development, use localhost. For production, use your hosted URL
        webView.loadUrl("file:///android_asset/index.html")
    }

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>,
                                    grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        when (requestCode) {
            CAMERA_PERMISSION_REQUEST_CODE -> {
                if (grantResults.isNotEmpty() && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                    loadApp()
                    Toast.makeText(this, "Camera permission granted", Toast.LENGTH_SHORT).show()
                } else {
                    loadApp() // Load app anyway, camera won't work
                    Toast.makeText(this, "Camera permission denied. QR scanning may not work.",
                        Toast.LENGTH_LONG).show()
                }
            }
        }
    }

    override fun onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }
}
