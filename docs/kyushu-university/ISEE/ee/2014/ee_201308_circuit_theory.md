---
sidebar_label: "2013年8月実施 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2013年8月実施 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1の回路について，以下の問いに答えよ。ただし，図中の数値の単位は $\Omega$ である。

(1) 電源電圧 $E$ と電流 $I_c$ の位相差 $\arg(E/I_c)$ を $\theta$ とする。$\tan\theta$ の値を求めよ。

(2) 端子対 $1$-$1'$ 間にインピーダンス $Z$ を接続すると，電源電圧 $E$ と電流 $I$ の位相が等しくなり，回路全体での平均電力が接続する前の値の3倍になった。インピーダンス $Z$ の値を求めよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2014/ee_201308_circuit_theory_q1.png)

### 問2

図2の回路について，以下の問いに答えよ。

(1) 端子対 $1$-$1'$ および $2$-$2'$ を持つ2端子対回路 $N$（点線で囲まれた部分）のアドミタンス行列 $Y$ を求めよ。

(2) 2端子対回路 $N$ のインピーダンス行列 $Z$ を求めよ。

(3) $J_1=10\sin t\ [\mathrm A],\ J_2=5\sin(t+\pi/2)\ [\mathrm A]$ であるとき，2端子対回路 $N$ で消費される平均電力を求めよ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2014/ee_201308_circuit_theory_q2.png)

### 問3

図3の回路について，以下の問いに答えよ。ただし，電源の角周波数 $\omega=500\ \mathrm{rad/s},\ R_1=1\ \Omega,\ L_1=0.002\ \mathrm H,\ C_1=0.002\ \mathrm F$ とする。

(1) 端子対 $1$-$1'$ 間を，開放電圧 $V_0$，内部インピーダンス $Z_0$ の等価回路と考えるとき，$Z_0$ を求めよ。

(2) 端子対 $1$-$1'$ 間に，抵抗 $R_2$ と容量 $C_2$ を直列に接続するとき，$R_2$ で消費される電力が最大となる $R_2$ と $C_2$ を求めよ。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2014/ee_201308_circuit_theory_q3.png)

### 問4

図4の回路について，以下の問いに答えよ。

(1) スイッチ $S_2$ を開いた状態で，$t=0$ でスイッチ $S_1$ を閉じる。$t>0$ における電流 $i(t)$ を求めよ。ただし，$i(0)=0$ とする。

(2) スイッチ $S_2$ を開いた状態で，$t=0$ でスイッチ $S_1$ を閉じた後，定常状態となる前の時刻 $t=t_1$ においてスイッチ $S_2$ を閉じると，電流 $i(t)$ は即座に定常状態となった。このときの抵抗 $R_3$ を求めよ。

![図4 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2014/ee_201308_circuit_theory_q4.png)

### 题目描述

#### 第1题

考虑图1的电路。图中数值的单位为 $\Omega$。

(1) 设电源电压 $E$ 与电流 $I_c$ 的相位差为 $\theta=\arg(E/I_c)$，求 $\tan\theta$。

(2) 在端口 $1$-$1'$ 接入阻抗 $Z$ 后，$E$ 与电流 $I$ 同相，整个电路的平均功率变为接入前的3倍。求 $Z$。

#### 第2题

考虑图2的电路。

(1) 求端口为 $1$-$1'$ 与 $2$-$2'$ 的二端口网络 $N$（虚线框内部分）的导纳矩阵 $Y$。

(2) 求 $N$ 的阻抗矩阵 $Z$。

(3) 若 $J_1=10\sin t\ [\mathrm A],\ J_2=5\sin(t+\pi/2)\ [\mathrm A]$，求 $N$ 消耗的平均功率。

#### 第3题

考虑图3的电路。电源角频率 $\omega=500\,\mathrm{rad/s},\ R_1=1\,\Omega,\ L_1=0.002\,\mathrm H,\ C_1=0.002\,\mathrm F$。

(1) 将端口 $1$-$1'$ 等效为开路电压 $V_0$、内阻抗 $Z_0$ 的电路，求 $Z_0$。

(2) 在端口 $1$-$1'$ 接入由 $R_2,C_2$ 串联而成的负载。求使 $R_2$ 消耗功率最大的 $R_2,C_2$。

#### 第4题

考虑图4的电路。

(1) 保持 $S_2$ 断开，在 $t=0$ 闭合 $S_1$。设 $i(0)=0$，求 $t>0$ 时的电流 $i(t)$。

(2) 保持 $S_2$ 断开，在 $t=0$ 闭合 $S_1$，尚未达到稳态时在 $t=t_1$ 闭合 $S_2$，电流 $i(t)$ 立即达到稳态。求此时的 $R_3$。

## **Kai**

### 問1

(1) 分流より $I_c=E\cdot[2/(2-j)]/[2j-2j/(2-j)]=E/(1+j)$。よって $\tan\theta=1$。

(2) 接続前のアドミタンスは $Y_1=1/[2j-2j/(2-j)]=(1-3j)/4$。接続後は虚部がゼロで実部が3倍だから $Y_1+1/Z=3/4$。したがって $Z=4/(2+3j)\ [\Omega]$。

### 問2

(1) $\pi$ 形回路の左，中央，右の枝のアドミタンスは $1-j,j,1$ なので

$$
Y=\begin{pmatrix}1&-j\\-j&1+j\end{pmatrix}.
$$

(2) 逆行列を取れば

$$
Z=\frac1{2+j}\begin{pmatrix}1+j&j\\j&1\end{pmatrix}.
$$

別解として，$\Delta$ から Y に変換してもよい。左，中央，右の枝を順に $(1-j)/(3-j),(1+j)/(3-j),-2j/(3-j)$ とする T 形になり，同じ $Z$ を得る。

(3) $Z$ に $(10,5j)^{\mathsf T}$ を掛けると $V_1=4+3j,\ V_2=3+6j$。最大値表示なので

$$
P=\tfrac12\operatorname{Re}\{10V_1-5jV_2\}=20+15=35\ \mathrm W.
$$

### 問3

(1) 電圧源を短絡すると $Z_0=j\omega L_1+R_1/(1+j\omega C_1R_1)=0.5+0.5j\ [\Omega]$。

(2) $R_2-j/(\omega C_2)=Z_0^*$ より $R_2=0.5\ \Omega,\ C_2=0.004\ \mathrm F$。

### 問4

(1) $r=R_1+R_2$ とおくと $I(s)=E/[s(r+sL)]$ なので $i(t)=E(1-e^{-rt/L})/r$。

(2) コイル電流は連続で，$I_0=i(t_1)$ が切替え後の定常電流に等しい。テブナンの定理から

$$
\frac{ER_3}{R_1+R_3}=I_0\left(R_2+\frac{R_1R_3}{R_1+R_3}\right).
$$

したがって

$$
R_3=\frac{R_1R_2}{E/I_0-r}=\frac{R_1R_2}{r}\left(e^{rt_1/L}-1\right).
$$

## **Reference**

- 九州大学大学院 システム情報科学府 2014年度入試 電気回路（問題用紙）
