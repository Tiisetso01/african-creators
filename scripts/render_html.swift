import Cocoa
import WebKit

guard CommandLine.arguments.count >= 3 else {
    print("Usage: render_html <input_html_path> <output_png_path>")
    exit(1)
}

let inputPath = CommandLine.arguments[1]
let outputPath = CommandLine.arguments[2]

let width: CGFloat = 1080
let height: CGFloat = 1920

let app = NSApplication.shared

class RenderDelegate: NSObject, WKNavigationDelegate {
    let webView: WKWebView
    let outPath: String
    var isDone = false

    init(webView: WKWebView, outPath: String) {
        self.webView = webView
        self.outPath = outPath
        super.init()
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        // Give web fonts 0.6s to render cleanly
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) {
            let config = WKSnapshotConfiguration()
            config.rect = CGRect(x: 0, y: 0, width: width, height: height)
            
            self.webView.takeSnapshot(with: config) { image, error in
                if let error = error {
                    print("Error snapshot: \(error)")
                    exit(1)
                }
                guard let image = image,
                      let tiffData = image.tiffRepresentation,
                      let bitmap = NSBitmapImageRep(data: tiffData),
                      let pngData = bitmap.representation(using: .png, properties: [:]) else {
                    print("Failed to encode PNG")
                    exit(1)
                }
                do {
                    try pngData.write(to: URL(fileURLWithPath: self.outPath))
                    print("Rendered: \(self.outPath)")
                } catch {
                    print("Write error: \(error)")
                    exit(1)
                }
                exit(0)
            }
        }
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        print("Nav fail: \(error)")
        exit(1)
    }
}

let config = WKWebViewConfiguration()
let webView = WKWebView(frame: CGRect(x: 0, y: 0, width: width, height: height), configuration: config)
let delegate = RenderDelegate(webView: webView, outPath: outputPath)
webView.navigationDelegate = delegate

let fileURL = URL(fileURLWithPath: inputPath)
webView.loadFileURL(fileURL, allowingReadAccessTo: fileURL.deletingLastPathComponent())

CFRunLoopRun()
