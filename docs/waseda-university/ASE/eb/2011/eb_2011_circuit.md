---
sidebar_label: "2011年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2011年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

1． 電圧源 (voltage source) のフェーザ電圧 (phasor voltage) $E$ と各素子のインピーダンス (impedance) が図1のように与えられた回路において，つぎの問いに答えよ。

(1) フェーザ電流 (phasor current) $I,I_1,I_2$ を求めよ。

(2) $I$ の実効値 (effective value) $|I|$ を最も小さくするキャパシタ (capacitor) $C$ の値を求めよ（$\omega,L,R$ を用いて表せ）。また，このキャパシタを用いた時の $E$ と $I$ のなす角を求めよ。

(3) 抵抗 (resistor) $R$ で消費される平均電力 (average power) を最も大きくする $R$ の値を求めよ（$\omega,L$ を用いて表せ）。

![図1　並列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2011/eb_2011_circuit_fig1.png)

2． 図2の回路は定常状態 (steady state) にあるとして，つぎの問いに答えよ。

(1) 電圧源が $e(t)=E+\sqrt{2}E_e\sin\omega t$ であるとき，電流 $i(t)$ と電圧 $v(t)$ を求めよ。

(2) 電圧源が $e(t)=\sqrt{2}E_{e1}\sin\omega t+\sqrt{2}E_{e3}\sin3\omega t$ であるとき電圧 $v(t)$ を求めよ。

![図2　相互誘導回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2011/eb_2011_circuit_fig2.png)

### 問題番号 2

![図1　スイッチのある直列 RLC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2011/eb_2011_circuit_fig3.png)

図1の回路で $S$ を①に倒して充分時間が経過した後，②に倒した。スイッチ投入まえに初期電荷 (initial charge)，初期電流 (initial current) は無かった。スイッチ投入の時刻をあらためて $t=0$ と置く。(Denote $t=0$ when $S$ is switched to ②)

(i) 回路に流れる電流 $i(t)$ に関して微分・積分方程式 (integro-differential equation) を書け。

(ii) コンデンサの電圧 $v_C(t)$ に関して 2 階 (second order) の微分方程式を書け。

(iii) 条件

$$
R<2\sqrt{\frac LC}
$$

が満たされるとき，問 (i) で得られた方程式を解き，$i(t)$ を求めよ。Laplace 変換でもそれ以外の方法でも可。(You may use Laplace transform or any other method.)

(iv) 問 (iii) でえられた解のグラフの概形を描け。

(v) 時刻 $t$ におけるコンデンサに蓄えられたエネルギーとコイルに蓄えられたエネルギーの和を $E(t)$ とする。$E(t)$ をコンデンサの電圧 $v_C(t)$ とコイルの電流 $i(t)$ で表現せよ。(Express the total energy $E(t)$ in terms of $v_C(t)$ and $i(t)$.)

(vi) 各時刻で

