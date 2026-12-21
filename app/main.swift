import SwiftUI
import WebKit
import AppKit

// B1 Grammar Trainer — тонкая оболочка: окно + WKWebView на локальный HTML.
// Весь контент и логика — в Resources/web (data.js, app.js, styles.css).
// Прогресс пишется в ~/Library/Application Support/B1Trainer/progress.json
// через мост window.webkit.messageHandlers.save.

let APP_SUPPORT = NSHomeDirectory() + "/Library/Application Support/B1Trainer"
let PROGRESS_PATH = ProcessInfo.processInfo.environment["B1_PROGRESS"] ?? (APP_SUPPORT + "/progress.json")

func ensureProgressDir() {
    let dir = (PROGRESS_PATH as NSString).deletingLastPathComponent
    try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true, attributes: nil)
}

func readProgress() -> String? {
    guard let s = try? String(contentsOfFile: PROGRESS_PATH, encoding: .utf8), !s.isEmpty else { return nil }
    return s
}

func writeProgress(_ text: String) {
    ensureProgressDir()
    try? text.write(toFile: PROGRESS_PATH, atomically: true, encoding: .utf8)
}

/// Превращает строку в JS-литерал: JSON-кодирование одного элемента массива,
/// затем срезаем квадратные скобки.
func jsStringLiteral(_ s: String) -> String {
    guard let data = try? JSONSerialization.data(withJSONObject: [s], options: []),
          let arr = String(data: data, encoding: .utf8) else { return "\"\"" }
    return String(arr.dropFirst().dropLast())
}

func webDir() -> URL? {
    guard let res = Bundle.main.resourceURL else { return nil }
    let dir = res.appendingPathComponent("web")
    return FileManager.default.fileExists(atPath: dir.appendingPathComponent("index.html").path) ? dir : nil
}

final class SaveHandler: NSObject, WKScriptMessageHandler {
    static let shared = SaveHandler()
    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        guard message.name == "save", let body = message.body as? String else { return }
        writeProgress(body)
    }
}

// ── перевод выделенного текста: запрос уходит из Swift, ответ возвращается в JS ──
final class TranslationService {
    static let shared = TranslationService()
    private let session: URLSession

    init() {
        let cfg = URLSessionConfiguration.ephemeral
        cfg.timeoutIntervalForRequest = 8
        cfg.timeoutIntervalForResource = 12
        cfg.httpAdditionalHeaders = ["User-Agent": "B1Trainer/1.0"]
        session = URLSession(configuration: cfg)
    }

    private func q(_ s: String) -> String {
        var allowed = CharacterSet.urlQueryAllowed
        allowed.remove(charactersIn: "&+=?#%")
        return s.addingPercentEncoding(withAllowedCharacters: allowed) ?? ""
    }

    private func unescape(_ s: String) -> String {
        s.replacingOccurrences(of: "&quot;", with: "\"")
            .replacingOccurrences(of: "&#39;", with: "'")
            .replacingOccurrences(of: "&amp;", with: "&")
            .replacingOccurrences(of: "&lt;", with: "<")
            .replacingOccurrences(of: "&gt;", with: ">")
    }

    /// Сначала Google (качественнее), при сбое — MyMemory.
    func translate(_ text: String, completion: @escaping (String?) -> Void) {
        google(text) { first in
            if let f = first, !f.isEmpty { completion(f); return }
            self.memory(text) { completion($0) }
        }
    }

    private func google(_ text: String, completion: @escaping (String?) -> Void) {
        let urlString = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ru&dt=t&q=" + q(text)
        guard let url = URL(string: urlString) else { completion(nil); return }
        session.dataTask(with: url) { data, _, err in
            if ProcessInfo.processInfo.environment["B1_DEBUG"] == "1" { print("GOOGLE: data=\(data?.count ?? -1) err=\(err?.localizedDescription ?? "none")") }
            guard let data = data,
                  let root = try? JSONSerialization.jsonObject(with: data) as? [Any],
                  let parts = root.first as? [Any] else { completion(nil); return }
            var out = ""
            for part in parts {
                if let arr = part as? [Any], let piece = arr.first as? String { out += piece }
            }
            let trimmed = out.trimmingCharacters(in: .whitespacesAndNewlines)
            completion(trimmed.isEmpty ? nil : trimmed)
        }.resume()
    }

