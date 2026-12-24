---
sidebar_label: "2025年度入試 回路理論 問題1"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Superposition-Theorem
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2025年度入試 回路理論 問題1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

以下の各問に答えよ。ただし、素数の根号は開かなくて良い。

### 1

以下の（ア）～（キ）を埋めよ。

図 1 の回路で、$E=10e^{j\pi/2}\,\mathrm V,\ J=10\,\mathrm A,\ L=1/(50\pi)\,\mathrm H,\ C=1/(100\pi)\,\mathrm F,\ R=1.0\,\Omega$ であり、電圧、電流フェーザ（ベクトル）の大きさは実効値を表し、電圧源、電流源（角周波数）はいずれも $\omega=100\pi\,\mathrm{rad/s}$ とする。このとき、電圧フェーザを瞬時値（時間関数）表現で表すと $e(t)=$（ア）である。

$S$ が開かれた状態で十分な時が経ったときの電圧フェーザ $V_{AB}$ は（イ）である。

つぎに $S$ を閉じた状態で十分な時間が経ったときの電流フェーザ $I_S$ を求める。電流源を開放除去したときの $I_S$ を $I_{S1}$ とすると、$I_{S1}$ は（ウ）である。また、電圧源を短絡除去したときの $I_S$ を $I_{S2}$ とすると、$I_{S2}$ は（エ）である。したがって、2 つの電源が接続されているとき $I_S$ は（オ）である。

$S$ を閉じた状態で、AB 間に抵抗 $R_L=1.0\,\Omega$ を接続したときの $I_S$ を求める。このとき AB 間の開放電圧フェーザは（カ）であるから、$I_{AB}$ は（キ）と求められる。

![図1](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2025/eb_2025_circuit_1_1.png)

### 2

$v(t)=\sqrt2\sin(\omega t)+4\sin(2\omega t)$ の実効値を導出せよ。

### 3

図 2 の回路について $e(t)=\sqrt2 E\sin(\omega t)$ のとき、以下の（ク）～（ス）を埋めよ。

(1) 端子 ab からみたアドミタンス $Y(\omega)$ は（ク）である。

(2) $i_R(t),i_L(t)$、および $i_C(t)$ はそれぞれ（ケ）、（コ）、および（サ）である。

(3) $\omega=1/\sqrt{LC}$ のとき $i_{LC}(t)$ は（シ）である。

(4) $R=1.0\,\Omega,\ \omega L=0.5\,\Omega,\ 1/(\omega C)=1.0\,\Omega$ のとき、電源からみた力率 $\cos\varphi$ は（ス）である。

![図2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2025/eb_2025_circuit_1_2.png)

### 题目描述

回答下列各问。素数的根号可以保留。

#### 1

填写（ア）至（キ）。图 1 中，$E=10e^{j\pi/2}\,\mathrm V,\ J=10\,\mathrm A,\ L=1/(50\pi)\,\mathrm H,\ C=1/(100\pi)\,\mathrm F,\ R=1.0\,\Omega$。电压和电流相量的模均为有效值，两电源的角频率均为 $\omega=100\pi\,\mathrm{rad/s}$。电源电压的瞬时值 $e(t)=$（ア）。

$S$ 断开足够久后，$V_{AB}$ 为（イ）。再将 $S$ 闭合足够久，求 $I_S$。将电流源开路移除时的 $I_{S1}$ 为（ウ），将电压源短路移除时的 $I_{S2}$ 为（エ），因此两电源同时作用时 $I_S$ 为（オ）。

保持 $S$ 闭合，在 AB 间接 $R_L=1.0\,\Omega$，求此时的 $I_S$。AB 间的开路电压相量为（カ），由此可知 $I_{AB}$ 为（キ）。

#### 2

推导 $v(t)=\sqrt2\sin(\omega t)+4\sin(2\omega t)$ 的有效值。

#### 3

对图 2，设 $e(t)=\sqrt2 E\sin(\omega t)$，填写（ク）至（ス）。

(1) 从 ab 端看入的导纳 $Y(\omega)$ 为（ク）。

(2) $i_R(t),i_L(t),i_C(t)$ 分别为（ケ）、（コ）、（サ）。

(3) 当 $\omega=1/\sqrt{LC}$ 时，$i_{LC}(t)$ 为（シ）。

(4) 当 $R=1.0\,\Omega,\ \omega L=0.5\,\Omega,\ 1/(\omega C)=1.0\,\Omega$ 时，电源侧功率因数 $\cos\varphi$ 为（ス）。

## **Kai**

### 1

正弦波を基準にとる。実効値が $10\,\mathrm V$ なので（ア）は $10\sqrt2\sin(100\pi t+\pi/2)\,\mathrm V$。開放時はコンデンサに電流が流れないので（イ）は $JR=10\,\mathrm V$。

$j\omega L=2j,\ 1/(j\omega C)=-j$ だから重ね合わせにより

$$
I_{S1}=\frac{10j}{1+j}=5+5j,\qquad I_{S2}=\frac{-10}{1+j}=-5+5j.
$$

よって（ウ）$5+5j$、（エ）$-5+5j$、（オ）$10j$（単位は A）。電流源側を電圧源に変えても $(E-JR)/(1+j)=10j$ となる。

（カ）開放電圧は $E-2jI_S=20+10j\,\mathrm V$。等価インピーダンスは $2j(1-j)/(1+j)=2\,\Omega$。

（キ）$I_{AB}=(20+10j)/3\,\mathrm A$。このとき $I_S=(E-R_LI_{AB})/(2j)=(10+10j)/3\,\mathrm A$。

### 2

$T=2\pi/\omega$ とおく。基本波と第 2 高調波の積は 1 周期で積分すると $0$。したがって

$$
V_{\rm rms}^2=\frac1T\int_0^T v(t)^2dt=\frac{2+16}2=9.
$$

よって実効値は $3\,\mathrm V$。

### 3

(1)（ク）$Y=1/R+j(\omega C-1/(\omega L))$。

(2) 各枝の電圧は同じで、コイルの電流は $\pi/2$ 遅れ、コンデンサの電流は $\pi/2$ 進む。

（ケ）$i_R=(\sqrt2 E/R)\sin\omega t$。

（コ）$i_L=(\sqrt2 E/(\omega L))\sin(\omega t-\pi/2)$。

（サ）$i_C=\sqrt2 E\omega C\sin(\omega t+\pi/2)$。

(3)（シ）共振時は $i_{LC}=i_L+i_C=0$。

(4)（ス）$Y=1+j(1-2)=1-j$ より $\cos\varphi=\operatorname{Re}Y/|Y|=1/\sqrt2$。

## **Reference**

- [早稲田大学 入試問題（PDF 6 ページ）](https://www.waseda.jp/inst/admission/assets/uploads/2024/08/53_M_denki_2024_September2025_April_ippan_senmon.pdf#page=6)
