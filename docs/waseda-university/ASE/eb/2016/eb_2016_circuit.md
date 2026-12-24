---
sidebar_label: "2016年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Superposition-Theorem
  - Mathematics.Differential-Equations.Laplace-Transform
  - Electrical-Electronic.Circuits.Resistor-Capacitor-Charging-and-Discharging
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2016年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

1．図 1 の交流回路 (AC circuit) において，以下の問いに答えよ。

(1) 端子 (terminal) $aa'$ からみたインピーダンス (impedance) を求めよ。

(2) 端子 $aa'$ に加えるフェーザ電圧 (phasor voltage) を $E$ とするとき，フェーザ電流 (phasor current) $I'$ をフェーザ電流 $I$ 及び $\omega C,R,\omega L$ を用いて表せ。

(3) $I$ と $E$ が同相 (in phase) で，$I'$ が $I$ より（したがって $E$ より）$45^\circ$ 遅れ (lag)，かつ $R^2+(\omega L)^2=1$ を満たすように $R,\omega L$ 及び $\omega C$ を決定せよ。

![図1 端子とフェーザ電流の向き](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2016/eb_2016_circuit_q1.svg)

2．図 2 の回路が定常状態 (steady state) にあるとして，以下の問いに答えよ。

(1) 電源電圧 (source voltage) が正弦波 (sin-wave) 交流 $e_1(t)=e_2(t)=e_3(t)=\sqrt2 E_e\sin\omega t$ のとき，図に示す端子 $aa'$ の端子電圧の瞬時値 (simultaneous value) $v(t)$ を求めよ。

(2) 電源電圧が直流 (DC) $e_1(t)=e_2(t)=e_3(t)=E$ のときの端子電圧の瞬時値 $v(t)$ を求めよ。

(3) 電源電圧が交流 $e_1(t)=e_2(t)=\sqrt2 E_e\sin\omega t$ 及び直流 $e_3(t)=E$ であるときの端子電圧の瞬時値 $v(t)$ を求めよ。ただし，$(\omega C)^{-1}=R=\omega L$ が満たされているとする。

(4) (3) において，端子 $aa'$ に抵抗 $r$ を接続したとき，この抵抗に（$a$ から $a'$ の向きに）流れる電流の瞬時値 $i(t)$ を求めよ。

![図2 電圧源をもつ三つの並列枝](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2016/eb_2016_circuit_q2.svg)

### 問題番号 2

1．次の関数について，そのラプラス変換 (Laplace Transformation) を求めよ。

(1) $f(t)=e^{-at}$

(2) $f(t)=te^{-at}$

(3) $f(t)=\sin\omega t$

(4) $f(t)=e^{-at}\sin\omega t$

なお，導出過程 (derivation process) は記述しなくても良い。

2．図の回路を考える。

![スイッチと並列RC回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2016/eb_2016_circuit_q3.svg)

スイッチ (switch) を 1 の端子 (terminal) に接続し，充分時間が経過してからスイッチを 2 の端子に切替えた。切替えた時刻を $t=0$ とするとき，$t\ge0$ におけるコンデンサの電荷 $q(t)$ を求めよ。

3．図の回路 (circuit) を考える。

![RLC直列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2016/eb_2016_circuit_q4.png)

(1) 電荷 (electric charge) $q(t)$ に関する回路方程式 (circuit equation) を求めよ。

(2) 回路のパラメータ (parameter) が以下で与えられるものとする。

$$
R=3\,[\Omega],\quad L=1\,[\mathrm H],\quad C=0.5\,[\mathrm F],\quad e(t)=1\,[\mathrm V],\quad q(0)=0\,[\mathrm C],\quad \dot q(0)=0\,[\mathrm{C/s}].
$$

$t\ge0$ におけるコンデンサ (capacitor) の電荷 $q(t)$ を求めよ。

(3) 回路のパラメータ (parameter) が以下で与えられるものとする。

$$
R=0.5\,[\Omega],\quad L=0\,[\mathrm H],\quad C=2\,[\mathrm F],\quad e(t)=1\,[\mathrm V],\quad q(0)=1\,[\mathrm C].
$$

$t\ge0$ におけるコンデンサの電荷 $q(t)$ を求めよ。

### 题目描述

#### 问题编号 1

1．针对图 1 的交流电路回答以下问题。

(1) 求从端子 $aa'$ 看入的阻抗。

(2) 设加在端子 $aa'$ 上的电压相量为 $E$，用电流相量 $I$ 及 $\omega C,R,\omega L$ 表示电流相量 $I'$。

(3) 确定 $R,\omega L,\omega C$，使 $I$ 与 $E$ 同相，$I'$ 比 $I$（也就比 $E$）滞后 $45^\circ$，且 $R^2+(\omega L)^2=1$。

2．设图 2 的电路处于稳态，回答下列问题。

(1) 当电源电压为正弦交流 $e_1(t)=e_2(t)=e_3(t)=\sqrt2 E_e\sin\omega t$ 时，求图中端子 $aa'$ 间电压的瞬时值 $v(t)$。

(2) 当电源电压为直流 $e_1(t)=e_2(t)=e_3(t)=E$ 时，求端电压的瞬时值 $v(t)$。

(3) 当电源电压分别为交流 $e_1(t)=e_2(t)=\sqrt2 E_e\sin\omega t$ 和直流 $e_3(t)=E$ 时，求端电压的瞬时值 $v(t)$。设 $(\omega C)^{-1}=R=\omega L$。

