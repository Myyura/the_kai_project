---
sidebar_label: "平成21年 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
---
# 東京工業大学 電気電子系 平成21年 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

抵抗 $R$ を持つコイル（インダクタンス $L$）と可変キャパシタンス $C$ を用いて，図 2.1 に示す直列回路を構成し，実効値 $V$，角周波数 $\omega$ の交流電圧を加えた。このとき，以下の問に答えよ。導出過程も示すこと。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2009/ee_2009_electrical_circuit_2_fig2_1.png" width="242" alt="図2.1 コイルと可変容量" />

1) 回路が共振するときのキャパシタンスの値 $C_0$ を求めよ。

2) 共振時に回路に流れる電流の大きさ $I_0$ を求めよ。

3) 回路に流れる電流を $I$ として，$|I/I_0|$ が $1/\sqrt2$ となるときのキャパシタンスの値を $C_1,C_2\ (C_2>C_1)$ とする。$C_1$ と $C_2$ を求めよ。ただし，$\omega L>R$ とする。

4) コイルの $Q$ をキャパシタンス値で表せ。用いてよい記号は，$C_0,C_1,C_2$ のみである。ただし，コイルの $Q$ 値は大きく，$\omega L\gg R$ としてよい。

### 题目描述

用带电阻 $R$ 的电感线圈 $L$ 和可变电容 $C$ 构成图 2.1 的串联电路，施加有效值为 $V$、角频率为 $\omega$ 的交流电压。回答下列问题，写出推导过程。

1) 求电路谐振时的电容值 $C_0$。

2) 求谐振时的电流大小 $I_0$。

3) 设流过电路的电流为 $I$。当 $|I/I_0|=1/\sqrt2$ 时电容值为 $C_1,C_2$，其中 $C_2>C_1$。求 $C_1,C_2$。设 $\omega L>R$。

4) 仅用 $C_0,C_1,C_2$ 表示线圈的品质因数 $Q$。设 $Q$ 很大，可取 $\omega L\gg R$。

## **Kai**

### 1)

インピーダンス $Z=R+j(\omega L-1/(\omega C))$ の虚部がゼロなので $C_0=1/(\omega^2L)$。

### 2)

共振時は $Z=R$ だから，実効値 $I_0=V/R$。

### 3)

$|Z|=\sqrt2R$ より $\omega L-1/(\omega C)=\pm R$。小さい方から

$$
C_1=\frac1{\omega^2L+\omega R},\qquad C_2=\frac1{\omega^2L-\omega R}.
$$

### 4)

$1/C_1-1/C_2=2\omega R$ より

$$
Q=\frac{\omega L}R=\frac{2C_1C_2}{C_0(C_2-C_1)}\simeq\frac{2C_0}{C_2-C_1}.
$$

## **Reference**

- 東京工業大学 電気回路2（問題用紙）
