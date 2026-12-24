---
sidebar_label: "2023年8月実施 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2023年8月実施 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1の回路について，以下の問いに答えよ。ただし，端子間には $e(t)=\sin 2t\ [\mathrm V]$ の交流電圧が印加されているとする。

(1) 端子間のインピーダンスを求めよ。

(2) 電流 $i(t)$ を求めよ。

(3) $i(t),i_1(t)$ のフェーザ表記をそれぞれ $I,I_1$ としたとき，$|I_1/I|$ はいくらになるか答えよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2024/ee_202308_circuit_theory_q1.png)

### 問2

図2の回路において，$Z_G$ を変えることで負荷インピーダンス $Z_L$ で消費される電力を最大化したい。以下の問いに答えよ。ただし，$J$ は交流電流源であり，$\mathbf Z_1$ で表される二端子対網は以下に示すインピーダンス行列（Z行列）のように表されるとする。また，図内の破線で囲まれた部分に示された数値は全てインピーダンスを示すものである。

$$
\mathbf Z_1=\begin{pmatrix}1+j&-1+\sqrt7\\-1+\sqrt7&1-j\end{pmatrix}
$$

(1) 破線で囲まれた部分を二端子対網と見なし，この部分に相当するアドミタンス行列（Y行列）$\mathbf Y_2$ を求めよ。ただし，破線内の数値はインピーダンスであることに留意せよ。さらに $1$-$1'$ 端子と $2$-$2'$ 端子からなる二端子対網の Z 行列 $\mathbf Z_0$ を求めよ。

(2) $2$-$2'$ 端子から左側を見た出力インピーダンス $Z_{\rm out}$ を $Z_G$ を含む式として求めよ。

(3) $Z_L=1+j2$ のとき，$Z_L$ での消費電力が最大になる $Z_G$ を求めよ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2024/ee_202308_circuit_theory_q2.png)

### 問3

図3の回路について，以下の問いに答えよ。ただし，$E=5\ [\mathrm V]$，$R_1=1\ [\Omega]$，$R_2=2\ [\Omega]$，$R_3=3\ [\Omega]$，$R_4=4\ [\Omega]$，$C=2\ [\mathrm F]$ であり，スイッチ S を閉じる前の回路は定常状態にあるとする。

(1) 時刻 $t=0$ でスイッチ S を閉じた直後の電荷量 $q(0)$ を求めよ。

(2) $t>0$ における電流 $i(t)$ を求めよ。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2024/ee_202308_circuit_theory_q3.png)

### 题目描述

#### 第1题

图1的两端加有交流电压 $e(t)=\sin 2t\ [\mathrm V]$。

(1) 求端口阻抗。

(2) 求电流 $i(t)$。

(3) 若 $i(t),i_1(t)$ 的相量分别为 $I,I_1$，求 $|I_1/I|$。

#### 第2题

在图2中，调节 $Z_G$ 使负载阻抗 $Z_L$ 消耗的功率最大。$J$ 为交流电流源，二端口网络的阻抗矩阵为

$$
\mathbf Z_1=\begin{pmatrix}1+j&-1+\sqrt7\\-1+\sqrt7&1-j\end{pmatrix}.
$$

虚线框内的数值均表示阻抗。

(1) 将虚线框内的部分视为二端口网络，注意标值为阻抗，求其导纳矩阵 $\mathbf Y_2$。再求由 $1$-$1'$ 和 $2$-$2'$ 构成的二端口网络的阻抗矩阵 $\mathbf Z_0$。

(2) 用含 $Z_G$ 的式子表示从 $2$-$2'$ 向左看的输出阻抗 $Z_{\rm out}$。

(3) 若 $Z_L=1+2j$，求使其消耗功率最大的 $Z_G$。

#### 第3题

图3中 $E=5\,\mathrm V$，$R_1,R_2,R_3,R_4$ 分别为 $1,2,3,4\,\Omega$，$C=2\,\mathrm F$。闭合开关 S 前电路处于稳态。

(1) 求在 $t=0$ 闭合 S 后瞬间的电荷量 $q(0)$。

(2) 求 $t>0$ 时的电流 $i(t)$。

## **Kai**

### 問1

(1) $\omega=2$ なので

$$
Y=1+\frac1{1+j}+\frac1{1-j}+2\sqrt3j=2+2\sqrt3j.
$$

よって $Z=1/Y=(1-\sqrt3j)/8\ [\Omega]$。

(2) $I=Y=4e^{j\pi/3}$ より $i(t)=4\sin(2t+\pi/3)\ [\mathrm A]$。

(3) 左端の抵抗に流れる電流を引くと $I_1=I-1=1+2\sqrt3j$。よって $|I_1/I|=\sqrt{13}/4$。右側の合成アドミタンスを全体のアドミタンスで割っても同じになる。

### 問2

(1) 各枝のインピーダンスの逆数を取る。左右の電流を端子電圧で表すと

$$
\mathbf Y_2=\begin{pmatrix}1-j&-1\\-1&1+j\end{pmatrix},\quad \mathbf Y_2^{-1}=\begin{pmatrix}1+j&1\\1&1-j\end{pmatrix}.
$$

各ポートで電圧が加わるので

$$
\mathbf Z_0=\mathbf Z_1+\mathbf Y_2^{-1}=\begin{pmatrix}2+2j&\sqrt7\\\sqrt7&2-2j\end{pmatrix}.
$$

(2) 電流源を開放し，$V_1=-Z_GI_1$ を使って $I_1$ を消すと

$$
Z_{\rm out}=2-2j-\frac7{Z_G+2+2j}.
$$

(3) 開放電圧は $V_{\rm op}=\sqrt7JZ_G/(Z_G+2+2j)$。負荷電流は

$$
I_L=\frac{V_{\rm op}}{Z_{\rm out}+Z_L}=\frac{\sqrt7JZ_G}{3Z_G-1+6j}.
$$

複素インピーダンスを自由に選べるとき，$J\ne0$ なら $Z_G\to1/3-2j$ で電力は発散し，有限の最大値はない。分母がゼロの点では定常解が存在しない。

なお，$Z_G=R_G\ge0$ に限るなら電力は $R_G^2/(9R_G^2-6R_G+37)$ に比例し，微分すると $R_G=37/3$ で最大となる。

### 問3

(1) 電荷は連続なので，$q(0)=CER_3/(R_1+R_2+R_3)=5\ \mathrm C$。

(2) S を閉じると $R_1$ は短絡される。コンデンサから見た開放電圧は $3\ \mathrm V$，等価抵抗は $R_4+R_2R_3/(R_2+R_3)=5.2\ \Omega$。よって

$$
I(s)=\frac{(3-2.5)/s}{5.2+1/(2s)}=\frac1{10.4s+1}.
$$

したがって $i(t)=e^{-t/10.4}/10.4\ [\mathrm A]$。

## **Reference**

- [九州大学大学院システム情報科学府 令和6年度 電気電子工学専攻 入学試験問題](https://www.isee.kyushu-u.ac.jp/wp/wp-content/uploads/R06ee.pdf)
