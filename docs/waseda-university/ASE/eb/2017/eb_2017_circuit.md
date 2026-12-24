---
sidebar_label: "2017年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Superposition-Theorem
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
  - Mathematics.Differential-Equations.Laplace-Transform
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2017年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

1．RLC 直列回路 (series RLC circuit) に，$v(t)=100\sqrt2\sin(\omega t+\frac{\pi}{4})$ [V] の電圧を加えた時，$i(t)=5\sqrt2\sin(\omega t-\frac{\pi}{12})$ [A] の電流が流れた。ただし，$\omega$ は角周波数 (angular frequency) とする。以下の問いに答えよ。

(1) この回路のインピーダンス (impedance) $Z$ とその大きさを求めよ。

(2) $\omega=100\sqrt3$ [rad/s]，$C=0.001$ [F] の時，インダクタンス (inductance) $L$ [H] の値を求めよ。

(3) この回路の有効電力 (active power)，無効電力 (reactive power)，皮相電力 (apparent power)，および，力率 (power factor) を求めよ。

2．図 1 の交流回路 (AC circuit) において以下の問いに答えよ。ただし，電圧源 (voltage source) の周波数は 50 [Hz] とする。

(1) この回路の抵抗 (resistor) の両端電圧 (both end voltage)，ならびにコイル (coil) の両端電圧をそれぞれ求めよ。

(2) 電圧源から見た回路のインピーダンスを求めよ。

(3) フェーザ電流 (phasor current) $I$ とフェーザ電圧 (phasor voltage) $V$ とが同相 (in phase) となるための条件式を $R,L,C$ を用いて求めよ。

![図1 直列の抵抗・コイルと並列のコンデンサ](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2017/eb_2017_circuit_q1.png)

3．図 2 の交流回路において，$E_1$ と $E_2$ は各電圧源のフェーザ電圧，$Z_1$ と $Z_2$ はインピーダンス，$I$ はフェーザ電流を表す。ただし，$Z_1=1+j$ [$\Omega$]，$Z_2=1-j$ [$\Omega$]，$E_1=200\sqrt2$ [V]，$E_2=100\sqrt2$ [V] とする。このとき，フェーザ電流 $I$ を求めよ。

![図2 二電源による電流](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2017/eb_2017_circuit_q2.png)

### 問題番号 2

1．図 1 の回路において $t=t_s$ でスイッチを閉じる。スイッチを閉じる時刻 $t_s$ が以下の二つの場合それぞれにおいて，回路に流れる電流 (current) $i(t),\ t\ge t_s$ [A] を求めよ。

(1) $t_s=0$ の場合

(2) $t_s=\dfrac{\pi}{3\sqrt3}$ の場合

ただし，$e(t)=100\sqrt2\sin\sqrt3t$ [V]，$R=1$ [$\Omega$]，$L=1$ [H] とし，スイッチを閉じる時刻 $t_s$ にコイルに電流は流れていなかったとする。

![図1 交流電源とRL直列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2017/eb_2017_circuit_q3.png)

2．図 2 の回路において $t=0$ でスイッチを閉じる。スイッチを閉じるとき，コイルの電流は零 (zero)，キャパシタの電圧 (voltage) は零であったとして，以下の問に答えよ。

(1) 電流 $i(t),\ t\ge0$ [A] に関する回路方程式 (circuit equation) を示せ。

(2) $C=\tfrac12$ [F]，$R=1$ [$\Omega$]，$L=1$ [H]，$E=1$ [V] であるとき，電流 $i(t),\ t\ge0$ [A] を求めよ。

![図2 直流電源とRLC直列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2017/eb_2017_circuit_q4.png)

3．図 3 の回路において $t=0$ でスイッチを閉じる。スイッチを閉じるとき，コイルの電流は零，キャパシタの電圧は零であったとして，以下の問に答えよ。

(1) 電流 $i_0(t),i(t),\ t\ge0$ [A] に関する連立回路方程式 (simultaneous circuit equation) を示せ。

(2) $C=\tfrac12$ [F]，$R=1$ [$\Omega$]，$L=1$ [H]，$r=\tfrac12$ [$\Omega$]，$E=1$ [V] であるとき，電流 $i(t),\ t\ge0$ [A] を求めよ。

