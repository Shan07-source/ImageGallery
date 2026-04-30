import Foundation
import UIKit
import React

@objc(DeviceDetails)
class DeviceDetails: NSObject {

  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }

  @objc
  func getDeviceDetails(_ resolve: @escaping RCTPromiseResolveBlock,
                        rejecter reject: @escaping RCTPromiseRejectBlock) {
    let device = UIDevice.current
    device.isBatteryMonitoringEnabled = true
    let screen = UIScreen.main.bounds

    let batteryLevel = device.batteryLevel >= 0 ? device.batteryLevel : -1
    let isCharging = device.batteryState == .charging || device.batteryState == .full

    let info: [String: Any] = [
      "manufacturer": "Apple",
      "model": device.model,
      "osVersion": "iOS \(device.systemVersion)",
      "appVersion": Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "1.0.0",
      "batteryLevel": batteryLevel,
      "isCharging": isCharging,
      "screenWidth": screen.width,
      "screenHeight": screen.height,
      "deviceId": device.identifierForVendor?.uuidString ?? "unknown"
    ]

    device.isBatteryMonitoringEnabled = false

    resolve(info)
  }
}