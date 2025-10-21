package com.qrmaster.app

import android.Manifest
import android.content.pm.PackageManager
import android.os.Bundle
import android.webkit.*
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
            databaseEnabled = true
            allowFileAccess = true
            allowContentAccess = true
            useWideViewPort = true
            loadWithOverviewMode = true
            setSupportMultipleWindows(false)
            cacheMode = WebSettings.LOAD_DEFAULT
        }

        // Enable hardware acceleration for better performance
        webView.setLayerType(android.view.View.LAYER_TYPE_HARDWARE, null)

        // Handle external links and URLs
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val url = request?.url?.toString() ?: return false

                // Handle different URL schemes
                return when {
                    url.startsWith("tel:") -> {
                        // Handle phone calls - open in external app
                        try {
                            startActivity(android.content.Intent(android.content.Intent.ACTION_DIAL, android.net.Uri.parse(url)))
                        } catch (e: Exception) {
                            Toast.makeText(this@MainActivity, "Cannot make phone calls", Toast.LENGTH_SHORT).show()
                        }
                        true
                    }
                    url.startsWith("mailto:") -> {
                        // Handle email - open in external app
                        try {
                            startActivity(android.content.Intent(android.content.Intent.ACTION_SENDTO, android.net.Uri.parse(url)))
                        } catch (e: Exception) {
                            Toast.makeText(this@MainActivity, "Cannot send emails", Toast.LENGTH_SHORT).show()
                        }
                        true
                    }
                    url.startsWith("http://") || url.startsWith("https://") -> {
                        // Allow internal links, open external in browser
                        if (url.contains("android_asset") || url.contains("localhost") || url.contains("127.0.0.1")) {
                            false // Load in WebView
                        } else {
                            // Open external URLs in browser
                            try {
                                startActivity(android.content.Intent(android.content.Intent.ACTION_VIEW, android.net.Uri.parse(url)))
                            } catch (e: Exception) {
                                Toast.makeText(this@MainActivity, "Cannot open link", Toast.LENGTH_SHORT).show()
                            }
                            true
                        }
                    }
                    else -> false
                }
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            // Handle camera permission requests from WebView
            override fun onPermissionRequest(request: PermissionRequest) {
                val resources = request.resources
                for (resource in resources) {
                    if (PermissionRequest.RESOURCE_VIDEO_CAPTURE == resource) {
                        if (ContextCompat.checkSelfPermission(this@MainActivity,
                                Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
                            ActivityCompat.requestPermissions(this@MainActivity,
                                arrayOf(Manifest.permission.CAMERA), CAMERA_PERMISSION_REQUEST_CODE)
                            // Don't grant immediately, wait for user response
                            return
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
        try {
            // Load the QRMaster PWA from assets
            webView.loadUrl("file:///android_asset/index.html")
        } catch (e: Exception) {
            // Fallback error handling
            Toast.makeText(this, "Error loading app: ${e.message}", Toast.LENGTH_LONG).show()
        }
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
                    Toast.makeText(this, "Camera permission denied. QR scanning may not work. You can grant permission later in Settings.", Toast.LENGTH_LONG).show()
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

    override fun onDestroy() {
        webView.destroy()
        super.onDestroy()
    }
}
