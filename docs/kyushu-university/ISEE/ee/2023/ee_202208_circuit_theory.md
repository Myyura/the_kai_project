---
sidebar_label: "2022年8月実施 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2022年8月実施 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1の回路について，以下の問いに答えよ。ただし，$Z=R_2+jX_2$，$|I_1|=|I_2|=|I_3|$ であり，各素子値の単位は $\Omega$ である。

(1) $\arg Z=\pi/6$ のとき，$E,I,I_1,I_2,I_3$ の位相関係を表すフェーザ図を描き，$E$ と $I$ の位相差 $\arg(I/E)$ を求めよ。

(2) $R_2=X_2=2\ [\Omega]$，$E=4\ [\mathrm V]$ のとき，$|I|$ の値を求めよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2023/ee_202208_circuit_theory_q1.png)

### 問2

図2の回路について，以下の問いに答えよ。ただし，$L,L_0,L_1,L_2$ を自己インダクタンス，$M$ を相互インダクタンス，電源電圧 $E$ の角周波数を $\omega$ とする。

(1) 図2(a)の回路が図2(b)と等価であるとき，$L_0,L_1,L_2$ を $L,M$ を用いて表せ。

(2) 抵抗 $R$ に流れる電流 $I_R$ を $L,M,R,\omega,E$ を用いて表せ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2023/ee_202208_circuit_theory_q2.png)

### 問3

図3(a)のような，$Z_1,Z_2,Z_3,Z_{12}$ のインピーダンスをもつ $\nabla$ 型と Y 型が重なった回路をもつ二端子対網 A（$1$-$1'$ 端子対と $2$-$2'$ 端子対）がある。以下の問いに答えよ。ただし，$Z_1,Z_2,Z_3,Z_{12}$ は図に示した値を持ち，二端子対網の左右の電圧と電流 $V_1,V_2,I_1,I_2$ に対し，インピーダンス行列（Z行列）$\mathbf Z$ とアドミタンス行列（Y行列）$\mathbf Y$ は

$$
\begin{pmatrix}V_1\\V_2\end{pmatrix}=\mathbf Z\begin{pmatrix}I_1\\I_2\end{pmatrix},\quad\begin{pmatrix}I_1\\I_2\end{pmatrix}=\mathbf Y\begin{pmatrix}V_1\\V_2\end{pmatrix}
$$

のようにそれぞれ定義されるとする。

(1) 端子 $3$ と $3'$ を追加し，二端子対網（$1$-$3'$ 端子対と $2$-$3$ 端子対）を，Y 行列 $\mathbf Y_\nabla$ をもつ二端子対網の等価回路と見なした。このときの $\mathbf Y_\nabla$ をもとめよ。

(2) 二端子対網 A の Z 行列 $\mathbf Z_A$ を求めよ。必要であれば，図3(b)に示す二つの二端子対網の Y 行列，Z 行列を用いても良い。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2023/ee_202208_circuit_theory_q3.png)

### 問4

図4の回路について，以下の問いに答えよ。ただし，$e(t)=25\sin 3t\ [\mathrm V]$，$R=0.25\ [\Omega]$，$C=1\ [\mathrm F]$，$q(0)=4\ [\mathrm C]$ とし，時刻 $t=0$ でスイッチ S を閉じるものとする。

(1) スイッチ S を閉じた直後の電流 $i(0)$ を求めよ。また，回路が定常状態に達した後の電流 $i(t)$ を求めよ。

(2) $t>0$ における電流 $i(t)$ を求めよ。

![図4 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2023/ee_202208_circuit_theory_q4.png)

### 题目描述

#### 第1题

图1中 $Z=R_2+jX_2$，$|I_1|=|I_2|=|I_3|$，各元件标值的单位为 $\Omega$。

(1) 若 $\arg Z=\pi/6$，画出 $E,I,I_1,I_2,I_3$ 的相量图，求相位差 $\arg(I/E)$。

(2) 若 $R_2=X_2=2\,\Omega$，$E=4\,\mathrm V$，求 $|I|$。

#### 第2题

图2中，$L,L_0,L_1,L_2$ 为自感，$M$ 为互感，电源电压 $E$ 的角频率为 $\omega$。

(1) 若图2(a)与图2(b)等效，用 $L,M$ 表示 $L_0,L_1,L_2$。

(2) 用 $L,M,R,\omega,E$ 表示流过 $R$ 的电流 $I_R$。

