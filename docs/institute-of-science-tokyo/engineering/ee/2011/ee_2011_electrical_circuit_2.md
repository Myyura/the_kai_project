---
sidebar_label: "平成23年 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
  - Electrical-Electronic.Circuits.Quarter-Wave-Transformer
---
# 東京工業大学 電気電子系 平成23年 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

単位長さ当たりのインダクタンス $L$ [H/m]，線間の静電容量 $C$ [F/m] の無損失平行線路について，以下の問に答えよ。図 2.1～図 2.3 内の太線部を無損失平行線路として，交流正弦波電源の角周波数を $\omega$ [rad/s]，振幅を $V_0$ [V] とする。また，$j$ を虚数単位とし，$\Delta x$ は波長に対して十分短いものとする。さらに時間依存は $e^{j\omega t}$ に従うものとする。

1) 図 2.1 のように半無限長の平行線路を考える。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2011/ee_2011_electrical_circuit_2_fig2_1.png" width="526" alt="図2.1 半無限長の平行線路" />

a) $\Delta V=V(x+\Delta x)-V(x)$ を与えられたパラメータ及び変数を用いて表せ。

b) $\Delta I=I(x+\Delta x)-I(x)$ を与えられたパラメータ及び変数を用いて表せ。

c) 問 a)，問 b) より，$\Delta x\to0$ として $V(x)$ に関する微分方程式を導け。解答欄には計算過程も記入すること。

d) 問 c) の微分方程式の一般解を示せ。

e) 信号がこの平行線路上を伝わる時の波長を示せ。

2) 図 2.2 のように平行線路の線路長を $\ell$ [m] とし，負荷 $Z_L$ [Ω] で終端した。$x=0$ から平行線路側をみたインピーダンス $Z|_{x=0}$ を導出し，以下の空欄 ア ～ オ を与えられたパラメータで表せ。解答欄には計算過程も記入すること。

$$
Z|_{x=0}=\frac{\boxed{\text{ア}}+j\tan\boxed{\text{イ}}}{\boxed{\text{ウ}}+j\boxed{\text{エ}}\tan\boxed{\text{オ}}}.
$$

ヒント：$\dfrac{V(\ell)}{I(\ell)}=Z_L$ の関係を使うこと。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2011/ee_2011_electrical_circuit_2_fig2_2.png" width="531" alt="図2.2 負荷で終端した平行線路" />

3) 図 2.2 の平行線路において，負荷を短絡して $Z_L=0$ とした。

a) その時に $x=0$ から平行線路側をみたインピーダンスを求めよ。解答欄には計算過程も記入すること。

b) 平行線路の長さ $\ell$ を波長よりも十分に短い長さとした。$x=0$ から平行線路側をみた場合，インダクタ，コンデンサ，抵抗のいずれの素子とみなすことができるか。また，与えられたパラメータで素子値を表せ。ただし，$\theta\ll\pi/2$ のとき $\tan\theta\cong\theta$ としてよい。

c) 平行線路の長さ $\ell$ を波長の $1/4$ とした。このとき，$x=0$ から平行線路側をみたインピーダンスはどうなるか。

4) 図 2.2 の平行線路において，負荷を開放して $Z_L=\infty$ とした。

a) 平行線路の長さ $\ell$ を波長よりも十分に短い長さとした。$x=0$ から平行線路側をみた場合，インダクタ，コンデンサ，抵抗のいずれの素子とみなすことができるか。また，与えられたパラメータで素子値を表せ。ただし，$\theta\ll\pi/2$ のとき $\tan\theta\cong\theta$ としてよい。解答欄には計算過程を記入すること。

b) 平行線路の長さ $\ell$ を波長の $1/4$ とした。このとき，$x=0$ から平行線路側をみたインピーダンスはどうなるか。

5) 波長に対して十分長い平行線路の途中で，問 4) b) の平行線路を図 2.3 のように分岐させた。平行線路の長さ $\ell_1$ は特定の角周波数 $\omega_1$ の時の波長の $1/4$ である。$Z_L$ と $Z_S$ は平行線路の特性インピーダンスに等しいものとする。角周波数 $\omega$ を変えて，$Z_L$ 両端の電圧を観測する場合を考えた時，分岐させた平行線路はどのような働きを持つかを述べよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2011/ee_2011_electrical_circuit_2_fig2_3.png" width="558" alt="図2.3 開放分岐線路" />

### 题目描述

无损平行传输线的单位长度电感为 $L$ [H/m]，线间单位长度电容为 $C$ [F/m]。图 2.1～2.3 的粗线为无损平行传输线，正弦交流电源的角频率为 $\omega$ [rad/s]、振幅为 $V_0$ [V]。$j$ 为虚数单位，$\Delta x$ 远小于波长，时间因子为 $e^{j\omega t}$。回答下列问题。

1) 考虑图 2.1 所示的半无限长平行传输线。

a) 用已知参数和变量表示 $\Delta V=V(x+\Delta x)-V(x)$。