$$
\frac{dE(t)}{dt}=-R(i(t))^2\tag{\#}
$$

が成立することを示せ。これより回路の保持している全エネルギーは単調減少していることが分かる。具体的に $t$ の関数で (#) を示す必要はない。(You don't need to give analytical representations of the quantities with respect to $t$.)

(vii) 単調現象するエネルギーはどこでどのように失われるのか説明せよ。(Explain where and how the energy is lost.)

### 题目描述

#### 题号 1

1． 电压源的电压相量 $E$ 和各元件的阻抗如图 1 所示。回答以下问题。

(1) 求电流相量 $I,I_1,I_2$。

(2) 求使 $I$ 的有效值 $|I|$ 最小的电容 $C$，用 $\omega,L,R$ 表示。求采用此电容时 $E$ 与 $I$ 的夹角。

(3) 求使电阻 $R$ 上消耗的平均功率最大的 $R$，用 $\omega,L$ 表示。

2． 设图 2 中的电路处于稳态。回答以下问题。

(1) 当电源为 $e(t)=E+\sqrt{2}E_e\sin\omega t$ 时，求电流 $i(t)$ 和电压 $v(t)$。

(2) 当电源为 $e(t)=\sqrt{2}E_{e1}\sin\omega t+\sqrt{2}E_{e3}\sin3\omega t$ 时，求电压 $v(t)$。

#### 题号 2

在图 1 电路中，将 $S$ 接至①，经过足够长时间后切至②。最初接通开关前没有初始电荷和初始电流。以切换至②的时刻为 $t=0$。

(i) 写出电路电流 $i(t)$ 满足的积分微分方程。

(ii) 写出电容电压 $v_C(t)$ 满足的二阶微分方程。

(iii) 当 $R<2\sqrt{L/C}$ 时，解 (i) 中的方程，求 $i(t)$。可使用拉普拉斯变换或其他方法。

(iv) 画出 (iii) 中所得解的图像大致形状。

(v) 令 $E(t)$ 表示时刻 $t$ 电容与电感所储能量的总和。用电容电压 $v_C(t)$ 和电感电流 $i(t)$ 表示 $E(t)$。

(vi) 证明每一时刻式 (#) 都成立，即 $dE(t)/dt=-R(i(t))^2$。由此可知电路储存的总能量单调递减。无需将式 (#) 写成关于 $t$ 的显式函数。

(vii) 说明逐渐减少的能量在何处以何种方式损失。

## **Kai**

### 問題番号 1

#### 1. (1)

各枝の電圧は $E$ だから

$$
I_1=j\omega CE,\qquad I_2=\frac E{R+j\omega L},\qquad I=I_1+I_2.
$$

#### 1. (2)

通分して絶対値をとると

$$
|I|^2=\frac{|E|^2}{R^2+\omega^2L^2}\left[(1-\omega^2LC)^2+(\omega CR)^2\right].
$$

角括弧の中は $C$ の二次式である。微分して $0$ とおけば $L(1-\omega^2LC)=CR^2$。よって

$$
C=\frac L{R^2+\omega^2L^2}.
$$

このとき $I/E=R/(R^2+\omega^2L^2)$ は正の実数なので，なす角は $0$。

#### 1. (3)

平均電力は $P=R|I_2|^2$ より

$$
\frac{dP}{dR}=|E|^2\frac{\omega^2L^2-R^2}{(R^2+\omega^2L^2)^2}.
$$

$R=\omega L$ で正から負に変わるので，このとき最大。

#### 2. (1)

二次側は開放なので一次側は $Ri+L\,di/dt=e(t)$。$D_n=\sqrt{R^2+(n\omega L)^2}$，$\theta_n=\tan^{-1}(n\omega L/R)$ とおく。直流分と交流分を足すと

$$
i(t)=\frac ER+\frac{\sqrt2 E_e}{D_1}\sin(\omega t-\theta_1).
$$

コイルの上端同士を同名端子とすれば

$$
v(t)=M\frac{di}{dt}=\frac{\sqrt2\omega M E_e}{D_1}\cos(\omega t-\theta_1).
$$

#### 2. (2)

基本波と第 3 高調波を別々に計算して足す。第 3 高調波は微分すると $3\omega$ が掛かるので

$$
v(t)=\sqrt2\omega M\left[\frac{E_{e1}}{D_1}\cos(\omega t-\theta_1)+\frac{3E_{e3}}{D_3}\cos(3\omega t-\theta_3)\right].
$$

図に極性の印がないので，上端同士が異名端子なら (1)，(2) とも $v(t)$ の符号が逆になる。

### 問題番号 2

#### (i)

①で十分時間が経ったので，②に切り替えたときは $i(0)=0$，$v_C(0)=E$ である。電源が外れるから

$$
L\frac{di}{dt}+Ri+E+\frac1C\int_0^t i(u)\,du=0.
$$

#### (ii)

$i=C\,dv_C/dt$ より

$$
LC\frac{d^2v_C}{dt^2}+RC\frac{dv_C}{dt}+v_C=0.
$$

#### (iii)

$\alpha=R/(2L)$，$\omega_d=\sqrt{1/(LC)-\alpha^2}$ とおく。題意より $\omega_d>0$。(i) をラプラス変換すると

$$
\left(Ls+R+\frac1{Cs}\right)I(s)=-\frac Es,\qquad I(s)=-\frac{E/L}{(s+\alpha)^2+\omega_d^2}.
$$

したがって

$$
i(t)=-\frac{E}{L\omega_d}e^{-\alpha t}\sin(\omega_dt)\quad(t\ge0).
$$

#### (iv)

初めの傾きは $-E/L$。$t=k\pi/\omega_d$（$k=0,1,\ldots$）で $0$ となり，振幅は指数的に減る。図は $\alpha/\omega_d=0.13$ の例。

![放電電流とその包絡線](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2011/eb_2011_circuit_decay.png)

#### (v)

$$
E(t)=\frac12 Cv_C(t)^2+\frac12 Li(t)^2.
$$

#### (vi)

両辺を微分し，$v_L=L\,di/dt$ と $v_C+v_L=-Ri$ を使うと

$$
\frac{dE(t)}{dt}=Cv_C\frac{dv_C}{dt}+Li\frac{di}{dt}=i(v_C+v_L)=-Ri^2.
$$

#### (vii)

抵抗 $R$ でジュール熱に変わる。単位時間に失われるエネルギーは $Ri^2$ である。

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2010年度9月入学・2011年度4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
