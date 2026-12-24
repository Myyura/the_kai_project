---
sidebar_label: "2009年度入試 電気回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Wheatstone-Bridge
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2009年度入試 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1の回路で，電圧 $V_1$ と電圧 $V_2$ の位相角の間に $\arg(V_1/V_2)=\pi/2$ の関係がある。

(1) $R_1,R_2,X_1,X_2$ の間の関係式を示せ。ただし，$R_1\ne0,\ R_2\ne0,\ X_1\ne0,\ X_2\ne0$ とする。

(2) $|V_3|=4\ \mathrm V,\ |V_2|=2\ \mathrm V,\ |I|=2\ \mathrm A,\ \arg(V_3/I)=\pi/2$ のとき，$R_1,R_2,X_1,X_2$ の各値を求めよ。

![図1 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2009/ee_2009_circuit_theory_q1.png)

### 問2

図2のブリッジ回路においてスイッチ S を開いている時のスイッチの端子電圧は $E$ であった。以下の問いに答えよ。

(1) S を閉じた時に流れる電流 $I_1$ を求めよ。

(2) スイッチ間に抵抗 $r$ をつないだ時に抵抗 $r$ に流れる電流 $I_2$ を求めよ。

![図2 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2009/ee_2009_circuit_theory_q2.png)

### 問3

図3においてインダクタ $L_1,L_2$ 間の相互インダクタンスを $M$ とする。

(1) 端子対 $A$-$A',\ B$-$B'$ 間のインピーダンス行列 $z'_{ij}$

$$
\begin{bmatrix}V'_1\\V'_2\end{bmatrix}=\begin{bmatrix}z'_{11}&z'_{12}\\z'_{21}&z'_{22}\end{bmatrix}\begin{bmatrix}I'_1\\I'_2\end{bmatrix}
$$

を求めよ。

(2) 端子対 $1$-$1',\ 2$-$2'$ 間のインピーダンス行列 $z_{ij}$

$$
\begin{bmatrix}V_1\\V_2\end{bmatrix}=\begin{bmatrix}z_{11}&z_{12}\\z_{21}&z_{22}\end{bmatrix}\begin{bmatrix}I_1\\I_2\end{bmatrix}
$$

を求めよ。

![図3 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2009/ee_2009_circuit_theory_q3.png)

### 問4

図4の回路において，スイッチ S を $t=0$ で開き，$t=1$ で閉じる。$t>0$ における $i(t)$ を求めよ。ただし，スイッチを開く直前に回路は定常状態にあるとする。

![図4 電気回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2009/ee_2009_circuit_theory_q4.png)

### 题目描述

#### 第1题

图1中，电压 $V_1,V_2$ 满足 $\arg(V_1/V_2)=\pi/2$。

(1) 写出 $R_1,R_2,X_1,X_2$ 之间的关系，设这四个量均非零。

(2) 若 $|V_3|=4\,\mathrm V,\ |V_2|=2\,\mathrm V,\ |I|=2\,\mathrm A,\ \arg(V_3/I)=\pi/2$，求 $R_1,R_2,X_1,X_2$。

#### 第2题

图2的电桥中，开关 S 断开时其两端的电压为 $E$。

(1) 求闭合 S 时流过开关的电流 $I_1$。

(2) 在开关两端接入电阻 $r$ 时，求流过 $r$ 的电流 $I_2$。

#### 第3题

图3中电感 $L_1,L_2$ 之间的互感为 $M$。

(1) 求端口 $A$-$A',\ B$-$B'$ 间的阻抗矩阵 $z'_{ij}$，其定义为

$$
\begin{bmatrix}V'_1\\V'_2\end{bmatrix}=\begin{bmatrix}z'_{11}&z'_{12}\\z'_{21}&z'_{22}\end{bmatrix}\begin{bmatrix}I'_1\\I'_2\end{bmatrix}.
$$

(2) 求端口 $1$-$1',\ 2$-$2'$ 间的阻抗矩阵 $z_{ij}$，其定义为

$$
\begin{bmatrix}V_1\\V_2\end{bmatrix}=\begin{bmatrix}z_{11}&z_{12}\\z_{21}&z_{22}\end{bmatrix}\begin{bmatrix}I_1\\I_2\end{bmatrix}.
$$

#### 第4题

图4中，开关 S 在 $t=0$ 断开，在 $t=1$ 闭合。求 $t>0$ 时的 $i(t)$。断开前电路处于稳态。

## **Kai**

### 問1

(1) 両枝に同じ電流が流れるので $V_1/V_2=Z_1/Z_2$。これが正の純虚数だから

$$
R_1R_2+X_1X_2=0,\qquad X_1R_2-R_1X_2>0.
$$

(2) $I=2$ を基準とすると，枝電流は $1$ なので $V_3=Z_1-Z_2=4j$。よって $R_1=R_2=r,\ X_1-X_2=4$。さらに

$$
4=|V_2|^2=r^2+X_2^2=X_2(X_2-X_1)=-4X_2.
$$

よって $X_2=-1,\ X_1=3,\ r^2=3$。位相条件から $4r>0$ なので $R_1=R_2=\sqrt3$。単位はすべて $\Omega$。

### 問2

(1) S から見た開放電圧が $E$。電圧源を短絡したときの内部インピーダンスは

$$
Z=Z_0+\frac{Z_1Z_3}{Z_1+Z_3}+\frac{Z_2Z_4}{Z_2+Z_4}.
$$

したがって $I_1=E/Z$。

(2) $r$ が直列に入るので $I_2=E/(Z+r)$。

### 問3

(1) 共通抵抗の電圧は $R(I'_1+I'_2)$ なので

$$
Z'=\begin{bmatrix}2R&R\\R&2R\end{bmatrix}.
$$

(2) $I'_1=I_1,\ I'_2=I_2$。どちらの電流も印のある端子に入るから，誘導電圧を加えると

$$
Z=\begin{bmatrix}2R+j\omega L_1&R+j\omega M\\R+j\omega M&2R+j\omega L_2\end{bmatrix}.
$$

### 問4

初期電流は $i(0)=E/R_2$。S を開くと $R_1$ と $R_2$ を通して放電するので

$$
i(t)=\frac E{R_2}e^{-(R_1+R_2)t/L}\qquad(0<t<1).
$$

$t=1$ での電流 $I_1=(E/R_2)e^{-(R_1+R_2)/L}$ を次の初期値とする。S を閉じると $Li'+R_2i=E$ より

$$
i(t)=\frac E{R_2}+\left(I_1-\frac E{R_2}\right)e^{-R_2(t-1)/L}\qquad(t\ge1).
$$

## **Reference**

- 九州大学大学院 システム情報科学府 2009年度入試 電気回路（問題用紙）
