package com.musicvisualizer.studio

/**
 * Kontrak data awal untuk native renderer.
 * Implementasi encoder/muxer akan ditambahkan pada milestone berikutnya.
 */
data class RenderConfig(
    val width: Int = 1920,
    val height: Int = 1080,
    val fps: Int = 30,
    val durationMs: Long,
    val videoMime: String = "video/avc",
    val audioMime: String = "audio/mp4a-latm"
) {
    fun validate() {
        require(width > 0 && height > 0) { "Resolusi tidak valid" }
        require(width % 2 == 0 && height % 2 == 0) { "Dimensi encoder harus genap" }
        require(fps in 1..60) { "FPS harus antara 1 dan 60" }
        require(durationMs > 0) { "Durasi harus lebih dari 0" }
    }

    fun expectedFrameCount(): Long = (durationMs * fps + 999) / 1000
}

/** Timestamp presentasi frame dalam microseconds. */
fun framePresentationTimeUs(frameIndex: Long, fps: Int): Long {
    require(frameIndex >= 0 && fps > 0)
    return frameIndex * 1_000_000L / fps
}
