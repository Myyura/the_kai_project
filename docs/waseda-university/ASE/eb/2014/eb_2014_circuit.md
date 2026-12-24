---
sidebar_label: "2014年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
  - Mathematics.Fourier-Analysis.Fourier-Series
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Mathematics.Differential-Equations.Laplace-Transform
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2014年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

以下の問に答えなさい。

(1) 図 1 のような RLC 直列共振回路 (series RLC circuit) を考える。この回路のインピーダンス (impedance) $Z$ を求めよ。

![図 1　RLC 直列共振回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2014/eb_2014_circuit_series.png)

(2) 前問 (1) の回路の共振角周波数 (resonance angular frequency) $\omega_0$，電流 (current) の実効値 (effective value) が最大のときの $1/\sqrt2$ となる 2 つの角周波数 $\omega_1,\omega_2$（$\omega_1<\omega_2$），および $Q$ 値（尖鋭度，Q factor, quality factor）を求めよ。

(3) 周期 (period) $T$，振幅 (amplitude) $V$ の正弦波 (sine wave) を半波整流 (half-wave rectification，図 2)，および全波整流 (full-wave rectification，図 3) して得られる波形のフーリエ級数 (Fourier series)

$$
f(t)=\frac{a_0}2+\sum_{n=1}^{\infty}\bigl(a_n\cos(n\omega t)+b_n\sin(n\omega t)\bigr),\quad \omega=\frac{2\pi}T
$$

を求めよ。

![図 2　半波整流，図 3　全波整流](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2014/eb_2014_circuit_rectified.png)

(4) 前問 (3) の 2 種類の波形を RLC 直列共振回路の電源 (power supply) $E(t)$ として用いることを考える。このとき，周期 $T$ は前問 (2) で求めた共振角周波数と一致するように定める $(T=2\pi/\omega_0)$。$Q$ 値が十分大きいとき，回路を流れる電流 $I(t)$ の波形がどうなるか，半波整流と全波整流のそれぞれの場合について論じなさい。

(5) 半波整流および全波整流した波形を電源 $E(t)$ として入力したとき，$R$ を流れる電流 $I(t)$ が近似的に理想的直流 (direct current) となるようにするには回路に用いる素子 $L,C$ をどのように選べばよいか。できるだけ単純な場合を想定して説明しなさい。

### 問題番号 2

図 1 の回路を考える。$v_C,v_L$ は，各々コンデンサ (capacitor)，コイル (inductor) の電圧 (voltage) である。

![図 1　LC 回路と電圧の極性](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2014/eb_2014_circuit_lc.png)

(1) 電流 (current) $i(t)$ を記述する方程式を書きなさい。

(2) 初期電流 $i(0)$，初期電荷 $q(0)$，を考慮し，電流 $i(t)$ を式で求めなさい。Laplace 変換を用いてもそれ以外の方法でもよいが，用いた手法を明示し，結果の導出に至る道筋を示しなさい。

(3) コイル電圧 $v_L(t)$ を式で求めなさい。Laplace 変換を用いてもそれ以外の方法でもよいが，用いた手法を明示し，結果の導出に至る道筋を示しなさい。

(4) $C$ に蓄えられるエネルギー (energy) をその両端電圧 $v_C(t)$ で表し，また $L$ に蓄えられるエネルギーをその電流 $i(t)$ で表しなさい。

(5) $C$ に蓄えられるエネルギーと $L$ に蓄えられるエネルギーの和を $E(t)$ と書くとき，