![図3 抵抗とRL枝に流れる電流](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2017/eb_2017_circuit_q5.png)

### 题目描述

#### 问题编号 1

1．在 RLC 串联电路上施加电压 $v(t)=100\sqrt2\sin(\omega t+\frac{\pi}{4})$ [V]，流过电流 $i(t)=5\sqrt2\sin(\omega t-\frac{\pi}{12})$ [A]。设 $\omega$ 为角频率，回答以下问题。

(1) 求电路阻抗 $Z$ 及其大小。

(2) 当 $\omega=100\sqrt3$ [rad/s]，$C=0.001$ [F] 时，求电感 $L$ [H]。

(3) 求电路的有功功率、无功功率、视在功率和功率因数。

2．对于图 1 的交流电路，设电压源的频率为 50 [Hz]。回答以下问题。

(1) 分别求电阻和线圈的端电压。

(2) 求从电压源看入的电路阻抗。

(3) 用 $R,L,C$ 写出电流相量 $I$ 和电压相量 $V$ 同相的条件。

3．图 2 的交流电路中，$E_1,E_2$ 为各电压源的电压相量，$Z_1,Z_2$ 为阻抗，$I$ 为电流相量。设 $Z_1=1+j$ [$\Omega$]，$Z_2=1-j$ [$\Omega$]，$E_1=200\sqrt2$ [V]，$E_2=100\sqrt2$ [V]，求电流相量 $I$。

#### 问题编号 2

1．图 1 的电路在 $t=t_s$ 时闭合开关。分别对以下两个闭合时刻 $t_s$，求流过电路的电流 $i(t),\ t\ge t_s$ [A]。

(1) $t_s=0$。

(2) $t_s=\dfrac{\pi}{3\sqrt3}$。

设 $e(t)=100\sqrt2\sin(\sqrt3t)$ [V]，$R=1$ [$\Omega$]，$L=1$ [H]，开关闭合时刻 $t_s$ 线圈中没有电流。

2．在图 2 电路中，$t=0$ 时闭合开关。设闭合时线圈电流和电容电压均为零，回答下列问题。

(1) 写出关于电流 $i(t),\ t\ge0$ [A] 的电路方程。

(2) 当 $C=\tfrac12$ [F]，$R=1$ [$\Omega$]，$L=1$ [H]，$E=1$ [V] 时，求电流 $i(t),\ t\ge0$ [A]。

3．在图 3 电路中，$t=0$ 时闭合开关。设闭合时线圈电流和电容电压均为零，回答下列问题。

(1) 写出关于电流 $i_0(t),i(t),\ t\ge0$ [A] 的联立电路方程。

(2) 当 $C=\tfrac12$ [F]，$R=1$ [$\Omega$]，$L=1$ [H]，$r=\tfrac12$ [$\Omega$]，$E=1$ [V] 时，求电流 $i(t),\ t\ge0$ [A]。

## **Kai**

### 問題番号 1

#### 1.

(1) 電圧と電流の位相差は $\pi/4+\pi/12=\pi/3$。したがって

$$
Z=\frac{100e^{j\pi/4}}{5e^{-j\pi/12}}=20e^{j\pi/3}=(10+j10\sqrt3)\,\Omega,\qquad |Z|=20\,\Omega.
$$

(2) 虚部を比べると $\omega L-1/(\omega C)=10\sqrt3$ だから

$$
L=\frac{10\sqrt3}{100\sqrt3}+\frac1{(100\sqrt3)^2\cdot0.001}=\frac2{15}\,\mathrm H.
$$

(3) 実効値を使うと皮相電力は $S=100\cdot5=500\,\mathrm{VA}$。よって

$$
P=S\cos\frac\pi3=250\,\mathrm W,\quad Q=S\sin\frac\pi3=250\sqrt3\,\mathrm{var}.
$$

力率は $\cos(\pi/3)=1/2$（遅れ）となる。

#### 2.

(1) $\omega=2\pi\cdot50=100\pi$ とおく。抵抗とコイルには同じ電流 $V/(R+j\omega L)$ が流れるので

