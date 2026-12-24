---
sidebar_label: "2009年8月実施 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Kirchhoff-Laws
  - Electrical-Electronic.Circuits.Superposition-Theorem
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2009年8月実施 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1の回路において交流電源の瞬時値を $e(t)=\sqrt2 E_e\sin(\omega t+\phi)$ とする。

(1) 端子対 $1$-$1'$ 間の瞬時電圧 $v(t)$ を求めよ。

(2) $v(t)$ の位相を $e(t)$ の位相より $\pi/2\ [\mathrm{rad}]$ だけ遅らすための条件を求めよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2010/ee_200908_circuit_theory_q1.png)

### 問2

図2の回路において電源角周波数 $\omega$ の値にかかわらず，インピーダンス $Z_1,Z_2$ の間に関係式 $Z_1Z_2=R$（正の実定数），$Z_1+Z_2\ne0$ が成立し，入力インピーダンス $Z_{\rm in}=r$（実定数）とする。以下の問に答えよ。

(1) $r,R$ を求めよ。

(2) $I$ を求めよ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2010/ee_200908_circuit_theory_q2.png)

### 問3

図3の回路について，以下の問いに答えよ。ただし，電源 $E$ の角周波数は $\omega$ とする。

(1) 閉路電流 $I_1,I_2,I_3$ に対する回路方程式を求めよ。

(2) $\omega CR=1/\sqrt3$ のとき，$E$ と $I_3$ の位相差 $\arg(I_3/E)$ を求めよ。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2010/ee_200908_circuit_theory_q3.png)

### 問4

図4の回路において，スイッチ S を開く前の回路は定常状態にあるとする。

(1) $t=0$ でスイッチを開いた直後の電荷 $q(+0)$，電流 $i(+0)$ を求めよ。

(2) $t>0$ における $q(t),i(t)$ を求めよ。

![図4 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2010/ee_200908_circuit_theory_q4.png)

### 题目描述

#### 第1题

图1中，交流电源的瞬时值为 $e(t)=\sqrt2 E_e\sin(\omega t+\phi)$。

(1) 求端口 $1$-$1'$ 间的瞬时电压 $v(t)$。

(2) 求使 $v(t)$ 相位比 $e(t)$ 滞后 $\pi/2\,\mathrm{rad}$ 的条件。

#### 第2题

图2中，无论电源角频率 $\omega$ 取何值，阻抗 $Z_1,Z_2$ 都满足 $Z_1Z_2=R$（正实常数）、$Z_1+Z_2\ne0$，且输入阻抗 $Z_{\rm in}=r$（实常数）。

(1) 求 $r,R$。

(2) 求 $I$。

#### 第3题

考虑图3的电路。电源 $E$ 的角频率为 $\omega$。

(1) 写出回路电流 $I_1,I_2,I_3$ 的电路方程。

(2) 当 $\omega CR=1/\sqrt3$ 时，求 $E$ 与 $I_3$ 的相位差 $\arg(I_3/E)$。

#### 第4题

图4中，断开开关 S 前电路处于稳态。

(1) 求在 $t=0$ 断开开关后瞬间的电荷 $q(+0)$ 和电流 $i(+0)$。

(2) 求 $t>0$ 时的 $q(t),i(t)$。

## **Kai**

### 問1

(1) 左右の分圧の差を取ると

$$
\frac VE=\frac{R_2}{R_2+j\omega L}-\frac12=\frac{R_2-j\omega L}{2(R_2+j\omega L)}.
$$

大きさは $1/2$，偏角は $-2\tan^{-1}(\omega L/R_2)$ なので

$$
v(t)=\frac{E_e}{\sqrt2}\sin\left(\omega t+\phi-2\tan^{-1}\frac{\omega L}{R_2}\right).
$$

(2) $2\tan^{-1}(\omega L/R_2)=\pi/2$ より $\omega L=R_2$。

### 問2

(1) 図の $1$ を単位抵抗とすると

$$
Z_{\rm in}=\frac{Z_1}{1+Z_1}+\frac{rZ_2}{r+Z_2}=r.
$$

$Z_1Z_2=R$ より $r(1-r)Z_1+R-r^2=0$。$Z_1$ の値によらず成立するには，$R>0$ より $r=R=1$。ただし，両方とも周波数によらない定抵抗まで許すと一意ではない。例えば $Z_1=Z_2=2$ なら $R=4$，$3r^2-2r-4=0$ の正根も条件を満たす。

(2) 電源に直列の単位抵抗も含め，全電流は $E/(1+r)$ である。分流より

$$
I=\frac E{1+r}\frac{Z_2}{r+Z_2}=\frac{EZ_2}{2(1+Z_2)}\quad(r=1).
$$

### 問3

(1) 各閉路で電圧の和を取ると

$$
\begin{aligned}E&=2RI_1-RI_2-RI_3,\\0&=-RI_1+(2R+1/(j\omega C))I_2-RI_3,\\0&=-RI_1-RI_2+5RI_3.\end{aligned}
$$

(2) 三つの $R$ を Y から $\Delta$ に変換すると，各辺は $3R$。右端には $3R$ が2本並列に入るので

$$
\frac{I_3}E=\frac{1+3j\omega CR}{9R+9j\omega CR^2}=\frac{1+j\sqrt3}{R(9+3\sqrt3j)}.
$$

よって $\arg(I_3/E)=\pi/3-\pi/6=\pi/6$。

### 問4

(1) $q(+0)=(2/5)(5-20)=-6\ \mathrm C$。切替え直後の電流はコイル電流に等しく，$i(+0)=20\ \mathrm A$。

(2) 初期値を入れると

$$
I(s)=\frac{20/s+10}{3+5/(2s)+s/2}=\frac5{s+1}+\frac{15}{s+5}.
$$

逆変換して $q'=i$ を用いると

$$
\begin{aligned}i(t)&=5e^{-t}+15e^{-5t}\ [\mathrm A],\\q(t)&=2-5e^{-t}-3e^{-5t}\ [\mathrm C].\end{aligned}
$$

## **Reference**

- 九州大学大学院 システム情報科学府 2010年度入試 電気回路（問題用紙）
