---
sidebar_label: "2023年度入試 回路理論 問題1"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Wheatstone-Bridge
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2023年度入試 回路理論 問題1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 1

電源の角周波数 (angular frequency) を $\omega\,[\mathrm{rad/s}]$ とするとき，図 1 の回路について以下の問いに答えよ。虚数単位は $j$ として答えよ。

(1) 端子 (terminal) ab に $\omega\,[\mathrm{rad/s}]$ の電源 (power source) をつないだ場合の，端子 ab からみたインピーダンス (impedance) $Z_{ab}$ を $R,C,\omega$ で表せ。

(2) $V_{ab}=Ve^{j0}$ とするとき，$V_{cd}$ を $V,R,C,\omega$ を用いて表せ。

(3) (2) で $V_{cd}$ は $V_{ab}$ に対し位相 (phase) が $\pi/2$ 遅れ (lag) のとき，$\omega$ を $R,C$ を用いて答えよ。また，$V_{cd}$ の大きさを $V$ を用いて答えよ。

![図1](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2023/eb_2023_circuit_1_1.png)

### 2

図 2 の回路について以下の問いに答えよ。虚数単位は $j$ として答えよ。

(1) フェーザ (phaser) 電流 (current) $I_R$ を $V_S,R,L,C,\omega$ を用いて表せ。

(2) (1) で $V_R$ の大きさが $V_S$ であった。このときの $\omega$ を $R,L,C$ を用いて答えよ。

![図2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2023/eb_2023_circuit_1_2.png)

### 3

図 3 の回路について以下の問いに答えよ。ただし，電流・電圧フェーザの大きさは対応する瞬時値の実効値を表す。

(1) $I_1,I_2$ および $I_3$ のフェーザ電流を求め極座標 (polar coordinate) 表現で答えよ。

(2) 電源周波数が $50\,\mathrm{Hz}$ のとき，$I_1,I_2$ および $I_3$ の瞬時値 (instantaneous value) $i_1(t),i_2(t)$ および $i_3(t)$ を答えよ。

(3) $V$ を基準とし，電流相互の大きさ (magnitude) や位相 (phase) の概略がわかるように $I_1,I_2$ および $I_3$ のフェーザを描画せよ。

(4) 電源が供給する有効電力 (active power) $P\,[\mathrm W]$，無効電力 (reactive power) $Q\,[\mathrm{var}]$，皮相電力 (apparent power) $S\,[\mathrm{VA}]$ を求めよ。

![図3](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2023/eb_2023_circuit_1_3.png)

### 题目描述

#### 1

设电源角频率为 $\omega\,[\mathrm{rad/s}]$，虚数单位为 $j$。对图 1 回答以下问题。

(1) 将角频率为 $\omega$ 的电源接到端子 ab，用 $R,C,\omega$ 表示从 ab 看入的阻抗 $Z_{ab}$。

(2) 若 $V_{ab}=Ve^{j0}$，用 $V,R,C,\omega$ 表示 $V_{cd}$。

(3) 若 (2) 的 $V_{cd}$ 比 $V_{ab}$ 滞后 $\pi/2$，用 $R,C$ 表示 $\omega$，用 $V$ 表示 $V_{cd}$ 的大小。

#### 2

对图 2 回答以下问题，虚数单位为 $j$。

(1) 用 $V_S,R,L,C,\omega$ 表示电流相量 $I_R$。

(2) 若 (1) 中 $V_R$ 的大小为 $V_S$，用 $R,L,C$ 表示此时的 $\omega$。

#### 3

图 3 的电流和电压相量的模为相应瞬时量的有效值。

(1) 求 $I_1,I_2,I_3$，用极坐标表示。

(2) 电源频率为 $50\,\mathrm{Hz}$ 时，求三个电流的瞬时值 $i_1(t),i_2(t),i_3(t)$。

(3) 以 $V$ 为基准画出 $I_1,I_2,I_3$ 的相量，表示出相对大小和相位。

(4) 求电源供给的有功功率 $P\,[\mathrm W]$、无功功率 $Q\,[\mathrm{var}]$ 和视在功率 $S\,[\mathrm{VA}]$。

## **Kai**

### 1

(1) 同じインピーダンスの枝が 2 本並列だから $Z_{ab}=(R+1/(j\omega C))/2$。

(2) b を基準に分圧を使うと

$$
V_c=\frac{V}{1+j\omega RC},\quad V_d=\frac{j\omega RCV}{1+j\omega RC},\quad V_{cd}=V\frac{1-j\omega RC}{1+j\omega RC}.
$$

(3) 分母と分子は共役なので大きさは $V$。位相は $-2\tan^{-1}(\omega RC)=-\pi/2$ より $\omega=1/(RC)$。

### 2

(1) $V_R=RI_R$ なのでコイルには $(1+j\omega RC)I_R$ が流れる。よって

$$
I_R=\frac{V_S}{R(1-\omega^2LC)+j\omega L}.
$$

(2) $|RI_R|=V_S$ を二乗して整理する。

$$
R^2(1-\omega^2LC)^2+\omega^2L^2=R^2.
$$

$\omega>0$ として $\omega=\sqrt{2/(LC)-1/(R^2C^2)}$。成立条件は $2R^2C>L$。直流も含めれば $\omega=0$ でも等しい。

### 3

(1) $V=100\angle0$ を基準にすると

$$
I_1=\frac{100}{10\sqrt3+10j}=5\angle(-\pi/6),\quad I_2=\frac{100}{-20j}=5\angle(\pi/2).
$$

$$
I_3=I_1+I_2=\frac52(\sqrt3+j)=5\angle(\pi/6)\quad[\mathrm A].
$$

(2) 正弦波を基準にとる。$\omega=2\pi f=100\pi$ より

$$
\begin{aligned}i_1(t)&=5\sqrt2\sin(100\pi t-\pi/6),\\i_2(t)&=5\sqrt2\sin(100\pi t+\pi/2),\\i_3(t)&=5\sqrt2\sin(100\pi t+\pi/6)\quad[\mathrm A].\end{aligned}
$$

(3) 3 本の電流の長さはすべて等しい。

![フェーザ図](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2023/eb_2023_circuit_1_4.svg)

(4) 複素電力は $VI_3^*=500e^{-j\pi/6}$。したがって $P=250\sqrt3\,\mathrm W,\ Q=-250\,\mathrm{var},\ S=500\,\mathrm{VA}$。

## **Reference**

- [早稲田大学 入試問題（PDF 4 ページ）](https://www.waseda.jp/inst/admission/assets/uploads/2022/09/53_M_denki_2022_September2023_April_ippan_senmon.pdf#page=4)
