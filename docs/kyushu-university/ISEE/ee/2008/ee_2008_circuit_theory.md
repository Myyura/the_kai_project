---
sidebar_label: "2008年度入試 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子システム工学専攻・電子デバイス工学専攻 2008年度入試 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図の回路について次の問いに答えよ。ただし，電源の角周波数を $\omega\ \mathrm{rad/s}$ とする。

(1) 閉路電流 $I_1,I_2$ に関する閉路方程式を書け。

(2) $|E|=10\ \mathrm V,\ \omega=2\ \mathrm{rad/sec},\ R_1=1\ \Omega,\ R_2=2\ \Omega,\ L_1=L_2=2\ \mathrm H,\ M=1\ \mathrm H$ のとき，回路全体で消費される電力を求めよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2008/ee_2008_circuit_theory_q1.png)

### 問2

図の回路で，$|I/J|=1,\ \arg(I/J)=0$ である。電源電流 $J$ を求めよ。ただし，電源電圧 $E=1-2j\ \mathrm V$ とし，$E,J$ はフェーザを表す。図中の素子値の単位は $\Omega$ である。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2008/ee_2008_circuit_theory_q2.png)

### 問3

図の2ポートのインピーダンス行列を求めよ。ただし，図中の素子値の単位は $\Omega$ である。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2008/ee_2008_circuit_theory_q3.png)

### 問4

[4a] 図 a の回路において $I=0$ であるとき，$E_1$ と $E_2$ の関係を求めよ。図中の素子値の単位は $\Omega$ である。

[4b] 図 b において，$t=0$ で $S_2$ を開いたまま $S_1$ を閉じ，その後 $t=t_1$ で $S_2$ を閉じると同時に $S_1$ を開く。$t\ge t_1$ でのコンデンサ電圧 $v_c(t)$ の式を求めよ。ただし，$t=0$ で $v_c=0$ とする。

![図4 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2008/ee_2008_circuit_theory_q4.png)

### 题目描述

#### 第1题

图中电源角频率为 $\omega\,\mathrm{rad/s}$。

(1) 写出回路电流 $I_1,I_2$ 的网孔方程。

(2) 若 $|E|=10\,\mathrm V,\ \omega=2\,\mathrm{rad/s},\ R_1=1\,\Omega,\ R_2=2\,\Omega,\ L_1=L_2=2\,\mathrm H,\ M=1\,\mathrm H$，求整个电路消耗的功率。

#### 第2题

图中电路满足 $|I/J|=1,\ \arg(I/J)=0$。求电源电流 $J$。电源电压 $E=1-2j\,\mathrm V$，$E,J$ 表示相量，元件值的单位为 $\Omega$。

#### 第3题

求图中二端口网络的阻抗矩阵。元件值的单位为 $\Omega$。

#### 第4题

[4a] 图 a 中，当 $I=0$ 时，求 $E_1$ 与 $E_2$ 的关系。元件值的单位为 $\Omega$。

[4b] 图 b 中，在 $t=0$ 保持 $S_2$ 断开并闭合 $S_1$，然后在 $t=t_1$ 闭合 $S_2$ 同时断开 $S_1$。求 $t\ge t_1$ 时的电容电压 $v_c(t)$。设 $t=0$ 时 $v_c=0$。

## **Kai**

### 問1

(1) 双方の電流が印のある端子から入るので

$$
\begin{aligned}E&=(R_1+j\omega L_1)I_1+(j\omega M-R_1)I_2,\\0&=(j\omega M-R_1)I_1+(R_1+R_2+j\omega L_2)I_2.\end{aligned}
$$

(2) 第2式から $I_2=(1-2j)I_1/(3+4j)$。第1式に代入すると $E/I_1=2+4j$。$|E|$ を最大値とすると

$$
P=\tfrac12\operatorname{Re}(EI_1^*)=50\operatorname{Re}\frac1{2-4j}=5\ \mathrm W.
$$

実効値表示なら $10\ \mathrm W$。

### 問2

右の枝をノートン等価回路に直すと，並列電流源は $E/(-j)=jE$。分流より

$$
I=(J+jE)\frac{1/2}{1/(2j)+1/2+1/(-j)}=\frac{J+jE}{1+j}.
$$

条件より $I=J$ だから $J=1-2j\ [\mathrm A]$。

### 問3

ポート2を開放すると $3+2j$ と $1-4j$ が並列になる。分流を使えば

$$
\begin{aligned}Z_{11}&=2+\frac{(1-4j)(3+2j)}{4-2j},\\Z_{21}&=\frac{3(1-4j)-(3+2j)}{4-2j}.\end{aligned}
$$

相反性より $Z_{12}=Z_{21}$。ポート1を開放すると $Z_{22}=4(-2j)/(4-2j)$。よって

$$
Z=\frac1{4-2j}\begin{pmatrix}19-14j&-14j\\-14j&-8j\end{pmatrix}\ [\Omega].
$$

### 問4

[4a] 上の三角形を Y 形に直す。左，中央，右の枝は順に $1,-j,j$。$I=0$ なら中性点の電位もゼロなので $E_1+E_2/j=0$。よって $E_2=-jE_1$。

[4b] 初めはコイル電流がゼロなので，$t=t_1$ の電流は $I_1=E(1-e^{-Rt_1/L})/R$。切替え後は $LCv_c''+v_c=0$ で，$v_c(t_1)=0,\ v_c'(t_1)=-I_1/C$。よって

$$
v_c(t)=-I_1\sqrt{\frac LC}\sin\frac{t-t_1}{\sqrt{LC}}\qquad(t\ge t_1).
$$

## **Reference**

- 九州大学大学院 システム情報科学府 2008年度入試 電気回路（問題用紙）