b) 用已知参数和变量表示 $\Delta I=I(x+\Delta x)-I(x)$。

c) 根据 a)、b)，令 $\Delta x\to0$，推导关于 $V(x)$ 的微分方程并写出计算过程。

d) 写出 c) 中微分方程的通解。

e) 写出信号在该线路上传播的波长。

2) 如图 2.2，线路长 $\ell$ [m]，末端接负载 $Z_L$ [Ω]。推导从 $x=0$ 看向传输线的阻抗 $Z|_{x=0}$，用已知参数填入下式的ア～オ并写出计算过程。

$$
Z|_{x=0}=\frac{\boxed{\text{ア}}+j\tan\boxed{\text{イ}}}{\boxed{\text{ウ}}+j\boxed{\text{エ}}\tan\boxed{\text{オ}}}.
$$

提示：使用关系式 $V(\ell)/I(\ell)=Z_L$。

3) 将图 2.2 的负载短路，令 $Z_L=0$。

a) 求此时从 $x=0$ 看向线路的阻抗，写出计算过程。

b) 若 $\ell$ 远小于波长，从 $x=0$ 看向线路，可视为电感、电容、电阻中的哪一种元件？用已知参数表示其元件值。$\theta\ll\pi/2$ 时可取 $\tan\theta\simeq\theta$。

c) 若 $\ell$ 为波长的 $1/4$，从 $x=0$ 看向线路的阻抗如何？

4) 将图 2.2 的负载开路，令 $Z_L=\infty$。

a) 若 $\ell$ 远小于波长，从 $x=0$ 看向线路，可视为电感、电容、电阻中的哪一种元件？用已知参数表示其元件值并写出计算过程。$\theta\ll\pi/2$ 时可取 $\tan\theta\simeq\theta$。

b) 若 $\ell$ 为波长的 $1/4$，从 $x=0$ 看向线路的阻抗如何？

5) 如图 2.3，在远长于波长的平行线路中途并接 4)b) 中的线路。支线长 $\ell_1$，是特定角频率 $\omega_1$ 对应波长的 $1/4$。设 $Z_L,Z_S$ 均等于线路的特性阻抗。改变角频率 $\omega$，观察 $Z_L$ 两端的电压，说明该支线的作用。

## **Kai**

### 1)

a)，b) 微小区間に直列の $L\Delta x$，並列の $C\Delta x$ があるので，一次までとると

$$
\Delta V=-j\omega L I(x)\Delta x,\qquad \Delta I=-j\omega C V(x)\Delta x.
$$

c) $\Delta x$ で割って極限をとると $V'=-j\omega LI,\ I'=-j\omega CV$。したがって $V''=-j\omega LI'=-\omega^2LCV$。

d) $\beta=\omega\sqrt{LC}$ とおくと $V(x)=V_+e^{-j\beta x}+V_-e^{j\beta x}$。

e) $\lambda=2\pi/\beta=2\pi/(\omega\sqrt{LC})$。

### 2)

$Z_0=\sqrt{L/C}$ とすると $I(x)=(V_+e^{-j\beta x}-V_-e^{j\beta x})/Z_0$。終端条件から

$$
\frac{V_-}{V_+}=e^{-2j\beta\ell}\frac{Z_L-Z_0}{Z_L+Z_0}.
$$

これを $Z|_{x=0}=Z_0(V_++V_-)/(V_+-V_-)$ に入れ，分子・分母を整理すると

$$
Z|_{x=0}=\frac{Z_L/Z_0+j\tan(\beta\ell)}{1/Z_0+j(Z_L/Z_0^2)\tan(\beta\ell)}.
$$

よってアは $Z_L\sqrt{C/L}$，イとオは $\omega\ell\sqrt{LC}$，ウは $\sqrt{C/L}$，エは $Z_L C/L$。

### 3)

a) 2) に $Z_L=0$ を代入して $Z|_{x=0}=jZ_0\tan(\beta\ell)$。

b) $\beta\ell\ll1$ なら $jZ_0\beta\ell=j\omega L\ell$ なので，インダクタンス $L\ell$ のインダクタ。

c) $\beta\ell=\pi/2$ より開放となる。

### 4)

a) 2) で $Z_L\to\infty$ とすると $Z|_{x=0}=Z_0/[j\tan(\beta\ell)]\simeq1/(j\omega C\ell)$。よって容量 $C\ell$ のコンデンサ。

b) $\beta\ell=\pi/2$ で短絡となる。

### 5)

$\omega=\omega_1$ では 4)b) より分岐点が短絡され，負荷電圧はゼロになる。一般に分岐線路のアドミタンスは $j\tan(\beta\ell_1)/Z_0$ なので，

$$
|V_L|=\frac{|V_0|}{\sqrt{4+\tan^2(\beta\ell_1)}}.
$$

したがって $\omega_1$ とその奇数倍を阻止するノッチフィルタとして働く。

## **Reference**

- 東京工業大学 電気回路2（問題用紙）
