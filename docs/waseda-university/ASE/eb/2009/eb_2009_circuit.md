---
sidebar_label: "2009年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2009年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

1. 図 1 の回路において，つぎの問いに答えよ。

(i) フェーザ電流 $I$ および $I_2$ を，フェーザ電圧 $E$ とインピーダンス $Z_0,Z_1,Z_2$ を用いて表せ。

(ii) インピーダンスがそれぞれ $Z_0=1/(j\omega C),\ Z_1=R,\ Z_2=R+j\omega L$ であるとき，$I_2$ が $E$ と同相であり，しかも $I$ が $E$ より $45^\circ$ 進むように $\omega$ と $R$ を決定せよ。ただし $C=1,\ L=2$ とする。

2. 抵抗 $r\ (r=5\,\Omega)$ と，あるインピーダンス $Z$ が直列接続された図 2 の回路において，実効値 $|E|=5\sqrt3\,\mathrm V$ の交流電圧を加えると，抵抗 $r$ の端子電圧の実効値が $|V_r|=5\,\mathrm V$ であり，インピーダンス $Z$ の端子電圧の実効値が $|V_Z|=5\,\mathrm V$ であった。

(i) この回路に流れる電流の実効値 $|I|$ を求めよ。

(ii) インピーダンス $Z$ で消費される電力（平均電力）を求めよ。

![図1 三つのインピーダンスを含む回路と図2 直列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2009/eb_2009_circuit_q1.png)

### 問題番号 2

![問題2 スイッチで入力を切り替える RLC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2009/eb_2009_circuit_q2.png)

1. 図の回路で，まず $L=0,\ R,C>0$ の場合を考える。$t=0$ で $\mathrm S$ を①に倒した。$v_C(0)=0$。

(i) $C$ に蓄えられる電荷 $q(t)$ のグラフの概形を描きなさい。式はあってもなくてもよい。途中計算もあってもなくてもよい。

(ii) 問 1 (i) の答えを，電気現象として言葉で説明しなさい。

2. 今度は $R,L,C$ とも 0 でない場合を考え，$t=0$ で $\mathrm S$ を①に倒した。$v_C(0)=0,\ i(0)=0$。

(i) under damped の場合 $(R<2\sqrt{L/C})$ における $v_C(t)$ を次の step で求めなさい。

Step 1　$v_C$ に関する微分方程式を書く。

Step 2　Laplace 変換し，$V_C(s)$ を他の変数で表す。

Step 3　Laplace 逆変換。

(ii) $v_C(t)$ のグラフの概形を描きなさい。

(iii) $t=t_1$ で $\mathrm S$ を②に倒した。ある値 $T$ を固定した（ただし $t_1<T$），$0\le t\le T$ における $v_C(t)$ のグラフの概形を描きなさい。式はあってもなくてもよい。

### 题目描述

#### 第 1 题

1. 对于图 1，(i) 用相量电压 $E$ 和阻抗 $Z_0,Z_1,Z_2$ 表示相量电流 $I,I_2$。(ii) 当 $Z_0=1/(j\omega C),\ Z_1=R,\ Z_2=R+j\omega L$ 且 $C=1,\ L=2$ 时，求使 $I_2$ 与 $E$ 同相且 $I$ 超前 $E$ $45^\circ$ 的 $\omega,R$。

2. 图 2 中 $r=5\,\Omega$ 与阻抗 $Z$ 串联。已知交流电压的有效值 $|E|=5\sqrt3\,\mathrm V,\ |V_r|=|V_Z|=5\,\mathrm V$。求 (i) 电流有效值 $|I|$ 和 (ii) $Z$ 消耗的平均功率。

#### 第 2 题

1. $L=0,\ R,C>0$，$t=0$ 将 $\mathrm S$ 拨到①，$v_C(0)=0$。(i) 画出电容电荷 $q(t)$ 的概图，可以省略公式和计算过程。(ii) 用语言解释相应的电学现象。

2. $R,L,C$ 均不为零。$t=0$ 将 $\mathrm S$ 拨到①，$v_C(0)=i(0)=0$。

(i) 对欠阻尼情形 $R<2\sqrt{L/C}$，依次列出 $v_C$ 的微分方程、拉普拉斯变换后 $V_C(s)$ 的表达式，再逆变换求 $v_C(t)$。

(ii) 画出 $v_C(t)$ 的概图。

(iii) 在 $t=t_1$ 将 $\mathrm S$ 拨到②。给定 $T>t_1$，画出 $0\le t\le T$ 内 $v_C(t)$ 的概图，可以省略公式。

## **Kai**

### 問題番号 1

#### 1

(i) $D=Z_0(Z_1+Z_2)+Z_1Z_2$ とおけば，分流の式から

$$
I=\frac{(Z_1+Z_2)E}{D},\qquad I_2=\frac{Z_1}{Z_1+Z_2}I=\frac{Z_1E}{D}.
$$

(ii) $I_2/I=R/(2R+j2\omega)$ の偏角は $-45^\circ$ だから $R=\omega$。よって

$$
\frac EI=-\frac j\omega+\frac{R(R+j2\omega)}{2R+j2\omega}=\frac{3R}4+j\left(\frac R4-\frac1R\right).
$$

これも偏角が $-45^\circ$ なので，$R/4-1/R=-3R/4$。したがって $R=1\,\Omega,\ \omega=1\,\mathrm{rad/s}$。

#### 2

(i) $|I|=|V_r|/r=5/5=1\,\mathrm A$。

(ii) $V_r$ と $V_Z$ のなす角を $\theta$ とすると，$E=V_r+V_Z$ より

$$
75=25+25+50\cos\theta.
$$

したがって $\cos\theta=1/2$。$I$ は $V_r$ と同相なので，平均電力は $P_Z=|V_Z||I|\cos\theta=5/2\,\mathrm W$。

### 問題番号 2

#### 1

(i) $Rq'+q/C=E$ より $q(t)=CE(1-e^{-t/(RC)})$。

(ii) 初めは $E/R$ の電流が流れる。充電が進むと電源とコンデンサの電圧差が小さくなるので，電流は減っていく。やがて $v_C$ は $E$ に，電荷は $CE$ に近づく。

#### 2

(i) $i=Cv_C'$ を使うと，微分方程式は

$$
LCv_C''+RCv_C'+v_C=E.
$$

初期値がともに零なので，ラプラス変換すると

$$
V_C(s)=\frac{E}{s(LCs^2+RCs+1)}=E\left(\frac1s-\frac{s+2\alpha}{(s+\alpha)^2+\omega_d^2}\right),
$$

ただし $\alpha=R/(2L)$，$\omega_d=\sqrt{1/(LC)-\alpha^2}$。逆変換して

$$
v_C(t)=E\left[1-e^{-\alpha t}\left(\cos\omega_dt+\frac{\alpha}{\omega_d}\sin\omega_dt\right)\right]=f(t).
$$

(ii) 初めの傾きは零で，$E$ を中心に振動しながら $E$ に近づく。

(iii) $t\ge t_1$ では $v_C(t)=f(t)-f(t-t_1)$ となる。切替え時に電圧とその傾きは連続で，その後は零を中心に減衰振動する。

![左から RC の充電，減衰振動を伴う充電，途中で電源を外した場合](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2009/eb_2009_circuit_plot.png)

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2008年度9月入学・2009年度4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
