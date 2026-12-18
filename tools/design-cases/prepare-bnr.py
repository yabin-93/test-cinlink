"""Prepare local BNR audio controls. Existing output directories are never overwritten."""
import argparse
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DEFAULT = Path("E:/图片视频素材/talecast测试素材/不同的内容/单音频轨道")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT)
    parser.add_argument("--out", type=Path, default=ROOT / "reports" / "bnr-media")
    args = parser.parse_args()
    src, out = args.source, args.out
    speech = src / "素材查找" / "02_60秒_单镜头_仅人声.mp4"
    music = src / "素材查找" / "01_60秒_单镜头_仅背景音乐.mp4"
    talk = src / "9s.mp4"
    if not shutil.which("ffmpeg"):
        parser.error("FFmpeg 未安装或不在 PATH 中")
    for path in (speech, music, talk):
        if not path.is_file():
            parser.error(f"缺少素材 {path}")
    if out.exists():
        parser.error(f"目录已存在，请复用其中的文件或用 --out 指定新目录 {out}")
    out.mkdir(parents=True)

    def make(name, *options):
        subprocess.run(["ffmpeg", "-nostdin", "-n", "-loglevel", "error",
                        *options, out / name], check=True)

    def mix(name, voice, bed, gain="1"):
        make(name, "-i", out / voice, "-i", out / bed, "-filter_complex",
             f"[1:a]volume={gain}[bed];[0:a][bed]amix=inputs=2:duration=first:normalize=0",
             "-c:a", "pcm_s16le")

    # Keep the first two complete phrases and add clean margins for noise comparisons.
    make("clean.wav", "-i", speech, "-af",
         "aresample=48000,atrim=end=4.15,volume=0.7,adelay=1000:all=1,apad=whole_dur=6",
         "-t", "6", "-ac", "1")
    make("noise.wav", "-f", "lavfi", "-i",
         "anoisesrc=color=pink:amplitude=0.14:sample_rate=48000:duration=12:seed=817")
    make("quiet.wav", "-i", out / "clean.wav", "-af", "lowpass=f=2000,volume=-12dB")
    mix("room.wav", "clean.wav", "noise.wav")
    mix("soft.wav", "quiet.wav", "noise.wav", "0.45")
    make("steps.wav", "-i", out / "room.wav", "-i", out / "soft.wav",
         "-filter_complex", "[0:a][1:a]concat=n=2:v=0:a=1")
    make("intermittent.wav", "-i", out / "clean.wav", "-i", out / "noise.wav",
         "-filter_complex", "[1:a]volume='if(between(t,2,4),1,0)':eval=frame[n];"
         "[0:a][n]amix=inputs=2:duration=first:normalize=0")
    make("music.wav", "-ss", "1", "-i", music, "-t", "6", "-ac", "1", "-ar", "48000")
    mix("music-speech.wav", "clean.wav", "music.wav", "0.25")
    mix("mixed.wav", "music-speech.wav", "noise.wav", "0.6")
    make("silent.wav", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", "6")
    make("room.mp3", "-i", out / "room.wav", "-b:a", "160k")
    make("room.m4a", "-i", out / "room.wav", "-c:a", "aac", "-b:a", "160k")
    make("talk.mp4", "-i", talk, "-i", out / "noise.wav", "-filter_complex",
         "[0:a]volume=0.65[a];[a][1:a]amix=inputs=2:duration=first:normalize=0[mix]",
         "-map", "0:v:0", "-map", "[mix]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k")
    make("no-track.mp4", "-i", talk, "-map", "0:v:0", "-c:v", "copy")
    shutil.copyfile(out / "room.wav", out / "口播 01（降噪）.wav")
    for folder, name in (("A", "room.wav"), ("B", "steps.wav")):
        (out / folder).mkdir()
        shutil.copyfile(out / name, out / folder / "sample.wav")
    (out / "empty.wav").touch()
    (out / "broken.mp4").write_bytes(b"BNR invalid video control")
    print(out)


if __name__ == "__main__":
    main()
