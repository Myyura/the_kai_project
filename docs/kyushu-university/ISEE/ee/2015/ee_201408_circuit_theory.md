---
sidebar_label: "2014年8月実施 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Kirchhoff-Laws
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2014年8月実施 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1の回路について，以下の問いに答えよ。ただし，$|V_1|=|V_2|=|V_3|$ であり，各素子値の単位は $\Omega$ である。

(1) $V_1,V_2,V_3,I_L,I_C,I_R$ の関係を表すフェーザ図を描け。

(2) $I_L$ と $I_R$ との位相差 $\arg(I_L/I_R)$ を求めよ。

(3) $X_1$ の値が3であるとき，$X_2$ および抵抗 $R$ の値を求めよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2015/ee_201408_circuit_theory_q1.png)

### 問2

図2(a)の回路において，$Z=R+jX\ \Omega$ とする。以下の問いに答えよ。

(1) 図2(a)の端子対 $1$-$1'$ の左側の2端子回路が図2(b)と等価であるとする。$V_0$ と $Z_0$ を求めよ。

(2) 図2(a)の負荷が $Z=1+j\ \Omega$ である時，電圧 $V$，電流 $I$，負荷 $Z$ における複素電力 $P_c$，消費電力 $P$ を求めよ。

(3) 図2(a)の負荷 $Z=R+jX\ \Omega$ において $R$ も $X$ も可変である時，$Z$ での消費電力 $P$ が最大となる $Z$ を求め，その時の $P$ の値を求めよ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2015/ee_201408_circuit_theory_q2.png)

### 問3

図3の回路について，以下の問いに答えよ。ただし，電源 $E_1$ と $E_2$ の角周波数を $\omega$ とする。

(1) 閉路電流 $I_1,I_2,I_3$ に対する閉路方程式を求めよ。

(2) $E_1=12\ \mathrm V,\ E_2=6\ \mathrm V,\ R_1=1\ \Omega,\ R_2=2\ \Omega,\ \omega L=2\ \Omega,\ (\omega C)^{-1}=2\ \Omega$ のとき，閉路電流 $I_1,I_2,I_3$ を求めよ。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2015/ee_201408_circuit_theory_q3.png)

### 問4

図4の回路について，以下の問いに答えよ。ただし，$e_1(t)=\sin t\ \mathrm V,\ E_2=0.5\ \mathrm V,\ R=1\ \Omega,\ C=1\ \mathrm F$ とする。

(1) スイッチが $S_1$ に接続されたまま回路が定常状態に達しているとき，電流 $i(t)$ と電荷 $q(t)$ を求めよ。

(2) スイッチが $S_1$ に接続されたまま回路が定常状態に達し，その後，時刻 $t=0$ においてスイッチを $S_1$ から $S_2$ に切り替えた。このとき，時刻 $t>0$ における電流 $i(t)$ を求めよ。

![図4 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2015/ee_201408_circuit_theory_q4.png)

### 题目描述

#### 第1题

考虑图1的电路。已知 $|V_1|=|V_2|=|V_3|$，元件标值的单位为 $\Omega$。

(1) 画出表示 $V_1,V_2,V_3,I_L,I_C,I_R$ 关系的相量图。

(2) 求 $I_L$ 和 $I_R$ 的相位差 $\arg(I_L/I_R)$。

(3) 若 $X_1=3$，求 $X_2$ 和电阻 $R$。

#### 第2题

图2(a)中设 $Z=R+jX\ \Omega$。

(1) 将图2(a)端口 $1$-$1'$ 左侧的二端电路等效为图2(b)，求 $V_0,Z_0$。

(2) 若负载 $Z=1+j\ \Omega$，求电压 $V$、电流 $I$、负载的复功率 $P_c$ 和消耗功率 $P$。

(3) 若 $Z=R+jX\ \Omega$ 中的 $R,X$ 均可变，求使负载消耗功率 $P$ 最大的 $Z$ 及此时的 $P$。

#### 第3题

考虑图3的电路。两电源 $E_1,E_2$ 的角频率为 $\omega$。

(1) 列出网孔电流 $I_1,I_2,I_3$ 满足的网孔方程。

