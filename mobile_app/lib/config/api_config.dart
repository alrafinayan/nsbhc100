import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

class ApiConfig {
  static const String _prefKeyBaseUrl = 'nsh_base_api_url';

  // Default server URLs
  static String get defaultHost {
    if (kIsWeb) {
      return 'http://localhost:3000';
    } else if (Platform.isAndroid) {
      // 10.0.2.2 maps to host machine localhost in Android emulator
      return 'http://10.0.2.2:3000';
    } else {
      return 'http://localhost:3000';
    }
  }

  static String _baseUrl = defaultHost;

  static String get baseUrl => _baseUrl;

  static Future<void> init() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final saved = prefs.getString(_prefKeyBaseUrl);
      if (saved != null && saved.isNotEmpty) {
        _baseUrl = saved;
      }
    } catch (_) {}
  }

  static Future<void> setBaseUrl(String newUrl) async {
    _baseUrl = newUrl.replaceAll(RegExp(r'/+$'), '');
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString(_prefKeyBaseUrl, _baseUrl);
    } catch (_) {}
  }

  // API Endpoints
  static String get registerEndpoint => '$_baseUrl/api/register';
  static String get verifyEndpoint => '$_baseUrl/api/verify';
  static String get alumniEndpoint => '$_baseUrl/api/alumni';
  static String get memoriesEndpoint => '$_baseUrl/api/memories';
  static String get volunteerEndpoint => '$_baseUrl/api/volunteer';
  static String get liveStatsEndpoint => '$_baseUrl/api/admin/live';
  static String get checkInEndpoint => '$_baseUrl/api/admin/checkin';
  static String get sseStreamEndpoint => '$_baseUrl/api/realtime/stream';
}
