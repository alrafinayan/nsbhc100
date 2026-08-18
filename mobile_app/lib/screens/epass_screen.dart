import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:qr_flutter/qr_flutter.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';
import '../models/registration_model.dart';
import '../services/api_service.dart';

class EPassScreen extends StatefulWidget {
  final RegistrationModel? initialRegistration;

  const EPassScreen({super.key, this.initialRegistration});

  @override
  State<EPassScreen> createState() => _EPassScreenState();
}

class _EPassScreenState extends State<EPassScreen> {
  final _searchController = TextEditingController();
  RegistrationModel? _registration;
  bool _isLoading = false;

  @override
  void initState() {
    super.initState();
    if (widget.initialRegistration != null) {
      _registration = widget.initialRegistration;
    } else {
      _loadCachedPass();
    }
  }

  Future<void> _loadCachedPass() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final cached = prefs.getString('nsh100_offline_pass');
      if (cached != null) {
        final data = jsonDecode(cached);
        setState(() {
          _registration = RegistrationModel.fromJson(data);
        });
      }
    } catch (_) {}
  }

  Future<void> _searchPass() async {
    final query = _searchController.text.trim();
    if (query.isEmpty) return;

    setState(() => _isLoading = true);

    final reg = await ApiService.verifyPass(query);
    setState(() {
      _registration = reg;
      _isLoading = false;
    });

    if (reg != null) {
      try {
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('nsh100_offline_pass', jsonEncode(reg.toJson()));
      } catch (_) {}
    } else {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('কোন নিবন্ধন খুঁজে পাওয়া যায়নি'),
          backgroundColor: Colors.redAccent,
        ),
      );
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
          'ডিজিটাল ই-পাস ও কিউআর কোড',
          style: GoogleFonts.hindSiliguri(
            fontSize: 16,
            fontWeight: FontWeight.bold,
            color: Colors.white,
          ),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            // Search Bar
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
              decoration: BoxDecoration(
                color: cardBg,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: goldPrimary.withOpacity(0.3)),
              ),
              child: Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: _searchController,
                      style: GoogleFonts.hindSiliguri(color: Colors.white, fontSize: 13),
                      decoration: InputDecoration(
                        hintText: 'মোবাইল (017...) বা NSH-100-XXXXX',
                        hintStyle: GoogleFonts.hindSiliguri(color: Colors.white38, fontSize: 12),
                        border: InputBorder.none,
                        icon: const Icon(Icons.search, color: goldPrimary, size: 20),
                      ),
                      onSubmitted: (_) => _searchPass(),
                    ),
                  ),
                  _isLoading
                      ? const SizedBox(
                          width: 20,
                          height: 20,
                          child: CircularProgressIndicator(strokeWidth: 2, color: goldPrimary),
                        )
                      : TextButton(
                          onPressed: _searchPass,
                          child: Text(
                            'খুঁজুন',
                            style: GoogleFonts.hindSiliguri(
                              color: goldPrimary,
                              fontWeight: FontWeight.bold,
                              fontSize: 12,
                            ),
                          ),
                        ),
                ],
              ),
            ),

            const SizedBox(height: 20),

            // Pass Container
            if (_registration != null) ...[
              _buildDigitalPassCard(_registration!),
              const SizedBox(height: 16),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Icon(Icons.check_circle, color: Colors.greenAccent, size: 16),
                  const SizedBox(width: 6),
                  Text(
                    'অফলাইনে সংরক্ষিত — গেটে ইন্টারনেট ছাড়াই কাজ করবে',
                    style: GoogleFonts.hindSiliguri(
                      fontSize: 11,
                      color: Colors.greenAccent,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
            ] else ...[
              Container(
                padding: const EdgeInsets.all(32),
                decoration: BoxDecoration(
                  color: cardBg,
                  borderRadius: BorderRadius.circular(24),
                  border: Border.all(color: Colors.white12),
                ),
                child: Column(
                  children: [
                    const Icon(Icons.confirmation_number_outlined, color: Colors.white24, size: 64),
                    const SizedBox(height: 12),
                    Text(
                      'কোন ই-পাস লোড করা নেই',
                      style: GoogleFonts.hindSiliguri(
                        fontSize: 15,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                      ),
                    ),
                    const SizedBox(height: 6),
                    Text(
                      'উপরে আপনার মোবাইল নম্বর বা নিবন্ধন আইডি দিয়ে খুঁজুন অথবা নতুন নিবন্ধন করুন।',
                      textAlign: TextAlign.center,
                      style: GoogleFonts.hindSiliguri(
                        fontSize: 12,
                        color: Colors.white60,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  Widget _buildDigitalPassCard(RegistrationModel reg) {
    const goldPrimary = Color(0xFFF59E0B);

    return Container(
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFF1E1B4B), Color(0xFF0F172A)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: goldPrimary.withOpacity(0.5), width: 1.5),
        boxShadow: [
          BoxShadow(
            color: goldPrimary.withOpacity(0.2),
            blurRadius: 20,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Column(
        children: [
          // Header
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [goldPrimary.withOpacity(0.25), Colors.transparent],
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
              ),
              borderRadius: const BorderRadius.vertical(top: Radius.circular(24)),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'নামোশংকরবাটি উচ্চ বিদ্যালয়',
                      style: GoogleFonts.hindSiliguri(
                        fontSize: 14,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                      ),
                    ),
                    Text(
                      '১০০ বছর পূর্তি মহোৎসব ডিজিটাল ই-পাস',
                      style: GoogleFonts.hindSiliguri(
                        fontSize: 11,
                        color: goldPrimary,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ],
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: reg.isCheckedIn ? Colors.green.withOpacity(0.2) : goldPrimary.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(
                      color: reg.isCheckedIn ? Colors.greenAccent : goldPrimary,
                    ),
                  ),
                  child: Text(
                    reg.isCheckedIn ? '✓ চেক-ইন সম্পন্ন' : 'নিশ্চিত',
                    style: GoogleFonts.hindSiliguri(
                      fontSize: 10,
                      fontWeight: FontWeight.bold,
                      color: reg.isCheckedIn ? Colors.greenAccent : goldPrimary,
                    ),
                  ),
                ),
              ],
            ),
          ),

          const Divider(height: 1, color: Colors.white12),

          Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              children: [
                // QR Code
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(16),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black.withOpacity(0.3),
                        blurRadius: 10,
                      ),
                    ],
                  ),
                  child: QrImageView(
                    data: reg.qrData.isNotEmpty ? reg.qrData : reg.registrationId,
                    version: QrVersions.auto,
                    size: 160.0,
                  ),
                ),

                const SizedBox(height: 16),

                // Pass ID Badge
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
                  decoration: BoxDecoration(
                    color: Colors.black45,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: goldPrimary.withOpacity(0.4)),
                  ),
                  child: Text(
                    reg.registrationId,
                    style: GoogleFonts.sourceCodePro(
                      fontSize: 16,
                      fontWeight: FontWeight.w900,
                      color: goldPrimary,
                      letterSpacing: 2,
                    ),
                  ),
                ),

                const SizedBox(height: 16),

                // Details List
                _buildInfoRow('নাম:', reg.fullName),
                _buildInfoRow('মোবাইল:', reg.mobileNumber),
                if (reg.passingYear != null) _buildInfoRow('এসএসসি ব্যাচ:', '${reg.passingYear}'),
                _buildInfoRow('টি-শার্ট সাইজ:', reg.tshirtSize ?? 'L'),
                _buildInfoRow('ঠিকানা:', reg.currentAddress),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildInfoRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 3),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            label,
            style: GoogleFonts.hindSiliguri(fontSize: 12, color: Colors.white60),
          ),
          Flexible(
            child: Text(
              value,
              textAlign: TextAlign.right,
              style: GoogleFonts.hindSiliguri(
                fontSize: 12,
                fontWeight: FontWeight.bold,
                color: Colors.white,
              ),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ),
        ],
      ),
    );
  }
}
