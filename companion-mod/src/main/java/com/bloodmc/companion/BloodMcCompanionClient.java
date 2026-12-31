package com.bloodmc.companion;

import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.fabric.api.client.event.lifecycle.v1.ClientTickEvents;
import net.fabricmc.fabric.api.client.keybinding.v1.KeyBindingHelper;
import net.fabricmc.fabric.api.client.rendering.v1.HudRenderCallback;
import net.minecraft.client.MinecraftClient;
import net.minecraft.client.option.KeyBinding;
import net.minecraft.client.util.InputUtil;
import org.lwjgl.glfw.GLFW;

public class BloodMcCompanionClient implements ClientModInitializer {
    private static final int UNFOCUSED_FPS_LIMIT = 15;
    private static final int CRIMSON_COLOR = 0xFFE0283D;
    private static final int TEXT_COLOR = 0xFFF5F5F7;

    private boolean hudEnabled = true;
    private int savedMaxFps = -1;
    private boolean wasFocused = true;
    private KeyBinding toggleHudKey;

    @Override
    public void onInitializeClient() {
        toggleHudKey = KeyBindingHelper.registerKeyBinding(new KeyBinding(
                "key.bloodmc.toggle_hud",
                InputUtil.Type.KEYSYM,
                GLFW.GLFW_KEY_F8,
                "category.bloodmc"
        ));

        ClientTickEvents.END_CLIENT_TICK.register(client -> {
            while (toggleHudKey.wasPressed()) {
                hudEnabled = !hudEnabled;
            }
            updateUnfocusedFpsLimit(client);
        });

        HudRenderCallback.EVENT.register((context, tickCounter) -> {
            if (!hudEnabled) return;
            MinecraftClient client = MinecraftClient.getInstance();
            if (client.options.hudHidden || client.getDebugHud().shouldShowDebugHud()) return;

            Runtime rt = Runtime.getRuntime();
            long usedMb = (rt.totalMemory() - rt.freeMemory()) / (1024L * 1024L);
            long maxMb = rt.maxMemory() / (1024L * 1024L);
            String label = "BloodMC  " + client.getCurrentFps() + " FPS  |  " + usedMb + "/" + maxMb + " MB";

            int x = 8;
            int y = 8;
            int w = client.textRenderer.getWidth(label) + 10;
            context.fill(x - 2, y - 2, x + w, y + 12, 0x990C0C10);
            context.fill(x - 2, y - 2, x, y + 12, CRIMSON_COLOR);
            context.drawTextWithShadow(client.textRenderer, label, x + 3, y + 1, TEXT_COLOR);
        });
    }

    private void updateUnfocusedFpsLimit(MinecraftClient client) {
        boolean focused = client.isWindowFocused();
        if (focused == wasFocused) return;
        wasFocused = focused;

        if (!focused) {
            savedMaxFps = client.options.getMaxFps().getValue();
            if (savedMaxFps > UNFOCUSED_FPS_LIMIT) {
                client.options.getMaxFps().setValue(UNFOCUSED_FPS_LIMIT);
            }
        } else if (savedMaxFps > 0) {
            client.options.getMaxFps().setValue(savedMaxFps);
            savedMaxFps = -1;
        }
    }
}
