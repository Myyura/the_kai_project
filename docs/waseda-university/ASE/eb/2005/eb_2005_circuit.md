---
sidebar_label: "2005年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 早稲田大学 理工学研究科 電気・情報生命専攻 2005年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問 1

図に示した回路について，以下の問いに答えなさい。なお，2 つの回路での角周波数は $\omega$ とする。

(1) 図 1 に示す回路の端子 $\mathrm{A}$–$\mathrm{A}'$ 間のインピーダンス $\dot Z_A$ を求めなさい。

(2) $R_A^2=L_A/C_A$ の関係があるとき，$\dot Z_A$ はどうなるか求めなさい。

(3) (2) の関係があるときの $\dot Z_A$ を，図 2 に示す回路に組み込んだ。図中の $\dot V_1$ と $\dot V_2$ に関して，位相差が $\pi/2$ となり，かつ $|\dot V_1|=|\dot V_2|$ となるようにしたい。そのために回路定数が満たすべき条件を示しなさい。

![図1 端子 A と A′ の間の回路，図2 位相差を求める回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2005/eb_2005_circuit_q1.png)

### 問 2

図に示した回路について，以下の問いに答えなさい。

![問2 コイルと並列 RC 負荷の回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2005/eb_2005_circuit_q2.png)

(1) 回路の入力を $v(t)$，出力を $i(t)$ とする。このとき，時間領域における $v(t)$ と $i(t)$ の関係を表す微分方程式を求めなさい。

(2) $L,R,C$ が次で与えられているものとする。

$$
L=1/2\,\mathrm H,\qquad R=1/3\,\Omega,\qquad C=1\,\mathrm F
$$

入力 $v(t)$ が単位ステップ関数である場合の出力 $i(t)$ を求めなさい。ただし，回路は最初静止状態にあるものとする。

(3) $L,R,C$ が次で与えられているものとする。

$$
L=1\,\mathrm H,\qquad R=1\,\Omega,\qquad C=1/2\,\mathrm F
$$

入力 $v(t)$ がデルタ関数である場合の出力 $i(t)$ を求めなさい。ただし，回路は最初静止状態にあるものとする。

### 题目描述

#### 第 1 题

两电路的角频率均为 $\omega$。

(1) 求图 1 中端子 $\mathrm A$、$\mathrm A'$ 间的阻抗 $\dot Z_A$。

(2) 若 $R_A^2=L_A/C_A$，求 $\dot Z_A$。

(3) 将满足 (2) 条件的 $\dot Z_A$ 接入图 2。要使 $\dot V_1$ 和 $\dot V_2$ 的相位差为 $\pi/2$ 且幅值相等，电路参数应满足什么条件？

#### 第 2 题

(1) 输入为 $v(t)$，输出为 $i(t)$。求两者在时域中的微分方程。

(2) $L=1/2\,\mathrm H,\ R=1/3\,\Omega,\ C=1\,\mathrm F$ 时，求单位阶跃输入下的 $i(t)$。

(3) $L=1\,\mathrm H,\ R=1\,\Omega,\ C=1/2\,\mathrm F$ 时，求单位冲激输入下的 $i(t)$。两问均设电路初始静止。

## **Kai**

### 問 1

(1) 並列部分をそれぞれまとめると

$$
\dot Z_A=\frac{R_A}{1+j\omega R_AC_A}+\frac{j\omega L_AR_A}{R_A+j\omega L_A}.
$$

(2) $L_A=R_A^2C_A$ を代入すると，$\dot Z_A=R_A$ となる。

(3) 両部分には同じ電流が流れるので

$$
\frac{\dot V_1}{\dot V_2}=\frac{(R_A+j\omega L_B)(1+j\omega R_BC_B)}{R_B}=\frac{R_A}{R_B}-\omega^2L_BC_B+j\omega\left(R_AC_B+\frac{L_B}{R_B}\right).
$$

虚部は正だから，この比が $j$ になればよい。したがって

$$
R_A=\omega^2L_BC_BR_B,\qquad \omega\left(R_AC_B+\frac{L_B}{R_B}\right)=1.
$$

### 問 2

(1) 並列部分の電圧を $u$ とすると $u=v-Li'$，$i=u/R+Cu'$ だから

$$
LRCi''+Li'+Ri=RCv'+v.
$$

初期状態が零のとき，ラプラス変換すると

$$
I(s)=\frac{1+RCs}{LRCs^2+Ls+R}V(s).
$$

(2) $V(s)=1/s$ より

$$
I(s)=\frac{2s+6}{s(s+1)(s+2)}=\frac3s-\frac4{s+1}+\frac1{s+2}.
$$

したがって $i(t)=3-4e^{-t}+e^{-2t}\ \mathrm A\ (t\ge0)$。

(3) $V(s)=1$ より

$$
I(s)=\frac{s+2}{s^2+2s+2}=\frac{s+1}{(s+1)^2+1}+\frac1{(s+1)^2+1}.
$$

よって $i(t)=e^{-t}(\cos t+\sin t)\ \mathrm A\ (t\ge0)$。

## **Reference**

- 早稲田大学大学院 理工学研究科 電気・情報生命専攻 2004年度9月入学・2005年度4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
