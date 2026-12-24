---
sidebar_label: "2022年度入試 回路理論 問題1"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2022年度入試 回路理論 問題1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 1

図 1 の回路に $v(t)=100\sqrt2\sin(\omega t)\,[\mathrm V]$ の電圧を加えた。ただし，$\omega$ は角周波数 (angular frequency) とする。以下の問いに答えよ。

(1) この回路のアドミタンス (admittance) $Y$ を $R_1,R_2,L,C,\omega$ で表せ。

(2) $R_1=20\,\Omega,\ R_2=10\,\Omega,\ L=20\,\mathrm{mH},\ C=100\,\mu\mathrm F,\ \omega=1000\,\mathrm{rad/s}$ の時，この回路のインピーダンス (impedance) $Z$ の値を求めよ。

(3) (2) の回路での電流 $i_1(t),i_2(t),i(t)$ のフェーザ電流 (phasor current) $I_1,I_2,I$ をそれぞれ求めよ。さらに，電源のフェーザ電圧 (phasor voltage) の単位ベクトル (unit vector) $V_{\rm unit}$ と $I_1,I_2,I$ を複素平面 (complex plane) 上に図示せよ。

(4) (2) の回路での有効電力 (active power)，無効電力 (reactive power)，皮相電力 (apparent power)，および，力率 (power factor) を求めよ。

![図1](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2022/eb_2022_circuit_1_1.png)

### 2

図 2 の回路について以下の問いに答えよ。

(1) 電流 $I$ の大きさが最大 (maximum) となる $C$ の値とそのときの電流の大きさを求めよ。

(2) この回路の有効電力の最大値 (maximum value) を求めよ。

![図2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2022/eb_2022_circuit_1_2.png)

### 3

図 3 の回路に共振角周波数 $\omega_0$ の正弦波交流電圧 $v(t)=6\sqrt2\sin(\omega_0t)\,[\mathrm V]$ を印加した。

(1) 共振角周波数 $\omega_0$ (resonance angular frequency) と共振の鋭さ $Q$ (quality factor) の値を求めよ。

(2) 回路を流れる電流の瞬時値 (instantaneous value) を求めよ。

(3) 抵抗 (resistor)，インダクタ (inductor) ならびにコンデンサ (capacitor) の各素子の両端電圧 (both end voltage) の瞬時値を求めよ。

![図3](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2022/eb_2022_circuit_1_3.png)

### 题目描述

#### 1

图 1 的电源电压为 $v(t)=100\sqrt2\sin(\omega t)\,[\mathrm V]$，$\omega$ 为角频率。

(1) 用 $R_1,R_2,L,C,\omega$ 表示导纳 $Y$。

(2) 当 $R_1=20\,\Omega,\ R_2=10\,\Omega,\ L=20\,\mathrm{mH},\ C=100\,\mu\mathrm F,\ \omega=1000\,\mathrm{rad/s}$ 时求阻抗 $Z$。

(3) 求 (2) 中 $i_1(t),i_2(t),i(t)$ 对应的电流相量 $I_1,I_2,I$。将电源电压相量的单位矢量 $V_{\rm unit}$ 和 $I_1,I_2,I$ 画在复平面上。

(4) 求 (2) 电路的有功功率、无功功率、视在功率和功率因数。

#### 2

对图 2 回答以下问题。

(1) 求使电流 $I$ 的模最大的 $C$ 和此时的电流大小。

(2) 求电路有功功率的最大值。

#### 3

对图 3 电路施加谐振角频率为 $\omega_0$ 的正弦交流电压 $v(t)=6\sqrt2\sin(\omega_0t)\,[\mathrm V]$。

(1) 求谐振角频率 $\omega_0$ 和品质因数 $Q$。

(2) 求电路中电流的瞬时值。

(3) 求电阻、电感和电容各自两端电压的瞬时值。

## **Kai**

### 1

(1) 二つの枝が並列だから $Y=1/(R_1+1/(j\omega C))+1/(R_2+j\omega L)$。

(2) $Y=1/(20-10j)+1/(10+20j)=0.06-0.02j\,\mathrm S$。よって $Z=1/Y=15+5j\,\Omega$。

(3) 電源電圧を基準にして実効値で表す。図の右が $I_1$、中央が $I_2$ である。

$$
I_1=\frac{100}{20-10j}=4+2j,\quad I_2=\frac{100}{10+20j}=2-4j,\quad I=I_1+I_2=6-2j\quad[\mathrm A].
$$

![フェーザ図](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2022/eb_2022_circuit_1_4.svg)

(4) $VI^*=600+200j$ だから有効電力 $600\,\mathrm W$、無効電力 $200\,\mathrm{var}$、皮相電力 $200\sqrt{10}\,\mathrm{VA}$、力率 $3/\sqrt{10}$（遅れ）。

### 2

(1) $D=R^2+\omega^2L^2$ とおくと

$$
Z=\frac{j\omega LR}{R+j\omega L}+\frac1{j\omega C}=\frac{R\omega^2L^2}{D}+j\left(\frac{\omega LR^2}D-\frac1{\omega C}\right).
$$

実部は一定なので虚部を $0$ にすればよい。よって

$$
C=\frac{D}{\omega^2LR^2},\qquad |I|_{\max}=\frac{|V|D}{R\omega^2L^2}.
$$

(2) $V$ を実効値とすると $P=|I|^2\operatorname{Re}Z$ より $P_{\max}=|V|^2D/(R\omega^2L^2)$。$V$ を波高値とする場合はこの半分になる。

### 3

(1) $\omega_0=1/\sqrt{LC}=10^7\,\mathrm{rad/s},\ Q=\omega_0L/R=500$。

(2) 共振時のインピーダンスは $R$ なので $i(t)=0.6\sqrt2\sin(10^7t)\,\mathrm A$。

(3) $v_R=Ri,\ v_L=L\,di/dt$ より

$$
v_R=6\sqrt2\sin(10^7t),\quad v_L=3000\sqrt2\cos(10^7t),\quad v_C=-3000\sqrt2\cos(10^7t)\quad[\mathrm V].
$$

コイルとコンデンサの電圧は大きさが等しく打ち消し合う。

## **Reference**

- [早稲田大学 入試問題（PDF 4 ページ）](https://www.waseda.jp/inst/admission/assets/uploads/2021/08/53_M_denki_2021_September2022_April_ippan_senmon.pdf#page=4)
