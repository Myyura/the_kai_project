---
sidebar_label: "平成18年 電気回路1（問1，3～6）"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Nodal-Analysis
  - Electrical-Electronic.Circuits.Two-Port-Network
---
# 東京工業大学 電気電子系 平成18年 電気回路1（問1，3～6）

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

次の各問に答えよ。回路はいずれも定常状態にあるものとする。

1) 図 1.1 の回路の電圧 $v(t)$ を求めよ。ただし，$R$ は抵抗，$L$ はインダクタンスである。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2006/ee_2006_electrical_circuit_1_fig1_1.png" width="149" alt="図1.1 正弦波電流源と直列RL回路" />

3) 図 1.1 の回路で消費される平均電力を求めよ。

4) 図 1.3 の回路の各節点における電圧 $V_i$ $(i=1,2,3)$ を未知数として，節点解析を行い，節点行列（アドミタンス行列）を求めよ。ただし，各素子 $Y_i$ はアドミタンスで表されており，また，節点解析における節点番号は図 1.3 に示してある番号とする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2006/ee_2006_electrical_circuit_1_fig1_3.png" width="276" alt="図1.3 三つの節点を持つ回路" />

5) 図 1.3 で，$I_1=I_2=1\mathrm A,\ I_3=0$ とし，すべての素子のアドミタンス $Y_i$ の値が等しく，$Y_i=1\mathrm S$ であるとき，電圧 $V_3$ を求めよ。

6) 図 1.4(a), (b) の回路において，N は $n$ 個の抵抗だけで構成されている回路である（図 1.4(a), (b) の N は同じ回路とする）。図 1.4(a) のように，N の端子 x, y を短絡したとき，x-y 間に 1 A の電流が x から y に向かって流れたとする。次に，図 1.4(b) のように x-y 間に抵抗 $R$ を接続したところ，$R$ に 0.8 A の電流が x から y に向かって流れるとともに，電源 $V_0$ が供給している電力が図 1.4(a) に比較して 1 W 減少したとする。$R$ の値を求めよ。（ヒント：回路の可逆性と補償定理を利用すると良い。）

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2006/ee_2006_electrical_circuit_1_fig1_4.png" width="547" alt="図1.4 抵抗回路の短絡時と負荷接続時" />

### 题目描述

回答下列问题。设各电路都处于稳态。

1) 求图 1.1 中的电压 $v(t)$。其中 $R$ 为电阻，$L$ 为电感。

3) 求图 1.1 电路消耗的平均功率。

4) 以图 1.3 的节点电压 $V_i$ $(i=1,2,3)$ 为未知数作节点分析，求节点矩阵（导纳矩阵）。设各元件由导纳 $Y_i$ 表示，节点编号如图 1.3 所示。

5) 图 1.3 中，若 $I_1=I_2=1\mathrm A,\ I_3=0$ 且各元件导纳均为 $Y_i=1\mathrm S$，求电压 $V_3$。

6) 图 1.4(a)、(b) 中 N 是同一个仅由 $n$ 个电阻构成的电路。图 (a) 中将端子 x、y 短接时，1 A 的电流从 x 流向 y。图 (b) 中在 x、y 间接电阻 $R$ 后，流过 $R$ 的电流为 0.8 A，方向从 x 到 y，电源 $V_0$ 的供电功率比图 (a) 减少 1 W。求 $R$。（提示：可利用电路的互易性和补偿定理。）

## **Kai**

### 1)

$i(t)=I_0\sin\omega t$ を代入して

$$
\begin{aligned}v(t)&=Ri(t)+L\frac{di}{dt}\\&=I_0\sqrt{R^2+\omega^2L^2}\sin\left(\omega t+\tan^{-1}\frac{\omega L}R\right).\end{aligned}
$$

### 3)

コイルの平均消費電力は 0 なので $P=R(I_0/\sqrt2)^2=RI_0^2/2$。

### 4)

節点 1 では $I_1=Y_1(V_1-V_2)+Y_4(V_1-V_3)$。他の節点も同様にして

$$
\begin{pmatrix}I_1\\I_2\\I_3\end{pmatrix}=\begin{pmatrix}Y_1+Y_4&-Y_1&-Y_4\\-Y_1&Y_1+Y_2+Y_3&-Y_3\\-Y_4&-Y_3&Y_3+Y_4\end{pmatrix}\begin{pmatrix}V_1\\V_2\\V_3\end{pmatrix}.
$$

### 5)

3 式を足すと $V_2=2\mathrm V$。第 1 式と第 3 式は $2V_1-V_3=3,\ -V_1+2V_3=2$ になる。よって $V_3=7/3\ \mathrm V$。

### 6)

N の両端で流れ込む向きを正にとる。短絡時は $Y_{21}=-1/10\ \mathrm S$ で，抵抗だけの回路だから相反定理より $Y_{12}=Y_{21}$。

入力電圧は 10 V のままで入力電流が $1/10=0.1\mathrm A$ 減る。負荷側の電圧は 0 から $0.8R$ に変わるから

$$
-0.1=Y_{12}\cdot 0.8R=-0.08R\quad\therefore\quad R=1.25\ \Omega.
$$

## **Reference**

- 東京工業大学 電気回路1（問題用紙）
