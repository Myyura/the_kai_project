---
sidebar_label: "平成25年 数学1"
tags:
  - institute-of-science-tokyo
  - Mathematics.Fourier-Analysis.Fourier-Series
  - Electrical-Electronic.Circuits.Active-Filter
---
# 東京工業大学 電気電子系 平成25年 数学1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

1) 図 1.1 に示す周期が $2\pi$ で振幅が $E$ の周期関数 $v_1(t)$ のフーリエ級数展開を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_math_1_fig1_1.png" width="276" alt="図1.1 方形波" />

2) 図 1.1 の波形を，周期が $\pi/2$ より長い正弦波成分のみを通過させる回路に通した。定常状態における出力波形を図示せよ。

3) 図 1.2 に示す周期が $2\pi$ で振幅が $E$ の周期関数 $v_2(t)$ のフーリエ級数展開を求めよ。ただし，$0<\alpha<\pi/2$ とする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_math_1_fig1_2.png" width="418" alt="図1.2 ゼロ区間をもつ方形波" />

4) 図 1.2 の波形を周期が $\pi/2$ より長い正弦波成分のみを通過させる回路に通したとき，定常状態における出力波形が周期 $2\pi$ の基本波成分のみとなるように $\alpha$ を定めよ。また，そのときの出力波形を図示せよ。

### 题目描述

1) 求图 1.1 所示周期为 $2\pi$、振幅为 $E$ 的周期函数 $v_1(t)$ 的傅里叶级数展开。

2) 让图 1.1 的波形通过只允许周期大于 $\pi/2$ 的正弦波分量通过的电路，画出稳态输出波形。

3) 求图 1.2 所示周期为 $2\pi$、振幅为 $E$ 的周期函数 $v_2(t)$ 的傅里叶级数展开。设 $0<\alpha<\pi/2$。

4) 让图 1.2 的波形通过只允许周期大于 $\pi/2$ 的正弦波分量通过的电路。确定 $\alpha$，使稳态输出仅含周期为 $2\pi$ 的基波，并画出该输出波形。

## **Kai**

### 1)

奇関数なので正弦項だけを求めればよい。

$$
b_n=\frac{2E}{\pi}\int_0^\pi\sin nt\,dt=\frac{2E}{n\pi}(1-\cos n\pi).
$$

したがって $\displaystyle v_1(t)=\frac{4E}{\pi}\sum_{k=0}^\infty\frac{\sin(2k+1)t}{2k+1}$。

### 2)

$2\pi/n>\pi/2$ より $n<4$。残るのは基本波と第 3 高調波で，出力は

$$
y_1(t)=\frac{4E}{\pi}\left(\sin t+\frac13\sin3t\right).
$$

### 3)

今度は積分区間を $\alpha$ から $\pi-\alpha$ に変える。

$$
\begin{aligned}b_n&=\frac{2E}{n\pi}\{\cos(n\alpha)-\cos[n(\pi-\alpha)]\},\\v_2(t)&=\frac{4E}{\pi}\sum_{k=0}^\infty\frac{\cos[(2k+1)\alpha]}{2k+1}\sin[(2k+1)t].\end{aligned}
$$

### 4)

偶数次はすべてゼロ。第 3 高調波を消すには $\cos3\alpha=0$ とすればよい。$0<\alpha<\pi/2$ より $\alpha=\pi/6$ に限られる。このとき

$$
y_2(t)=\frac{4E}{\pi}\cos\frac\pi6\sin t=\frac{2\sqrt3 E}{\pi}\sin t.
$$

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_math_1_answer.svg" width="540" alt="2) と 4) の出力波形" />

## **Reference**

- 東京工業大学 数学1（問題用紙）