    private func memory(_ text: String, completion: @escaping (String?) -> Void) {
        let urlString = "https://api.mymemory.translated.net/get?q=" + q(text) + "&langpair=en%7Cru"
        guard let url = URL(string: urlString) else { completion(nil); return }
        session.dataTask(with: url) { data, _, _ in
            guard let data = data,
                  let root = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
                  let rd = root["responseData"] as? [String: Any],
                  let t = rd["translatedText"] as? String else { completion(nil); return }
            let clean = self.unescape(t).trimmingCharacters(in: .whitespacesAndNewlines)
            completion(clean.isEmpty ? nil : clean)
        }.resume()
    }
}

final class TranslateHandler: NSObject, WKScriptMessageHandler {
    static let shared = TranslateHandler()

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        if ProcessInfo.processInfo.environment["B1_DEBUG"] == "1" {
            print("TRANS MSG: \(message.body)")
        }
        guard message.name == "translate",
              let dict = message.body as? [String: Any],
              let id = dict["id"] as? Int,
              let text = dict["text"] as? String, !text.isEmpty else { return }

        TranslationService.shared.translate(text) { result in
            if ProcessInfo.processInfo.environment["B1_DEBUG"] == "1" { print("TRANS RESULT: \(result ?? "nil")") }
            let payload: [String: Any] = ["id": id, "ok": result != nil, "text": result ?? ""]
            guard let data = try? JSONSerialization.data(withJSONObject: payload, options: []),
                  let json = String(data: data, encoding: .utf8) else { return }
            let origin = message.webView
            DispatchQueue.main.async {
                if ProcessInfo.processInfo.environment["B1_DEBUG"] == "1" { print("TRANS REPLY: \(json.prefix(80))") }
                origin?.evaluateJavaScript("window.__translation(\(json));") { _, err in
                    if let err = err, ProcessInfo.processInfo.environment["B1_DEBUG"] == "1" { print("TRANS EVAL ERR: \(err.localizedDescription)") }
                }
            }
        }
    }
}

final class FileHandler: NSObject, WKScriptMessageHandler {
    static let shared = FileHandler()

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any] else { return }
        switch message.name {
        case "savefile":
            guard let name = body["name"] as? String, let text = body["text"] as? String else { return }
            let dir = NSHomeDirectory() + "/Downloads/B1-Homework"
            try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
            let safe = name.replacingOccurrences(of: "/", with: "_")
            try? text.write(toFile: dir + "/" + safe, atomically: true, encoding: .utf8)
        case "copy":
            guard let text = body["text"] as? String else { return }
            DispatchQueue.main.async {
                NSPasteboard.general.clearContents()
                NSPasteboard.general.setString(text, forType: .string)
            }
        case "inbox":
            guard let name = body["name"] as? String, let b64 = body["data"] as? String,
                  let data = Data(base64Encoded: b64) else { return }
            let dir = NSHomeDirectory() + "/B1Trainer/homework/inbox"
            try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
            let safe = name.replacingOccurrences(of: "/", with: "_")
            try? data.write(to: URL(fileURLWithPath: dir + "/" + safe))
        default:
            break
        }
    }
}

func makeConfig(injectProgress: Bool, withSaveHandler: Bool, persistent: Bool = true) -> WKWebViewConfiguration {
    let cfg = WKWebViewConfiguration()
    let uc = WKUserContentController()
    if withSaveHandler {
        uc.add(SaveHandler.shared, name: "save")
        uc.add(TranslateHandler.shared, name: "translate")
        uc.add(FileHandler.shared, name: "savefile")
        uc.add(FileHandler.shared, name: "copy")
        uc.add(FileHandler.shared, name: "inbox")
    }
    if injectProgress, let saved = readProgress() {
        let js = "window.__SAVED_STATE__ = " + jsStringLiteral(saved) + ";"
        uc.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true))
    }
    cfg.userContentController = uc
    if !persistent { cfg.websiteDataStore = .nonPersistent() }
    return cfg
}

final class Reloader: ObservableObject {
    static let shared = Reloader()
    @Published var token = 0
    func bump() { token += 1 }
}

extension Notification.Name {
    static let reloadApp = Notification.Name("b1trainer.reload")
}

struct WebPane: NSViewRepresentable {
    let token: Int

