"""Prepare local video fixtures for the homepage caption style cases. No uploads."""
import argparse
from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory

BASE = Path(__file__).resolve().parents[3]
DEFAULT = Path("E:/图片视频素材/talecast测试素材/不同的内容/单音频轨道")
# Hundredths of a second. The phrases follow the first 12 seconds of 7MB.mp4.
REF = [
    (0, 121, "EFFORTS TO SABOTAGE"), (121, 205, "OUR HEALTH CARE"),
    (258, 354, "BY FILING A"), (354, 465, "FORMAL REQUEST"),
    (480, 570, "TO STRIKE DOWN"), (570, 648, "THE ENTIRETY"),
    (648, 794, "OF OUR NATION'S HEALTH CARE LAW"),
    (879, 1040, "REGARDLESS OF PEOPLE'S OPINIONS"),
    (1040, 1184, "OF THE AFFORDABLE CARE ACT"),
]
TARGET = [
    (24, 190, "Whether you're a Framer newbie"), (197, 358, "or a seasoned pro"),
    (392, 610, "mastering the mechanics and tricks"),
    (614, 720, "of interacting with layers"), (729, 891, "and navigating the canvas"),
    (895, 945, "will be"),
]
HEADER = """[Script Info]
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Left,Arial,54,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,3,0,1,60,60,62,1
Style: Yellow,Arial,54,&H0000FFFF,&H0000FFFF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,3,0,1,60,60,62,1
Style: Top,Arial,54,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,3,0,8,60,60,38,1
Style: Serif,Times New Roman,54,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,3,0,1,60,60,62,1
Style: Orange,Arial,54,&H00000000,&H00000000,&H000080FF,&H000080FF,-1,0,0,0,100,100,0,0,3,5,0,1,60,60,62,1
Style: Mark,Arial,28,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,1,0,9,30,30,22,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""


def stamp(t):
    return f"0:00:{t // 100:02d}.{t % 100:02d}"


def lines(mode):
    if mode == "Chinese":
        for start, end, phrase in [
            (140, 260, "嗯，大家好"), (262, 365, "我们现在"),
            (370, 548, "我今天跟大家介绍一下"), (550, 625, "我们这款"),
            (628, 832, "智能按摩机器人"), (835, 940, "解决方案"),
            (1020, 1190, "首先呢，它就是"),
        ]:
            yield start, end, "Top", phrase
        return
    if mode == "Mark":
        yield 0, 1200, "Mark", "REF ONLY"
        return
    for n, (a, b, text) in enumerate(TARGET if mode == "Target" else REF):
        if mode == "Build":
            words = text.split()
            cuts = [a + i * (b - a) // len(words) for i in range(len(words) + 1)]
            for i in range(len(words)):
                yield cuts[i], cuts[i+1], "Left", " ".join(words[:i+1])
        else:
            style = mode
            if mode == "Mixed":
                style = "Left" if a < 570 else "Top"
            elif mode == "Accent":
                style = "Orange" if n in (1, 3, 5, 8) else "Left"
            elif mode == "Target":
                style = "Yellow"
            elif mode == "Late":
                if a < 570:
                    continue
                style = "Left"
            yield a, b, style, text


def prepare(src, dst):
    a, b, c = (src / name for name in ("9s.mp4", "7MB.mp4", "纯中文.mp4"))
    if not shutil.which("ffmpeg") or not all(f.is_file() for f in (a, b, c)):
        raise SystemExit("需要 FFmpeg 及指定目录中的 9s.mp4、7MB.mp4 和纯中文.mp4。")
    dst.mkdir(parents=True, exist_ok=True)
    for f in (a, b):
        if not (dst / f.name).exists():
            shutil.copyfile(f, dst / f.name)
    modes = dict(R1="Left", R2="Yellow", R3="Top", R4="Serif", R5="Accent",
                 R6="Build", R7="Mixed", R8="Mark", R9="Late", R0=None,
                 A1="Target", C=None, C1="Chinese")
    with TemporaryDirectory() as temp:
        for name, mode in modes.items():
            file = dst / (name + ".mp4")
            if file.exists():
                print("保留已有文件", file)
                continue
            source = a if name == "A1" else c if name in ("C", "C1") else b
            args = ["ffmpeg", "-nostdin", "-v", "error", "-i", str(source), "-t", "12",
                    "-map", "0:v:0", "-map", "0:a:0"]
            if mode:
                events = "".join(f"Dialogue: 0,{stamp(t)},{stamp(u)},{s},,0,0,0,,{x}\n"
                                 for t, u, s, x in lines(mode))
                header = HEADER
                if name == "C1":
                    header = header.replace("1280", "544").replace("720", "960")
                    header = header.replace("Top,Arial,54", "Top,Microsoft YaHei,36")
                Path(temp, "caption.ass").write_text(header + events, encoding="utf-8")
                args += ["-vf", "ass=caption.ass"]
            args += ["-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
                     "-pix_fmt", "yuv420p", "-c:a", "aac", "-movflags", "+faststart",
                     str(Path(temp, "output.mp4"))]
            subprocess.run(args, check=True, cwd=temp)
            shutil.move(str(Path(temp, "output.mp4")), file)
            print("已生成", file.name)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT)
    parser.add_argument("--out", type=Path, default=BASE / "reports/caption-style-match-materials")
    args = parser.parse_args()
    prepare(args.source.resolve(), args.out.resolve())
