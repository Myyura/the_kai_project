---
sidebar_label: "2013年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Mathematics.Differential-Equations.Laplace-Transform
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2013年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

図 1 の回路について次に答えよ。途中計算も示せ。

![図 1　端子 ab の並列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2013/eb_2013_circuit_ab.png)

(1) ab から見た admittance $Y$ を $a+jb$ の形で求めよ。

(2) $R_1=0$ の時，この回路の共振 (resonance) 条件を定義し，共振周波数 (resonant frequency) $f_0$ を求めよ。

(3) $R_1=0$ の時，admittance の絶対値 $|Y|$ の逆数が，その最大値の $1/\sqrt2$ になる周波数 $f_1,f_2$ を求めよ。

(4) $R_1=0$ の時，ab に電圧源 (voltage source) $E(\omega)$ を接続した時 $R_2$ 両端の電圧の絶対値を，$\omega$ の関数としてその概形を描け。ただし $|E(\omega)|$ は $\omega$ に依存せず一定とする。

(5) $R_1=0$ の時，ab に電流源 (current source) $J(\omega)$ を接続した。この時 $R_2$ 両端の電圧の絶対値を，$\omega$ の関数としてその概形を描け。ただし $|J(\omega)|$ は $\omega$ に依存せず一定とする。

(6) 一般に電流源とはどのようなものか，電圧源との対比で述べよ。

(7) $R_1=0$ の時，共振時における $L$ と $C$ が形成する並列 admittance $Y(\omega_0)$ を求めよ。

(8) $R_2=\infty,\ R_1\ne0$ とする。$\operatorname{imaginary\ part}\{Y(\omega)\}=0$ をこの回路の共振条件とする時，共振周波数を求めよ。

(9) $R_2$ を電流源 $J$ に置き換える（図 2）。このとき ab から見た Thevenin 等価電源 $E_0$ を $J/(\alpha+j\beta)$ の形で求めよ。また ab から見た Thevenin 等価 impedance $Z_0$ を $(\gamma+j\delta)/(\alpha+j\beta)$ の形で求めよ。

![図 2　電流源を接続した回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2013/eb_2013_circuit_source.png)

### 問題番号 2

#### ［1］

図 1 の回路において $t=0$ でスイッチ (switch) を閉じるとき，以下の問いに答えよ。ただし，コイル (coil) の初期電流 (initial current) は零 (zero) とし，キャパシタ (capacitor) の初期電荷 (initial charge) は図の向きに $q(0)$ とする。

![図 1　RLC 直列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2013/eb_2013_circuit_series.png)

(1) 図 1 に示した電流 (current) $i(t),\ t>0$ が満たす方程式 (equation) を示せ。

(2) 初期電荷を零 $(q(0)=0)$ とするとき，以下の二通りの場合に，電流 $i(t),\ t>0\,[\mathrm A]$ を求めよ。

ケース（i）$E=10\,\mathrm V,\ R=2\,\Omega,\ L=1\,\mathrm H,\ C=(1/2)\,\mathrm F$

ケース（ii）$E=10\,\mathrm V,\ R=6\,\Omega,\ L=1\,\mathrm H,\ C=(1/2)\,\mathrm F$

(3) 初期電荷 $q(0)$ をある値にとると，上記のケース（i）及び（ii）のいずれの場合にも電流は流れず，$i(t)=0,\ t>0$ であった。この場合の初期電荷の値 $q(0)\,[\mathrm C]$ を求めよ。

#### ［2］

図 2 の回路において $t=0$ でスイッチを閉じるとき，以下の問いに答えよ。ただし，コイルの初期電流及びキャパシタの初期電荷はともに零とする。

![図 2　抵抗と並列 LC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2013/eb_2013_circuit_parallel.png)

