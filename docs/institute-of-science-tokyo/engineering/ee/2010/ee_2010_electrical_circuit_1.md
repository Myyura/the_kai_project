---
sidebar_label: "平成22年 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Resistor-Capacitor-Charging-and-Discharging
  - Mathematics.Differential-Equations.Laplace-Transform
---
# 東京工業大学 電気電子系 平成22年 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 1.1 に示す抵抗と容量よりなる回路の過渡応答特性を求めよ。導出過程を明記して，以下の問 1) から問 8) に対する答えを答案用紙の所定欄に記入せよ。なおラプラス変換を用いる場合は，次ページの図 1.2 および図 1.3 を参考にしてよい。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2010/ee_2010_electrical_circuit_1_fig1_1.png" width="313" alt="図1.1 スイッチで切り替える直列RC回路" />

はじめにスイッチ S は接地側になっており，容量 $C_1,C_2$ の電荷は 0 である。次にスイッチ S を接地側から直流電圧源 $V_{\rm SS}$ 側に切り替えた。この切り替えの時刻を $t=0$ とする。端子 AB 間の電圧を $v_o(t)$ とする。

1) 端子 AB 間の電圧を，時間 $t$ の関数 $v_o(t)$ として求めよ。

2) 電圧 $v_o(t)$ の時間応答の概略を答案用紙に図示せよ。

3) 切り替えた瞬間における電圧 $v_o(+0)$ と，定常状態における電圧 $v_o(\infty)$，および，過渡応答の時定数 $\tau$ を求めよ。

4) 抵抗 $R$ に発生する電圧を，時間 $t$ の関数 $v_R(t)$ として求めよ。また，定常状態に達するまでに抵抗 $R$ で消費されるエネルギーを求めよ。

次に，$v_o(t)$ が定常状態に達してから，スイッチ S を直流電源 $V_{\rm SS}$ 側から接地側に切り替えた。この切り替えの時刻を $t=0$ として以下の問いに答えよ。

5) 端子 AB 間の電圧を，時間 $t$ の関数 $v_o(t)$ として求めよ。

6) 電圧 $v_o(t)$ の時間応答の概略を答案用紙に図示せよ。

7) 切り替えた瞬間における電圧 $v_o(+0)$ と，定常状態における電圧 $v_o(\infty)$，および，過渡応答の時定数 $\tau$ を求めよ。

8) スイッチ S を切り替える直前の電圧 $v_o(-0)$ と，切り替えた直後の電圧 $v_o(+0)$ の変化分を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2010/ee_2010_electrical_circuit_1_fig1_2.png" width="485" alt="図1.2 単位ステップ関数および指数関数のラプラス変換" />

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2010/ee_2010_electrical_circuit_1_fig1_3.png" width="677" alt="図1.3 初期電圧を有する容量のラプラス変換。インピーダンス表現とアドミッタンス表現" />

### 题目描述

求图 1.1 中由电阻和电容构成的电路的瞬态响应特性。回答 1)～8)，在答题纸指定栏中写出推导过程。若使用拉普拉斯变换，可参考下一页的图 1.2 和图 1.3。

最初开关 S 在接地侧，电容 $C_1,C_2$ 上的电荷均为 0。将开关 S 从接地侧切换到直流电压源 $V_{\rm SS}$ 侧，以切换时刻为 $t=0$。端子 A、B 间的电压记为 $v_o(t)$。

1) 求端子 A、B 间电压随时间 $t$ 变化的函数 $v_o(t)$。

2) 在答题纸上画出电压 $v_o(t)$ 的时间响应概形。

3) 求切换瞬间的电压 $v_o(+0)$、稳态电压 $v_o(\infty)$ 和瞬态响应的时间常数 $\tau$。

4) 求电阻 $R$ 上的电压随时间 $t$ 变化的函数 $v_R(t)$，并求达到稳态前 $R$ 消耗的能量。

待 $v_o(t)$ 达到稳态后，将开关 S 从直流电源 $V_{\rm SS}$ 侧切换到接地侧。以此次切换时刻为 $t=0$，回答下列问题。

