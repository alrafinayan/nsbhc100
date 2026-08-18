import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../models/alumni_model.dart';
import '../services/api_service.dart';

class AlumniScreen extends StatefulWidget {
  const AlumniScreen({super.key});

  @override
  State<AlumniScreen> createState() => _AlumniScreenState();
}

class _AlumniScreenState extends State<AlumniScreen> {
  List<AlumniModel> _alumniList = [];
  bool _isLoading = true;
  String _searchQuery = '';
  int? _selectedYear;

  @override
  void initState() {
    super.initState();
    _loadAlumni();
  }

  Future<void> _loadAlumni() async {
    setState(() => _isLoading = true);
    final list = await ApiService.fetchAlumni(
      year: _selectedYear,
      query: _searchQuery.isNotEmpty ? _searchQuery : null,
    );
    setState(() {
      _alumniList = list;
      _isLoading = false;
    });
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
          'প্রাক্তন শিক্ষার্থী ডিরেক্টরি',
          style: GoogleFonts.hindSiliguri(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white),
        ),
      ),
      body: Column(
        children: [
          // Search & Filter Box
          Container(
            padding: const EdgeInsets.all(12),
            color: cardBg,
            child: TextField(
              style: GoogleFonts.hindSiliguri(color: Colors.white, fontSize: 13),
              decoration: InputDecoration(
                hintText: 'নাম, পেশা বা প্রতিষ্ঠান দিয়ে খুঁজুন...',
                hintStyle: GoogleFonts.hindSiliguri(color: Colors.white38, fontSize: 12),
                prefixIcon: const Icon(Icons.search, color: goldPrimary, size: 20),
                filled: true,
                fillColor: bgDark,
                contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                  borderSide: BorderSide.none,
                ),
              ),
              onChanged: (val) {
                _searchQuery = val;
                _loadAlumni();
              },
            ),
          ),

          // Alumni List
          Expanded(
            child: _isLoading
                ? const Center(child: CircularProgressIndicator(color: goldPrimary))
                : _alumniList.isEmpty
                    ? Center(
                        child: Text(
                          'কোন প্রাক্তন শিক্ষার্থী খুঁজে পাওয়া যায়নি',
                          style: GoogleFonts.hindSiliguri(color: Colors.white60),
                        ),
                      )
                    : RefreshIndicator(
                        onRefresh: _loadAlumni,
                        color: goldPrimary,
                        child: ListView.builder(
                          padding: const EdgeInsets.all(12),
                          itemCount: _alumniList.length,
                          itemBuilder: (context, index) {
                            final item = _alumniList[index];
                            return Container(
                              margin: const EdgeInsets.only(bottom: 10),
                              padding: const EdgeInsets.all(14),
                              decoration: BoxDecoration(
                                color: cardBg,
                                borderRadius: BorderRadius.circular(16),
                                border: Border.all(color: Colors.white12),
                              ),
                              child: Row(
                                children: [
                                  CircleAvatar(
                                    backgroundColor: goldPrimary.withOpacity(0.2),
                                    child: Text(
                                      '${item.passingYear}'.substring(2),
                                      style: GoogleFonts.sourceCodePro(
                                        color: goldPrimary,
                                        fontWeight: FontWeight.bold,
                                        fontSize: 13,
                                      ),
                                    ),
                                  ),
                                  const SizedBox(width: 12),
                                  Expanded(
                                    child: Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          item.fullName,
                                          style: GoogleFonts.hindSiliguri(
                                            fontSize: 14,
                                            fontWeight: FontWeight.bold,
                                            color: Colors.white,
                                          ),
                                        ),
                                        if (item.profession != null && item.profession!.isNotEmpty)
                                          Text(
                                            '${item.profession}${item.organization != null ? ' • ${item.organization}' : ''}',
                                            style: GoogleFonts.hindSiliguri(
                                              fontSize: 11,
                                              color: Colors.white70,
                                            ),
                                          ),
                                        Text(
                                          'এসএসসি ${item.passingYear} ব্যাচ • ${item.currentAddress}',
                                          style: GoogleFonts.hindSiliguri(
                                            fontSize: 10,
                                            color: goldPrimary,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                ],
                              ),
                            );
                          },
                        ),
                      ),
          ),
        ],
      ),
    );
  }
}
