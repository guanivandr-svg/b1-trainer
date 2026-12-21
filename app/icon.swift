import AppKit
import Foundation

// Иконка 1024×1024: тёмный скруглённый квадрат, фиолетовое свечение, «B1».
let out = CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "icon.png"
let S: CGFloat = 1024

let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: 1024, pixelsHigh: 1024,
                           bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true,
                           isPlanar: false, colorSpaceName: .deviceRGB,
                           bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
let ctx = NSGraphicsContext.current!.cgContext

let inset: CGFloat = 62
let rect = NSRect(x: inset, y: inset, width: S - inset * 2, height: S - inset * 2)
let clip = NSBezierPath(roundedRect: rect, xRadius: 228, yRadius: 228)
clip.addClip()

// фон
NSGradient(colors: [
    NSColor(calibratedRed: 0.11, green: 0.13, blue: 0.22, alpha: 1),
    NSColor(calibratedRed: 0.04, green: 0.05, blue: 0.09, alpha: 1)
])!.draw(in: rect, angle: -90)

// свечение
ctx.setFillColor(NSColor(calibratedRed: 0.49, green: 0.55, blue: 1.0, alpha: 0.22).cgColor)
ctx.fillEllipse(in: CGRect(x: S * 0.05, y: S * 0.30, width: S * 0.95, height: S * 0.62))
ctx.setFillColor(NSColor(calibratedRed: 0.62, green: 0.55, blue: 1.0, alpha: 0.10).cgColor)
ctx.fillEllipse(in: CGRect(x: S * 0.30, y: S * 0.55, width: S * 0.70, height: S * 0.45))

// тонкая рамка
NSGraphicsContext.restoreGraphicsState()
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
NSBezierPath(roundedRect: rect.insetBy(dx: 2, dy: 2), xRadius: 226, yRadius: 226).lineWidth = 4
NSColor(calibratedRed: 0.55, green: 0.58, blue: 0.95, alpha: 0.35).setStroke()
NSBezierPath(roundedRect: rect.insetBy(dx: 2, dy: 2), xRadius: 226, yRadius: 226).stroke()

// «B1»
let text = "B1" as NSString
let attrs: [NSAttributedString.Key: Any] = [
    .font: NSFont.systemFont(ofSize: 400, weight: .heavy),
    .foregroundColor: NSColor.white,
    .kern: -22
]
let size = text.size(withAttributes: attrs)
text.draw(at: NSPoint(x: (S - size.width) / 2, y: (S - size.height) / 2 + 26), withAttributes: attrs)

// акцентная полоса снизу
let barW: CGFloat = 250
let bar = NSRect(x: (S - barW) / 2, y: 206, width: barW, height: 30)
NSGradient(colors: [
    NSColor(calibratedRed: 0.49, green: 0.55, blue: 1.0, alpha: 1),
    NSColor(calibratedRed: 0.31, green: 0.82, blue: 0.70, alpha: 1)
])!.draw(in: NSBezierPath(roundedRect: bar, xRadius: 15, yRadius: 15), angle: 0)

NSGraphicsContext.restoreGraphicsState()
let png = rep.representation(using: .png, properties: [:])!
try! png.write(to: URL(fileURLWithPath: out))
print("icon written: \(out)")
