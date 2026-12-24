---
sidebar_label: "2012年8月実施 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2012年8月実施 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1の回路で，電流 $i_1$ と電流 $i_2$ の位相差が $\pi/2\ \mathrm{rad}$，電源の角周波数 $\omega=2\ \mathrm{rad/s}$，抵抗 $R=1\ \Omega$ である。

(1) $L$ と $C$ の間の関係式を示せ。

(2) 電流 $i_1$ の実効値が電流 $i_2$ の実効値の2倍であるとき，$L,C$ の各値を求めよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2013/ee_201208_circuit_theory_q1.png)

### 問2

図2の回路について，以下の問いに答えよ。ただし，電源の角周波数を $\omega$ とする。

(1) 図2(a)の $1$-$1'$ を端子対とする1ポート回路と図2(b)の左側の1ポート回路が等価となるように，電圧源 $V$ と内部インピーダンス $Z$ を求めよ。

(2) 図2(b)の端子対 $1$-$1'$ 間に可変抵抗負荷 $R$ を接続するとき，$R$ に流れる電流 $I$ を求めよ。

(3) 問題(2)と同じ状況において，$R$ で消費される平均電力が最大となる $R$ の値を求めよ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2013/ee_201208_circuit_theory_q2.png)

### 問3

図3の2ポート回路において，インピーダンス行列 $Z$ および縦続行列 $K$ を次式で定義する。

$$
\begin{bmatrix}V_1\\V_2\end{bmatrix}=Z\begin{bmatrix}I_1\\I_2\end{bmatrix},\quad Z=\begin{bmatrix}z_{11}&z_{12}\\z_{21}&z_{22}\end{bmatrix}
$$

$$
\begin{bmatrix}V_1\\I_1\end{bmatrix}=K\begin{bmatrix}V_2\\-I_2\end{bmatrix},\quad K=\begin{bmatrix}A&B\\C&D\end{bmatrix}
$$

(1) $Z$ の定義と関係式 $A=(V_1/V_2)_{I_2=0},\ B=(V_1/(-I_2))_{V_2=0},\ C=(I_1/V_2)_{I_2=0},\ D=(I_1/(-I_2))_{V_2=0}$ を利用して，$A,B,C,D$ を $Z$ の要素 $z_{ij}$ で表せ。

(2) 2ポート回路が受動かつ相反である，すなわち，$z_{12}=z_{21}$ が成立するとする。このとき，問題(1)の結果を用いて $\det K=|K|=AD-BC$ の値を求めよ。

(3) 端子対 $2$-$2'$ に負荷インピーダンス $Z_L$ を接続するとき，$1$-$1'$ からみた入力インピーダンス $Z_{\rm in}=V_1/I_1$ を $K$ の要素を用いて表せ。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2013/ee_201208_circuit_theory_q3.png)

### 問4

図4の回路について，以下の問いに答えよ。

(1) スイッチ $S_1,S_2$ をともに開いた状態から，$t=0$ において $S_1$ を閉じる。$t>0$ における電流 $i(t)$ を求めよ。ただし，$i(0)=0$ とする。

(2) $S_1$ を閉じて $S_2$ を開いた状態から，$t=0$ において $S_1$ を開くと同時に $S_2$ を閉じる。$t>0$ における $C$ の電荷 $q(t)$ と電流 $i(t)$ を求めよ。ただし，$q(0)=0,\ R>2\sqrt{L/C}$ とする。また，$t=0$ の直前に回路は定常状態にあるとする。

![図4 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2013/ee_201208_circuit_theory_q4.png)

### 题目描述

#### 第1题

图1中，电流 $i_1$ 与 $i_2$ 的相位差为 $\pi/2\,\mathrm{rad}$，电源角频率 $\omega=2\,\mathrm{rad/s}$，电阻 $R=1\,\Omega$。

(1) 写出 $L$ 和 $C$ 的关系式。

(2) 若 $i_1$ 的有效值是 $i_2$ 的2倍，求 $L,C$。

#### 第2题

考虑图2的电路。电源角频率为 $\omega$。

(1) 求使图2(a)以 $1$-$1'$ 为端口的单口网络与图2(b)左侧单口网络等效的电压源 $V$ 和内阻抗 $Z$。

(2) 在图2(b)的端口 $1$-$1'$ 接入可变电阻负载 $R$，求流过 $R$ 的电流 $I$。

(3) 在(2)的情况下，求使 $R$ 消耗的平均功率最大的 $R$。

#### 第3题

图3的二端口电路的阻抗矩阵 $Z$ 与级联矩阵 $K$ 定义如下。

