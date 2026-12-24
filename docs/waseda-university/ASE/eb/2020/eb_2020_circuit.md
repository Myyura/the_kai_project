---
sidebar_label: "2020年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Superposition-Theorem
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2020年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題 1

1．図 1 の回路において，以下の問いに答えよ。

(1) $X_L=X_C$ のとき，端子 ab 間から見たインピーダンス (impedance) を求めよ。

(2) 端子 ab 間に交流電圧 $100\,\mathrm V$ を加えた。$R_1=R_2=R_3=200\,\Omega,\ R_4=100\,\Omega,\ X_L=400\,\Omega,\ X_C=300\,\Omega$ のとき，端子 cd 間の電圧 (voltage) と端子 ef 間の電圧をそれぞれ求めよ。

![図1](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2020/eb_2020_circuit_1.png)

2．図 2 の回路において，電流 $I_1$ が電流 $I_2$ より $\pi/2\,[\mathrm{rad}]$ 遅れ，$|I_1|=|I_2|$ となる条件式 (constraint equations) を求めよ。ただし，角周波数 (angular frequency) は $\omega\,[\mathrm{rad/s}]$ とする。

![図2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2020/eb_2020_circuit_2.png)

3．図 3 の回路において，$\mathbf V_1=V_1\angle0\,[\mathrm V],\ \mathbf V_2=V_2\angle\theta\,[\mathrm V]$ のとき，$R_3\,[\Omega]$ の抵抗の通過電流 (current) と消費電力 (power) を求めよ。

![図3](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2020/eb_2020_circuit_3.png)

4．図 4 の回路において，以下の問いに答えよ。

(1) 電源から見たインピーダンスを求めよ。

(2) 電圧 $V$ と電流 $I$ を同相にするためにコンデンサの静電容量 $C\,[\mathrm F]$ を変化させる。抵抗値 $R\,[\Omega]$ にどのような条件が必要となるかを答えよ。ただし，角周波数は $\omega\,[\mathrm{rad/s}]$ とする。

![図4](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2020/eb_2020_circuit_4.png)

### 問題 2

1．図 1 の回路について次の問いに答えよ。

(1) 時刻 $t=0\,[\mathrm s]$ でスイッチ (switch) S を閉じた。コイル (coil) の初期電流 (initial current) を $i(0)=0\,[\mathrm A]$ として，$t>0$ での $i(t)\,[\mathrm A]$ を求めよ。

(2) $i(t)$ の時定数 (time constant) $\tau\,[\mathrm s]$ を定義に従い導出 (derive) せよ。

![問題 2 図 1](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2020/eb_2020_circuit_5.png)

2．図 2 の回路において電圧源 (voltage source) は $e(t)=10\cos(10\pi t)\,[\mathrm V]$，キャパシタ (capacitor) の初期電荷 (initial charge) $q(0)=1\,[\mathrm C]$，スイッチ $S_0$ およびスイッチ $S_1$ はともに開いた状態を初期状態 (initial state) として，次の問いに答えよ。

(1) $t=0\,[\mathrm s]$ でスイッチ $S_1$ は開いたままで，スイッチ $S_0$ を閉じた。このとき，$t>0$ での $i_s(t)\,[\mathrm A]$ を求めよ。

(2) (1) で十分な時間が経ち，定常状態 (steady state) になった。そのとき，スイッチ $S_0$ を開き，同時にスイッチ $S_1$ を閉じた。この瞬間を新たに $t=0\,[\mathrm s]$ とし，$t>0$ での $q(t)\,[\mathrm C]$ を求めよ。ただし，スイッチ $S_1$ を閉じた瞬間は，キャパシタの電圧が最も高いときとする。

![問題 2 図 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2020/eb_2020_circuit_6.png)

3．図 3 の回路において，初期状態で，キャパシタの電荷は $0\,[\mathrm C]$，コイルの電流は $0\,[\mathrm A]$，スイッチ $S_0$，スイッチ $S_1$ はともに開いた状態であった。このとき，次の問いに答えよ。