#### 第3题

图3(a)是由 $\nabla$ 形和 Y 形重叠构成的二端口网络 A（端口为 $1$-$1'$、$2$-$2'$）。$Z_1,Z_2,Z_3,Z_{12}$ 的数值如图所示。设左右两侧电压和电流为 $V_1,V_2,I_1,I_2$，阻抗矩阵 $\mathbf Z$ 和导纳矩阵 $\mathbf Y$ 分别定义为

$$
\begin{pmatrix}V_1\\V_2\end{pmatrix}=\mathbf Z\begin{pmatrix}I_1\\I_2\end{pmatrix},\quad\begin{pmatrix}I_1\\I_2\end{pmatrix}=\mathbf Y\begin{pmatrix}V_1\\V_2\end{pmatrix}.
$$

(1) 增设端子 $3$、$3'$，将端口为 $1$-$3'$、$2$-$3$ 的电路视为导纳矩阵为 $\mathbf Y_\nabla$ 的二端口网络的等效电路。求 $\mathbf Y_\nabla$。

(2) 求 A 的阻抗矩阵 $\mathbf Z_A$。必要时可以使用图3(b)所示两个二端口网络的导纳及阻抗矩阵。

#### 第4题

图4中，$e(t)=25\sin 3t\ [\mathrm V]$，$R=0.25\,\Omega$，$C=1\,\mathrm F$，$q(0)=4\,\mathrm C$，在 $t=0$ 闭合 S。

(1) 求闭合后瞬间的电流 $i(0)$ 和达到稳态后的电流 $i(t)$。

(2) 求 $t>0$ 时的电流 $i(t)$。

## **Kai**

### 問1

(1) $E$ を基準とし，枝電流の大きさを $I_0$ とおく。$I_1=jI_0,\ I_2=I_0,\ I_3=e^{-j\pi/6}I_0$ なので

$$
I=\left(1+\frac{\sqrt3}2+\frac j2\right)I_0,\qquad \arg(I/E)=\tan^{-1}\frac1{2+\sqrt3}=\frac\pi{12}.
$$

![各枝の電流と合成電流のフェーザ図](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2023/ee_202208_circuit_theory_a1.png)

(2) 今度は $\arg Z=\pi/4$ で，$I_0=4/|2+2j|=\sqrt2\ \mathrm A$。よって $|I|=\sqrt2\,|1+j+e^{-j\pi/4}|=\sqrt6\ \mathrm A$。

### 問2

(1) 共通枝には $I_1+I_2$ が流れる。相互誘導による電圧をこの枝で表すと $L_0=M,\ L_1=L_2=L-M$。

(2) 図2(b)の左右の式を足すと，$I_R=I_1+I_2$ より

$$
E=j\omega(L-M)I_R+2(R+j\omega M)I_R.
$$

したがって $I_R=E/[2R+j\omega(L+M)]$。

### 問3

(1) $1/Z_1=-j,\ 1/Z_2=j,\ 1/Z_{12}=2$ より

$$
\mathbf Y_\nabla=\begin{pmatrix}2-j&-2\\-2&2+j\end{pmatrix}.
$$

(2) $\det\mathbf Y_\nabla=1$ で，共通枝の電圧 $2(I_1+I_2)$ を両ポートに加えればよい。

$$
\mathbf Z_A=\mathbf Y_\nabla^{-1}+2\begin{pmatrix}1&1\\1&1\end{pmatrix}=\begin{pmatrix}4+j&4\\4&4-j\end{pmatrix}.
$$

### 問4

(1) $i(0)=-q(0)/(RC)=-16\ \mathrm A$。定常時は $I=25/(1/4-j/3)=36+48j$ だから，$i(t)=36\sin3t+48\cos3t\ [\mathrm A]$。

(2) 初期電圧 $4\ \mathrm V$ を入れると

$$
I(s)=\frac{75/(s^2+9)-4/s}{1/4+1/s}=-\frac{64}{s+4}+\frac{48s+108}{s^2+9}.
$$

よって $i(t)=-64e^{-4t}+48\cos3t+36\sin3t\ [\mathrm A]$。

## **Reference**

- [九州大学大学院システム情報科学府 令和5年度 電気電子工学専攻 入学試験問題](https://www.isee.kyushu-u.ac.jp/wp/wp-content/uploads/R05ee.pdf)
