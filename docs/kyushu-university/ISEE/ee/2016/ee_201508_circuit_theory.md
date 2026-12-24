---
sidebar_label: "2015年8月実施 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Kirchhoff-Laws
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2015年8月実施 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1の回路において，電流 $I_1$ と $I_2$ の位相差は $\pi/2$ である。以下の問いに答えよ。

(1) $R_1,R_2,X_1,X_2$ の間の関係式を示せ。

(2) $|I_1|=1.5\ \mathrm A,\ |I_2|=2.0\ \mathrm A$ のとき，端子対 $1$-$1'$ から右側の力率 $\cos\{\arg(E/I)\}$ を求めよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2016/ee_201508_circuit_theory_q1.png)

### 問2

図2の回路について，以下の問いに答えよ。ただし，電源 $E$ と $J$ の角周波数を $\omega$ とする。

(1) 図2(a)に示すような端子対 $1$-$1'$ 間の回路と等価な電圧源の開放電圧 $E_0$ と内部インピーダンス $Z_0$ を求めよ。

(2) 図2(a)の端子対 $1$-$1'$ 間に図2(b)に示すような可変抵抗 $R$ と可変容量 $C$ を接続したとする。$R$ で消費される電力が最大となる $R$ と $C$ を求めよ。

(3) 図2(a)の端子対 $1$-$1'$ 間に図2(c)に示すような可変抵抗 $R$ と固定容量 $C_0$ を接続したとする。$R$ で消費される電力が最大となる $R$ を求めよ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2016/ee_201508_circuit_theory_q2.png)

### 問3

図3の回路について，以下の問いに答えよ。ただし，電源の角周波数は $\omega$ とする。

(1) 閉路電流 $I_1,I_2,I_3$ を変数に用いて閉路方程式を立てよ。

(2) 容量 $C_1$ と容量 $C_2$ を変化させたところ，電源電圧 $E$ と閉路電流 $I_3$ が同相となった。このときの抵抗 $R$ における消費電力 $P$ を求めよ。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2016/ee_201508_circuit_theory_q3.png)

### 問4

図4の回路について，時刻 $t=0$ においてスイッチ S を閉じる。このとき，以下の問いに答えよ。ただし，スイッチ S を閉じる直前の回路は定常状態にあるとし，$q(0)=0$ とする。

(1) $t>0$ における電荷 $q(t)$ を求めよ。

(2) $t>0$ においてコイルに流れる電流 $i(t)$ が最大となる時刻 $t_m$ を求めよ。

![図4 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2016/ee_201508_circuit_theory_q4.png)

### 题目描述

#### 第1题

图1中，电流 $I_1$ 与 $I_2$ 的相位差为 $\pi/2$。

(1) 写出 $R_1,R_2,X_1,X_2$ 间的关系。

(2) 若 $|I_1|=1.5\,\mathrm A,\ |I_2|=2.0\,\mathrm A$，求从端口 $1$-$1'$ 向右看的功率因数 $\cos\{\arg(E/I)\}$。

#### 第2题

考虑图2的电路。电源 $E,J$ 的角频率为 $\omega$。

(1) 求图2(a)中端口 $1$-$1'$ 的等效电压源的开路电压 $E_0$ 及内阻抗 $Z_0$。

(2) 将图2(b)中的可变电阻 $R$ 与可变电容 $C$ 接到上述端口，求使 $R$ 消耗功率最大的 $R,C$。

(3) 将图2(c)中的可变电阻 $R$ 与固定电容 $C_0$ 接到上述端口，求使 $R$ 消耗功率最大的 $R$。

#### 第3题

考虑图3的电路。电源的角频率为 $\omega$。

(1) 以网孔电流 $I_1,I_2,I_3$ 为变量，列出网孔方程。

(2) 调节电容 $C_1,C_2$ 使电源电压 $E$ 与网孔电流 $I_3$ 同相，求此时电阻 $R$ 消耗的功率 $P$。

#### 第4题

图4中，在 $t=0$ 闭合开关 S。闭合前电路处于稳态，$q(0)=0$。

(1) 求 $t>0$ 时的电荷 $q(t)$。

(2) 求 $t>0$ 时线圈电流 $i(t)$ 最大的时刻 $t_m$。

## **Kai**

### 問1

(1) 分流より

$$
\frac{I_1}{I_2}=\frac{jX_1}{R_1+jX_1}\frac{R_2+jX_2}{R_2}.
$$

この比が純虚数だから $X_1/R_1=X_2/R_2=k$。

(2) $I_1/I_2=jk$ より $|k|=3/4$。二つの並列部分の合成値を足すと

$$
\frac EI=(R_1+R_2)\frac{jk}{1+jk}.
$$

よって力率は $|k|/\sqrt{1+k^2}=3/5$。

### 問2

(1) $R_p=R_1R_2/(R_1+R_2)$ とおく。重ね合わせより $E_0=ER_2/(R_1+R_2)+JR_p$。電圧源を短絡し電流源を開放すると $Z_0=R_p+j\omega L$。

(2) 共役整合より $R-j/(\omega C)=Z_0^*$。したがって $R=R_p,\ C=1/(\omega^2L)$。

(3) $X=\omega L-1/(\omega C_0)$ とすれば

$$
P\propto\frac R{(R_p+R)^2+X^2}=\frac1{R+2R_p+(R_p^2+X^2)/R}.
$$

分母が最小となるのは $R=\sqrt{R_p^2+X^2}$ のとき。

### 問3

(1) $X=\omega L_1-1/(\omega C_1)$，$Z_c=1/(j\omega C_2)$ とおく。コイルの印に注意すると

$$
\begin{aligned}E&=jXI_1-j\omega MI_2,\\0&=-j\omega MI_1+(j\omega L_2+Z_c)I_2-Z_cI_3,\\0&=-Z_cI_2+(R+Z_c)I_3.\end{aligned}
$$

(2) $I_1$ を消すと，二次側から見た開放電圧は $E_0=\omega ME/X$，内部リアクタンスは $X_0=\omega L_2-\omega^2M^2/X$。$I_2=(1+j\omega C_2R)I_3$ より

$$
I_3=\frac{E_0}{R+jX_0(1+j\omega C_2R)}.
$$

同相なら $X_0=0$ なので $I_3=E_0/R$。$E$ を最大値とすると

$$
P=\frac{|E|^2}{2R}\left(\frac{\omega M}{X}\right)^2=\frac{|E|^2}{2R}\left(\frac{L_2}M\right)^2.
$$

実効値表示ならこの2倍である。

### 問4

(1) 中央の枝から見ると，開放電圧は $(6+10)/2=8\ \mathrm V$，内部抵抗は $1\ \Omega$。よって

$$
I(s)=\frac{8/s}{1+s/4+1/s}=\frac{32}{(s+2)^2}.
$$

$Q(s)=I(s)/s$ を部分分数に分けると $8/s-8/(s+2)-16/(s+2)^2$ なので

$$
q(t)=8\{1-(1+2t)e^{-2t}\}\ [\mathrm C].
$$

別解として $i(t)=32te^{-2t}$ を $0$ から $t$ まで積分してもよい。

(2) $i'(t)=32(1-2t)e^{-2t}$ が正から負に変わるので $t_m=0.5\ \mathrm s$。

## **Reference**

- 九州大学大学院 システム情報科学府 2016年度入試 電気回路（問題用紙）
