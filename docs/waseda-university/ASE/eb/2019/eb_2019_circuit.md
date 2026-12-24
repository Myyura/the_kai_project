---
sidebar_label: "2019年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Nodal-Analysis
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2019年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

#### 1

図 1 の回路で $v(t)=100\sqrt2\sin(\omega t)$ [V] の電圧を印加した。周波数 $50\,\mathrm{Hz}$，$R_1=10\,\Omega,\ R_2=20\,\Omega,\ C_1=2/\pi\,\mathrm{mF},\ C_2=1/\pi\,\mathrm{mF}$ とするとき，以下の問いに答えよ。

(1) この回路のインピーダンス $Z$ とその大きさを求めよ。

(2) 電流 $i_1(t),i_2(t),i_3(t)$ のフェーザ電流をそれぞれ求めよ。

(3) 電流 $i_1(t),i_2(t),i_3(t)$ のフェーザ電流を複素平面上に図示せよ。

![図1 直並列 RC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2019/eb_2019_circuit_q1.png)

#### 2

図 2 の回路で，$v_1(t)=200\sqrt2\sin(\omega t+\pi/2)$ [V] と $v_2(t)=200\sqrt2\sin(\omega t)$ [V] の電圧を印加した。$R=100\,\Omega,\ L=200\,\mathrm{mH},\ C=50\,\mu\mathrm F,\ \omega=400\,\mathrm{rad/s}$ の時，電流 $i_1(t),i_2(t),i_3(t)$ のフェーザ電流をそれぞれ求めよ。

![図2 電源が二つある回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2019/eb_2019_circuit_q2.png)

#### 3

図 3 の回路で角周波数 $\omega$ の値によらず $V/E$ が一定となる条件を求めよ。

![図3 二組の並列 RC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2019/eb_2019_circuit_q3.png)

### 問題番号 2

#### 1

図 1 の回路においてキャパシタの初期電荷を $q(0)=1\,\mathrm C$ として，次の問いに答えよ。

(1) スイッチ $S_1$ を開いたままで，$t=0$ でスイッチ $S_0$ を閉じた。電流 $i(t),\ t>0$ [A] を求めよ。

(2) (1) のように $t=0$ でスイッチ $S_0$ を閉じ，その後 $t=T\ (T>0)$ でスイッチ $S_1$ を閉じた。電流 $i(t),\ t>T$ [A] を求めよ。

![図1 放電中に抵抗を短絡する回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2019/eb_2019_circuit_q4.png)

#### 2

図 2 の回路はスイッチを閉じる前には定常状態にあり，$t=0$ でスイッチを閉じた。

(1) キャパシタの初期電圧 $v(0)$ [V] とコイルの初期電流 $i(0)$ [A] を求めよ。

(2) キャパシタの電圧 $v(t),\ t>0$ [V] とコイルの電流 $i(t),\ t>0$ [A] を求めよ。

![図2 並列 RLC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2019/eb_2019_circuit_q5.png)

#### 3

図 3 の回路において $t=0$ でスイッチを閉じた。ただし，コイルの初期電流は零であり，電圧源は $e(t)=10\sqrt2\sin(\omega t+\pi/4)$ [V] である。

(1) 電流 $i(t),\ t>0$ [A] を求めよ。

(2) スイッチを閉じた後，電流 $i(t)$ が過渡状態を経ずに直ちに電圧源と同じ角周波数 $\omega$ [rad/s] の正弦波になった。このときの角周波数 $\omega$ の値を求めよ。

![図3 正弦波電源と直列 RL 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2019/eb_2019_circuit_q6.png)

### 题目描述

#### 第 1 题

1. 图 1 中 $v(t)=100\sqrt2\sin(\omega t)\,\mathrm V$，频率 $50\,\mathrm{Hz}$，$R_1=10\,\Omega,\ R_2=20\,\Omega,\ C_1=2/\pi\,\mathrm{mF},\ C_2=1/\pi\,\mathrm{mF}$。(1) 求阻抗 $Z$ 及其大小。(2) 求 $i_1,i_2,i_3$ 的相量。(3) 在复平面上画出这些相量。

2. 图 2 中 $v_1(t)=200\sqrt2\sin(\omega t+\pi/2)\,\mathrm V,\ v_2(t)=200\sqrt2\sin(\omega t)\,\mathrm V$。已知 $R=100\,\Omega,\ L=200\,\mathrm{mH},\ C=50\,\mu\mathrm F,\ \omega=400\,\mathrm{rad/s}$，求 $i_1,i_2,i_3$ 的相量。

3. 求图 3 中 $V/E$ 与角频率 $\omega$ 无关的条件。

#### 第 2 题