$$
\frac{dE(t)}{dt}=0\tag{\#}
$$

がみたされることを示しなさい。$i(t),v_C(t)$ を時間の関数として陽に記述しなくてよい。また式（#）の物理的な意味を述べなさい。

(6) 何らかの工夫をして初期電流 $i(0)=5\,[\mathrm A]$，初期電荷 $q(0)=0\,[\mathrm C]$ を与えることができたとする。$C=0.01\,[\mu\mathrm F],\ L=10\,[\mathrm{mH}]$，のとき電流 $i(t)$ を求め，その絶対値の最大値を求めなさい。

(7) コイル電圧 $v_L(t)$ の絶対値の最大値を求めなさい。

(8) この回路そのもの，あるいは類似の回路を用いて現実的な場面への応用可能性を論じなさい。式はなくてもよい。もちろん図はあってよい。

### 题目描述

#### 题号 1

回答以下问题。

(1) 考虑图 1 的 RLC 串联谐振回路。求阻抗 $Z$。

(2) 求 (1) 中回路的谐振角频率 $\omega_0$、电流有效值为最大值的 $1/\sqrt2$ 时的两个角频率 $\omega_1,\omega_2$（$\omega_1<\omega_2$），以及品质因数 $Q$。

(3) 周期为 $T$、振幅为 $V$ 的正弦波经半波整流和全波整流后，得到图 2 和图 3 的波形。求两者的傅里叶级数。

$$
f(t)=\frac{a_0}2+\sum_{n=1}^{\infty}\bigl(a_n\cos(n\omega t)+b_n\sin(n\omega t)\bigr),\quad \omega=\frac{2\pi}T.
$$

(4) 将 (3) 中的两种波形分别作为 RLC 串联谐振回路的电源 $E(t)$。取周期 $T=2\pi/\omega_0$，与 (2) 的谐振角频率对应。$Q$ 足够大时，分别讨论半波和全波整流时的电流波形 $I(t)$。

(5) 分别用半波和全波整流后的波形作电源 $E(t)$，如何选取元件 $L,C$，使流过 $R$ 的电流 $I(t)$ 近似为理想直流？请以尽可能简单的情形说明。

#### 题号 2

考虑图 1 的电路。$v_C,v_L$ 分别表示电容和电感两端的电压。

(1) 写出描述电流 $i(t)$ 的方程。

(2) 考虑初始电流 $i(0)$ 和初始电荷 $q(0)$，求 $i(t)$ 的表达式。可以用拉普拉斯变换或其他方法，请说明方法和推导过程。

(3) 求电感电压 $v_L(t)$。可以用拉普拉斯变换或其他方法，请说明方法和推导过程。

(4) 分别用 $v_C(t)$ 和 $i(t)$ 表示电容和电感储存的能量。

(5) 用 $E(t)$ 表示电容与电感所储能量之和。证明式（#）$dE(t)/dt=0$ 并说明物理意义。无须写出 $i(t),v_C(t)$ 随时间变化的显式表达式。

(6) 设能使初始电流 $i(0)=5\,\mathrm A$，初始电荷 $q(0)=0\,\mathrm C$。给定 $C=0.01\,\mu\mathrm F,\ L=10\,\mathrm{mH}$，求 $i(t)$ 及其绝对值的最大值。

(7) 求电感电压 $v_L(t)$ 的绝对值的最大值。

(8) 讨论该电路或类似电路在实际场景中的应用。可以不写公式，也可以画图。

## **Kai**

### 問題番号 1

#### (1)，(2)

直列だから $Z=R+j(\omega L-1/(\omega C))$。虚部が 0 のとき電流が最大となるので $\omega_0=1/\sqrt{LC}$。

振幅が一定の電圧源を考える。電流が最大値の $1/\sqrt2$ になる条件は $|Z|^2=2R^2$，すなわち $\omega L-1/(\omega C)=\pm R$。各式の正の根をとると

$$
\omega_{1,2}=\frac{\sqrt{R^2+4L/C}\mp R}{2L}.
$$

よって $\omega_2-\omega_1=R/L$ だから $Q=\omega_0/(\omega_2-\omega_1)=\sqrt{L/C}/R$。

#### (3)

まず全波整流を考える。$f_{\rm F}=V|\sin\omega t|$ は偶関数で周期が $T/2$ なので，定数項と偶数次の余弦項だけが残る。$x=\omega t$ とおき，積和公式を使えば

$$
a_{2m}=\frac{2V}{\pi}\int_0^\pi\sin x\cos(2mx)\,dx=\frac{4V}{\pi(1-4m^2)}\quad(m\ge0).
$$

したがって

$$
f_{\rm F}(t)=\frac{2V}{\pi}+\frac{4V}{\pi}\sum_{m=1}^{\infty}\frac{\cos(2m\omega t)}{1-4m^2}.
$$

半波整流は $f_{\rm H}(t)=(f_{\rm F}(t)+V\sin\omega t)/2$ なので

$$
f_{\rm H}(t)=\frac{V}{\pi}+\frac V2\sin\omega t+\frac{2V}{\pi}\sum_{m=1}^{\infty}\frac{\cos(2m\omega t)}{1-4m^2}.
$$

#### (4)

定常状態を考える。直流は直列の $C$ が遮る。また $Z(n\omega_0)=R\{1+jQ(n-1/n)\}$ だから，$Q$ が大きいと基本波に比べて高調波は流れにくい。

半波整流では共振する基本波が残り，$I(t)\simeq V\sin(\omega_0t)/(2R)$ となる。全波整流には基本波がないので電流は $V/R$ に比べて小さく，主に $2\omega_0$ の成分が残る。

#### (5)

図 1 のまま有限の $C$ を直列に入れると，1 周期に電荷が元に戻るので平均電流は 0 である。従って 0 でない直流は得られない。

最も単純には $C$ を短絡し，$L$ を直列に残す。半波なら $\omega L\gg R$，全波なら $2\omega L\gg R$ とすれば交流分が小さくなる。定常電流はそれぞれ $V/(\pi R)$，$2V/(\pi R)$ に近づく。さらに平滑にするには $R$ と並列に大きな $C$ を入れ，LC の共振周波数を最低の交流成分より十分低くする。

### 問題番号 2

#### (1)

図の正極側の電荷を $q=Cv_C$ とする。$dq/dt=i,\ v_L+v_C=0$ より

$$
L\frac{di}{dt}+\frac1C\left(q(0)+\int_0^t i(u)\,du\right)=0.
$$

#### (2)

$\omega_0=1/\sqrt{LC}$ とおく。(1) をラプラス変換すると

$$
L(sI-i(0))+\frac{q(0)+I}{Cs}=0.
$$

したがって

$$
I(s)=\frac{s\,i(0)-\omega_0^2q(0)}{s^2+\omega_0^2}.
$$

逆変換すれば $i(t)=i(0)\cos\omega_0t-\omega_0q(0)\sin\omega_0t$。

#### (3)

(2) を時間で微分し，$v_L=L\,di/dt$ を用いる。

$$
v_L(t)=-\sqrt{\frac LC}\,i(0)\sin\omega_0t-\frac{q(0)}C\cos\omega_0t.
$$

#### (4)，(5)

電気エネルギーは $W_C=Cv_C^2/2$，磁気エネルギーは $W_L=Li^2/2$。従って

$$
\frac{dE}{dt}=Cv_C\frac{dv_C}{dt}+Li\frac{di}{dt}=i(v_C+v_L)=0.
$$

電界と磁界の間でエネルギーが移り変わる。抵抗による損失がないので，和は一定である。

#### (6)，(7)

$C=10^{-8}\,\mathrm F,\ L=10^{-2}\,\mathrm H$ より $\omega_0=10^5\,\mathrm{rad/s}$。よって

$$
i(t)=5\cos(10^5t)\,[\mathrm A],\qquad \max|i|=5\,\mathrm A.
$$

$v_L=-5000\sin(10^5t)\,[\mathrm V]$ だから $\max|v_L|=5\,\mathrm{kV}$。

#### (8)

コイルに蓄えた磁気エネルギーをコンデンサに移せば，短時間だけ高い電圧を作れる。たとえば点火回路では，スイッチを切り換えてコイルの電流を急に変え，高電圧で火花を飛ばす。

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2013年度9月入学・2014年度4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
