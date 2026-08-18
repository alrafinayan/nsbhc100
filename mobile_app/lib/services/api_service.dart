import 'dart:convert';
import 'package:http/http.dart' as http;
import '../config/api_config.dart';
import '../models/registration_model.dart';
import '../models/stats_model.dart';
import '../models/memory_model.dart';
import '../models/alumni_model.dart';

class ApiService {
  // 1. Centenary Registration (Deduplicated against central database)
  static Future<Map<String, dynamic>> register({
    required String fullName,
    required String mobileNumber,
    String? email,
    required String gender,
    required String currentAddress,
    int? passingYear,
    String? profession,
    String tshirtSize = 'L',
  }) async {
    try {
      final url = Uri.parse(ApiConfig.registerEndpoint);
      final body = jsonEncode({
        'fullName': fullName.trim(),
        'mobileNumber': mobileNumber.trim(),
        'email': email?.trim(),
        'gender': gender,
        'currentAddress': currentAddress.trim(),
        'passingYear': passingYear,
        'profession': profession?.trim(),
        'tshirtSize': tshirtSize,
      });

      final res = await http.post(
        url,
        headers: {'Content-Type': 'application/json'},
        body: body,
      );

      final data = jsonDecode(utf8.decode(res.bodyBytes));

      if (res.statusCode == 201 || res.statusCode == 200) {
        return {
          'success': true,
          'message': data['message'] ?? 'নিবন্ধন সফল হয়েছে!',
          'registration': RegistrationModel.fromJson(data['registration']),
        };
      } else if (res.statusCode == 409 && data['registration'] != null) {
        // Already registered -> return existing record without duplication
        return {
          'success': true,
          'isDuplicate': true,
          'message': data['error'] ?? 'আপনি ইতোমধ্যেই নিবন্ধিত!',
          'registration': RegistrationModel.fromJson(data['registration']),
        };
      } else {
        return {
          'success': false,
          'message': data['error'] ?? 'নিবন্ধন প্রক্রিয়াকরণে ত্রুটি হয়েছে',
        };
      }
    } catch (e) {
      return {
        'success': false,
        'message': 'সার্ভারে সংযোগ করা সম্ভব হয়নি: $e',
      };
    }
  }

  // 2. Verify E-Pass by Mobile or Registration ID
  static Future<RegistrationModel?> verifyPass(String query) async {
    try {
      final url = Uri.parse(
        '${ApiConfig.verifyEndpoint}?query=${Uri.encodeComponent(query.trim())}',
      );
      final res = await http.get(url);

      if (res.statusCode == 200) {
        final data = jsonDecode(utf8.decode(res.bodyBytes));
        if (data['registration'] != null) {
          return RegistrationModel.fromJson(data['registration']);
        }
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  // 3. Real-time Live Stats
  static Future<StatsModel> fetchStats() async {
    try {
      final url = Uri.parse(ApiConfig.liveStatsEndpoint);
      final res = await http.get(url);

      if (res.statusCode == 200) {
        final data = jsonDecode(utf8.decode(res.bodyBytes));
        if (data['stats'] != null) {
          return StatsModel.fromJson(data['stats']);
        }
      }
      return StatsModel.empty();
    } catch (e) {
      return StatsModel.empty();
    }
  }

  // 4. Gate Check-In via QR Scanner or Manual Pass ID
  static Future<Map<String, dynamic>> checkIn(String identifier) async {
    try {
      final url = Uri.parse(ApiConfig.checkInEndpoint);
      final res = await http.post(
        url,
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'identifier': identifier.trim()}),
      );

      final data = jsonDecode(utf8.decode(res.bodyBytes));
      return {
        'success': res.statusCode == 200 && data['success'] == true,
        'message': data['message'] ?? (res.statusCode == 200 ? 'চেক-ইন সফল' : 'চেক-ইন ব্যর্থ'),
        'alreadyCheckedIn': data['alreadyCheckedIn'] == true,
        'registration': data['registration'] != null
            ? RegistrationModel.fromJson(data['registration'])
            : null,
      };
    } catch (e) {
      return {
        'success': false,
        'message': 'সার্ভার সংযোগ ত্রুটি: $e',
      };
    }
  }

  // 5. Alumni Directory Search
  static Future<List<AlumniModel>> fetchAlumni({int? year, String? query}) async {
    try {
      var uriStr = ApiConfig.alumniEndpoint;
      final params = <String>[];
      if (year != null) params.add('year=$year');
      if (query != null && query.isNotEmpty) {
        params.add('query=${Uri.encodeComponent(query)}');
      }
      if (params.isNotEmpty) {
        uriStr += '?${params.join('&')}';
      }

      final res = await http.get(Uri.parse(uriStr));
      if (res.statusCode == 200) {
        final data = jsonDecode(utf8.decode(res.bodyBytes));
        final list = data['alumni'] as List? ?? [];
        return list.map((item) => AlumniModel.fromJson(item)).toList();
      }
      return [];
    } catch (e) {
      return [];
    }
  }

  // 6. Memory Wall
  static Future<List<MemoryModel>> fetchMemories() async {
    try {
      final res = await http.get(Uri.parse(ApiConfig.memoriesEndpoint));
      if (res.statusCode == 200) {
        final data = jsonDecode(utf8.decode(res.bodyBytes));
        final list = data['memories'] as List? ?? [];
        return list.map((item) => MemoryModel.fromJson(item)).toList();
      }
      return [];
    } catch (e) {
      return [];
    }
  }

  // 7. Submit Memory
  static Future<bool> submitMemory({
    required String fullName,
    String? passingYear,
    required String title,
    required String description,
  }) async {
    try {
      final res = await http.post(
        Uri.parse(ApiConfig.memoriesEndpoint),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'fullName': fullName.trim(),
          'passingYear': passingYear?.trim(),
          'title': title.trim(),
          'description': description.trim(),
        }),
      );
      return res.statusCode == 201 || res.statusCode == 200;
    } catch (e) {
      return false;
    }
  }
}
