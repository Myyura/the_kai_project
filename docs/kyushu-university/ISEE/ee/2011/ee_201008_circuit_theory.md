---
sidebar_label: "2010年8月実施 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Wheatstone-Bridge
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2010年8月実施 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1において $e(t)=100\sqrt2\sin\omega t\ \mathrm V$ である。

(1) 端子対 $1$-$1'$ から見たインピーダンス $Z_{\rm in}$ を求めよ。

(2) $R_1=0.8\ \Omega,\ R_2=1\ \Omega,\ L=1\ \mathrm H,\ C=0.25\ \mathrm F,\ \omega=2\ \mathrm{rad/s}$ のとき，瞬時電流 $i(t)$ を求めよ。また，回路全体で消費される平均電力を求めよ。

(3) $v(t)$ が $e(t)$ より $\pi/2$ 遅れるときの $C$ の値を求めよ。ただし，$R_1,R_2,L,\omega$ は与えられているとする。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2011/ee_201008_circuit_theory_q1.png)

### 問2

図2において密結合条件 $M^2=L_1L_2$ が成立するとき，

(1) 端子対 $1$-$1'$ から左を見た等価電圧源を求めよ。

(2) 端子対 $1$-$1'$ と $2$-$2'$ を接続したとき，$R$ で消費される電力 $P$ を最大とする $R$ の値を求めよ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2011/ee_201008_circuit_theory_q2.png)

### 問3

図3の回路について，以下の問いに答えよ。ただし，電源の角周波数を $\omega$ とする。

(1) 閉路電流 $I_1,I_2,I_3$ に対する回路方程式を求めよ。

(2) 抵抗 $R_5$ に流れる電流 $I_3$ がゼロとなる抵抗 $R_4$ およびインダクタンス $L_4$ が満たす条件を求めよ。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2011/ee_201008_circuit_theory_q3.png)

### 問4

図4の回路において，スイッチ S を閉じる前の回路は定常状態にあるとする。

(1) $t=0$ でスイッチを閉じた直後の電流 $i(+0)$ を求めよ。

(2) スイッチを閉じた後の $i(t)$ を求めよ。

![図4 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2011/ee_201008_circuit_theory_q4.png)

### 题目描述

#### 第1题

图1中 $e(t)=100\sqrt2\sin\omega t\ \mathrm V$。

(1) 求从端口 $1$-$1'$ 看到的阻抗 $Z_{\rm in}$。

(2) 当 $R_1=0.8\,\Omega,\ R_2=1\,\Omega,\ L=1\,\mathrm H,\ C=0.25\,\mathrm F,\ \omega=2\,\mathrm{rad/s}$ 时，求瞬时电流 $i(t)$ 及整个电路消耗的平均功率。

(3) 给定 $R_1,R_2,L,\omega$，求使 $v(t)$ 比 $e(t)$ 滞后 $\pi/2$ 的 $C$。

#### 第2题

图2满足紧耦合条件 $M^2=L_1L_2$。

(1) 求从端口 $1$-$1'$ 向左看的等效电压源。

(2) 连接端口 $1$-$1'$ 与 $2$-$2'$ 后，求使 $R$ 消耗功率 $P$ 最大的 $R$。

#### 第3题

考虑图3的电路。电源角频率为 $\omega$。

(1) 列出回路电流 $I_1,I_2,I_3$ 的电路方程。

(2) 求使流过电阻 $R_5$ 的电流 $I_3$ 为零时，电阻 $R_4$ 和电感 $L_4$ 应满足的条件。

#### 第4题

图4中，闭合开关 S 前电路处于稳态。

(1) 求 $t=0$ 闭合开关后瞬间的电流 $i(+0)$。

(2) 求闭合后的 $i(t)$。

## **Kai**

### 問1

(1) $R_2$ と $C$ が並列なので $Z_{\rm in}=R_1+j\omega L+R_2/(1+j\omega CR_2)$。

(2) 代入すると $Z_{\rm in}=1.6+1.6j\ [\Omega]$。よって

$$
i(t)=62.5\sin(2t-\pi/4)\ [\mathrm A],\quad P=100^2\operatorname{Re}(1/Z_{\rm in})=3125\ \mathrm W.
$$

(3) 分圧から $V/E=R_2/[(R_1+j\omega L)(1+j\omega CR_2)+R_2]$。分母の実部をゼロにすればよいので $C=(R_1+R_2)/(\omega^2LR_2)$。

### 問2

(1) 二次側を開放すると，一次電流は $E/(R_0+j\omega L_1)$。相互誘導より

$$
V_0=\frac{j\omega ME}{R_0+j\omega L_1}.
$$

電圧源を短絡して一次電流を消去すると

$$
Z_0=j\omega L_2+\frac{\omega^2M^2}{R_0+j\omega L_1}=\frac{j\omega L_2R_0}{R_0+j\omega L_1}.
$$

(2) $P\propto R/|Z_0+R|^2$ より $R=|Z_0|=\omega L_2R_0/\sqrt{R_0^2+\omega^2L_1^2}$。

### 問3

(1) $Z_1=R_1+1/(j\omega C_1),\ Z_4=R_4+j\omega L_4$ とおく。図の $I_2$ は外周を流れるので

$$
\begin{aligned}E&=Z_1(I_1-I_3)+R_3I_1,\\E&=R_2(I_2+I_3)+Z_4I_2,\\0&=Z_1(I_3-I_1)+R_2(I_2+I_3)+R_5I_3.\end{aligned}
$$

(2) $I_3=0$ とすると橋の平衡条件 $Z_1Z_4=R_2R_3$ を得る。実部と虚部を比較して

$$
R_1R_4+\frac{L_4}{C_1}=R_2R_3,\qquad R_4=\omega^2C_1R_1L_4.
$$

### 問4

(1) 初期電圧は $E$ なので，直後は二つの $E$ が各々 $R$ を通して負荷に加わる。よって $i(+0)=2E/(3R)$。

(2) 左側を等価電圧源に直すと，開放電圧は $E/s$，内部インピーダンスは $R(R+1/(sC))/(2R+1/(sC))$。したがって

$$
I(s)=\frac{E(1+2RCs)}{Rs(2+3RCs)}=\frac E{2Rs}+\frac E{6R(s+2/(3RC))}.
$$

よって $i(t)=E/(2R)+[E/(6R)]e^{-2t/(3RC)}$。

## **Reference**

- 九州大学大学院 システム情報科学府 2011年度入試 電気回路（問題用紙）
