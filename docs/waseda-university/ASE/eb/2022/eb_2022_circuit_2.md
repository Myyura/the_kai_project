---
sidebar_label: "2022年度入試 回路理論 問題2"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
  - Mathematics.Differential-Equations.Laplace-Transform
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2022年度入試 回路理論 問題2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 1

図 1 の回路について以下の問いに答えよ。

(1) スイッチ (switch) $S_1,S_2$ ともに開かれている (open) 状態から $t=0\,[\mathrm{sec}]$ で $S_1$ だけを閉じた。$t\ge0\,[\mathrm{sec}]$ におけるインダクタ (inductor) の電流 (current) $i_L(t)$ を求めよ。

(2) $t=\infty$ で $i_L(t)$ が一定 (constant) のとき $S_1$ を開き，$S_2$ を閉じる (close)。その時刻を $t'=0\,[\mathrm{sec}]$ として $t'\ge0\,[\mathrm{sec}]$ におけるコンデンサ (capacitor) の電圧 (voltage) $v_C(t')$ を求めるための回路方程式 (circuit equation) を示せ。

(3) (2) において $t'=0\,[\mathrm{sec}]$ での電流 (current) を $i_L(0)=I_1$，キャパシタの電荷 (charge) は $0\,[\mathrm C]$ である。$t'\ge0\,[\mathrm{sec}]$ におけるキャパシタの電圧 $v_C(t')$ を求めよ。ただし，$r_L^2\le4L/C$ とする。

(4) $L=1\,\mathrm H,\ r_L=1\,\Omega,\ C=1\,\mathrm F$ のとき，$t'=T_2\,[\mathrm{sec}]$ における電圧 $v_C(T_2)$ が $1\,\mathrm V$ 以上になるための最小 (minimum) の $E\,[\mathrm V]$ と最短 (shortest) の $T_2\,[\mathrm{sec}]$ を求めよ。

![図1](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2022/eb_2022_circuit_2_1.png)

### 2

図 2 の回路で $e(t)=\sqrt2\sin(100\pi t+\theta)\,[\mathrm V]$ とする。

(1) $t=0\,[\mathrm{sec}]$ でスイッチ $S$ を閉じた。コンデンサの電圧 $v_C(t)$ に関する回路方程式を示せ。

(2) (1) のとき時刻 $t\ge0\,[\mathrm{sec}]$ における $v_C(t)$ を求めよ。ただし，$R=1\,\Omega,\ C=1/(100\pi)\,[\mathrm F]$ であり，$v_C(0)=0$ とする。

(3) (2) で電流 $i(t)$ を求めよ。

(4) (2) の条件 (condition) で $S$ を閉じた後，$v_C(t)$ が過渡状態 (transient state) を経ずに角周波数 (angular frequency) $\omega$ の正弦波 (sine wave) になったとする。このときの $\theta\,[\mathrm{rad}]$ を求めよ。

![図2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2022/eb_2022_circuit_2_2.png)

### 题目描述

#### 1

对图 1 回答下列问题。

(1) 起初 $S_1,S_2$ 均断开，在 $t=0$ 仅闭合 $S_1$，求 $t\ge0$ 时的电感电流 $i_L(t)$。

(2) 经过无限长时间，$i_L(t)$ 恒定后，断开 $S_1$、闭合 $S_2$。以该时刻为 $t'=0$，列出求 $t'\ge0$ 时电容电压 $v_C(t')$ 的电路方程。

(3) 设 (2) 中 $t'=0$ 时 $i_L(0)=I_1$，电容电荷为零。已知 $r_L^2\le4L/C$，求 $t'\ge0$ 时的电容电压 $v_C(t')$。

(4) 当 $L=1\,\mathrm H,\ r_L=1\,\Omega,\ C=1\,\mathrm F$ 时，求使 $v_C(T_2)\ge1\,\mathrm V$ 的最小电压 $E$ 和此时最短的时间 $T_2$（秒）。

#### 2

图 2 中 $e(t)=\sqrt2\sin(100\pi t+\theta)\,[\mathrm V]$。

(1) 在 $t=0$ 闭合开关 $S$，列出关于电容电压 $v_C(t)$ 的电路方程。

(2) 取 $R=1\,\Omega,\ C=1/(100\pi)\,[\mathrm F],\ v_C(0)=0$，求 $t\ge0$ 时的 $v_C(t)$。

(3) 求 (2) 中的电流 $i(t)$。

(4) 在 (2) 的条件下闭合开关后，$v_C(t)$ 直接成为角频率 $\omega$ 的正弦波，无暂态过程。求 $\theta\,[\mathrm{rad}]$。

## **Kai**

### 1

(1) $I_L(s)=E/[s(Ls+r_L)]$ を部分分数に分けて戻すと $i_L(t)=(E/r_L)(1-e^{-r_Lt/L})$。

(2) 電圧の矢印は下向きなので $i_L=C\,dv_C/dt'$。$L\,di_L/dt'+r_Li_L+v_C=0$ より

$$
LCv_C''+r_LCv_C'+v_C=0.
$$

(3) $v_C(0)=0,\ v_C'(0)=I_1/C$ より

$$
V_C(s)=\frac{LI_1}{LCs^2+r_LCs+1}.
$$

$\alpha=r_L/(2L),\ \omega_d=\sqrt{1/(LC)-\alpha^2}$ とおけば

$$
v_C(t')=\begin{cases}\dfrac{I_1}{C\omega_d}e^{-\alpha t'}\sin(\omega_dt')&\omega_d>0,\\[4pt]\dfrac{I_1}C t'e^{-\alpha t'}&\omega_d=0.\end{cases}
$$

(4) $I_1=E$ より $v_C=(2E/\sqrt3)e^{-t'/2}\sin(\sqrt3t'/2)$。振幅は減衰するので、最初の極大が最大になる。微分を $0$ とおくと $\tan(\sqrt3 T_2/2)=\sqrt3$。したがって

$$
T_2=\frac{2\pi}{3\sqrt3}\,\mathrm s,\qquad v_C(T_2)=Ee^{-\pi/(3\sqrt3)},\qquad E_{\min}=e^{\pi/(3\sqrt3)}\,\mathrm V.
$$

### 2

(1) $i=Cv_C'$ より $RCv_C'+v_C=e(t)$。

(2) $\omega=100\pi,\ \phi=\theta-\pi/4$ とおく。$1/(1+j\omega RC)=1/(1+j)$ だから定常解は $\sin(\omega t+\phi)$。初期値が $0$ になるようにすると

$$
v_C(t)=\sin(\omega t+\phi)-\sin\phi\,e^{-\omega t}\quad[\mathrm V].
$$

(3) $i(t)=Cv_C'(t)=\cos(\omega t+\phi)+\sin\phi\,e^{-\omega t}\quad[\mathrm A]$。

(4) 指数項が消える条件は $\sin\phi=0$。よって $\theta=\pi/4+k\pi\ (k\in\mathbb Z)$。

## **Reference**

- [早稲田大学 入試問題（PDF 5 ページ）](https://www.waseda.jp/inst/admission/assets/uploads/2021/08/53_M_denki_2021_September2022_April_ippan_senmon.pdf#page=5)