(1) $t=0\,[\mathrm s]$ でスイッチ $S_1$ は開いたままで，スイッチ $S_0$ を閉じた。このとき，$t>0$ での $i_L(t)\,[\mathrm A]$ を求めよ。

(2) (1) で $t=T\,[\mathrm s]$ でスイッチ $S_0$ を開き，スイッチ $S_1$ を閉じた後，$v_c\,[\mathrm V]$ の最大値が $20\,\mathrm V$ 以上になるための $T$ の最小値を求めよ。

![問題 2 図 3](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2020/eb_2020_circuit_7.png)

### 题目描述

#### 问题 1

1．对图 1 电路回答以下问题。

(1) 当 $X_L=X_C$ 时，求从端子 ab 看入的阻抗。

(2) 在 ab 间加 $100\,\mathrm V$ 交流电压。已知 $R_1=R_2=R_3=200\,\Omega,\ R_4=100\,\Omega,\ X_L=400\,\Omega,\ X_C=300\,\Omega$，分别求 cd 和 ef 间的电压。

2．对图 2，求使电流 $I_1$ 比 $I_2$ 滞后 $\pi/2\,[\mathrm{rad}]$ 且 $|I_1|=|I_2|$ 的条件。角频率为 $\omega\,[\mathrm{rad/s}]$。

3．图 3 中，$\mathbf V_1=V_1\angle0\,[\mathrm V],\ \mathbf V_2=V_2\angle\theta\,[\mathrm V]$，求流过电阻 $R_3\,[\Omega]$ 的电流和该电阻消耗的功率。

4．对图 4 电路回答以下问题。

(1) 求从电源看入的阻抗。

(2) 改变电容 $C\,[\mathrm F]$，使电压 $V$ 和电流 $I$ 同相。电阻 $R\,[\Omega]$ 需要满足什么条件？角频率为 $\omega\,[\mathrm{rad/s}]$。

#### 问题 2

1．对图 1 回答以下问题。

(1) 在 $t=0$ 闭合开关 S，电感的初始电流为 $i(0)=0\,\mathrm A$。求 $t>0$ 时的 $i(t)\,[\mathrm A]$。

(2) 根据定义推导 $i(t)$ 的时间常数 $\tau\,[\mathrm s]$。

2．图 2 中，电压源为 $e(t)=10\cos(10\pi t)\,[\mathrm V]$，电容的初始电荷为 $q(0)=1\,\mathrm C$，开关 $S_0,S_1$ 起初都断开。

(1) $t=0$ 时保持 $S_1$ 断开，闭合 $S_0$。求 $t>0$ 时的 $i_s(t)\,[\mathrm A]$。

(2) 经过足够长时间达到稳态后，在电容电压最高的瞬间断开 $S_0$ 并同时闭合 $S_1$。重新以此时为 $t=0$，求 $t>0$ 时的 $q(t)\,[\mathrm C]$。

3．图 3 电路中，起初电容的电荷为 $0\,\mathrm C$，电感的电流为 $0\,\mathrm A$，开关 $S_0,S_1$ 均断开。

(1) $t=0$ 时保持 $S_1$ 断开，闭合 $S_0$。求 $t>0$ 时的 $i_L(t)\,[\mathrm A]$。

(2) 在 (1) 中，$t=T\,[\mathrm s]$ 时断开 $S_0$ 并闭合 $S_1$。求使切换后 $v_c$ 的最大值至少为 $20\,\mathrm V$ 的最小 $T$。

## **Kai**

### 問題 1

#### 1

(1) $X=X_L=X_C,\ A=R_1+R_2,\ B=R_3+R_4$ とする。上の枝は $A-jX$、下の枝は $B+jX$ なので

$$
Z_{ab}=\frac{(A-jX)(B+jX)}{A+B}=\frac{AB+X^2+jX(A-B)}{A+B}.
$$

(2) $V_{ab}=100\angle0$ とおく。各枝を a から b へ流れる電流は