5) 求端子 A、B 间电压随时间 $t$ 变化的函数 $v_o(t)$。

6) 在答题纸上画出电压 $v_o(t)$ 的时间响应概形。

7) 求切换瞬间的电压 $v_o(+0)$、稳态电压 $v_o(\infty)$ 和瞬态响应的时间常数 $\tau$。

8) 开关 S 切换前、后瞬间的电压分别为 $v_o(-0)$ 和 $v_o(+0)$。求此次切换引起的电压变化量。

## **Kai**

### 1)

$C=C_1C_2/(C_1+C_2),\ \tau=RC$ とする。最初はどちらの電荷も 0 なので，直列電流のラプラス変換は

$$
I(s)=\frac{V_{\rm SS}/s}{R+1/(sC)}=\frac{V_{\rm SS}/R}{s+1/\tau}.
$$

$V_o(s)=(R+1/(sC_2))I(s)$ に代入し，$A=C_1V_{\rm SS}/(C_1+C_2)$ とおけば

$$
V_o(s)=\frac{A}{s}+\frac{V_{\rm SS}-A}{s+1/\tau}.
$$

したがって $v_o(t)=A+(V_{\rm SS}-A)e^{-t/\tau}$。

### 2)

左図のように，$t=0$ で $V_{\rm SS}$ に跳び，その後は $A$ に向かって指数関数的に下がる。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2010/ee_2010_electrical_circuit_1_answer.svg" width="540" alt="電圧の時間応答。左は電源側への切替え，右は接地側への切替え" />

### 3)

$$
\begin{aligned}
v_o(+0)&=V_{\rm SS},\qquad v_o(\infty)=A,\\
\tau&=R\frac{C_1C_2}{C_1+C_2}.
\end{aligned}
$$

### 4)

$v_R(t)=Ri(t)=V_{\rm SS}e^{-t/\tau}$ より

$$
W=\int_0^\infty\frac{v_R(t)^2}{R}\,dt=\frac{V_{\rm SS}^2\tau}{2R}=\frac12CV_{\rm SS}^2.
$$

### 5)

接地側に戻した瞬間，$C_1$ の両端の電圧は変わらないので，$v_o$ は $V_{\rm SS}$ だけ下がる。その後は同じ時定数で放電する。したがって

$$
v_o(t)=(A-V_{\rm SS})e^{-t/\tau}=-\frac{C_2V_{\rm SS}}{C_1+C_2}e^{-t/\tau}.
$$

### 6)

2\) の右図のように，負の初期値から単調に増加して 0 に近づく。

### 7)

$$
\begin{aligned}
v_o(+0)&=-\frac{C_2V_{\rm SS}}{C_1+C_2},\qquad v_o(\infty)=0,\\
\tau&=R\frac{C_1C_2}{C_1+C_2}.
\end{aligned}
$$

### 8)

切り替える直前は 3) の定常状態なので，$v_o(-0)=C_1V_{\rm SS}/(C_1+C_2)$ である。7) より，変化分は

$$
\begin{aligned}
\Delta v_o&=v_o(+0)-v_o(-0)\\
&=-\frac{C_2V_{\rm SS}}{C_1+C_2}-\frac{C_1V_{\rm SS}}{C_1+C_2}\\
&=-V_{\rm SS}.
\end{aligned}
$$

$C_1$ の両端の電圧は瞬間には変わらない。左端の電位が $V_{\rm SS}$ だけ下がるので，右端の電位 $v_o$ も同じだけ下がる。

電流からも確かめられる。充電時の向きを正とすると，放電電流は逆向きなので $i(+0)=-V_{\rm SS}/R$ である。$C_2$ の電圧も連続で，$i(-0)=0$ だから，$\Delta v_o=R\{i(+0)-i(-0)\}=-V_{\rm SS}$ となる。

## **Reference**

- 東京工業大学 大学院修士課程入試問題「22 大修」電気回路（午前）第 1 問『H22-am.pdf』（PDF 2–3 ページ，問題用紙 1–2 ページ）
