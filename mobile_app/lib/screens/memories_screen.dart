import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../models/memory_model.dart';
import '../services/api_service.dart';

class MemoriesScreen extends StatefulWidget {
  const MemoriesScreen({super.key});

  @override
  State<MemoriesScreen> createState() => _MemoriesScreenState();
}

class _MemoriesScreenState extends State<MemoriesScreen> {
  List<MemoryModel> _memories = [];
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadMemories();
  }

  Future<void> _loadMemories() async {
    setState(() => _isLoading = true);
    final list = await ApiService.fetchMemories();
    setState(() {
      _memories = list;
      _isLoading = false;
    });
  }

  void _showAddMemoryDialog() {
    final nameCtrl = TextEditingController();
    final yearCtrl = TextEditingController();
    final titleCtrl = TextEditingController();
    final descCtrl = TextEditingController();

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: const Color(0xFF0F1238),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        title: Text(
          'স্মৃতিচারণ লিখুন',
          style: GoogleFonts.hindSiliguri(fontWeight: FontWeight.bold, color: Colors.white),
        ),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: nameCtrl,
                style: GoogleFonts.hindSiliguri(color: Colors.white, fontSize: 13),
                decoration: const InputDecoration(
                  hintText: 'আপনার নাম *',
                  hintStyle: TextStyle(color: Colors.white38),
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: yearCtrl,
                style: GoogleFonts.hindSiliguri(color: Colors.white, fontSize: 13),
                decoration: const InputDecoration(
                  hintText: 'পাশের ব্যাচ (যেমন: ২০০৪)',
                  hintStyle: TextStyle(color: Colors.white38),
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: titleCtrl,
                style: GoogleFonts.hindSiliguri(color: Colors.white, fontSize: 13),
                decoration: const InputDecoration(
                  hintText: 'স্মৃতির শিরোনাম *',
                  hintStyle: TextStyle(color: Colors.white38),
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: descCtrl,
                maxLines: 4,
                style: GoogleFonts.hindSiliguri(color: Colors.white, fontSize: 13),
                decoration: const InputDecoration(
                  hintText: 'আপনার স্মৃতি লিখুন...',
                  hintStyle: TextStyle(color: Colors.white38),
                ),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: const Text('বাতিল', style: TextStyle(color: Colors.white60)),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFF59E0B), foregroundColor: const Color(0xFF07061E)),
            onPressed: () async {
              if (nameCtrl.text.isNotEmpty && titleCtrl.text.isNotEmpty && descCtrl.text.isNotEmpty) {
                Navigator.pop(ctx);
                final ok = await ApiService.submitMemory(
                  fullName: nameCtrl.text,
                  passingYear: yearCtrl.text,
                  title: titleCtrl.text,
                  description: descCtrl.text,
                );
                if (ok) {
                  _loadMemories();
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('স্মৃতিচারণ সফলভাবে প্রকাশিত হয়েছে!'), backgroundColor: Colors.green),
                  );
                }
              }
            },
            child: const Text('প্রকাশ করুন', style: TextStyle(fontWeight: FontWeight.bold)),
          ),
        ],
      ),
    );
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
          'শতবর্ষ স্মৃতি দেওয়াল',
          style: GoogleFonts.hindSiliguri(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white),
        ),
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: _showAddMemoryDialog,
        backgroundColor: goldPrimary,
        foregroundColor: bgDark,
        icon: const Icon(Icons.edit),
        label: Text('স্মৃতি লিখুন', style: GoogleFonts.hindSiliguri(fontWeight: FontWeight.bold)),
      ),
      body: _isLoading
          ? const Center(child: CircularProgressIndicator(color: goldPrimary))
          : RefreshIndicator(
              onRefresh: _loadMemories,
              color: goldPrimary,
              child: ListView.builder(
                padding: const EdgeInsets.all(16),
                itemCount: _memories.length,
                itemBuilder: (context, index) {
                  final mem = _memories[index];
                  return Container(
                    margin: const EdgeInsets.only(bottom: 12),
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
                            const Text('💬', style: TextStyle(fontSize: 20)),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Text(
                                mem.title,
                                style: GoogleFonts.hindSiliguri(
                                  fontSize: 14,
                                  fontWeight: FontWeight.bold,
                                  color: goldPrimary,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 8),
                        Text(
                          mem.description,
                          style: GoogleFonts.hindSiliguri(fontSize: 12, color: Colors.white.withOpacity(0.85), height: 1.5),
                        ),
                        const SizedBox(height: 10),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              mem.fullName,
                              style: GoogleFonts.hindSiliguri(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.white),
                            ),
                            if (mem.passingYear != null)
                              Text(
                                '${mem.passingYear} ব্যাচ',
                                style: GoogleFonts.hindSiliguri(fontSize: 10, color: Colors.white60),
                              ),
                          ],
                        ),
                      ],
                    ),
                  );
                },
              ),
            ),
    );
  }
}
