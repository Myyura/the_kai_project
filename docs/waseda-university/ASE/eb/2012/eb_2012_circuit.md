---
sidebar_label: "2012年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Mathematics.Differential-Equations.Laplace-Transform
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2012年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

1．

(i) $0<C<\infty,0<L<\infty$ とし，$R=0,R=\infty$ 各々おけるインピーダンス (impedance) $Z$ を $\alpha+j\beta$ の形で求め，それに対応する回路を描け。

(ii) $0<R<\infty,0<L<\infty$ とし，$C=0,C=\infty$ におけるインピーダンス $Z$ を求め，それに対応する回路を描け。

(iii) すべての素子の値が正の有限値の場合，インピーダンス $Z$ を $\alpha+j\beta$ の形で求めよ。

![図1　コンデンサと RL 並列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2012/eb_2012_circuit_fig1.png)

2．

(i) Thevenin（テブナン）等価回路 (equivalent circuit) とはどのようなものか説明せよ。式を使っても使わなくてもよい。

(ii) 図2の回路で ab からみた Thevenin（テブナン）等価回路を $J_0,R_0,R_1$ で表せ。$J_0$ は直流 (DC) 電流源 (current source) である。

(iii) a，b に負荷抵抗 $R_L$（例えば電球）を接続したとき，この負荷抵抗に供給される電力 (power) を求めよ。

(iv) この回路から最大の電力を引き出すための負荷抵抗の値 $R_{L\max}$ を計算せよ。

(v) 引き出せる最大の電力 $P_{L\max}$ を計算せよ。

![図2　電源回路と負荷抵抗](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2012/eb_2012_circuit_fig2.png)

### 問題番号 2

1． 図の回路 (circuit) において，$t<0$ でスイッチ (switch) を端子 1 (terminal 1) に接続し，$t\ge0$ でスイッチを端子 2 に接続した。$t\ge0$ におけるコンデンサ $C$ (capacitor $C$) の電荷 $q(t)$ (electric charge $q(t)$) を求めよ。

![設問1　スイッチとコンデンサ](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2012/eb_2012_circuit_fig3.png)

2． 図の回路を考える。

![設問2　RLC 直列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2012/eb_2012_circuit_fig4.png)

$R,L,C$ は，$LC=1/2,\ RC=3/2$ の関係を満たしているものとする。また，電源電圧 $e(t)$ (power supply voltage $e(t)$) は，単位ステップ関数 $u_s(t)$ (unit step function $u_s(t)$) に対して，次で与えられているものとする。

$$
e(t)=\frac1C u_s(t)
$$

このとき，$t\ge0$ における電流 $i(t)$ (current $i(t)$) を求めよ。なお，コンデンサの初期電荷 (initial electric charge) は $q(0)=0$ であるものとする。

3． 図の回路において，電源電圧 $e(t)$ が次で与えられている場合を考える。

$$
e(t)=\begin{cases}0&t<0,\\1/a&0\le t<a,\\0&a\le t.\end{cases}
$$

![設問3　RL 直列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2012/eb_2012_circuit_fig5.png)

1）$t\ge0$ における電流 $i(t)$ を求めよ。

2）$a\to0$ とした場合の電流 $i(t)$ を求めよ。

### 题目描述

#### 题号 1

1． 考虑图 1 的电路。

(i) 设 $0<C<\infty,0<L<\infty$。分别求 $R=0$ 和 $R=\infty$ 时的阻抗 $Z$，写成 $\alpha+j\beta$ 的形式，并画出相应电路。

(ii) 设 $0<R<\infty,0<L<\infty$。分别求 $C=0$ 和 $C=\infty$ 时的阻抗 $Z$，并画出相应电路。

(iii) 当所有元件的值都是有限正数时，求阻抗 $Z$，写成 $\alpha+j\beta$ 的形式。

2． 回答下列问题。

(i) 说明什么是戴维南等效电路，可以使用公式，也可以不用。

(ii) 用 $J_0,R_0,R_1$ 表示从图 2 端子 ab 看入的戴维南等效电路。其中 $J_0$ 为直流电流源。

(iii) 若在 a、b 间接入负载电阻 $R_L$（例如灯泡），求负载所得功率。

(iv) 计算从此电路取得最大功率时的负载电阻 $R_{L\max}$。

(v) 计算可取得的最大功率 $P_{L\max}$。

#### 题号 2

1． 图中开关在 $t<0$ 接端子 1，在 $t\ge0$ 接端子 2。求 $t\ge0$ 时电容 $C$ 上的电荷 $q(t)$。

