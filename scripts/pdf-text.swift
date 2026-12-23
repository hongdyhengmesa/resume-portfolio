import Foundation
import PDFKit

guard CommandLine.arguments.count > 1 else {
  fputs("Usage: pdf-text.swift <file.pdf>\n", stderr)
  exit(1)
}
let url = URL(fileURLWithPath: CommandLine.arguments[1])
guard let doc = PDFDocument(url: url), let text = doc.string else {
  fputs("Could not read PDF text\n", stderr)
  exit(1)
}
print(text)
