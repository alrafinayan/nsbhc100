import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../services/realtime_service.dart';
import '../models/stats_model.dart';
import 'register_screen.dart';
import 'epass_screen.dart';
import 'qr_scanner_screen.dart';
import 'alumni_screen.dart';
import 'memories_screen.dart';
import 'settings_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final RealtimeService _realtime = RealtimeService();

  @override
  void initState() {
    super.initState();
    _realtime.start();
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
        title: Row(
          children: [
            Container(
              width: 38,
              height: 38,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: const LinearGradient(
                  colors: [goldPrimary, Color(0xFFE11D48)],
                ),
                boxShadow: [
                  BoxShadow(
                    color: goldPrimary.withOpacity(0.4),
                    blurRadius: 10,
                  ),
                ],
              ),
              child: const Center(
                child: Text('🏛️', style: TextStyle(fontSize: 18)),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'নামোশংকরবাটি উচ্চ বিদ্যালয়',
                    style: GoogleFonts.hindSiliguri(
                      fontSize: 14,
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  Text(
                    '১০০ বছর পূর্তি উৎসব • ১৯২৭-২০২৭',
                    style: GoogleFonts.hindSiliguri(
                      fontSize: 10,
                      color: goldPrimary,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.settings, color: Colors.white70, size: 20),
            onPressed: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => const SettingsScreen()),
              );
            },
            tooltip: 'হোস্ট ও সার্ভার কনফিগারেশন',
          ),
        ],
      ),
      body: RefreshIndicator(
        onRefresh: () async {
          _realtime.start();
        },
        color: goldPrimary,
        backgroundColor: cardBg,
        child: SingleChildScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Live Sync Status Card
              ValueListenableBuilder<bool>(
                valueListenable: _realtime.isConnected,
                builder: (context, connected, _) {
                  return Container(
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                    decoration: BoxDecoration(
                      color: cardBg.withOpacity(0.8),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(
                        color: connected ? Colors.emerald : goldPrimary.withOpacity(0.5),
                        width: 1,
                      ),
                      boxShadow: [
                        BoxShadow(
                          color: (connected ? Colors.green : Colors.amber).withOpacity(0.15),
                          blurRadius: 12,
                        ),
                      ],
                    ),
                    child: Row(
                      children: [
                        Container(
                          width: 10,
                          height: 10,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            color: connected ? Colors.greenAccent : Colors.amber,
                          ),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            connected
                                ? 'লাইভ ক্লাউড ডাটাবেসের সাথে সংযুক্ত (রিয়েল-টাইম)'
                                : 'অফলাইন মোড — সংরক্ষিত পাস প্রদর্শিত হচ্ছে',
                            style: GoogleFonts.hindSiliguri(
                              fontSize: 11,
                              fontWeight: FontWeight.w600,
                              color: connected ? Colors.greenAccent : Colors.amberAccent,
                            ),
                          ),
                        ),
                      ],
                    ),
                  );
                },
              ),

              const SizedBox(height: 16),

              // Live Statistics Grid
              ValueListenableBuilder<StatsModel>(
                valueListenable: _realtime.liveStats,
                builder: (context, stats, _) {
                  return Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        colors: [
                          const Color(0xFF1E1B4B).withOpacity(0.9),
                          const Color(0xFF0B0F34).withOpacity(0.9),
                        ],
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                      ),
                      borderRadius: BorderRadius.circular(24),
                      border: Border.all(color: goldPrimary.withOpacity(0.3)),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              '📊 লাইভ ইভেন্ট পরিসংখ্যান',
                              style: GoogleFonts.hindSiliguri(
                                fontSize: 13,
                                fontWeight: FontWeight.bold,
                                color: Colors.white,
                              ),
                            ),
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                              decoration: BoxDecoration(
                                color: goldPrimary.withOpacity(0.2),
                                borderRadius: BorderRadius.circular(8),
                              ),
                              child: Text(
                                'রিয়েল-টাইম',
                                style: GoogleFonts.hindSiliguri(
                                  fontSize: 9,
                                  fontWeight: FontWeight.bold,
                                  color: goldPrimary,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 12),
                        Row(
                          children: [
                            _buildStatItem(
                              'মোট নিবন্ধন',
                              '${stats.totalRegistrations}',
                              goldPrimary,
                              Icons.app_registration,
                            ),
                            const SizedBox(width: 8),
                            _buildStatItem(
                              'গেট চেক-ইন',
                              '${stats.checkedInCount}',
                              Colors.greenAccent,
                              Icons.qr_code_scanner,
                            ),
                            const SizedBox(width: 8),
                            _buildStatItem(
                              'স্মৃতি দেওয়াল',
                              '${stats.totalMemories}',
                              Colors.pinkAccent,
                              Icons.favorite,
                            ),
                          ],
                        ),
                      ],
                    ),
                  );
                },
              ),

              const SizedBox(height: 20),

              // Quick Action Navigation Menu
              Text(
                '⚡ দ্রুত অ্যাকশন মেনু',
                style: GoogleFonts.hindSiliguri(
                  fontSize: 14,
                  fontWeight: FontWeight.bold,
                  color: Colors.white,
                ),
              ),
              const SizedBox(height: 10),

              GridView.count(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                crossAxisCount: 2,
                crossAxisSpacing: 12,
                mainAxisSpacing: 12,
                childAspectRatio: 1.35,
                children: [
                  _buildActionCard(
                    title: 'অনলাইন নিবন্ধন',
                    subtitle: 'শতবর্ষে দ্রুত নাম লিখান',
                    icon: Icons.person_add_alt_1,
                    gradient: const [Color(0xFFF59E0B), Color(0xFFD97706)],
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(builder: (_) => const RegisterScreen()),
                      );
                    },
                  ),
                  _buildActionCard(
                    title: 'ডিজিটাল ই-পাস',
                    subtitle: 'QR প্রবেশপত্র ও অফলাইন',
                    icon: Icons.confirmation_number_outlined,
                    gradient: const [Color(0xFF4F46E5), Color(0xFF3730A3)],
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(builder: (_) => const EPassScreen()),
                      );
                    },
                  ),
                  _buildActionCard(
                    title: 'গেট কিউআর স্ক্যান',
                    subtitle: 'প্রবেশ নিশ্চিত করুন',
                    icon: Icons.qr_code_scanner,
                    gradient: const [Color(0xFF059669), Color(0xFF047857)],
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(builder: (_) => const QRScannerScreen()),
                      );
                    },
                  ),
                  _buildActionCard(
                    title: 'স্মৃতি দেওয়াল',
                    subtitle: 'সোনালী দিনের গল্প',
                    icon: Icons.auto_stories,
                    gradient: const [Color(0xFFDB2777), Color(0xFFBE185D)],
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(builder: (_) => const MemoriesScreen()),
                      );
                    },
                  ),
                  _buildActionCard(
                    title: 'প্রাক্তন ডিরেক্টরি',
                    subtitle: 'ব্যাচমেটদের খুঁজুন',
                    icon: Icons.school_outlined,
                    gradient: const [Color(0xFF2563EB), Color(0xFF1D4ED8)],
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(builder: (_) => const AlumniScreen()),
                      );
                    },
                  ),
                  _buildActionCard(
                    title: 'সার্ভার কনফিগ',
                    subtitle: 'হোস্ট URL পরিবর্তন',
                    icon: Icons.cloud_sync,
                    gradient: const [Color(0xFF6B7280), Color(0xFF4B5563)],
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(builder: (_) => const SettingsScreen()),
                      );
                    },
                  ),
                ],
              ),

              const SizedBox(height: 20),

              // Event Venue Card
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: cardBg,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: Colors.white12),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        const Icon(Icons.location_on, color: goldPrimary, size: 20),
                        const SizedBox(width: 6),
                        Text(
                          'অনুষ্ঠান স্থান ও তারিখ',
                          style: GoogleFonts.hindSiliguri(
                            fontSize: 13,
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Text(
                      'নামোশংকরবাটি উচ্চ বিদ্যালয় প্রাঙ্গণ, চাঁপাইনবাবগঞ্জ, রাজশাহী।',
                      style: GoogleFonts.hindSiliguri(
                        fontSize: 12,
                        color: Colors.white70,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      '📅 মহা উৎসব: ২০২৭ সাল • ০১ শতাব্দী পূর্ণতা',
                      style: GoogleFonts.hindSiliguri(
                        fontSize: 11,
                        color: goldPrimary,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ],
                ),
              ),

              const SizedBox(height: 30),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildStatItem(String label, String value, Color color, IconData icon) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 8),
        decoration: BoxDecoration(
          color: Colors.black26,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Colors.white.withOpacity(0.08)),
        ),
        child: Column(
          children: [
            Icon(icon, color: color, size: 18),
            const SizedBox(height: 4),
            Text(
              value,
              style: GoogleFonts.hindSiliguri(
                fontSize: 18,
                fontWeight: FontWeight.w900,
                color: color,
              ),
            ),
            Text(
              label,
              style: GoogleFonts.hindSiliguri(
                fontSize: 10,
                color: Colors.white60,
              ),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildActionCard({
    required String title,
    required String subtitle,
    required IconData icon,
    required List<Color> gradient,
    required VoidCallback onTap,
  }) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(20),
        child: Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            gradient: LinearGradient(
              colors: gradient.map((c) => c.withOpacity(0.85)).toList(),
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(20),
            boxShadow: [
              BoxShadow(
                color: gradient.first.withOpacity(0.3),
                blurRadius: 10,
                offset: const Offset(0, 4),
              ),
            ],
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Icon(icon, color: Colors.white, size: 26),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    style: GoogleFonts.hindSiliguri(
                      fontSize: 13,
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  Text(
                    subtitle,
                    style: GoogleFonts.hindSiliguri(
                      fontSize: 10,
                      color: Colors.white.withOpacity(0.8),
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
