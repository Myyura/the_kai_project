---
sidebar_label: "2024年9月実施 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
---

# 九州大学 システム情報科学府 電気電子工学専攻 2024年9月実施 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1の回路において，端子 bc 間に $R_2$ と $n$ 本のインダクタが並列に接続されている。以下の問いに答えよ。ただし，$R_1=\frac{\sqrt3}{2}\,[\Omega]$，$R_2=\frac1{\sqrt3}\,[\Omega]$，$Y_{Lk}=-j\,[\mathrm S]\ (k=1,2,\ldots,n)$，$Y_L=-2j\,[\mathrm S]$ である。

(1) $n=2$ のとき，端子 bc 間のアドミタンス $Y_{\rm bc}$ を求めよ。

(2) $n=1$ のとき，$V_{\rm ab},V_{\rm bc},I,I_{R2},I_{L1}$ の関係を表すフェーザ図を描き，位相差 $\arg(V_{\rm bc}/V_{\rm ab})$ を求めよ。

(3) 位相差 $\arg(V_{\rm bc}/V_{\rm ab})=\pi/3$ のときの $n$ を求めよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2025/ee_202409_circuit_theory_q1.png)

### 問2

図2の回路において，電源電圧 $e(t)=5\sin 2t\ [\mathrm V]$ を印加して回路が定常状態に達した後，時刻 $t\ge0$ で $e(t)=0\ [\mathrm V]$ とした。電流 $i(t)$ と電荷量 $q(t)$ について以下の問いに答えよ。

(1) $i(0),q(0)$ を求めよ。

(2) 時刻 $t>0$ における $i(t)$ を求めよ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2025/ee_202409_circuit_theory_q2.png)

### 問3

図3(a)の様に，中央に縦続行列 $K=\begin{bmatrix}x&j\\-j&1\end{bmatrix}$ で定義される2端子対網 (K) を持つ回路を考える。(K) の外に接続された素子に示された値はそれぞれインピーダンスを表す。以下の問いに答えよ。

(1) $V_2,I_2$ を，$V_1,I_1$ および $x$ を用いた式で表せ。

(2) 2端子対網 (K) が，線形素子のみで構成されているとき，$x$ を求めよ。

(3) この回路の $1$-$1'$ 端子間に，図3(a)のように交流電圧源 $E$ が繋がれている。$2$-$2'$ 端子側より，左側を見た部分は図3(b)で示す様な等価回路と見なすことができるとして，$V_O$ および $Z_{\rm out}$ を求めよ。ただし，(2)の条件は成立しているものとする。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2025/ee_202409_circuit_theory_q3.png)

### 题目描述

#### 第1题

图1中，端子 bc 间并联了 $R_2$ 和 $n$ 个电感。已知 $R_1=\sqrt3/2\,\Omega$，$R_2=1/\sqrt3\,\Omega$，$Y_{Lk}=-j\,\mathrm S\ (k=1,\ldots,n)$，$Y_L=-2j\,\mathrm S$。

(1) 当 $n=2$ 时，求端子 bc 间的导纳 $Y_{\rm bc}$。

(2) 当 $n=1$ 时，画出表示 $V_{\rm ab},V_{\rm bc},I,I_{R2},I_{L1}$ 关系的相量图，求相位差 $\arg(V_{\rm bc}/V_{\rm ab})$。

(3) 若上述相位差为 $\pi/3$，求 $n$。

#### 第2题

图2的电路加上电源电压 $e(t)=5\sin 2t\ [\mathrm V]$，达到稳态后，在 $t\ge0$ 时令 $e(t)=0\ [\mathrm V]$。关于电流 $i(t)$ 和电荷量 $q(t)$，回答下列问题。

(1) 求 $i(0),q(0)$。

(2) 求 $t>0$ 时的 $i(t)$。

#### 第3题

考虑图3(a)中间含二端口网络 (K) 的电路。其级联矩阵为 $K=\begin{bmatrix}x&j\\-j&1\end{bmatrix}$，网络外元件的标值为各自的阻抗。

