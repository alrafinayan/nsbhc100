class StatsModel {
  final int totalRegistrations;
  final int checkedInCount;
  final int checkInPercentage;
  final int totalVolunteers;
  final int totalAlumni;
  final int totalMemories;
  final String lastUpdated;

  StatsModel({
    required this.totalRegistrations,
    required this.checkedInCount,
    required this.checkInPercentage,
    required this.totalVolunteers,
    required this.totalAlumni,
    required this.totalMemories,
    required this.lastUpdated,
  });

  factory StatsModel.fromJson(Map<String, dynamic> json) {
    return StatsModel(
      totalRegistrations: json['totalRegistrations'] as int? ?? 0,
      checkedInCount: json['checkedInCount'] as int? ?? 0,
      checkInPercentage: json['checkInPercentage'] as int? ?? 0,
      totalVolunteers: json['totalVolunteers'] as int? ?? 0,
      totalAlumni: json['totalAlumni'] as int? ?? 0,
      totalMemories: json['totalMemories'] as int? ?? 0,
      lastUpdated: json['lastUpdated']?.toString() ?? '',
    );
  }

  factory StatsModel.empty() {
    return StatsModel(
      totalRegistrations: 0,
      checkedInCount: 0,
      checkInPercentage: 0,
      totalVolunteers: 0,
      totalAlumni: 0,
      totalMemories: 0,
      lastUpdated: '',
    );
  }
}
