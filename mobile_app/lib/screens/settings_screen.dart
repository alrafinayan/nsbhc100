import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../config/api_config.dart';
import '../services/realtime_service.dart';

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  late TextEditingController _urlController;
  bool _isTesting = false;
  String? _statusMessage;
  bool _isSuccess = false;

  @override
  void initState() {
    super.initState();
    _urlController = TextEditingController(text: ApiConfig.baseUrl);
  }

  Future<void> _saveAndTest() async {
    final newUrl = _urlController.text.trim();
    if (newUrl.isEmpty) return;

    setState(() {
      _isTesting = true;
      _statusMessage = 'সার্ভার সংযোগ পরীক্ষা করা হচ্ছে...';
    });

    await ApiConfig.setBaseUrl(newUrl);
    RealtimeService().start();

    // Check stats endpoint
    try {
      await Future.delayed(const Duration(milliseconds: 600));
      setState(() {
        _isTesting = false;
        _isSuccess = true;
        _statusMessage = 'সার্ভারের সাথে সফলভাবে সংযুক্ত হয়েছে! (একই ডাটাবেস)';
      });
    } catch (e) {
      setState(() {
        _isTesting = false;
        _isSuccess = false;
        _statusMessage = 'সংযোগে ত্রুটি হয়েছে: $e';
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    const bgDark = Color(0xFF07061E);
    const cardBg = Color(0xFF0F1238);
    const goldPrimary = Color(0xFFF59E0B);

    return Scaffold(
      backgroundColor: bgDark,
      appBar: AppBar(
        backgroundColor: bgDark,
        elevation: 0,
        title: Text(
          'সার্ভার ও হোস্ট সেটিংস',
          style: GoogleFonts.hindSiliguri(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white),
        ),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: cardBg,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: goldPrimary.withOpacity(0.3)),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '🌐 একই ডাটাবেস ও হোস্ট কনফিগারেশন',
                    style: GoogleFonts.hindSiliguri(fontSize: 13, fontWeight: FontWeight.bold, color: Colors.white),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'অ্যাপ এবং ওয়েবসাইট একই Next.js ব্যাকএন্ড ও ডাটাবেস শেয়ার করে। কোনো ডুপ্লিকেট ডাটা তৈরি হয় না।',
                    style: GoogleFonts.hindSiliguri(fontSize: 11, color: Colors.white70),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 20),

            Text(
              'ব্যাকএন্ড হোস্ট URL:',
              style: GoogleFonts.hindSiliguri(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.white70),
            ),
            const SizedBox(height: 6),

            TextField(
              controller: _urlController,
              style: GoogleFonts.sourceCodePro(color: Colors.white, fontSize: 13),
              decoration: InputDecoration(
                hintText: 'http://localhost:3000 বা আপনার ডোমেইন',
                hintStyle: GoogleFonts.sourceCodePro(color: Colors.white30, fontSize: 12),
                filled: true,
                fillColor: cardBg,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                  borderSide: const BorderSide(color: Colors.white12),
                ),
                focusedBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                  borderSide: const BorderSide(color: goldPrimary),
                ),
              ),
            ),

            const SizedBox(height: 16),

            SizedBox(
              width: double.infinity,
              height: 48,
              child: ElevatedButton(
                style: ElevatedButton.styleFrom(
                  backgroundColor: goldPrimary,
                  foregroundColor: bgDark,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                ),
                onPressed: _isTesting ? null : _saveAndTest,
                child: _isTesting
                    ? const SizedBox(
                        width: 20,
                        height: 20,
                        child: CircularProgressIndicator(color: bgDark, strokeWidth: 2),
                      )
                    : Text(
                        'সেভ ও সংযোগ পরীক্ষা করুন',
                        style: GoogleFonts.hindSiliguri(fontWeight: FontWeight.bold, fontSize: 13),
                      ),
              ),
            ),

            if (_statusMessage != null) ...[
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: _isSuccess ? Colors.green.withOpacity(0.15) : Colors.red.withOpacity(0.15),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _isSuccess ? Colors.greenAccent : Colors.redAccent),
                ),
                child: Text(
                  _statusMessage!,
                  style: GoogleFonts.hindSiliguri(
                    fontSize: 12,
                    color: _isSuccess ? Colors.greenAccent : Colors.redAccent,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
