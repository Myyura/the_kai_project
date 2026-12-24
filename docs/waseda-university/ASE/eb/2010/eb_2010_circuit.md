---
sidebar_label: "2010年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2010年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

すべての場合で $0<R_1,C,L<\infty$ とする。

![図1　直列回路と並列負荷](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2010/eb_2010_circuit_fig1.png)

(1) 図1の回路のインピーダンス $Z$ を $a+jb$ の形で求めよ。$j:=\sqrt{-1}$。

(2) $R_2=\infty$ の場合を考える。周波数 $f$ を $0$ から $\infty$ まで変化させたとき，複素平面上での $Z$ の軌跡の概形を描け。

(3) $R_2=\infty$ の場合を考える。$Z=|Z|e^{j\theta}$ とするとき，$|Z|,\theta$ を式で求めよ。

(4) $R_2=\infty$ の場合を考える。電圧源 $\dot E=Ee^{j0}$ を端子 a，b に接続したとき，流れる電流 $\dot I=|I|e^{j\varphi}$ を式で求め，$|I|,\varphi$ 各々のグラフの概形を，周波数 $f$ を横軸にとり描け。

(5) $R_2=\infty$ の場合を考える。直列共振とはどのような現象か，インピーダンスを用いて定義せよ。直列共振が起きる周波数 $f_0$ をもとめよ。

(6) すべての素子値が 0 でない場合を考える。$f=0$ および $f=\infty$ におけるインピーダンスをもとめ，各々等価回路を描け。

### 問題番号 2

1. 図1の RC 直列回路について考える。電源は交流電圧 $e(t)=10\sqrt2(\cos t+\sin t)$ である。$t<0$ でスイッチは端子 a に投入され，キャパシタの電荷は零であったとする。$t=0$ でスイッチを端子 a から端子 b に切り換え，$t=\pi/2$ で再び端子 a に切り換えた。このとき，回路に流れる電流 $i(t)$（$t\ge0$）を求め，その概形を描け。

![図1　RC直列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2010/eb_2010_circuit_fig2.png)

2. 図2の RLC 並列回路について考える。ただし，スイッチを閉じる前には，コイルに流れる電流は零であり，キャパシタには図のように電荷 $1\,\mathrm C$ が蓄えられていたとする。

![図2　RLC並列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2010/eb_2010_circuit_fig3.png)

(1) スイッチを $t=0$ で閉じた後の節点 a と b の間の電圧 $v(t)$ [V]（あるいは，そのラプラス変換 $V(s)$）が満たすべき方程式を示せ。（ヒント　節点 a あるいは b に流入する電流の和は零である）

(2) スイッチを閉じると $v(t)$ が減衰振動しながら零になった。このときの抵抗の値 $R$ [$\Omega$] はどのような範囲にあるか答えよ。

### 题目描述

#### 题号 1

始终设 $0<R_1,C,L<\infty$。

(1) 用 $a+jb$ 表示图1的阻抗 $Z$，其中 $j=\sqrt{-1}$。

以下 (2) 至 (5) 设 $R_2=\infty$。

(2) 画 $f$ 从 0 到无穷时 $Z$ 在复平面上的轨迹。

(3) 写出 $Z=|Z|e^{j\theta}$ 中的模和相位。

(4) a、b 端接电压源 $\dot E=Ee^{j0}$，求电流 $\dot I=|I|e^{j\varphi}$，分别画出幅值、相位随 $f$ 变化的曲线。

(5) 用阻抗定义串联谐振，求谐振频率 $f_0$。

(6) 设各元件值均非零，求 $f=0,\infty$ 时的阻抗，分别画等效电路。

#### 题号 2

1. 图1的 RC 串联电路电源为 $e(t)=10\sqrt2(\cos t+\sin t)$。$t<0$ 时开关接 a，电容电荷为零，$t=0$ 切至 b，$t=\pi/2$ 切回 a。求 $t\ge0$ 时的电流 $i(t)$ 并画波形。

2. 图2的 RLC 并联电路合闸前电感电流为零，电容储有图示的 $1\,\mathrm C$ 电荷。

(1) 写出 $t=0$ 闭合开关后 a、b 间电压 $v(t)$ 或其拉普拉斯变换 $V(s)$ 满足的方程。可利用节点 a 或 b 流入电流之和为零。

(2) 若 $v(t)$ 经衰减振荡趋于零，求电阻 $R$ 的范围。

## **Kai**

### 問題番号 1

#### (1)–(3)

$\omega=2\pi f$ とおき，並列部を有理化すると

$$
Z=R_1+\frac{R_2}{1+(\omega CR_2)^2}+j\left(\omega L-\frac{\omega CR_2^2}{1+(\omega CR_2)^2}\right).
$$

$R_2=\infty$ では $X=\omega L-1/(\omega C)$ とおくと $Z=R_1+jX$。軌跡は $\operatorname{Re} Z=R_1$ の直線を下から上へ進む。

$$
|Z|=\sqrt{R_1^2+X^2},\qquad\theta=\tan^{-1}(X/R_1).
$$

#### (4)，(5)

$\dot I=\dot E/Z$ より $|I|=E/|Z|,\ \varphi=-\theta$。直列共振はリアクタンスが打ち消し合い，インピーダンスの絶対値が最小になる現象である。$X=0$ より $f_0=1/(2\pi\sqrt{LC})$。

![インピーダンス軌跡，電流の振幅と位相](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2010/eb_2010_circuit_locus.png)

#### (6)

$R_2$ が有限なら，直流では $C$ が開放，$L$ が短絡なので $Z=R_1+R_2$。高周波極限では $C$ が短絡，$L$ が開放となり，$Z\sim R_1+j\omega L$ で $|Z|\to\infty$。

![直流と高周波極限の等価回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2010/eb_2010_circuit_equiv.png)

### 問題番号 2

#### 1.

$RC=1$ より $v_C'+v_C=e(t),\ v_C(0)=0$。したがって $v_C=10\sqrt2\sin t$ である。切換え時の $v_C=10\sqrt2$ を初期値として放電するので

$$
i(t)=\begin{cases}\sqrt2\cos t&0\le t<\pi/2,\\-\sqrt2 e^{-(t-\pi/2)}&t\ge\pi/2.\end{cases}
$$

![スイッチを切り換えたときの電流](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2010/eb_2010_circuit_wave.png)

#### 2. (1)，(2)

$v(0)=1/0.1=10\,\mathrm V$。節点 a で

$$
0.1v'(t)+v(t)/R+\int_0^t v(u)\,du=0,\quad V(s)=\frac{10s}{s^2+(10/R)s+10}.
$$

減衰振動の条件 $(10/R)^2<40$ より，$R>\sqrt{10}/2\,\Omega$。

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2009年度9月入学・2010年度4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