(1) 抵抗器 (resistor) に流れる電流 $i_{R'}$ を，電源 (source) の電圧 (voltage) $E'$，抵抗 (resistance) $R'$，並びに図 2 に示した電圧 $v$ を用いて表せ。

(2) 電圧 $v(t),\ t>0$ が満たす方程式を示せ。

(3) $R'=1\,\Omega$ の場合に，電圧 $v(t),\ t>0\,[\mathrm V]$ の波形 (waveform) が，上の問題［1］(2) のケース（i）で求めた電流 $i(t),\ t>0\,[\mathrm A]$ の波形と一致する（すなわち，$v(t)=i(t),\ t>0$ となる）ように，$E'\,[\mathrm V],\ L'\,[\mathrm H],\ C'\,[\mathrm F]$ の値を定めよ。

### 题目描述

#### 题号 1

对图 1 电路回答下列问题，写出计算过程。

(1) 把从 ab 端看入的导纳 $Y$ 写成 $a+jb$ 的形式。

(2) 当 $R_1=0$ 时，定义谐振条件并求谐振频率 $f_0$。

(3) 当 $R_1=0$ 时，求导纳模的倒数 $1/|Y|$ 等于其最大值的 $1/\sqrt2$ 时的频率 $f_1,f_2$。

(4) 当 $R_1=0$ 时，在 ab 端接电压源 $E(\omega)$。设 $|E(\omega)|$ 与 $\omega$ 无关，画出 $R_2$ 两端电压的模随 $\omega$ 变化的曲线。

(5) 当 $R_1=0$ 时，在 ab 端接电流源 $J(\omega)$。设 $|J(\omega)|$ 与 $\omega$ 无关，画出 $R_2$ 两端电压的模随 $\omega$ 变化的曲线。

(6) 一般而言，什么是电流源？与电压源对比说明。

(7) 当 $R_1=0$ 时，求谐振时 $L$ 和 $C$ 构成的并联导纳 $Y(\omega_0)$。

(8) 设 $R_2=\infty,\ R_1\ne0$。取 $\operatorname{Im}Y(\omega)=0$ 为谐振条件，求谐振频率。

(9) 将 $R_2$ 换成电流源 $J$，如图 2。求从 ab 端看入的戴维南等效电压源 $E_0$ 和等效阻抗 $Z_0$，分别写成 $J/(\alpha+j\beta)$ 和 $(\gamma+j\delta)/(\alpha+j\beta)$ 的形式。

#### 题号 2

##### ［1］

在图 1 的电路中于 $t=0$ 闭合开关。电感初始电流为零，电容按图示极性带有初始电荷 $q(0)$。

(1) 写出图 1 电流 $i(t)$ 在 $t>0$ 时满足的方程。

(2) 当 $q(0)=0$ 时，分别求下列两种情况下 $t>0$ 时的电流 $i(t)\,[\mathrm A]$。

（i）$E=10\,\mathrm V,\ R=2\,\Omega,\ L=1\,\mathrm H,\ C=(1/2)\,\mathrm F$。

（ii）$E=10\,\mathrm V,\ R=6\,\Omega,\ L=1\,\mathrm H,\ C=(1/2)\,\mathrm F$。

(3) 选取某一初始电荷使两种情况下 $t>0$ 时均无电流，即 $i(t)=0$。求 $q(0)\,[\mathrm C]$。

##### ［2］

在图 2 的电路中于 $t=0$ 闭合开关。电感初始电流和电容初始电荷均为零。

(1) 用电源电压 $E'$、电阻 $R'$ 和图 2 的电压 $v$ 表示电阻电流 $i_{R'}$。

(2) 写出电压 $v(t)$ 在 $t>0$ 时满足的方程。

(3) 设 $R'=1\,\Omega$。选取 $E'\,[\mathrm V],L'\,[\mathrm H],C'\,[\mathrm F]$，使 $t>0$ 时 $v(t)\,[\mathrm V]$ 的波形和［1］(2)（i）的 $i(t)\,[\mathrm A]$ 相同，即 $v(t)=i(t)$。

## **Kai**

### 問題番号 1

#### (1)

並列だから各枝のアドミタンスを足す。$D=R_1^2+\omega^2L^2$ とおくと

$$
\begin{aligned}Y&=\frac1{R_1+j\omega L}+j\omega C+\frac1{R_2}\\&=\frac{R_1}D+\frac1{R_2}+j\omega\left(C-\frac LD\right).\end{aligned}
$$

#### (2)，(3)

$R_1=0$ では $Y=1/R_2+jB,\ B=\omega C-1/(\omega L)$。共振とは $B=0$ となり，端子電圧と全電流が同相になることである。よって

$$
\omega_0=1/\sqrt{LC},\qquad f_0=1/(2\pi\sqrt{LC}).
$$

$1/|Y|$ は共振時に最大値 $R_2$ をとる。$1/|Y|=R_2/\sqrt2$ なら $B^2=1/R_2^2$ なので，$B=\pm1/R_2$ を解いて正の根をとると

$$
f_{1,2}=\frac1{2\pi}\left(\sqrt{\frac1{LC}+\frac1{4C^2R_2^2}}\mp\frac1{2CR_2}\right).
$$

#### (4)，(5)

電圧源の場合，$R_2$ は電源と並列なので $|V_{R_2}|=|E|$ で一定である。電流源の場合は

$$
|V_{R_2}|=\frac{|J|}{\sqrt{1/R_2^2+B^2}}.
$$

$\omega=\omega_0$ で最大値 $R_2|J|$ をとり，低周波と高周波の両端で 0 に近づく。上が (4)，下が (5) である。

![電圧源と電流源による抵抗の端子電圧](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2013/eb_2013_circuit_response.png)

#### (6)

理想電流源は端子電圧によらず決まった電流を流し，内部抵抗は無限大である。理想電圧源は電流によらず決まった電圧を保ち，内部抵抗は 0 である。

#### (7)

$L,C$ の 2 枝だけなら $Y(\omega_0)=j(\omega_0 C-1/(\omega_0L))=0$。$R_2$ も含む回路全体では $1/R_2$ となる。

#### (8)

(1) で虚部を 0 とすると，$\omega>0$ では $R_1^2+\omega^2L^2=L/C$。したがって

$$
f_0=\frac1{2\pi}\sqrt{\frac1{LC}-\frac{R_1^2}{L^2}}\qquad (L>CR_1^2).
$$

$L\le CR_1^2$ では正の共振周波数はない。

#### (9)

電流源以外の部分のアドミタンスを $\alpha+j\beta$ とおくと

$$
\alpha=\frac{R_1}{D},\qquad\beta=\omega\left(C-\frac LD\right).
$$

開放電圧は $E_0=J/(\alpha+j\beta)$。電流源を開放して見たインピーダンスは $Z_0=(1+j0)/(\alpha+j\beta)$ なので，$\gamma=1,\ \delta=0$。

### 問題番号 2

#### ［1］

(1) コンデンサの電荷は $q(0)+\int_0^t i(u)\,du$ だから，閉回路の電圧の和より

$$
L\frac{di}{dt}+Ri+\frac1C\left(q(0)+\int_0^t i(u)\,du\right)=E,\qquad i(0)=0.
$$

(2) $q(0)=0$ としてラプラス変換すると

$$
I(s)=\frac{E}{Ls^2+Rs+1/C}.
$$

（i）$I(s)=10/((s+1)^2+1)$ より $i(t)=10e^{-t}\sin t\,[\mathrm A]$。

（ii）$I(s)=10/((s+3)^2-7)$。部分分数に分けて戻すと

$$
i(t)=\frac5{\sqrt7}\left(e^{(-3+\sqrt7)t}-e^{(-3-\sqrt7)t}\right)\quad[\mathrm A].
$$

(3) 電流が 0 ならコンデンサの電圧が電源電圧と等しい。よって $q(0)=CE=5\,\mathrm C$。

#### ［2］

(1) 抵抗の両端の電圧より $i_{R'}=(E'-v)/R'$。

(2) 電流を 2 枝に分けると

$$
\frac{E'-v(t)}{R'}=C'\frac{dv}{dt}+\frac1{L'}\int_0^t v(u)\,du,\qquad v(0)=0.
$$

(3) $R'=1$ とし，ラプラス変換すると

$$
V(s)=\frac{E'/C'}{s^2+s/C'+1/(L'C')}.
$$

［1］(2)（i）の $I(s)$ と係数を比べると $1/C'=2,\ 1/(L'C')=2,\ E'/C'=10$。したがって $E'=5\,\mathrm V,\ L'=1\,\mathrm H,\ C'=0.5\,\mathrm F$。

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2012年度9月入学・2013年度4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