$$
V_R=\frac{R}{R+j\omega L}V,\qquad V_L=\frac{j\omega L}{R+j\omega L}V.
$$

(2) この直列部分とコンデンサが並列だから

$$
Z=\frac{(R+j\omega L)/(j\omega C)}{R+j\omega L+1/(j\omega C)}=\frac{R+j\omega L}{1-\omega^2LC+j\omega CR}.
$$

(3) 分母の共役を掛けると，分子の虚部は $\omega[L(1-\omega^2LC)-CR^2]$。これが $0$ ならよいので

$$
L=C\bigl[R^2+(100\pi L)^2\bigr].
$$

#### 3.

重ね合わせの理を使う。$E_2$ を短絡すると，$Z_2$ に流れる電流は

$$
I'=\frac{E_1}{Z_1+Z_1Z_2/(Z_1+Z_2)}\frac{Z_1}{Z_1+Z_2}=\frac{E_1}{Z_1+2Z_2}.
$$

$E_1$ を短絡したときも同様に $I''=E_2/(Z_1+2Z_2)$ となる。下向きを正とすると

$$
I=I'+I''=\frac{300\sqrt2}{3-j}=30\sqrt2(3+j)\,\mathrm A.
$$

### 問題番号 2

#### 1.

スイッチを閉じた後は $i'+i=100\sqrt2\sin(\sqrt3 t)$，初期条件は $i(t_s)=0$。

(1) $t_s=0$ のとき，ラプラス変換して部分分数に分けると

$$
I(s)=\frac{100\sqrt6}{(s+1)(s^2+3)}=25\sqrt6\left(\frac1{s+1}+\frac{1-s}{s^2+3}\right).
$$

よって

$$
i(t)=25\sqrt6\left(e^{-t}-\cos(\sqrt3 t)+\frac1{\sqrt3}\sin(\sqrt3 t)\right)\,\mathrm A.
$$

(2) 定常解を $i_p(t)=50\sqrt2\sin(\sqrt3 t-\pi/3)$ と書く。$t_s=\pi/(3\sqrt3)$ のとき $i_p(t_s)=0$ なので，過渡項を足さなくてよい。

$$
i(t)=50\sqrt2\sin(\sqrt3 t-\pi/3)\,\mathrm A\qquad(t\ge t_s).
$$

#### 2.

(1) コイル，抵抗，キャパシタの電圧を足して

$$
L\frac{di}{dt}+Ri+\frac1C\int_0^t i(u)\,du=E,\qquad i(0)=0.
$$

(2) $I(s)$ を $i(t)$ のラプラス変換とすると

$$
I(s)=\frac{E/s}{Ls+R+1/(Cs)}=\frac1{s^2+s+2}=\frac1{(s+1/2)^2+7/4}.
$$

よって $i(t)=\dfrac{2}{\sqrt7}e^{-t/2}\sin\!\left(\dfrac{\sqrt7}2t\right)\,\mathrm A$。

#### 3.

(1) 中央の枝に上向きに流れる電流は $i_0+i$ だから

$$
\begin{aligned}E&=ri_0(t)+\frac1C\int_0^t(i_0(u)+i(u))\,du,\\E&=Ri(t)+L\frac{di}{dt}+\frac1C\int_0^t(i_0(u)+i(u))\,du.\end{aligned}
$$

ここで $i(0)=0$ である。

(2) 各式をラプラス変換して数値を入れると

$$
\begin{pmatrix}\tfrac12+2/s&2/s\\2/s&s+1+2/s\end{pmatrix}\begin{pmatrix}I_0(s)\\I(s)\end{pmatrix}=\begin{pmatrix}1/s\\1/s\end{pmatrix}.
$$

係数行列の行列式は $(s+2)(s+3)/(2s)$ だから

$$
I(s)=\frac{1/(2s)}{(s+2)(s+3)/(2s)}=\frac1{s+2}-\frac1{s+3}.
$$

したがって $i(t)=(e^{-2t}-e^{-3t})\,\mathrm A$。

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2016年9月入学・2017年4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
