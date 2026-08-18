import 'dart:async';
import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import '../config/api_config.dart';
import '../models/stats_model.dart';
import 'api_service.dart';

class RealtimeService {
  static final RealtimeService _instance = RealtimeService._internal();
  factory RealtimeService() => _instance;
  RealtimeService._internal();

  final ValueNotifier<bool> isConnected = ValueNotifier<bool>(false);
  final ValueNotifier<StatsModel> liveStats = ValueNotifier<StatsModel>(StatsModel.empty());
  final StreamController<Map<String, dynamic>> _eventStreamController =
      StreamController<Map<String, dynamic>>.broadcast();

  Stream<Map<String, dynamic>> get onEvent => _eventStreamController.stream;

  Timer? _pollingTimer;
  http.Client? _streamClient;

  void start() {
    stop();
    _fetchImmediate();
    _startSSEorPolling();
  }

  Future<void> _fetchImmediate() async {
    final stats = await ApiService.fetchStats();
    liveStats.value = stats;
    isConnected.value = true;
  }

  void _startSSEorPolling() {
    // Polling fallback every 6 seconds to keep mobile data live and battery-friendly
    _pollingTimer = Timer.periodic(const Duration(seconds: 6), (_) async {
      try {
        final stats = await ApiService.fetchStats();
        liveStats.value = stats;
        isConnected.value = true;
      } catch (_) {
        isConnected.value = false;
      }
    });

    // Also attempt live SSE stream if on web/mobile
    _connectSSE();
  }

  Future<void> _connectSSE() async {
    try {
      _streamClient = http.Client();
      final request = http.Request('GET', Uri.parse(ApiConfig.sseStreamEndpoint));
      request.headers['Accept'] = 'text/event-stream';
      request.headers['Cache-Control'] = 'no-cache';

      final response = await _streamClient!.send(request);
      if (response.statusCode == 200) {
        isConnected.value = true;
        response.stream
            .transform(utf8.decoder)
            .transform(const LineSplitter())
            .listen((line) {
          if (line.startsWith('data: ')) {
            try {
              final jsonStr = line.substring(6).trim();
              final eventData = jsonDecode(jsonStr) as Map<String, dynamic>;
              _eventStreamController.add(eventData);

              if (eventData['stats'] != null) {
                liveStats.value = StatsModel.fromJson(eventData['stats']);
              }
            } catch (_) {}
          }
        }, onError: (_) {
          isConnected.value = false;
        }, onDone: () {
          isConnected.value = false;
        });
      }
    } catch (_) {
      // Handled via polling fallback
    }
  }

  void stop() {
    _pollingTimer?.cancel();
    _pollingTimer = null;
    _streamClient?.close();
    _streamClient = null;
    isConnected.value = false;
  }
}
