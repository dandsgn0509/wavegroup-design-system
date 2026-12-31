import { theme as antdTheme, type ThemeConfig } from 'antd';
import { colors, scale } from '../tokens/tokens';

export type WgMode = 'light' | 'dark';

/** Đổi token WG thành theme Ant Design, để cả component antd chưa bọc cũng ra đúng màu WG. */
export function createWgTheme(mode: WgMode): ThemeConfig {
  const c = colors[mode];
  return {
    algorithm: mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: 13,
      lineHeight: 20 / 13,
      controlHeight: scale.Sizing.Medium,
      controlHeightSM: scale.Sizing.Small,
      controlHeightLG: scale.Sizing.Large,
      borderRadius: scale.Radius.Large,
      borderRadiusSM: scale.Radius.Medium,
      borderRadiusLG: scale.Radius.Large,

      colorPrimary: c['Surface/Primary/Bold/Default'],
      colorPrimaryHover: c['Surface/Primary/Bold/Hover'],
      colorPrimaryActive: c['Surface/Primary/Bold/Active'],
      colorPrimaryBg: c['Surface/Primary/Subtle/Default'],
      colorPrimaryBgHover: c['Surface/Primary/Subtle/Hover'],
      colorPrimaryBorder: c['Surface/Primary/Subtle/Active'],
      colorError: c['Surface/Danger/Bold/Default'],
      colorErrorHover: c['Surface/Danger/Bold/Hover'],
      colorErrorActive: c['Surface/Danger/Bold/Active'],
      colorErrorBg: c['Surface/Danger/Subtle/Default'],
      colorErrorBorderHover: c['Border/Danger/Default'],
      colorWarning: c['Surface/Warning/Bold/Default'],
      colorSuccess: c['Surface/Success/Bold/Default'],
      colorInfo: c['Surface/Information/Bold/Default'],
      colorLink: c['Text/Brand/Default'],
      colorLinkHover: c['Text/Brand/Hover'],
      colorLinkActive: c['Text/Brand/Active'],

      colorText: c['Text/Neutral/Primary'],
      colorTextSecondary: c['Text/Neutral/Secondary'],
      colorTextTertiary: c['Text/Neutral/Subtle'],
      colorTextPlaceholder: c['Text/Neutral/Placeholder'],
      colorTextDisabled: c['Text/Neutral/Disabled'],
      colorBgBase: c['Surface/Base/Default'],
      colorBgContainer: c['Surface/Base/Default'],
      colorBgElevated: c['Surface/Base/Elevated'],
      colorBgLayout: c['Surface/Base/Subtle'],
      colorBgContainerDisabled: c['Surface/Base/Disabled'],
      colorBgMask: c['Overlay/Scrim'],
      colorBorder: c['Border/Base/Default'],
      colorBorderSecondary: c['Border/Base/Subtle'],
    },
    components: {
      Button: {
        fontWeight: 500,
        paddingInline: 7,
        paddingInlineSM: 7,
        paddingInlineLG: 7,
        contentFontSize: 13,
        contentFontSizeSM: 13,
        contentFontSizeLG: 13,
        borderRadius: scale.Radius.Medium,
        borderRadiusSM: scale.Radius.Small,
        borderRadiusLG: scale.Radius.Large,
        primaryShadow: 'none',
        defaultShadow: 'none',
        dangerShadow: 'none',
      },
      Input: {
        // Viền 1px của Figma nằm trong padding 8, nên padding CSS là 7
        paddingInline: 7,
        paddingBlock: 5,
        hoverBorderColor: c['Border/Brand/Hover'],
        activeBorderColor: c['Border/Brand/Default'],
        activeShadow: 'none',
        errorActiveShadow: 'none',
        warningActiveShadow: 'none',
      },
      Tag: { defaultBg: 'transparent' },
    },
  };
}
