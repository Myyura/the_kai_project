---
sidebar_label: "平成16年 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Series-and-Parallel-Resistors
  - Electrical-Electronic.Circuits.Kirchhoff-Laws
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
---
# 東京工業大学 電気電子系 平成16年 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

電気回路について，以下の問に答えよ。

1) $R$ [$\Omega$] の抵抗を用いて図 II.1.1 のような立体回路を構成した。以下の問に答えよ。

a) a-b 間の合成抵抗を求めよ。

b) a-b 間に電源を接続したときの独立な閉路の数を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2004/ee_2004_electrical_circuit_1_figII_1_1.png" width="140" alt="図II.1.1 立方体の抵抗回路" />

2) 図 II.1.2 は $R$ [$\Omega$] の抵抗と $V$ [V] の理想電圧源を用いて構成した回路である。以下の問いに答えよ。

a) a-b 間に発生する電圧を求めよ。

b) 矢印に示す c-d 間の抵抗の値が $R$ から $R+\Delta R$ に増加したときの a-b 間の電圧の変化量を補償定理を用いて求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2004/ee_2004_electrical_circuit_1_figII_1_2.png" width="186" alt="図II.1.2 抵抗の変化と端子電圧" />

3) 図 II.1.3 のように $R$ [$\Omega$] の抵抗を無限につないだときの端子対 a-b から見込んだ入力抵抗を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2004/ee_2004_electrical_circuit_1_figII_1_3.png" width="223" alt="図II.1.3 無限抵抗はしご回路" />

4) 図 II.1.4 の回路を一段とする回路を考える。ここで，$L$ [H/m] は単位長さあたりのインダクタンス，$C$ [F/m] は単位長さあたりのキャパシタンスを表し，$\Delta z$ [m] は微小区間とする。$L\Delta z$ と $C\Delta z$ は集中定数回路素子として扱えるものとする。以下の問に答えよ。

a) 図 II.1.5 のように有限段の回路を構成したときに端子対 a-b から見込んだ入力インピーダンスは純虚数になることを数学的帰納法を用いて示せ。

b) 図 II.1.6 のように無限段の回路を構成したときの端子対 a-b から見込んだ入力インピーダンスを求めよ。ただし，$2\omega^2 LC(\Delta z)^2$ の項は十分小さく無視できるものとする。

c) a) と b) の場合における入力インピーダンスの違いの物理的意味を説明せよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2004/ee_2004_electrical_circuit_1_figII_1_4_II_1_6.png" width="440" alt="図II.1.4-II.1.6 LCはしご回路" />

### 题目描述

回答下列有关电路的问题。

1) 用阻值为 $R$ [$\Omega$] 的电阻构成图 II.1.1 所示的立体电路。回答下列问题。

a) 求 a、b 间的等效电阻。

b) 在 a、b 间接上电源时，求独立回路数。

2) 图 II.1.2 是用阻值为 $R$ [$\Omega$] 的电阻和 $V$ [V] 的理想电压源构成的电路。回答下列问题。

a) 求 a、b 间的电压。

b) 箭头所示的 c、d 间电阻从 $R$ 增大到 $R+\Delta R$ 时，用补偿定理求 a、b 间电压的变化量。

3) 如图 II.1.3，将阻值为 $R$ [$\Omega$] 的电阻无限连接，求从端子 a、b 看入的输入电阻。

4) 考虑以图 II.1.4 为一级的电路。其中 $L$ [H/m]、$C$ [F/m] 分别表示单位长度的电感和电容，$\Delta z$ [m] 为微小区间。设 $L\Delta z$ 和 $C\Delta z$ 可作为集总参数元件。回答下列问题。

a) 对于图 II.1.5 所示的有限级电路，用数学归纳法证明从端子 a、b 看入的输入阻抗为纯虚数。

b) 对于图 II.1.6 所示的无限级电路，求从端子 a、b 看入的输入阻抗。设 $2\omega^2 LC(\Delta z)^2$ 项足够小，可忽略。

c) 说明 a) 和 b) 两种情况下输入阻抗差异的物理意义。

## **Kai**

### 1)

a) a，b は立方体の対角の頂点である。対称性より，a に隣接する 3 点は等電位で，b に隣接する 3 点も等電位になる。それぞれをまとめると

$$
R_{ab}=\frac R3+\frac R6+\frac R3=\frac56R.
$$

b) 電源を入れると枝が 13 本，節点が 8 個になる。独立な閉路は $13-8+1=6$ 個。

### 2)

a) 端子 a-b の負荷は $R\parallel3R=3R/4$ である。分圧より

$$
V_{ab}=V\frac{3R/4}{2R+3R/4}=\frac{3V}{11}.
$$

b) 変更前の右の枝の電流は $I_0=V_{ab}/(3R)=V/(11R)$。補償定理より電源 $V$ を短絡し，変更後の右の枝に $I_0\Delta R$ の逆起電力を入れる。a-b 間に残る負荷は $2R\parallel R=2R/3$ だから

$$
\Delta V_{ab}=I_0\Delta R\frac{2R/3}{3R+\Delta R+2R/3}=\frac{2V\Delta R}{11(11R+3\Delta R)}.
$$

右の枝の抵抗が大きくなると，a-b 間の電圧は上がる。

### 3)

$n$ 段の入力抵抗を $r_n$ とすると $r_1=3R,\ r_{n+1}=2R+Rr_n/(R+r_n)$。右辺は $r_n$ の増加関数で，$r_2<r_1$ だから帰納的に単調減少し，$2R$ より大きいので極限 $r$ がある。

$$
r=2R+\frac{Rr}{R+r}\quad\Rightarrow\quad r^2-2Rr-2R^2=0.
$$

正の根をとり $r=(1+\sqrt3)R$。

### 4)

a) $h=\Delta z$ とおく。1 段では $Z_1=2j\omega Lh+1/(j\omega Ch)$ で実部は 0。$Z_n=jX_n$ とすると

$$
Z_{n+1}=2j\omega Lh+\frac{Z_n}{1+j\omega Ch Z_n}=j\left(2\omega Lh+\frac{X_n}{1-\omega Ch X_n}\right).
$$

よって極を除けば何段でも実部は 0 である。

b) 無限遠からの反射がないとする。1 段加えても入力インピーダンス $Z$ は変わらないので

$$
Z=2j\omega Lh+\frac{Z}{1+j\omega ChZ}\quad\Rightarrow\quad Z^2-2j\omega LhZ-\frac{2L}{C}=0.
$$

進行波が電力を運ぶ向きに実部の正の根をとると

$$
Z=j\omega Lh+\sqrt{\frac{2L}C-\omega^2L^2h^2}.
$$

従って $h^2$ の項を無視すれば $Z\simeq\sqrt{2L/C}+j\omega Lh$，連続線路の極限 $h\to0$ では $\sqrt{2L/C}$ となる。

c) 有限段では終端で全反射して平均電力は 0 になる。無限段では波が先へ進み続け，電源から見て平均電力が流れ出す。各素子で電力を消費するわけではない。無損失の有限段の値をそのまま極限にとると一般には収束しない。

## **Reference**

- 東京工業大学 電気回路1（問題用紙）