(4) 在 (3) 中，若在端子 $aa'$ 间接入电阻 $r$，求流过它的电流（方向由 $a$ 到 $a'$）的瞬时值 $i(t)$。

#### 问题编号 2

1．求下列函数的拉普拉斯变换。

(1) $f(t)=e^{-at}$

(2) $f(t)=te^{-at}$

(3) $f(t)=\sin\omega t$

(4) $f(t)=e^{-at}\sin\omega t$

可以不写推导过程。

2．考虑图中电路。

开关接端子 1 足够长时间后切换到端子 2。令切换时刻为 $t=0$，求 $t\ge0$ 时电容上的电荷 $q(t)$。

3．考虑下图电路。

(1) 写出关于电荷 $q(t)$ 的电路方程。

(2) 设电路参数如下。

$$
R=3\,[\Omega],\quad L=1\,[\mathrm H],\quad C=0.5\,[\mathrm F],\quad e(t)=1\,[\mathrm V],\quad q(0)=0\,[\mathrm C],\quad \dot q(0)=0\,[\mathrm{C/s}].
$$

求 $t\ge0$ 时电容上的电荷 $q(t)$。

(3) 设电路参数如下。

$$
R=0.5\,[\Omega],\quad L=0\,[\mathrm H],\quad C=2\,[\mathrm F],\quad e(t)=1\,[\mathrm V],\quad q(0)=1\,[\mathrm C].
$$

求 $t\ge0$ 时电容上的电荷 $q(t)$。

## **Kai**

### 問題番号 1

#### 1.

(1) $r$ の先はコンデンサと $RL$ 直列回路の並列接続である。$D=1-\omega^2LC+j\omega CR$ とおくと

$$
Z=r+\frac{(R+j\omega L)/(j\omega C)}{R+j\omega L+1/(j\omega C)}=r+\frac{R+j\omega L}{D}.
$$

(2) 分流則より

$$
I'=\frac{1/(j\omega C)}{R+j\omega L+1/(j\omega C)}I=\frac{I}{1-(\omega L)(\omega C)+j(\omega C)R}.
$$

(3) $I'$ が $I$ より $45^\circ$ 遅れるので，$D$ の実部と虚部は等しく正である。すなわち $1-\omega^2LC=\omega CR$。また $I'=E/(rD+R+j\omega L)$ で，$E$ に対しても $45^\circ$ 遅れるから

$$
r\omega CR+R=r\omega CR+\omega L.
$$

よって $R=\omega L$。$R^2+(\omega L)^2=1$ と合わせれば

$$
R=\omega L=\frac1{\sqrt2}\,\Omega,\qquad \omega C=\frac1{R+\omega L}=\frac1{\sqrt2}\,\mathrm S.
$$

#### 2.

(1) 三つの電源電圧が等しいので，枝に電流が流れず，各素子の電圧降下は $0$。端子には電源電圧がそのまま現れる。

$$
v(t)=\sqrt2 E_e\sin\omega t.
$$

(2) 直流ではコイルは短絡とみなせるので $v(t)=E$。

(3) 直流と交流の寄与を分ける。直流分はコイルの枝で決まり $E$。交流分については $e_3$ を短絡する。端子電圧の交流フェーザを $V$ とすると

$$
\frac jR(V-E_e)+\frac1R(V-E_e)-\frac jR V=0.
$$

よって $V=(1+j)E_e$。正弦波を基準にして瞬時値に戻すと

$$
v(t)=E+2E_e\sin(\omega t+\pi/4).
$$

(4) 直流分は $E/r$。(3) の左辺に $V/r$ を加えると，交流分について $V(1/R+1/r)=(1+j)E_e/R$ となる。したがって

$$
i(t)=\frac Er+\frac{2E_e}{R+r}\sin(\omega t+\pi/4).
$$

### 問題番号 2

#### 1.

ラプラス変換を $F(s)$ とする。

(1) $F(s)=1/(s+a)$。

(2) $F(s)=1/(s+a)^2$。

(3) $F(s)=\omega/(s^2+\omega^2)$。

(4) $F(s)=\omega/[(s+a)^2+\omega^2]$。

#### 2.

切替え直前は抵抗による分圧から $q(0)=CER_2/(R_1+R_2)$ である。切替え後は $R_1,R_2$ が並列となるので

$$
\frac{R_1R_2}{R_1+R_2}\frac{dq}{dt}+\frac qC=0.
$$

したがって $q(t)=\dfrac{CER_2}{R_1+R_2}\exp\!\left(-\dfrac{R_1+R_2}{R_1R_2C}t\right)$。

#### 3.

(1) 電流は $\dot q$ なので $L\ddot q+R\dot q+q/C=e(t)$。

(2) 初期値はどちらも $0$。ラプラス変換すると

$$
Q(s)=\frac1{s(s+1)(s+2)}=\frac12\left(\frac1s-\frac2{s+1}+\frac1{s+2}\right).
$$

よって $q(t)=\tfrac12(1-2e^{-t}+e^{-2t})\,\mathrm C$。

(3) $L=0$ より $0.5\dot q+0.5q=1$。$q(0)=1$ を用いると

$$
Q(s)=\frac{s+2}{s(s+1)}=\frac2s-\frac1{s+1}.
$$

よって $q(t)=(2-e^{-t})\,\mathrm C$。

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2015年9月入学・2016年4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
