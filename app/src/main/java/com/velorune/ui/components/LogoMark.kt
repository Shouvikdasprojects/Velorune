package com.velorune.ui.components

import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.vector.PathParser

/**
 * The Velorune "V" mark as path data in the launcher icon's 108 by 108 space,
 * the same shape as res/drawable/ic_launcher_foreground.xml, for drawing it
 * at any size (the opening animation zooms into it).
 */
internal const val MARK_VIEWPORT = 108f

internal val MARK_PATH_DATA: String =
    "M27,28.7H42.5L54,65L65.5,28.7H81L61.1,79.3H46.9L27,28.7Z"

/** The mark as a [Path] in [MARK_VIEWPORT] units. */
internal fun markPath(): Path = PathParser().parsePathString(MARK_PATH_DATA).toPath()
