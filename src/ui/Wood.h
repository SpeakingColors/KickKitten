// The Studio 87 walnut wood cheeks, copied from the cat-ui repo (assets/wood, WoodData.h). Do not draw another wood here.
#pragma once
#include <juce_graphics/juce_graphics.h>
#include "WoodData.h"

namespace catui
{
inline void paintWalnut (juce::Graphics& g, juce::Rectangle<int> r, bool left)
{
    static const juce::Image l = juce::ImageFileFormat::loadFrom (woodData::left, sizeof (woodData::left)), rt = juce::ImageFileFormat::loadFrom (woodData::right, sizeof (woodData::right));
    g.setOpacity (1.0f); g.drawImage (left ? l : rt, r.toFloat(), juce::RectanglePlacement::stretchToFit);
    g.setColour (juce::Colours::black.withAlpha (0.6f)); g.drawRect (r, 1);
}
}