$$
\begin{bmatrix}V_1\\V_2\end{bmatrix}=Z\begin{bmatrix}I_1\\I_2\end{bmatrix},\quad Z=\begin{bmatrix}z_{11}&z_{12}\\z_{21}&z_{22}\end{bmatrix}
$$

$$
\begin{bmatrix}V_1\\I_1\end{bmatrix}=K\begin{bmatrix}V_2\\-I_2\end{bmatrix},\quad K=\begin{bmatrix}A&B\\C&D\end{bmatrix}
$$

(1) 利用 $Z$ 的定义及关系式 $A=(V_1/V_2)_{I_2=0},\ B=(V_1/(-I_2))_{V_2=0},\ C=(I_1/V_2)_{I_2=0},\ D=(I_1/(-I_2))_{V_2=0}$，用 $Z$ 的元素 $z_{ij}$ 表示 $A,B,C,D$。

(2) 设电路无源且互易，即 $z_{12}=z_{21}$，用(1)的结果求 $\det K=|K|=AD-BC$。

(3) 在端口 $2$-$2'$ 接入负载阻抗 $Z_L$，用 $K$ 的元素表示从 $1$-$1'$ 看到的输入阻抗 $Z_{\rm in}=V_1/I_1$。

#### 第4题

考虑图4的电路。

(1) 初始 $S_1,S_2$ 均断开，在 $t=0$ 闭合 $S_1$。设 $i(0)=0$，求 $t>0$ 时的电流 $i(t)$。

(2) 初始 $S_1$ 闭合、$S_2$ 断开，$t=0$ 时断开 $S_1$ 同时闭合 $S_2$。设 $q(0)=0,\ R>2\sqrt{L/C}$，且切换前电路已达稳态，求 $t>0$ 时电容 $C$ 的电荷 $q(t)$ 和电流 $i(t)$。

## **Kai**

### 問1

(1) 全電流を $I$ とおくと，分流より

$$
I_1=\frac{I}{1+j\omega RC},\qquad I_2=\frac{j\omega L}{R+j\omega L}I.
$$

$I_1/I_2$ の実部をゼロとおくと $L=R^2C$。$R=1$ より，SI 単位で $L=C$。

(2) このとき $I_1/I_2=R/(j\omega L)$。よって $1/(2L)=2$ から $L=1/4\ \mathrm H,\ C=1/4\ \mathrm F$。

### 問2

(1) 電圧源を短絡し，電流源を開放すると $L,C$ が並列になるので

$$
Z=\frac{j\omega L}{1-\omega^2LC}.
$$

開放電圧は重ね合わせから $V=E_1+JZ-E_2Z/(j\omega L)$。

(2) $I=V/(Z+R)$ より

$$
I=\frac{(1-\omega^2LC)E_1+j\omega LJ-E_2}{(1-\omega^2LC)R+j\omega L}.
$$

(3) $Z$ は純虚数なので $P\propto R/(R^2+|Z|^2)$。よって $R=|Z|=\omega L/|1-\omega^2LC|$。ただし $V\ne0$ かつ非共振の場合である。共振時は (2) の電流が $R$ によらず，ゼロでない限り有限の最大値はない。

### 問3

(1) $I_2=0$ なら $V_1=z_{11}I_1,\ V_2=z_{21}I_1$。$V_2=0$ なら $I_1=-z_{22}I_2/z_{21}$。よって $z_{21}\ne0$ のとき

$$
K=\frac1{z_{21}}\begin{bmatrix}z_{11}&z_{11}z_{22}-z_{12}z_{21}\\1&z_{22}\end{bmatrix}.
$$

(2) $AD-BC=z_{12}/z_{21}=1$。

(3) $V_2=-Z_LI_2$ を代入すると $Z_{\rm in}=(AZ_L+B)/(CZ_L+D)$。

### 問4

(1) $I(s)=E/[s(R+sL)]$ より $i(t)=E(1-e^{-Rt/L})/R$。

(2) $i(0)=E/R$，図の電荷の向きから $q'=i$。$R>2\sqrt{L/C}$ なので

$$
s_{1,2}=\frac{-R\pm\sqrt{R^2-4L/C}}{2L}
$$

は異なる負の実根。$I(s)=(E/R)s/[(s-s_1)(s-s_2)]$ を部分分数に分け，$Q(s)=I(s)/s$ と合わせて逆変換すると

$$
\begin{aligned}q(t)&=\frac ER\frac{e^{s_1t}-e^{s_2t}}{s_1-s_2},\\i(t)&=\frac ER\frac{s_1e^{s_1t}-s_2e^{s_2t}}{s_1-s_2}.\end{aligned}
$$

## **Reference**

- 九州大学大学院 システム情報科学府 2013年度入試 電気回路（問題用紙）
