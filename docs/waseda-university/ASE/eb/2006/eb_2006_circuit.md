---
sidebar_label: "2006年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 早稲田大学 理工学研究科 電気・情報生命専攻 2006年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

(1) 図 1 の回路は，抵抗 $R$ およびインピーダンス $Z_1$ および $Z_2$ より構成される。合成インピーダンス $Z$ が周波数によらず一定となる場合の，$Z_1,Z_2$ と $R$ の関係を求めよ。ただし，$|Z_1|\ne0,\ |Z_2|\ne0$ である。

![図1 二つの直列枝を並列に接続した回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2006/eb_2006_circuit_q1.png)

(2) 図 2 の回路はキャパシタンス $C$ およびインダクタンス $L_1$ および $L_2$ より構成される。合成インピーダンス $Z$ を求め，並列共振角周波数および直列共振角周波数をそれぞれ求めよ。周波数に対する合成インピーダンス $Z$ の変化を図示せよ。

![図2 直列・並列共振回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2006/eb_2006_circuit_q2.png)

### 問題番号 2

(1) 下図の回路において，スイッチ $S$ を $t=0$ で閉じ，$t=\pi/2$ で開いた。$t\ge0$ における電流 $i(t)$ [A] を求めよ。ただし，電圧源は $e(t)=10\sin t$ [V] とし，コイルの初期電流は零とする。

![問題2 (1) スイッチを含む RL 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2006/eb_2006_circuit_q3.png)

(2) 下図の回路において，スイッチ $S$ を $t=0$ で閉じ，$t=\pi/2$ で開いた。$t\ge0$ における電流 $i(t)$ [A] を求めよ。ただし，電圧源は $e(t)=10\sin t$ [V] とし，キャパシタの初期電荷は零とする。

![問題2 (2) スイッチを含む RC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2006/eb_2006_circuit_q4.png)

### 题目描述

#### 第 1 题

(1) 图 1 由电阻 $R$ 和阻抗 $Z_1,Z_2$ 组成。已知 $|Z_1|,|Z_2|$ 均不为零，求合成阻抗 $Z$ 与频率无关时 $Z_1,Z_2,R$ 之间的关系。

(2) 图 2 由电容 $C$ 和电感 $L_1,L_2$ 组成。求合成阻抗 $Z$、并联谐振角频率和串联谐振角频率，画出 $Z$ 随频率变化的曲线。

#### 第 2 题

两个电路中，电源均为 $e(t)=10\sin t\ \mathrm V$，开关 $S$ 在 $t=0$ 闭合，在 $t=\pi/2$ 断开。分别求 $t\ge0$ 时图示电流 $i(t)$（A）。

(1) 第一图中电感初始电流为零。

(2) 第二图中电容初始电荷为零。

## **Kai**

### 問題番号 1

(1) 二つの枝を並列に合成すると

$$
Z=\frac{(R+Z_1)(R+Z_2)}{2R+Z_1+Z_2}=R+\frac{Z_1Z_2-R^2}{2R+Z_1+Z_2}.
$$

したがって $Z_1Z_2=R^2$ とすれば，周波数によらず $Z=R$ となる。一般に一定値を $K$ とすれば，分母が零でない範囲で必要十分条件は

$$
(Z_1+R-K)(Z_2+R-K)=K^2.
$$

(2) $L_2$ と $C$ は並列だから

$$
Z=j\omega L_1+\frac{j\omega L_2}{1-\omega^2L_2C}=j\omega\frac{L_1+L_2-\omega^2L_1L_2C}{1-\omega^2L_2C}.
$$

分母が零となるのが並列共振，正の角周波数で分子が零となるのが直列共振である。

$$
\omega_p=\frac1{\sqrt{L_2C}},\qquad \omega_s=\sqrt{\frac{L_1+L_2}{L_1L_2C}}>\omega_p.
$$

実部は常に零で，虚部は次のようになる。

![リアクタンスの概形。並列共振で発散し，その後に直列共振で零になる](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2006/eb_2006_circuit_plot.png)

### 問題番号 2

開く時刻を $T=\pi/2$ とする。

(1) 閉じている間は $i'+i=10\sin t$，$i(0)=0$ だから $i=5(\sin t-\cos t+e^{-t})$ となる。開いた後は二つの抵抗が直列となり，$i'+2i=0$ である。コイルの電流は連続だから

$$
i(t)=\begin{cases}5(\sin t-\cos t+e^{-t})&0\le t<T,\\5(1+e^{-T})e^{-2(t-T)}&t\ge T.\end{cases}
$$

(2) コンデンサの電圧を $u$ とすると，閉じている間は $u'+u=10\sin t$，$u(0)=0$ なので $u=5(\sin t-\cos t+e^{-t})$。開いた後は $2u'+u=0$ で，$u$ は連続である。したがって $i=u'$ は

$$
i(t)=\begin{cases}5(\cos t+\sin t-e^{-t})&0\le t<T,\\-\dfrac52(1+e^{-T})e^{-(t-T)/2}&t\ge T.\end{cases}
$$

## **Reference**

- 早稲田大学大学院 理工学研究科 電気・情報生命専攻 2005年度9月入学・2006年度4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
