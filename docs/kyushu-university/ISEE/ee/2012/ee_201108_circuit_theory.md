---
sidebar_label: "2011年8月実施 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2011年8月実施 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1の回路で，電源電圧 $e(t)=12\sin 2t\ \mathrm V$，電流 $i_1(t)=4\sin 2t\ \mathrm A$，容量 $C=1/8\ \mathrm F$ である。

(1) 電流 $i_2(t)$ を求めよ。

(2) インダクタンス $L$，抵抗 $R$ の各値を求めよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2012/ee_201108_circuit_theory_q1.png)

### 問2

図2の回路において，2端子対網 $N$ のインピーダンス行列は $Z=\begin{bmatrix}z_{11}&z_{12}\\z_{21}&z_{22}\end{bmatrix}$ で与えられる。

(1) 端子 $2,2'$ 間の開放電圧 $V_2$ を求めよ。

(2) 電圧源 $E$ を短絡除去して端子対 $2$-$2'$ から左側を見たときのインピーダンス $Z_{\rm out}$ を求めよ。

(3) $R_0=1\ \Omega,\ z_{11}=3\ \Omega,\ z_{12}=z_{21}=-j\ \Omega,\ z_{22}=2\ \Omega$ とし，端子 $2,2'$ 間に $2\ \Omega$ の抵抗を接続するとき，$V_2/E$ を求めよ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2012/ee_201108_circuit_theory_q2.png)

### 問3

図3の回路について，以下の問いに答えよ。ただし，電源の角周波数を $\omega$ とする。

(1) 端子対 $1$-$1'$ 間が等価となるように，電圧源 $V$ と内部インピーダンス $Z$ の値を求めよ。

(2) 端子対 $1$-$1'$ 間に抵抗負荷 $R$ を接続するとき，$R$ に流れる電流 $I$ を求めよ。

(3) 抵抗負荷 $R$ で消費される電力が最大となる $R$ の値を求めよ。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2012/ee_201108_circuit_theory_q3.png)

### 問4

図4の回路において，$t=0$ でスイッチ S を開く。また，スイッチ S を開く直前に回路は定常状態にあるとする。このとき，次の問いに答えよ。

(1) スイッチ S を開いた直後の電荷 $q(+0)$ と電流 $i(+0)$ を求めよ。

(2) $t>0$ における電荷 $q(t)$ と電流 $i(t)$ を求めよ。

![図4 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2012/ee_201108_circuit_theory_q4.png)

### 题目描述

#### 第1题

图1中，电源电压 $e(t)=12\sin 2t\ \mathrm V$，电流 $i_1(t)=4\sin 2t\ \mathrm A$，电容 $C=1/8\ \mathrm F$。

(1) 求电流 $i_2(t)$。

(2) 求电感 $L$ 与电阻 $R$。

#### 第2题

图2中二端口网络 $N$ 的阻抗矩阵为 $Z=\begin{bmatrix}z_{11}&z_{12}\\z_{21}&z_{22}\end{bmatrix}$。

(1) 求端子 $2,2'$ 间的开路电压 $V_2$。

(2) 短接电压源 $E$，求从端口 $2$-$2'$ 向左看的阻抗 $Z_{\rm out}$。

(3) 设 $R_0=1\,\Omega,\ z_{11}=3\,\Omega,\ z_{12}=z_{21}=-j\,\Omega,\ z_{22}=2\,\Omega$，在端子 $2,2'$ 间接入 $2\,\Omega$ 电阻，求 $V_2/E$。

#### 第3题

考虑图3的电路。电源角频率为 $\omega$。

(1) 求端口 $1$-$1'$ 的等效电压源 $V$ 和内阻抗 $Z$。

(2) 在端口 $1$-$1'$ 连接电阻负载 $R$，求流过它的电流 $I$。

(3) 求使负载消耗功率最大的 $R$。

#### 第4题

图4中，在 $t=0$ 断开开关 S。断开前电路处于稳态。

(1) 求断开后瞬间的电荷 $q(+0)$ 和电流 $i(+0)$。

(2) 求 $t>0$ 时的电荷 $q(t)$ 和电流 $i(t)$。

## **Kai**

### 問1

(1) $I_C=j\omega CE=3j$ より $I_2=4-3j$。よって $i_2(t)=4\sin2t-3\cos2t\ [\mathrm A]$。

(2) $R+2jL=12/(4-3j)=(48+36j)/25$ だから $L=18/25\ \mathrm H,\ R=48/25\ \Omega$。

### 問2

(1) $I_2=0$ なので $E=(R_0+z_{11})I_1$。よって $V_{2,\rm oc}=z_{21}E/(R_0+z_{11})$。

(2) $V_1=-R_0I_1$ より $I_1=-z_{12}I_2/(R_0+z_{11})$。代入すると

$$
Z_{\rm out}=\frac{V_2}{I_2}=z_{22}-\frac{z_{12}z_{21}}{R_0+z_{11}}.
$$

(3) $Z_{\rm out}=9/4\ \Omega$。分圧より $V_2/E=[2/(2+9/4)](-j/4)=-2j/17$。

### 問3

(1) $Z_L=j\omega L,\ Z_C=1/(j\omega C)$ とおく。電源を除くと

$$
Z=\frac{Z_L(r+Z_C)}{r+Z_C+Z_L}.
$$

短絡電流は $(E+Jr)/(r+Z_C)$ だから $V=Z_L(E+Jr)/(r+Z_C+Z_L)$。重ね合わせで $E$ と $Jr$ の寄与を足してもよい。

(2) $I=V/(Z+R)$ より

$$
I=\frac{Z_L(E+Jr)}{R(r+Z_C+Z_L)+Z_L(r+Z_C)}.
$$

(3) 電力は $1/(R+2\operatorname{Re}Z+|Z|^2/R)$ に比例する。したがって

$$
R=|Z|=\omega L\sqrt{\frac{r^2+1/(\omega C)^2}{r^2+(\omega L-1/(\omega C))^2}}.
$$

### 問4

(1) 定常時は容量を開放，コイルを短絡とみなせる。連続性から $q(+0)=2\ \mathrm C,\ i(+0)=1\ \mathrm A$。

(2) $q'=-i$ であり

$$
I(s)=\frac{2/s+3}{3+3s+1/s}=\frac{s+2/3}{(s+1/2)^2+1/12}.
$$

$\beta=1/(2\sqrt3)$ とおいて逆変換し，$Q(s)=(2-I(s))/s$ を使うと

$$
\begin{aligned}q(t)&=2e^{-t/2}\cos(\beta t),\\i(t)&=e^{-t/2}\left(\cos(\beta t)+\frac1{\sqrt3}\sin(\beta t)\right).\end{aligned}
$$

## **Reference**

- 九州大学大学院 システム情報科学府 2012年度入試 電気回路（問題用紙）