$$
I_u=\frac{100}{400-300j}=0.16+0.12j,\qquad I_d=\frac{100}{300+400j}=0.12-0.16j.
$$

左側の電圧降下の差と右側の電圧降下の差をとると

$$
V_{cd}=R_3I_d-R_1I_u=-8-56j,\qquad V_{ef}=R_2I_u-R_4I_d=20+40j\quad[\mathrm V].
$$

大きさはそれぞれ $40\sqrt2\,\mathrm V,\ 20\sqrt5\,\mathrm V$。

#### 2

条件は $I_2=jI_1$ である。両枝の電圧が等しいので

$$
\frac{I_2}{I_1}=(R_1+j\omega L)(1/R_2+j\omega C)=j.
$$

実部と虚部を比べると $R_1=\omega^2LCR_2,\ \omega(CR_1R_2+L)=R_2$。

#### 3

$R_3$ の上から下を正とし、$D=R_1R_2+R_2R_3+R_3R_1$ とおく。電源の矢印が逆向きなので重ね合わせから

$$
I_3=\frac{R_2V_1-R_1V_2e^{j\theta}}{D}.
$$

電圧を実効値で表すと消費電力は

$$
P=R_3|I_3|^2=\frac{R_3}{D^2}(R_2^2V_1^2+R_1^2V_2^2-2R_1R_2V_1V_2\cos\theta).
$$

#### 4

(1) $Z=j\omega L+R/(1+j\omega CR)$。

(2) 虚部を $0$ とおくと $\omega L=\omega CR^2/(1+\omega^2C^2R^2)$。したがって

$$
\omega^2LC^2-C+L/R^2=0.
$$

正の実数解をもつ条件は判別式 $1-4\omega^2L^2/R^2\ge0$、すなわち $R\ge2\omega L$。

### 問題 2

#### 1

(1) $Li'+Ri=E,\ i(0)=0$ より $i(t)=(E/R)(1-e^{-Rt/L})$。

(2) $i'(0)=E/L$ なので、初めの接線が定常値 $E/R$ に達する時間は $\tau=(E/R)/(E/L)=L/R$。このとき定常値との差は初めの $1/e$ になる。

#### 2

(1) $\omega=10\pi$ とおく。$q'+\omega q=10\cos\omega t$ を解いて、$q(0)=1$ を使うと

$$
q(t)=\frac5\omega(\cos\omega t+\sin\omega t)+\left(1-\frac5\omega\right)e^{-\omega t}.
$$

したがって $i_s=q'=5(\cos\omega t-\sin\omega t)+(5-\omega)e^{-\omega t}\,[\mathrm A]$。

(2) 定常状態での電荷の最大値は $5\sqrt2/\omega$。ここから抵抗 $\pi\,\Omega$ を通じて放電する。時定数は $\pi/(10\pi)=1/10\,\mathrm s$ だから

$$
q(t)=\frac{1}{\sqrt2\pi}e^{-10t}\quad[\mathrm C].
$$

#### 3

(1) コイルに直接 $10\,\mathrm V$ がかかるので $di_L/dt=10$、よって $i_L=10t\,[\mathrm A]$。

(2) 切替え後の時間を $u=t-T$ とする。図の電圧の矢印は下向きなので $dv_c/du=i_L$。切替え直後は $i_L=10T,\ v_c=0$。回路方程式は $v_c''+2v_c'+v_c=0$。よって

$$
V_c(s)=\frac{10T}{(s+1)^2},\qquad v_c(u)=10Tu e^{-u}.
$$

微分すると $10T(1-u)e^{-u}$ だから、最大値は $u=1$ で $10T/e$。これが $20$ 以上になる最小の $T$ は $2e\,\mathrm s$ である。

## **Reference**

- [早稲田大学 入試問題（PDF 4–5 ページ）](https://www.waseda.jp/inst/admission/assets/uploads/2019/09/53_M_densei_2019_September2020_April_ippan_senmon.pdf#page=4)
