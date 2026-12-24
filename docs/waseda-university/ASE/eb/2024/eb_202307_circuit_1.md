---
sidebar_label: "2023年7月実施 回路理論 問題1"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Wheatstone-Bridge
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2023年7月実施 回路理論 問題1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 1

角周波数 (angular frequency) $\omega\,[\mathrm{rad/s}]$ の電源 (voltage source)，抵抗 (resistance) $R_1,R_2\,[\Omega]$，インダクタ (inductor) $L\,[\mathrm H]$，可変コンデンサ (capacitor) $C\,[\mathrm F]$ で構成される図 1 の回路 (circuit) を考える。虚数単位 (imaginary unit) は $j$ とするとき，以下の問いに答えよ。

(1) この回路のインピーダンス (impedance) $Z$ を $R_1,R_2,L,C,\omega$ で表せ。

(2) フェーザ電圧 (phasor voltage) $V$ とフェーザ電流 (phasor current) $I$ が同相 (in-phase) になるコンデンサ $C$ を $R_1,R_2,L,\omega$ で表せ。

(3) (2) の条件を満たす $C$ の下で $R_1=20\,\Omega,\ R_2=10\,\Omega,\ L=100\,\mathrm{mH},\ \omega=100\,\mathrm{rad/s}$ のとき，フェーザ電圧 $V$ とフェーザ電流 $I,I_1,I_2$ の関係性を複素平面上 (complex plane) に図示せよ。

![図1](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2024/eb_202307_circuit_1_1.png)

### 2

図 2 の回路に $v(t)=100\sqrt2\sin(\omega t)\,[\mathrm V]$ の電圧を加えた。ただし，$\omega\,[\mathrm{rad/s}]$ は角周波数である。虚数単位は $j$，円周率は $\pi$ とする。以下の問いに答えよ。

(1) この回路のインピーダンス (impedance) $Z$ とアドミタンス (admittance) $Y$ を $R,L,C,\omega$ でそれぞれ表せ。

(2) $R=20\,\Omega,\ L=(200/\pi)\,\mathrm{mH},\ C=(1/\pi)\,\mathrm{mF},\ \omega=100\pi\,\mathrm{rad/s}$ のとき，$Z$ と $Y$ の値をそれぞれ求めよ。

(3) 定常状態 (steady state) における (2) の回路での電流の瞬時値 (instantaneous value) $i(t)\,[\mathrm A]$ を求めよ。

(4) (2) の回路での電源が供給する皮相電力 (apparent power) $P_c$，有効電力 (active power) $P_a$，無効電力 (reactive power) $P_r$，および力率 (power factor) の値をそれぞれ求めよ。

![図2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2024/eb_202307_circuit_1_2.png)

### 3

図 3 の回路において，抵抗 $R_5$ を流れる電流 (current) $I_5$ を求めよ。

![図3](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2024/eb_202307_circuit_1_3.png)

### 题目描述

#### 1

图 1 的电路由角频率为 $\omega\,[\mathrm{rad/s}]$ 的电压源、电阻 $R_1,R_2\,[\Omega]$、电感 $L\,[\mathrm H]$ 和可变电容 $C\,[\mathrm F]$ 组成，虚数单位为 $j$。

(1) 用 $R_1,R_2,L,C,\omega$ 表示电路阻抗 $Z$。

(2) 用 $R_1,R_2,L,\omega$ 表示使电压相量 $V$ 与电流相量 $I$ 同相的电容 $C$。

(3) 取满足 (2) 的 $C$，令 $R_1=20\,\Omega,\ R_2=10\,\Omega,\ L=100\,\mathrm{mH},\ \omega=100\,\mathrm{rad/s}$。在复平面上画出 $V$ 与 $I,I_1,I_2$ 的关系。

#### 2

在图 2 电路上施加电压 $v(t)=100\sqrt2\sin(\omega t)\,[\mathrm V]$。$\omega$ 为角频率，单位为 $\mathrm{rad/s}$。虚数单位为 $j$，圆周率为 $\pi$。

(1) 用 $R,L,C,\omega$ 分别表示阻抗 $Z$ 和导纳 $Y$。

(2) 取 $R=20\,\Omega,\ L=(200/\pi)\,\mathrm{mH},\ C=(1/\pi)\,\mathrm{mF},\ \omega=100\pi\,\mathrm{rad/s}$，分别求 $Z,Y$。

(3) 求 (2) 的电路在稳态下的瞬时电流 $i(t)\,[\mathrm A]$。

(4) 分别求 (2) 的电源提供的视在功率 $P_c$、有功功率 $P_a$、无功功率 $P_r$ 和功率因数。

#### 3

求图 3 中流过 $R_5$ 的电流 $I_5$。

## **Kai**

### 1

(1) コイルと $R_2$ が並列だから

$$
Z=R_1+\frac1{j\omega C}+\frac{j\omega LR_2}{R_2+j\omega L}.
$$

(2) 同相のときは $Z$ が実数になるので

$$
\frac1{\omega C}=\frac{\omega LR_2^2}{R_2^2+\omega^2L^2},\qquad C=\frac{R_2^2+\omega^2L^2}{\omega^2LR_2^2}.
$$

(3) 数値を入れると $C=2\,\mathrm{mF},\ Z=25\,\Omega$。$I$ を基準にとれば $V=25I$ で同じ向きになる。分流より

$$
I_1=\frac{I}{1+j}=\frac{1-j}2I,\qquad I_2=\frac{jI}{1+j}=\frac{1+j}2I.
$$

どちらも大きさは $|I|/\sqrt2$ で、それぞれ $\pi/4$ 遅れ、$\pi/4$ 進みとなる。

![フェーザ図](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2024/eb_202307_circuit_1_4.svg)

### 2

(1) 並列部分のアドミタンスが $1/R+j\omega C$ なので

$$
Z=j\omega L+\frac R{1+j\omega RC},\qquad Y=\frac{1+j\omega RC}{R(1-\omega^2LC)+j\omega L}.
$$

(2) $j\omega L=20j,\ 1/(j\omega C)=-10j$ より

$$
Z=20j+\frac{-200j}{20-10j}=4+12j\,\Omega,\qquad Y=\frac{1-3j}{40}\,\mathrm S.
$$

(3) 実効値で $I=100Y=2.5-7.5j$。よって

$$
i(t)=5\sqrt5\sin(100\pi t-\tan^{-1}3)\,\mathrm A.
$$

(4) 複素電力は $VI^*=250+750j$ だから

$$
P_c=250\sqrt{10}\,\mathrm{VA},\quad P_a=250\,\mathrm W,\quad P_r=750\,\mathrm{var},\quad \cos\varphi=1/\sqrt{10}\quad\text{（遅れ）}.
$$

### 3

$R_5$ を外す。右の節点を $0$ とすれば左は $E$。上下の電位差と、電源を短絡したときの合成抵抗は

$$
V_0=E\left(\frac{R_3}{R_1+R_3}-\frac{R_4}{R_2+R_4}\right),\qquad R_0=\frac{R_1R_3}{R_1+R_3}+\frac{R_2R_4}{R_2+R_4}.
$$

したがって下向きの電流は $I_5=V_0/(R_0+R_5)$。

## **Reference**

- [早稲田大学 入試問題（PDF 6 ページ）](https://www.waseda.jp/inst/admission/assets/uploads/2023/11/53_M_denki_2023_September2024_April_ippan_senmon.pdf#page=6)
- [早稲田大学 回路理論の訂正](https://www.waseda.jp/inst/admission/assets/uploads/2023/11/53_M_denki_2023_September2024_April_ippan_senmon.pdf#page=1)