(2) 当 $E_1=12\,\mathrm V,\ E_2=6\,\mathrm V,\ R_1=1\,\Omega,\ R_2=2\,\Omega,\ \omega L=2\,\Omega,\ (\omega C)^{-1}=2\,\Omega$ 时，求 $I_1,I_2,I_3$。

#### 第4题

考虑图4的电路。设 $e_1(t)=\sin t\ \mathrm V,\ E_2=0.5\,\mathrm V,\ R=1\,\Omega,\ C=1\,\mathrm F$。

(1) 开关接在 $S_1$，电路已达稳态，求电流 $i(t)$ 和电荷 $q(t)$。

(2) 开关接在 $S_1$ 直至达到稳态，然后在 $t=0$ 从 $S_1$ 切换至 $S_2$，求 $t>0$ 时的电流 $i(t)$。

## **Kai**

### 問1

(1) $V_1=V_2+V_3$ で大きさがすべて等しいから，三つの電圧で正三角形ができる。$I_L=I_R+I_C$ は $V_3$ より進み，$V_2$ より $90^\circ$ 遅れる。$V_1$ を基準にすると，$V_2,V_3$ の偏角は $60^\circ,-60^\circ$，$I_L,I_C,I_R$ の偏角はそれぞれ $-30^\circ,30^\circ,-60^\circ$。

![電圧と電流のフェーザ図](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2015/ee_201408_circuit_theory_a1.png)

(2) $\arg(I_L/I_R)=-30^\circ-(-60^\circ)=30^\circ=\pi/6$。

(3) $I_L/V_3=V_2/(3jV_3)$ から

$$
\frac1R+\frac j{X_2}=\frac13e^{j\pi/6}=\frac{\sqrt3}6+\frac j6.
$$

よって $X_2=6\ \Omega,\ R=2\sqrt3\ \Omega$。

### 問2

(1) 開放時には $-2j$ に電流が流れないので

$$
V_0=20\frac4{4+4j}=10(1-j)\ \mathrm V,\quad Z_0=-2j+\frac{16j}{4+4j}=2\ \Omega.
$$

(2) $I=V_0/(3+j)=2-4j\ [\mathrm A]$，$V=(1+j)I=6-2j\ [\mathrm V]$。フェーザを最大値で表すと

$$
P_c=\tfrac12 VI^*=10+10j\ [\mathrm{VA}],\qquad P=10\ \mathrm W.
$$

(3) 共役整合より $Z=Z_0^*=2\ \Omega$。よって $P_{\max}=|V_0|^2/(8Z_0)=12.5\ \mathrm W$。図の $20\ \mathrm V$ を実効値とする場合は (2)，(3) の電力をそれぞれ2倍する。

### 問3

(1) $r=R_1+R_2,\ z=1/(j\omega C)$ とおくと

$$
\begin{aligned}0&=(r+j\omega L)I_1-R_1I_2-R_2I_3,\\E_1&=-R_1I_1+(r+z)I_2-zI_3,\\-E_2&=-R_2I_1-zI_2+(r+z)I_3.\end{aligned}
$$

(2) 第2式と第3式を足して3で割ると $-I_1+I_2+I_3=2$。これで $I_1$ を消すと

$$
\begin{aligned}(2+2j)I_2+(1+2j)I_3&=6+4j,\\(-2+2j)I_2+(1-2j)I_3&=-10.\end{aligned}
$$

よって $I_1=-j,\ I_2=2+j,\ I_3=-2j\ [\mathrm A]$。

### 問4

(1) $I=1/(1-j)$，$Q=I/j$ より

$$
i(t)=\tfrac12(\sin t+\cos t),\qquad q(t)=\tfrac12(\sin t-\cos t).
$$

(2) $q(0)=-1/2$ なので

$$
I(s)=\frac{1/(2s)+1/(s^2+1)+1/(2s)}{1+1/s}=\frac1{2(s+1)}+\frac{s+1}{2(s^2+1)}.
$$

したがって $i(t)=(e^{-t}+\sin t+\cos t)/2\ [\mathrm A]$。

## **Reference**

- 九州大学大学院 システム情報科学府 2015年度入試 電気回路（問題用紙）
