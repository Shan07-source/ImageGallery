package com.imagegallery.device

import android.os.Build
import android.util.DisplayMetrics
import com.facebook.react.bridge.*
import com.facebook.react.module.annotations.ReactModule
import com.facebook.react.uimanager.DisplayMetricsHolder
import android.content.Context
import android.os.BatteryManager
import android.content.Intent
import android.content.IntentFilter

@ReactModule(name = DeviceDetailsModule.NAME)
class DeviceDetailsModule(private val reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  companion object {
    const val NAME = "DeviceDetails"
  }

  override fun getName(): String {
    return NAME
  }

  @ReactMethod
  fun getDeviceDetails(promise: Promise) {
    try {
      val metrics: DisplayMetrics = reactContext.resources.displayMetrics
      val packageInfo = reactContext.packageManager.getPackageInfo(reactContext.packageName, 0)
      val batteryManager = reactApplicationContext.getSystemService(Context.BATTERY_SERVICE) as BatteryManager
      val batteryLevel = batteryManager.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)

      val intent = reactContext.registerReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED))
      val status = intent?.getIntExtra(BatteryManager.EXTRA_STATUS, -1)
      val isCharging = status == BatteryManager.BATTERY_STATUS_CHARGING || status == BatteryManager.BATTERY_STATUS_FULL

      val deviceInfo = Arguments.createMap().apply {
        putString("manufacturer", Build.MANUFACTURER)
        putString("model", Build.MODEL)
        putString("osVersion", "Android ${Build.VERSION.RELEASE}")
        putString("appVersion", packageInfo.versionName) 
        putDouble("batteryLevel", batteryLevel.toDouble())
        putBoolean("isCharging", isCharging)  
        putInt("screenWidth", metrics.widthPixels)
        putInt("screenHeight", metrics.heightPixels)
        putString("deviceId", Build.ID)
      }

      promise.resolve(deviceInfo)
    } catch (e: Exception) {
      promise.reject("DEVICE_ERROR", e)
    }
  }
}