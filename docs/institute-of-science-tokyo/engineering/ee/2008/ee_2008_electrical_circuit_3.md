---
sidebar_label: "平成20年 電気回路3"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
---
# 東京工業大学 電気電子系 平成20年 電気回路3

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

コイルの非理想特性について，以下の問に答えよ。

1) 実際のコイルは，巻き線の抵抗による損失を持つ。このコイルを，図 3.1(a) に示すようなインダクタンス $L$ と抵抗 $R$ を用いた直列型等価回路，もしくは，図 3.1(b) に示すようなインダクタンス $L$ とコンダクタンス $G$ を用いた並列型等価回路により表す。一方，コイルの $Q$ 値は，蓄積するエネルギーと消費するエネルギーの比であるため，コイルのインピーダンス $Z$ を用いて，下記の式 (1) で表すことができる。

$$
Q=\frac{\operatorname{Im}[Z]}{\operatorname{Re}[Z]}. \tag{1}
$$

このとき，図 3.1(a) の直列型等価回路と図 3.1(b) の並列型等価回路の $Q$ 値が，角周波数 $\omega$ を用いて，それぞれ下記の式 (2), (3) で表されることをそれぞれ示せ。

$$
Q=\frac{\omega L}R.\tag{2}
$$

$$
Q=\frac1{\omega LG}.\tag{3}
$$

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2008/ee_2008_electrical_circuit_3_fig3_1.png" width="412" alt="図3.1 直列形と並列形の等価回路" />

2) 高い周波数では，さらにコイルの巻き線間の静電容量 $C$ が無視できない。このときのコイルを図 3.2 の等価回路で表す。a-b 間の合成インピーダンス $Z_L$ を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2008/ee_2008_electrical_circuit_3_fig3_2.png" width="247" alt="図3.2 巻き線間の容量を含む回路" />

3) 図 3.2 のコイルの $Q$ 値を求めよ。式 (1) を用いてよい。

4) 図 3.3 は，図 3.2 の等価回路の $Q$ 値を示したものである。$Z_L$ のリアクタンス成分が 0 となる角周波数 $\omega_{\rm SR}$ を自己共振周波数と呼ぶ。自己共振周波数 $\omega_{\rm SR}$ が次式 (4) で表されることを示せ。

$$
\omega_{\rm SR}=\sqrt{\frac{1-CR^2/L}{LC}}.\tag{4}
$$

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2008/ee_2008_electrical_circuit_3_fig3_3.png" width="336" alt="図3.3 コイルのQ値" />

5) 図 3.3 の $Q$ 値は，角周波数 $\omega_p$ で最大値をとる。$\omega_{\rm SR}$ を用いて $\omega_p$ を表わせ。

6) $\operatorname{Im}[Z_L]/\omega$ を $\omega$ の関数として図示せよ。ここでは近似として，$L\gg CR^2$ を用いることとする。

7) 図 3.2 のコイルに対して，$\operatorname{Im}[Z_L]/\omega$ は何を表すか説明せよ。

### 题目描述

回答有关线圈非理想特性的下列问题。

1) 实际线圈有绕组电阻造成的损耗。可用图 3.1(a) 中电感 $L$ 和电阻 $R$ 的串联等效电路或图 3.1(b) 中电感 $L$ 和电导 $G$ 的并联等效电路表示。线圈的品质因数 $Q$ 是储能与耗能之比，可以用阻抗 $Z$ 按式 (1) 表示。

$$
Q=\frac{\operatorname{Im}[Z]}{\operatorname{Re}[Z]}. \tag{1}
$$

证明图 3.1(a) 和 (b) 中等效电路的 $Q$ 值可用角频率 $\omega$ 分别表示为式 (2)、(3)。

$$
Q=\frac{\omega L}R.\tag{2}
$$

$$
Q=\frac1{\omega LG}.\tag{3}
$$

2) 高频下线圈绕组间的电容 $C$ 不可忽略。此时用图 3.2 的等效电路表示线圈。求 a、b 间的等效阻抗 $Z_L$。

3) 求图 3.2 中线圈的 $Q$ 值。可使用式 (1)。

4) 图 3.3 为图 3.2 等效电路的 $Q$ 值。使 $Z_L$ 的电抗为零的角频率 $\omega_{\rm SR}$ 称为自谐振频率。证明它可用式 (4) 表示。

$$
\omega_{\rm SR}=\sqrt{\frac{1-CR^2/L}{LC}}.\tag{4}
$$

5) 图 3.3 的 $Q$ 值在角频率 $\omega_p$ 处最大。用 $\omega_{\rm SR}$ 表示 $\omega_p$。

6) 画出 $\operatorname{Im}[Z_L]/\omega$ 随 $\omega$ 变化的曲线。可用近似 $L\gg CR^2$。

7) 对图 3.2 的线圈说明 $\operatorname{Im}[Z_L]/\omega$ 表示什么。

## **Kai**

### 1)

直列では $Z=R+j\omega L$ なので $Q=\omega L/R$。並列では

$$
Z=\frac1{G-j/(\omega L)}=\frac{G+j/(\omega L)}{G^2+1/(\omega L)^2}
$$

より $Q=1/(\omega LG)$ となる。

### 2)

$R+j\omega L$ と $1/(j\omega C)$ の並列だから，分母を実数にすると

$$
\begin{aligned}Z_L&=\frac{R+j\omega L}{1-\omega^2LC+j\omega CR}\\ &=\frac{R+j\omega(L-CR^2-\omega^2L^2C)}{(1-\omega^2LC)^2+(\omega CR)^2}.\end{aligned}
$$

### 3)

虚部を実部で割って $Q=\omega(L-CR^2-\omega^2L^2C)/R$。

### 4)

$\omega>0$ で虚部が 0 になる条件は $L-CR^2=\omega^2L^2C$。よって $\omega_{\rm SR}=\sqrt{(1-CR^2/L)/(LC)}$。

### 5)

$Q=(L^2C/R)\omega(\omega_{\rm SR}^2-\omega^2)$ より，$dQ/d\omega$ は $\omega_{\rm SR}^2-3\omega^2$ に比例する。正から負に変わるのは $\omega_p=\omega_{\rm SR}/\sqrt3$。

### 6)

$$
\frac{\operatorname{Im}[Z_L]}\omega=\frac{L-CR^2-\omega^2L^2C}{(1-\omega^2LC)^2+(\omega CR)^2}.
$$

低周波ではほぼ $L$ で，共振点から十分離れると $L/(1-\omega^2LC)$ に近い。共振点付近では分母の抵抗項を残すと，図のように $\omega_{\rm SR}$ で 0 を通り，その後，負の側から 0 に近づく。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2008/ee_2008_electrical_circuit_3_answer.svg" width="540" alt="見かけのインダクタンスの周波数特性" />

### 7)

直列等価回路で見たインダクタンスを表す。自己共振周波数より低いと誘導性，高いと容量性になる。

## **Reference**

- 東京工業大学 電気回路3（問題用紙）