1. 图 1 中电容初始电荷 $q(0)=1\,\mathrm C$。(1) 保持 $S_1$ 断开，在 $t=0$ 闭合 $S_0$，求 $t>0$ 时的 $i(t)$。(2) 再于 $t=T>0$ 闭合 $S_1$，求 $t>T$ 时的 $i(t)$。

2. 图 2 原为稳态，在 $t=0$ 闭合开关。求 (1) 电容初始电压 $v(0)$ 和电感初始电流 $i(0)$，(2) $t>0$ 时的 $v(t),i(t)$。

3. 图 3 中于 $t=0$ 闭合开关。电感初始电流为零，$e(t)=10\sqrt2\sin(\omega t+\pi/4)\,\mathrm V$。(1) 求 $t>0$ 时的 $i(t)$。(2) 若闭合后电流立即成为与电源同角频率的正弦波，未出现暂态，求 $\omega$。

## **Kai**

### 問題番号 1

#### 1

正弦波を基準にし，実効値で表す。

(1) $\omega=100\pi$ なので $Z_{C1}=-5j,\ Z_{C2}=-10j$。よって

$$
Z=-5j+\frac{10(20-10j)}{30-10j}=7-6j\ \Omega,\qquad |Z|=\sqrt{85}\ \Omega.
$$

(2) 分流の式を使うと

$$
I_1=\frac{100}{7-6j}=\frac{140+120j}{17},\quad I_2=\frac{20-10j}{30-10j}I_1=\frac{110+70j}{17},\quad I_3=I_1-I_2=\frac{30+50j}{17}\quad[\mathrm A].
$$

(3) $I_1=I_2+I_3$ より次の図となる。

![三つのフェーザ電流とベクトル和](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2019/eb_2019_circuit_plot.png)

#### 2

上の節点の電位を $U$ とする。$j\omega L=80j$，$1/(j\omega C)=-50j$ より

$$
\frac{200j-U}{80j}+\frac{200-U}{100}=\frac U{-50j},\qquad U=288-216j\quad[\mathrm V].
$$

各項を計算すると

$$
I_1=5.20+3.60j,\qquad I_2=-0.88+2.16j,\qquad I_3=4.32+5.76j\quad[\mathrm A].
$$

#### 3

$Z_k=R_k/(1+j\omega R_kC_k)$ とすると

$$
\frac VE=\frac{Z_2}{Z_1+Z_2}=\frac{R_2(1+j\omega R_1 C_1)}{R_1+R_2+j\omega R_1R_2(C_1+C_2)}.
$$

分子と分母の定数項と $\omega$ の係数の比が等しいので，条件は $R_1C_1=R_2C_2$ である。

### 問題番号 2

#### 1

(1) 図の矢印は充電の向きなので $i=q'$。$2q'+q=0,\ q(0)=1$ より $q=e^{-t/2}$，$i(t)=-e^{-t/2}/2\ \mathrm A$。

(2) $q(T)=e^{-T/2}$ で，切替え後は $q'+q=0$。したがって $i(t)=-e^{-T/2}e^{-(t-T)}=-e^{T/2-t}\ \mathrm A$。

#### 2

(1) 定常状態では電流は流れず，コンデンサの左側が高電位である。よって $v(0)=10\,\mathrm V$，$i(0)=0\,\mathrm A$。

(2) 図ではスイッチが電池を短絡するので，電池には小さな内部抵抗があると考える。下側の導線を $0\,\mathrm V$ とすると，スイッチを閉じた後，コンデンサの左端は $0\,\mathrm V$，右端は $-v$ となる。図の向きより

$$
i'=-v,\qquad v'=i-v,\qquad i''+i'+i=0.
$$

$i'(0+)=-10$ なので，$\theta=\sqrt3 t/2$ とおけば

$$
i(t)=-\frac{20}{\sqrt3}e^{-t/2}\sin\theta\quad[\mathrm A],\qquad v(t)=-i'(t)=10e^{-t/2}\left(\cos\theta-\frac{\sin\theta}{\sqrt3}\right)\quad[\mathrm V].
$$

#### 3

(1) $i'+i=10\sqrt2\sin(\omega t+\pi/4)$。定常解に $Ae^{-t}$ を加え，$i(0)=0$ とすると，$\varphi=\tan^{-1}\omega$ として

$$
i(t)=\frac{10\sqrt2}{\sqrt{1+\omega^2}}\left\{\sin\left(\omega t+\frac\pi4-\varphi\right)-e^{-t}\sin\left(\frac\pi4-\varphi\right)\right\}\quad[\mathrm A].
$$

(2) 過渡項の係数が零となるには $\varphi=\pi/4$ だから，$\omega=1\,\mathrm{rad/s}$。

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2018年9月・2019年4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