    func makeNSView(context: Context) -> WKWebView {
        let wv = WKWebView(frame: .zero, configuration: makeConfig(injectProgress: true, withSaveHandler: true))
        wv.setValue(false, forKey: "drawsBackground")
        wv.allowsBackForwardNavigationGestures = false
        load(wv)
        return wv
    }

    func updateNSView(_ wv: WKWebView, context: Context) {
        if context.coordinator.last != token {
            context.coordinator.last = token
            load(wv)
        }
    }

    func load(_ wv: WKWebView) {
        guard let dir = webDir() else { return }
        wv.loadFileURL(dir.appendingPathComponent("index.html"), allowingReadAccessTo: dir)
    }

    func makeCoordinator() -> Coordinator { Coordinator() }

    final class Coordinator { var last = -1 }
}

struct ContentView: View {
    @StateObject private var reloader = Reloader.shared
    var body: some View {
        WebPane(token: reloader.token)
            .frame(minWidth: 1000, minHeight: 680)
            .onReceive(NotificationCenter.default.publisher(for: .reloadApp)) { _ in reloader.bump() }
    }
}

// ── самопроверка: --selftest ──────────────────────────────────────────────
final class SelfTest: NSObject, WKNavigationDelegate {
    private var loaded = false
    private var failure: String?

    private func pump(_ seconds: TimeInterval) {
        let end = Date().addingTimeInterval(seconds)
        while Date() < end {
            RunLoop.current.run(mode: .default, before: Date().addingTimeInterval(0.02))
        }
    }

    private func waitLoad(_ wv: WKWebView, timeout: TimeInterval = 25) -> Bool {
        let end = Date().addingTimeInterval(timeout)
        while !loaded && failure == nil && Date() < end {
            RunLoop.current.run(mode: .default, before: Date().addingTimeInterval(0.03))
        }
        return loaded
    }

    private func eval(_ wv: WKWebView, _ js: String, timeout: TimeInterval = 20) -> String? {
        var result: String?
        var done = false
        wv.evaluateJavaScript(js) { value, error in
            if let s = value as? String { result = s }
            else if let e = error { result = "JS_ERROR: \(e.localizedDescription)" }
            done = true
        }
        let end = Date().addingTimeInterval(timeout)
        while !done && Date() < end {
            RunLoop.current.run(mode: .default, before: Date().addingTimeInterval(0.03))
        }
        return result
    }

    private func makeWebView(persistent: Bool) -> WKWebView {
        let cfg = makeConfig(injectProgress: true, withSaveHandler: true, persistent: persistent)
        let wv = WKWebView(frame: NSRect(x: 0, y: 0, width: 1180, height: 820), configuration: cfg)
        wv.navigationDelegate = self
        return wv
    }

