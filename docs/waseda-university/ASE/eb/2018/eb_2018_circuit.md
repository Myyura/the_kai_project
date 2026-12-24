---
sidebar_label: "2018年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Mathematics.Differential-Equations.Laplace-Transform
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2018年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

#### 1

図 1 の 4 端子回路に交流電源 $e(t)=E\sin(\omega t)$ を接続（ただし $\omega^2LC\ll1$）することを考える。以下の問に答えよ。

(1) 端子 $a,b$ からみたインピーダンスを求めよ。

(2) 端子 $a,c$ からみたインピーダンスを求めよ。

(3) 端子 $a,c$ を短絡して，端子 $b,d$ 間に電源 $e(t)$ を接続する。回路が定常状態にあるとして，端子 $b$ から回路に流れ込む電流を求めよ。

#### 2

図 2 の回路において，$E$ は電圧源のフェーザ電圧，$Z_0$ は電源の出力インピーダンス，$Z_1$ は負荷で，それぞれ

$$
Z_0=X_0+jY_0,\qquad Z_1=X_1+jY_1
$$

のように実部と虚部が表されるとする。以下の問に答えよ。

(1) 負荷 $Z_1$ で消費される平均電力を求め，$E,X_0,X_1,Y_0,Y_1$ で表せ。

(2) 負荷 $Z_1$ で消費される平均電力が最大となる条件を求めよ。

(3) 電源の出力インピーダンス $Z_0$ が図 3 の回路と等価であるとする。電源の角周波数を $\omega$（ただし $\omega^2 R^2C^2\ll1$）とするとき，負荷 $Z_1$ で消費される平均電力が最大となる回路を一つ構成し，回路図と回路素子の値を示せ。

![図1 四端子回路，図2 電源と負荷，図3 電源の出力インピーダンス](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2018/eb_2018_circuit_q1.png)

### 問題番号 2

#### 1

関数 $f(t)$ と $g(t)$ のラプラス変換をそれぞれ $F(s)$ と $G(s)$ とする。次の関数について，そのラプラス変換を求めよ。

(1) $\displaystyle\frac{d^2f}{dt^2}(t)$

(2) $e^{at}f(t)$

(3) $f(t-a)$

(4) $\displaystyle\int_0^t f(t-\tau)g(\tau)\,d\tau$

#### 2

図の回路を考える。

![問題2 の 2 抵抗とコイルの直列回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2018/eb_2018_circuit_q2.png)

スイッチを 1 の端子に接続し，充分時間が経過してからスイッチを 2 の端子に切り替えた。切り替えた時刻を $t=0$ とするとき，$t\ge0$ における電流 $i(t)$ を求めよ。

### 题目描述

#### 第 1 题

##### 1

图 1 的四端网络接交流电源 $e(t)=E\sin(\omega t)$，$\omega^2LC\ll1$。

(1) 求由 $a,b$ 端看入的阻抗。(2) 求由 $a,c$ 端看入的阻抗。(3) 将 $a,c$ 短接，$b,d$ 间接电源 $e(t)$，求稳态时从 $b$ 端流入的电流。

##### 2

图 2 中电压源的相量电压为 $E$，输出阻抗和负载分别为 $Z_0=X_0+jY_0,\ Z_1=X_1+jY_1$。

(1) 用 $E,X_0,X_1,Y_0,Y_1$ 表示负载消耗的平均功率。

(2) 求平均功率最大的条件。

(3) 若 $Z_0$ 等效于图 3，角频率为 $\omega$，且 $\omega^2R^2C^2\ll1$，设计一种使负载平均功率最大的电路，给出电路图和元件值。

#### 第 2 题

##### 1

已知 $f(t),g(t)$ 的拉普拉斯变换为 $F(s),G(s)$，分别求以下各式的拉普拉斯变换。

(1) $f''(t)$　(2) $e^{at}f(t)$　(3) $f(t-a)$　(4) $\displaystyle\int_0^t f(t-\tau)g(\tau)\,d\tau$。

##### 2

图中开关接在 1 端，经过充分长的时间后切到 2 端。设切换时刻为 $t=0$，求 $t\ge0$ 的电流 $i(t)$。

## **Kai**

### 問題番号 1

#### 1

$Z_C=1/(j\omega C)$，$Z_L=j\omega L$ とおき，並列合成を $\parallel$ で表す。

(1) 下のコンデンサには電流が流れない。したがって

$$
Z_{ab}=Z_L\parallel(2Z_C)=\frac{2j\omega L}{2-\omega^2LC}.
$$

(2) 下のコンデンサが直列に入るので

$$
Z_{ac}=Z_C+\{Z_C\parallel(Z_L+Z_C)\}=\frac1{j\omega C}\frac{3-2\omega^2LC}{2-\omega^2LC}.
$$

(3) 左と下のコンデンサが並列になり，右のコンデンサと直列にすると容量は $2C/3$ となる。よって

$$
Z_{bd}=\frac{3j\omega L}{3-2\omega^2LC},\qquad i(t)=\frac{(3-2\omega^2LC)E}{3\omega L}\sin\left(\omega t-\frac\pi2\right).
$$

#### 2

(1) フェーザを実効値で表すと，$I=E/(Z_0+Z_1)$ より

$$
P=X_1|I|^2=\frac{X_1|E|^2}{(X_0+X_1)^2+(Y_0+Y_1)^2}.
$$

(2) まず $Y_1=-Y_0$ とする。次に $(X_0+X_1)^2\ge4X_0X_1$ より，$X_0>0$ なら $X_1=X_0$ で最大となる。すなわち $Z_1=Z_0^*$。

(3) $Z_0=R/(1+j\omega RC)$ なので，抵抗 $R_1$ とコイル $L_1$ を直列に接続すればよい。

$$
R_1=\frac R{1+\omega^2R^2C^2}\simeq R,\qquad L_1=\frac{R^2C}{1+\omega^2R^2C^2}\simeq R^2C.
$$

![最大電力を得る負荷の例。抵抗とコイルの直列接続](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2018/eb_2018_circuit_plot.png)

### 問題番号 2

#### 1

(1) 2 回部分積分すると $s^2F(s)-sf(0+)-f'(0+)$。

(2) 積分の指数が $-(s-a)t$ となるから $F(s-a)$。

(3) $a\ge0$ とし，$f$ は負の時刻で零とする。$u=t-a$ とおけば $e^{-as}F(s)$ となる。負の時刻でも値をもつ場合は $e^{-as}\{F(s)+\int_{-a}^0e^{-su}f(u)\,du\}$ である。

(4) 積分順序を変えて $u=t-\tau$ とおくと

$$
\int_0^\infty e^{-s\tau}g(\tau)\,d\tau\int_0^\infty e^{-su}f(u)\,du=F(s)G(s).
$$

#### 2

切替え前は定常状態なので $i(0+)=i(0-)=E/R$。切替え後は $Li'+Ri=0$ より

$$
i(t)=\frac ER e^{-Rt/L}\qquad(t\ge0).
$$

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2017年9月・2018年4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