2． 考虑图中的串联电路。已知 $R,L,C$ 满足 $LC=1/2,\ RC=3/2$。用单位阶跃函数 $u_s(t)$ 表示电源电压为 $e(t)=u_s(t)/C$。设电容初始电荷为 $q(0)=0$，求 $t\ge0$ 时的电流 $i(t)$。

3． 考虑图中的电路，电源电压为

$$
e(t)=\begin{cases}0&t<0,\\1/a&0\le t<a,\\0&a\le t.\end{cases}
$$

1）求 $t\ge0$ 时的电流 $i(t)$。

2）求 $a\to0$ 时的电流 $i(t)$。

## **Kai**

### 問題番号 1

#### 1. (i)

$R=0$ ならコイルの両端が短絡されるので $Z=-j/(\omega C)$。

$R=\infty$ なら抵抗の枝が開放になり，$C,L$ の直列だから $Z=j(\omega L-1/(\omega C))$。

#### 1. (ii)

$C=0$ なら開放で $Z=\infty$。$C=\infty$ ならコンデンサが短絡され，$R$ と $L$ が並列に残る。よって

$$
Z=\frac{j\omega LR}{R+j\omega L}=\frac{R(\omega L)^2}{R^2+(\omega L)^2}+j\frac{\omega LR^2}{R^2+(\omega L)^2}.
$$

上段が (i)，下段が (ii) の回路である。

![四つの極限での等価回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2012/eb_2012_circuit_eq.png)

#### 1. (iii)

(ii) の並列回路にコンデンサを直列につなぐから

$$
Z=\frac{R(\omega L)^2}{R^2+(\omega L)^2}+j\left(\frac{\omega LR^2}{R^2+(\omega L)^2}-\frac1{\omega C}\right).
$$

#### 2. (i)

線形回路を二端子から見て，開放電圧に等しい電圧源と，独立電源を零にして端子から見た抵抗との直列回路に置き換えたものである。

#### 2. (ii)

開放時は $R_1$ に電流が流れず，$V_{\rm th}=J_0R_0$。電流源を開放すると，a から b まで $R_1,R_0$ が直列なので $R_{\rm th}=R_0+R_1$。

![端子 ab から見たテブナン等価回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2012/eb_2012_circuit_thevenin.png)

#### 2. (iii)

電流は $I=V_{\rm th}/(R_{\rm th}+R_L)$。よって

$$
P_L=R_LI^2=\frac{R_L(J_0R_0)^2}{(R_0+R_1+R_L)^2}.
$$

#### 2. (iv)，(v)

$$
\frac{dP_L}{dR_L}=\frac{(J_0R_0)^2(R_0+R_1-R_L)}{(R_0+R_1+R_L)^3}.
$$

微分係数が正から負に変わるところで最大になる。したがって

$$
R_{L\max}=R_0+R_1,\qquad P_{L\max}=\frac{(J_0R_0)^2}{4(R_0+R_1)}.
$$

### 問題番号 2

#### 1.

切替え前は定常状態だから $q(0)=CER_2/(R_1+R_2)$。切替え後は $R_p=R_1R_2/(R_1+R_2)$ を通して放電する。$R_p\,dq/dt+q/C=0$ より

$$
q(t)=\frac{CER_2}{R_1+R_2}\exp\left(-\frac{R_1+R_2}{R_1R_2C}t\right).
$$

#### 2.

$t<0$ で回路は静止していたとする。電流のラプラス変換を $I(s)$ とおくと

$$
\frac1{Cs}=\left(R+Ls+\frac1{Cs}\right)I(s).
$$

両辺に $Cs$ を掛け，条件を代入すれば

$$
I(s)=\frac1{LCs^2+RCs+1}=\frac2{(s+1)(s+2)}=\frac2{s+1}-\frac2{s+2}.
$$

よって $i(t)=2(e^{-t}-e^{-2t})$。$i(0)=0$，$\int_0^\infty i(t)\,dt=1$ となり，最終電荷は $C\cdot(1/C)$ に等しい。

#### 3. 1）

初めの電流は $0$。電源電圧のラプラス変換は $(1-e^{-as})/(as)$ だから

$$
I(s)=\frac{1-e^{-as}}{as(s+1)}.
$$

$1/[s(s+1)]$ の逆変換は $1-e^{-t}$。第 2 項は $a$ だけ遅れるので

$$
i(t)=\begin{cases}(1-e^{-t})/a&0\le t<a,\\(e^a-1)e^{-t}/a&t\ge a.\end{cases}
$$

#### 3. 2）

$t>0$ を固定すると $(e^a-1)/a\to1$ だから $i(t)\to e^{-t}$。各 $a>0$ に対して $i(0)=0$ だが，極限の波形の右極限は $1$ となる。

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2011年度9月入学・2012年度4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
