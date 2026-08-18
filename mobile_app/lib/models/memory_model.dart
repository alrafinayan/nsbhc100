class MemoryModel {
  final String id;
  final String fullName;
  final String? passingYear;
  final String title;
  final String description;
  final String status;
  final bool isFeatured;
  final String createdAt;

  MemoryModel({
    required this.id,
    required this.fullName,
    this.passingYear,
    required this.title,
    required this.description,
    required this.status,
    required this.isFeatured,
    required this.createdAt,
  });

  factory MemoryModel.fromJson(Map<String, dynamic> json) {
    return MemoryModel(
      id: json['id']?.toString() ?? '',
      fullName: json['fullName']?.toString() ?? '',
      passingYear: json['passingYear']?.toString(),
      title: json['title']?.toString() ?? '',
      description: json['description']?.toString() ?? '',
      status: json['status']?.toString() ?? 'APPROVED',
      isFeatured: json['isFeatured'] == true,
      createdAt: json['createdAt']?.toString() ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'fullName': fullName,
      'passingYear': passingYear,
      'title': title,
      'description': description,
    };
  }
}
