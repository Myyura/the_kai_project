---
sidebar_label: 2023年2月実施 基礎科目 問題2 電気回路
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
---
# 東北大学 工学研究科 電気・情報系 2023年2月実施 基礎科目 問題2 電気回路

## **Author**
[蛋黄猫物理 (xhs: 94162357270)](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7?xsec_token=YBaJbvO4qazzvNUB-8gkqSwFa4usRBcKTQe93j6tfxtPw=)

## **Description**
交流電源の電圧 $V$ の実効値は $100$ [V] で, 角周波数は $\omega$ [rad/s] である。電源の内部抵抗は無視する。交流電源と, 回路素子として, 抵抗が $R[\Omega]$ の抵抗器, インダクタンスが $L$[H] のコイル, 容量が $C$ [F] のコンデンサを用いた回路の設計について, 以下の問に答えよ。

(1) 交流電源, 抵抗器, コイル, コンデンサを $1$ 個ずつ用いて回路を設計することを考える。ある特定の角周波数 $\omega_0$ において, $R,L,C$ の値を調整することで, 全ての回路素子に流れる電流の実効値は $4$ A, 位相は電源電圧と同相になる。$R,L,C,\omega_0$ が満たすべき条件を説明せよ。

(2) $1$ 個の交流電源と, $3$ 個の回路素子を用いて回路を設計することを考える。電源から流れ出る電流 $I$ [A] は, 並列接続により電流 $I_1$ [A] と $I_2$ [A] に分流され, $I_1,I_2$ の実効値はそれぞれ $4$ A , $2\sqrt{2}$ [A] である。電源電圧 $V$ を基準として, 電流 $I_1,I_2$ の位相進みはそれぞれ $0$ , $\pi/4$ rad である。回路素子は, 抵抗器, コイル, コンデンサの中から必要なものを選択することとし, それぞれを複数個用いてもよい。

- (a) 電流 $I,I_1,I_2$ のフェーザ図を描け。ただし、電源電圧 $V$ をフェーザの基準とする。

- (b) この条件を満たす回路図を描け。ならびに, 用いた回路素子のインピーダンスの値を回路図に明記せよ。

### 题目描述

电源有效值为 $V=100\,\mathrm V$、角频率为 $\omega$，忽略内阻。可使用阻值 $R$、电感 $L$、电容 $C$ 的元件设计交流电路。

1. 用一个电源以及电阻、电感、电容各一个设计电路。在特定角频率 $\omega_0$ 下，通过选择 $R,L,C$，使每个元件电流有效值均为 $4\,\mathrm A$，且与电源电压同相。说明电路连接方式以及 $R,L,C,\omega_0$ 必须满足的条件。
2. 用一个电源和三个可从电阻、电感、电容中重复选取的元件设计并联网络。源电流 $I$ 分成 $I_1,I_2$，其有效值分别为 $4\,\mathrm A$、$2\sqrt2\,\mathrm A$；以电压 $V$ 为相位基准，$I_1,I_2$ 的超前相位分别为 $0$、$\pi/4$。
   1. 画出 $I,I_1,I_2$ 的相量图；
   2. 画出满足条件的电路，并在图中标明各元件阻抗值。

## **Kai**

### (1)

どの素子にも同じ電流を流すために、$R,L,C$ を直列につなぐ。電圧と同相になるには $\omega_0L=1/(\omega_0C)$、すなわち $\omega_0=1/\sqrt{LC}$ とすればよい。このとき $R=100/4=25\,\Omega$。

### (2)

(a) $V=100$ を実軸にとる。$I_1=4,\ I_2=2\sqrt2 e^{j\pi/4}=2+2j$ なので、$I=6+2j$（単位は A）。

![フェーザ図](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2023/ecei_202302_phasors.svg)

(b) $V/I_1=25\,\Omega$、$V/I_2=(25-25j)\,\Omega$。第 1 枝は抵抗のみ、第 2 枝は抵抗とコンデンサの直列とする。$C=1/(25\omega)$ である。

![並列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2023/ecei_202302_answer.svg)

### 中文解答

#### (1)
$RLC$ 串联

$$
I = \frac{V}{R + j\omega L + \frac{1}{j \omega C}} = \frac{V}{R} = 4
$$

$$
R = 25 \Omega
$$

$$
\omega_0 = \frac{1}{\sqrt{LC}}
$$

#### (2)
##### (a)

$$
I_1 = 4
$$

$$
I_2 = 2\sqrt{2} \cdot e^{j \frac{\pi}{4}} = 2\sqrt{2} \cdot \frac{\sqrt{2}}{2} \cdot (1 + j) = 2 + 2j
$$

$$
I = I_1 + I_2 = 6 + 2j
$$

##### (b)

$$
Z = \frac{V}{I} = \frac{100}{6 + 2j} = \frac{50}{3 + j} = \frac{50 \cdot (3 - j)}{10} = 15 - 5j
$$

考虑两个支路是三个阻抗构成：

$$
Z = \frac{Z_1 \cdot (Z_2 + Z_3)}{Z_1 + Z_2 + Z_3} = 15 - 5j
$$

$$
Z_1 \cdot I_1 = 4Z_1 = (Z_2 + Z_3) \cdot I_2 = (2 + 2j) \cdot (Z_2 + Z_3)
$$

$$
Z_2 + Z_3 = \frac{4}{2 + 2j}Z_1 = Z_1 \cdot \frac{4 \cdot (2 - 2j)}{8} = (1 - j)Z_1
$$

$$
Z = \frac{Z_1^2(1 - j)}{(2 - j)Z_1} = 15 - 5j
$$

$$
Z_1 = \frac{5 \cdot (3 - j) \cdot (2 - j)}{1 - j} = \frac{5}{2} \cdot (5 - 5j) \cdot (1 + j) = 25
$$

$$
Z_2 + Z_3 = (1 - j)Z_1 = 25 - 25j
$$

需要两个电阻和一个电容：第一支路为 $R_1=25\,\Omega$；第二支路为 $R_2=25\,\Omega$ 与容抗 $Z_C=-j25\,\Omega$ 串联，即 $C=1/(25\omega)$。电容使第二支路电流超前电压。

```mermaid
flowchart LR
 p["电源正端：V=100 V"] --- R1["R₁=25 Ω；I₁=4 A"] --- n["电源负端"]
 p --- R2["R₂=25 Ω；I₂=2+2j A"] --- C["Z_C=−j25 Ω"] --- n
```

相量为 $I_1=4\angle0^\circ$、$I_2=2\sqrt2\angle45^\circ$，总电流 $I=2\sqrt{10}\angle\arctan(1/3)$，单位均为 A。

![两支路电流相量相加](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2023/ecei_202302_phasors.svg)

## **Reference**

- [東北大学 入試問題（PDF 4 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/202303kiso.pdf#page=4)