(1) 用 $V_1,I_1,x$ 表示 $V_2,I_2$。

(2) 若网络 (K) 仅由线性元件构成，求 $x$。

(3) 如图3(a)，在 $1$-$1'$ 端接入交流电压源 $E$。从 $2$-$2'$ 端向左看，电路可等效为图3(b)。设(2)的条件成立，求 $V_O$ 和 $Z_{\rm out}$。

## **Kai**

### 問1

(1) 並列なので $Y_{\rm bc}=1/R_2-2j=\sqrt3-2j\ \mathrm S$。

(2) $E$ を位相の基準とする。合成インピーダンスから

$$
I=\frac E{R_1+1/(\sqrt3-j)+j/2}=\frac E3(\sqrt3-j).
$$

したがって

$$
\begin{aligned}V_{\rm ab}&=R_1I=\frac E6(3-j\sqrt3),&V_{\rm bc}&=\frac E3,\\I_{R2}&=\frac E{\sqrt3},&I_{L1}&=-\frac{jE}3.\end{aligned}
$$

$V_{\rm ab}$ は $I$ と同相で，$V_{\rm bc}$ より $\pi/6$ 遅れる。求める位相差は $\pi/6$。

![電圧と電流のフェーザ図](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2025/ee_202409_circuit_theory_a1.png)

(3) $V_{\rm bc}/V_{\rm ab}=1/[R_1(\sqrt3-jn)]$ より，$\tan^{-1}(n/\sqrt3)=\pi/3$。よって $n=3$。

### 問2

(1) 正弦波を基準にすると，切替え前の電流と電荷のフェーザは

$$
I=\frac5{1+j-j/4}=\frac{20}{4+3j},\qquad Q=\frac{I}{2j}.
$$

電流も電荷も連続なので，虚部を取って $i(0)=-12/5\ \mathrm A$，$q(0)=-8/5\ \mathrm C$。

(2) 初期値を入れてラプラス変換すると

$$
\begin{aligned}I(s)&=\frac{Li(0)-q(0)/(sC)}{R+sL+1/(sC)}\\&=-\frac{12}{5(s+1)}+\frac4{(s+1)^2}.\end{aligned}
$$

よって $i(t)=(4t-12/5)e^{-t}\ [\mathrm A]$。

### 問3

(1) $I_2$ の向きに注意すると，回路全体の縦続行列は

$$
\begin{bmatrix}1&2j\\0&1\end{bmatrix}K\begin{bmatrix}1&0\\2j&1\end{bmatrix}=\begin{bmatrix}x-4&3j\\j&1\end{bmatrix}.
$$

この行列は $(V_2,-I_2)^{\mathsf T}$ を $(V_1,I_1)^{\mathsf T}$ に移す。逆行列を取れば

$$
V_2=\frac{V_1-3jI_1}{x-1},\qquad I_2=\frac{jV_1+(4-x)I_1}{x-1}.
$$

$x=1$ では逆行列がなく，入力だけでは出力は決まらない。

(2) 通常の抵抗，コイル，コンデンサのような相反素子を想定すると $\det K=x-1=1$ より $x=2$。非相反の線形素子も許すなら，線形性だけでは $x$ は決まらない。

(3) $x=2,\ V_1=E$ とする。開放時は $I_2=jE+2I_1=0$ から $V_O=E-3jI_1=-E/2$。短絡時は $I_1=E/(3j)$ で，外に流れる電流は $I_{\rm sc}=-I_2=-jE/3$。よって

$$
Z_{\rm out}=\frac{V_O}{I_{\rm sc}}=-\frac32j.
$$

別解として，インピーダンス行列 $\begin{bmatrix}2j&-j\\-j&-j\end{bmatrix}$ から $I_1$ を消去しても $V_2=-E/2-(3j/2)I_2$ となる。

## **Reference**

- [九州大学大学院システム情報科学府 令和7年度 電気電子工学専攻 入学試験問題](https://www.isee.kyushu-u.ac.jp/wp/wp-content/uploads/R07ee.pdf)