    func run() -> Int32 {
        guard let dir = webDir() else { print("SELFTEST FAIL: нет Resources/web"); return 1 }

        // 1. страница и интерфейс
        let wv = makeWebView(persistent: false)
        wv.loadFileURL(dir.appendingPathComponent("index.html"), allowingReadAccessTo: dir)
        guard waitLoad(wv) else {
            print("SELFTEST FAIL: страница не загрузилась \(failure ?? "timeout")")
            return 1
        }

        let uiJS = """
        (() => {
          const out = [];
          out.push('lessons=' + COURSE.lessons.length);
          out.push('items=' + COURSE.lessons.reduce((a,l)=>a+((l.items||[]).length),0));
          out.push('screen=' + document.querySelector('h1').textContent.trim());
          out.push('nav=' + document.querySelectorAll('.nav-item').length);
          out.push('saved_a=' + state.totals.a);
          const hero = document.querySelector('.hero h2');
          out.push('hero=' + (hero ? hero.textContent.trim() : 'none'));
          startLesson('inf1');
          out.push('phase=' + sess.phase);
          document.querySelector('[data-act="begin"]').click();
          out.push('qtype=' + document.querySelector('.qtype').textContent.trim());
          document.querySelectorAll('.opt')[0].click();
          out.push('feedback=' + (document.querySelector('.fb.ok') ? 'ok' : (document.querySelector('.fb.no') ? 'wrong' : 'none')));
          const nx = document.querySelector('[data-act="next"]'); if (nx) nx.click();
          out.push('counter=' + document.querySelector('.progress-line .pn').textContent.trim());
          return out.join(' | ');
        })()
        """
        guard let ui = eval(wv, uiJS) else { print("SELFTEST FAIL: UI JS не ответил"); return 1 }
        print("SELFTEST UI: \(ui)")
        if ui.contains("JS_ERROR") || ui.contains("feedback=none") {
            print("SELFTEST FAIL: интерактив не сработал")
            return 1
        }

        // 2. мост сохранения: пишем состояние и читаем файл с диска
        let wv2 = makeWebView(persistent: false)
        loaded = false
        failure = nil
        wv2.loadFileURL(dir.appendingPathComponent("index.html"), allowingReadAccessTo: dir)
        guard waitLoad(wv2) else { print("SELFTEST FAIL: вторая загрузка"); return 1 }
        _ = eval(wv2, "state.totals.a = 7; state.totals.c = 5; save(); 'sent'")
        pump(1.2)
        guard let disk = readProgress(), disk.contains("\"a\":7") || disk.contains("\"a\": 7") else {
            print("SELFTEST FAIL: мост сохранения не записал файл (\(PROGRESS_PATH))")
            return 1
        }
        print("SELFTEST SAVE: файл записан, \(disk.count) байт")

        // 3. файловые мосты: inbox (загрузка PDF) и savefile (выгрузка домашки)
        _ = eval(wv, "window.webkit.messageHandlers.inbox.postMessage({name:'__selftest__.txt', data:btoa('ok')}); 'sent'")
        _ = eval(wv, "window.webkit.messageHandlers.savefile.postMessage({name:'__selftest__.txt', text:'ok'}); 'sent'")
        pump(0.6)
        let inboxPath = NSHomeDirectory() + "/B1Trainer/homework/inbox/__selftest__.txt"
        let dlPath = NSHomeDirectory() + "/Downloads/B1-Homework/__selftest__.txt"
        let inboxOK = FileManager.default.fileExists(atPath: inboxPath)
        let dlOK = FileManager.default.fileExists(atPath: dlPath)
        print("SELFTEST BRIDGES: inbox=\(inboxOK ? "ok" : "fail") savefile=\(dlOK ? "ok" : "fail")")
        try? FileManager.default.removeItem(atPath: inboxPath)
        try? FileManager.default.removeItem(atPath: dlPath)
        if !inboxOK || !dlOK { print("SELFTEST FAIL: файловые мосты"); return 1 }

        // 3. необязательно (B1_SELFTEST_NET=1): перевод через сеть, end-to-end
        if ProcessInfo.processInfo.environment["B1_SELFTEST_NET"] == "1" {
            if let bridge = eval(wv, "(window.webkit && window.webkit.messageHandlers) ? typeof window.webkit.messageHandlers.translate : 'no-webkit'") {
                print("SELFTEST BRIDGE: \(bridge)")
            }
            _ = eval(wv, "window.__SELFTEST_TRANS = null; translateText('He seems to have left').then(t => window.__SELFTEST_TRANS = t || 'FAIL'); 'sent'")
            var translated: String? = nil
            let end = Date().addingTimeInterval(20)
            while Date() < end {
                RunLoop.current.run(mode: .default, before: Date().addingTimeInterval(0.2))
                if let v = eval(wv, "window.__SELFTEST_TRANS", timeout: 4), !v.isEmpty, v != "null" {
                    translated = v
                    break
                }
            }
            print("SELFTEST TRANSLATE: \(translated ?? "нет ответа")")
            if translated == nil || translated == "FAIL" {
                print("SELFTEST FAIL: перевод не вернулся в JS")
                return 1
            }
        }

        print("SELFTEST OK")
        return 0
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) { loaded = true }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        failure = error.localizedDescription; loaded = true
    }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        failure = error.localizedDescription; loaded = true
    }
}

@main
struct B1TrainerApp: App {
    init() {
        if CommandLine.arguments.contains("--selftest") {
            let test = SelfTest()
            let code = test.run()
            withExtendedLifetime(test) {}
            exit(code)
        }
        NSApplication.shared.setActivationPolicy(.regular)
    }

    var body: some Scene {
        WindowGroup("B1 Grammar Trainer") {
            ContentView()
        }
        .windowResizability(.contentMinSize)
        .commands {
            CommandGroup(replacing: .newItem) {}
            CommandMenu("Вид") {
                Button("Обновить") {
                    NotificationCenter.default.post(name: .reloadApp, object: nil)
                }
                .keyboardShortcut("r", modifiers: .command)
            }
        }
    }
}
