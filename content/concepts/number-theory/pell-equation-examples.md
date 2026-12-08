---
title: 펠 방정식의 예
title_en: Examples of Pell's Equation
aliases: [x² − 7y² = 1, x² − 29y² = 1, x² − 29y² = −1, Pell equation for d = 7, Pell equation for d = 29, x^2 - 7y^2 = 1, x^2 - 29y^2 = 1]
kind: proposition
field: number-theory
msc: ["11D09", "11A55"]
level: undergrad
summary: √7 과 √29 의 연분수에서 펠 방정식을 푼다. d = 7 이면 가장 작은 주기가 4 로 짝수여서 음의 펠 방정식에 해가 없고, 펠 방정식의 기본해는 넷째 수렴분수에서 (8, 3) 이며, 그 제곱과 세제곱은 (127, 48), (2024, 765) 이다. d = 29 이면 가장 작은 주기가 5 로 홀수여서 음의 펠 방정식의 가장 작은 양의 해 (70, 13) 이 다섯째 수렴분수에서 나오고, 펠 방정식의 기본해는 열째 수렴분수 (9801, 1820) 이다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, floor-function, divisibility, continued-fraction-convergents, infinite-continued-fraction, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, real-quadratic-integers, lagrange-continued-fraction-theorem, quadratic-irrational-continued-fraction-examples, continued-fraction-of-square-root, square-root-convergent-norm-identity, pell-equation, existence-of-pell-solutions, fundamental-solution-of-pell, structure-of-pell-solutions, pell-solutions-are-convergents, negative-pell-equation]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "Pell 方程, 求解方法 절, pell-equation.md:232–302; 负 Pell 方程 소절, 352–353"
    checked: original
    note: "출처 232–258행은 √D 의 수렴분수 (A_k, B_k) 에서 (−1)^kQ_k = 1 인 곳을 찾아 펠 방정식을 푸는 방법을 적는다. 268–282행의 예는 D = 14 를 표(k, P, Q, a, A, B, G, G² − DB²)로 풀어 순환마디의 길이 ℓ = 4 가 짝수이고 가장 작은 양의 해가 (15, 4) 임을 구한다. 이 항목의 (1)이 같은 계산을 d = 7 에 한다. 283–302행의 예는 D = 41 에서 ℓ = 3 이 홀수이고 펠 방정식의 가장 작은 양의 해가 (G_5, B_5) = (2049, 320) 이며, 이것을 (G_2, B_2) = (32, 5) 의 제곱 (32 + 5√41)² = 2049 + 320√41 로도 얻는다고 적는다. 352–353행은 그 표에서 x² − 41y² = −1 의 가장 작은 양의 해가 (32, 5) 라고 적는다. 이 항목의 (2)가 같은 계산(홀수 주기, 음의 해의 제곱)을 d = 29 에 한다. 반례 'd = 7 에서 값이 2 인 수렴분수 3/1'은 D = 14 의 표의 k = 1 행에서 (A_1, B_1) = (4, 1) 의 G² − DB² 가 2 인 것과 같은 현상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 펠 방정식, 음의 펠 방정식, 그 해와 양의 해는 [[pell-equation|펠 방정식]]의 것, 펠 방정식의 기본해는 [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 것이다. 아래에서 $d$마다 가장 작은 주기 $L$과 $a_k$, $P_k$, $Q_k$, $p_k$, $q_k$는 [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]의 설정의 것이다.

1. ($d = 7$) $\sqrt{7} = [2; \overline{1, 1, 1, 4}]$이고 $L = 4$이다. $p_k$, $q_k$와 $p_k^2 - 7q_k^2$은 $k = 0, 1, 2, 3$에서
   $$
   \begin{aligned}
   k = 0&: (2, 1), \ -3, \\
   k = 1&: (3, 1), \ 2, \\
   k = 2&: (5, 2), \ -3, \\
   k = 3&: (8, 3), \ 1
   \end{aligned}
   $$
   이다.
   - (i) 음의 펠 방정식 $x^2 - 7y^2 = -1$에는 해가 없다.
   - (ii) $x^2 - 7y^2 = 1$의 기본해는 $(8, 3) = (p_3, q_3)$이다.
   - (iii) $\varepsilon = 8 + 3\sqrt{7}$이라 하면 $\varepsilon^2 = 127 + 48\sqrt{7}$, $\varepsilon^3 = 2024 + 765\sqrt{7}$이고, $(127, 48) = (p_7, q_7)$, $(2024, 765) = (p_{11}, q_{11})$은 펠 방정식의 양의 해이다.
2. ($d = 29$) $(0, 1, 29)$에서 시작한 $P_k$, $Q_k$와 항은
   $$
   \begin{aligned}
   k = 0&: (0, 1), \ a_0 = 5, \\
   k = 1&: (5, 4), \ a_1 = 2, \\
   k = 2&: (3, 5), \ a_2 = 1, \\
   k = 3&: (2, 5), \ a_3 = 1, \\
   k = 4&: (3, 4), \ a_4 = 2, \\
   k = 5&: (5, 1), \ a_5 = 10
   \end{aligned}
   $$
   이고 $L = 5$이다. $p_k$, $q_k$와 $p_k^2 - 29q_k^2$은 $k = 0, \dots, 4$에서
   $$
   \begin{aligned}
   k = 0&: (5, 1), \ -4, \\
   k = 1&: (11, 2), \ 5, \\
   k = 2&: (16, 3), \ -5, \\
   k = 3&: (27, 5), \ 4, \\
   k = 4&: (70, 13), \ -1
   \end{aligned}
   $$
   이다.
   - (i) $(70, 13) = (p_4, q_4)$는 음의 펠 방정식 $x^2 - 29y^2 = -1$의 양의 해이고, 그 모든 양의 해 $(x, y)$에 대하여 $70 \le x$, $13 \le y$이다.
   - (ii) $\eta = 70 + 13\sqrt{29}$라 하면 $\eta^2 = 9801 + 1820\sqrt{29}$이고, $x^2 - 29y^2 = 1$의 기본해는 $(9801, 1820) = (p_9, q_9)$이다.
   - (iii) $\eta^3 = 1372210 + 254813\sqrt{29}$이고 $(1372210, 254813)$은 음의 펠 방정식의 양의 해이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic and order of real numbers, and powers are powers of real numbers. Pell's equation, the negative Pell equation, their solutions and positive solutions are as in the entry on Pell's equation, and the fundamental solution of Pell's equation is as in the entry on it. Below, for each $d$, the least period $L$ and $a_k$, $P_k$, $Q_k$, $p_k$, $q_k$ are as in the setting of the entry on convergents of $\sqrt{d}$ and $p^2 - dq^2$.

1. ($d = 7$) $\sqrt{7} = [2; \overline{1, 1, 1, 4}]$ and $L = 4$. For $k = 0, 1, 2, 3$, the pairs $(p_k, q_k)$ and the values $p_k^2 - 7q_k^2$ are
   $$
   \begin{aligned}
   k = 0&: (2, 1), \ -3, \\
   k = 1&: (3, 1), \ 2, \\
   k = 2&: (5, 2), \ -3, \\
   k = 3&: (8, 3), \ 1.
   \end{aligned}
   $$
   - (i) The negative Pell equation $x^2 - 7y^2 = -1$ has no solution.
   - (ii) The fundamental solution of $x^2 - 7y^2 = 1$ is $(8, 3) = (p_3, q_3)$.
   - (iii) With $\varepsilon = 8 + 3\sqrt{7}$ we have $\varepsilon^2 = 127 + 48\sqrt{7}$ and $\varepsilon^3 = 2024 + 765\sqrt{7}$, and $(127, 48) = (p_7, q_7)$ and $(2024, 765) = (p_{11}, q_{11})$ are positive solutions of Pell's equation.
2. ($d = 29$) Starting from $(0, 1, 29)$, the pairs $(P_k, Q_k)$ and the terms are
   $$
   \begin{aligned}
   k = 0&: (0, 1), \ a_0 = 5, \\
   k = 1&: (5, 4), \ a_1 = 2, \\
   k = 2&: (3, 5), \ a_2 = 1, \\
   k = 3&: (2, 5), \ a_3 = 1, \\
   k = 4&: (3, 4), \ a_4 = 2, \\
   k = 5&: (5, 1), \ a_5 = 10,
   \end{aligned}
   $$
   and $L = 5$. For $k = 0, \dots, 4$, the pairs $(p_k, q_k)$ and the values $p_k^2 - 29q_k^2$ are
   $$
   \begin{aligned}
   k = 0&: (5, 1), \ -4, \\
   k = 1&: (11, 2), \ 5, \\
   k = 2&: (16, 3), \ -5, \\
   k = 3&: (27, 5), \ 4, \\
   k = 4&: (70, 13), \ -1.
   \end{aligned}
   $$
   - (i) $(70, 13) = (p_4, q_4)$ is a positive solution of the negative Pell equation $x^2 - 29y^2 = -1$, and every positive solution $(x, y)$ of it satisfies $70 \le x$ and $13 \le y$.
   - (ii) With $\eta = 70 + 13\sqrt{29}$ we have $\eta^2 = 9801 + 1820\sqrt{29}$, and the fundamental solution of $x^2 - 29y^2 = 1$ is $(9801, 1820) = (p_9, q_9)$.
   - (iii) $\eta^3 = 1372210 + 254813\sqrt{29}$, and $(1372210, 254813)$ is a positive solution of the negative Pell equation.
:::

## 직관

이 단원의 정리들을 두 수에 차례로 적용해 봅니다. 할 일은 $\sqrt{d}$의 연분수를 한 주기 계산하는 것뿐입니다. 주기 끝에서 $Q_L = 1$이 나오면 그 바로 앞의 수렴분수 $(p_{L-1}, q_{L-1})$에서 값 $(-1)^L$이 나옵니다.

- $d = 7$이면 주기가 짝수 $4$여서 값이 $+1$이고, 이것이 곧 펠 방정식의 기본해입니다. 주기 안의 다른 수렴분수에서는 값이 $-3$, $2$, $-3$으로, $\pm 1$이 아닙니다.
- $d = 29$이면 주기가 홀수 $5$여서 첫 주기 끝의 값이 $-1$입니다. 펠 방정식의 기본해는 한 주기를 더 가서야 나오고, 크기가 훨씬 큽니다($9801$). 이것은 $70 + 13\sqrt{29}$를 제곱한 것과 같습니다.

## 증명

:::idea
항은 라그랑주의 점화식으로, $p_k$, $q_k$는 수렴분수의 점화식으로, 값은 노름 등식 $p_k^2 - dq_k^2 = (-1)^{k+1}Q_{k+1}$로 얻는다. 나머지는 이 단원의 정리에 $L$의 홀짝을 넣어 읽는다.
:::

:::proof
**쓰는 사실.** 수렴분수의 점화식 $p_k = a_kp_{k-1} + p_{k-2}$, $q_k = a_kq_{k-1} + q_{k-2}$($k \ge 1$)와 $p_{-1} = 1$, $q_{-1} = 0$, $p_0 = a_0$, $q_0 = 1$은 [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)의 것이다. 노름 등식은 [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]의 (1)의 $p_k^2 - dq_k^2 = (-1)^{k+1}Q_{k+1}$($k \ge -1$)이다. 가장 작은 주기는 [[continued-fraction-of-square-root|√d 의 연분수]]의 (3)에 의해 $a_L = 2a_0$이고 $1 \le k \le L - 1$이면 $a_k < 2a_0$이므로, $L$은 $a_k = 2a_0$인 $k \ge 1$ 가운데 가장 작은 것이다. 또 그 (3)에 의해 전개는 $1$부터 주기 $L$을 가지므로 $k \ge 1$이면 $a_{k+L} = a_k$이다.

**(1)** [[quadratic-irrational-continued-fraction-examples|이차 무리수의 연분수의 예]]의 (3)에 의해 $\sqrt{7} = [2; \overline{1, 1, 1, 4}]$이고 가장 작은 주기는 $4$이므로 $L = 4$이다. 따라서 $a_0 = 2$이고 $k \ge 1$에서 $a_k$는 $1, 1, 1, 4$가 되풀이된다. 점화식으로
$$
\begin{aligned}
&(p_1, q_1) = (1 \cdot 2 + 1,\ 1 \cdot 1 + 0) \\
&\qquad = (3, 1), \\
&(p_2, q_2) = (3 + 2,\ 1 + 1) = (5, 2), \\
&(p_3, q_3) = (5 + 3,\ 2 + 1) = (8, 3)
\end{aligned}
$$
이고, 값은 $4 - 7 = -3$, $9 - 7 = 2$, $25 - 28 = -3$, $64 - 63 = 1$이다. 노름 등식으로 보면 이것은 차례로 $-Q_1$, $Q_2$, $-Q_3$, $Q_4$이다.

- (i) $L = 4$는 짝수이므로 [[negative-pell-equation|음의 펠 방정식]]의 (1)에 의해 해가 없다.
- (ii) $L$이 짝수이므로 [[pell-solutions-are-convergents|펠 방정식의 양의 해는 수렴분수]]의 (4)에 의해 기본해는 $(p_{L-1}, q_{L-1}) = (p_3, q_3) = (8, 3)$이다.
- (iii) [[pell-equation|펠 방정식]]의 (4)의 합성 공식으로
  $$
  \begin{aligned}
  \varepsilon^2 &= (64 + 7 \cdot 9) + (2 \cdot 8 \cdot 3)\sqrt{7} \\
  &= 127 + 48\sqrt{7}, \\
  \varepsilon^3 &= (8 \cdot 127 + 7 \cdot 3 \cdot 48) \\
  &\quad + (8 \cdot 48 + 3 \cdot 127)\sqrt{7} \\
  &= 2024 + 765\sqrt{7}
  \end{aligned}
  $$
  이다. [[structure-of-pell-solutions|펠 방정식의 모든 해]]의 (2)에 의해 $(127, 48)$과 $(2024, 765)$는 펠 방정식의 양의 해이다. 실제로 $127^2 - 7 \cdot 48^2 = 16129 - 16128 = 1$이고 $2024^2 - 7 \cdot 765^2 = 4096576 - 4096575 = 1$이다. 점화식을 계속하면 $a_4 = a_8 = 4$, 나머지 $a_k$($4 \le k \le 11$)는 $1$이므로
  $$
  \begin{aligned}
  &(p_4, q_4) = (37, 14), \\
  &(p_5, q_5) = (45, 17), \\
  &(p_6, q_6) = (82, 31), \\
  &(p_7, q_7) = (127, 48), \\
  &(p_8, q_8) = (590, 223), \\
  &(p_9, q_9) = (717, 271), \\
  &(p_{10}, q_{10}) = (1307, 494), \\
  &(p_{11}, q_{11}) = (2024, 765)
  \end{aligned}
  $$
  이다. 예를 들어 $p_4 = 4 \cdot 8 + 5 = 37$, $p_8 = 4 \cdot 127 + 82 = 590$이다.

**(2)** $25 < 29 < 36$이므로 $a_0 = 5$이고 $5 < \sqrt{29} < 6$이다. [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 (2)의 점화식 $a_k = \lfloor (P_k + \sqrt{29})/Q_k \rfloor$, $P_{k+1} = a_kQ_k - P_k$, $Q_{k+1} = (29 - P_{k+1}^2)/Q_k$로 계산하면 표와 같다. 예를 들어
$$
\begin{aligned}
&P_1 = 5,\ Q_1 = (29 - 25)/1 = 4, \\
&2 < (5 + \sqrt{29})/4 < 11/4, \\
&a_1 = 2, \\
&P_2 = 2 \cdot 4 - 5 = 3, \\
&Q_2 = (29 - 9)/4 = 5, \\
&1 < (3 + \sqrt{29})/5 < 9/5, \\
&a_2 = 1
\end{aligned}
$$
이고, 같은 방법으로 $(P_3, Q_3, a_3) = (2, 5, 1)$, $(P_4, Q_4, a_4) = (3, 4, 2)$, $(P_5, Q_5, a_5) = (5, 1, 10)$이다. $a_1, \dots, a_4$는 $2a_0 = 10$이 아니고 $a_5 = 10$이므로 $L = 5$이다. 점화식으로
$$
\begin{aligned}
&p_1 = 2 \cdot 5 + 1 = 11,\ q_1 = 2, \\
&p_2 = 11 + 5 = 16,\ q_2 = 2 + 1 = 3, \\
&p_3 = 16 + 11 = 27,\ q_3 = 3 + 2 = 5, \\
&p_4 = 2 \cdot 27 + 16 = 70, \\
&q_4 = 2 \cdot 5 + 3 = 13
\end{aligned}
$$
이고, 노름 등식에 의해 값은 차례로 $-Q_1 = -4$, $Q_2 = 5$, $-Q_3 = -5$, $Q_4 = 4$, $-Q_5 = -1$이다.

- (i) $L = 5$는 홀수이므로 음의 펠 방정식의 (2)(i)에 의해 $(p_{L-1}, q_{L-1}) = (p_4, q_4) = (70, 13)$은 양의 해이고 그 모든 양의 해 $(x, y)$에서 $70 \le x$, $13 \le y$이다.
- (ii) 합성 공식으로 $\eta^2 = (4900 + 29 \cdot 169) + (2 \cdot 70 \cdot 13)\sqrt{29} = 9801 + 1820\sqrt{29}$이고, 음의 펠 방정식의 (2)(ii)에 의해 이것이 펠 방정식의 기본해 $(p_{2L-1}, q_{2L-1}) = (p_9, q_9)$에 해당한다. 점화식으로 확인하면 $a_6, \dots, a_9$는 $a_1, \dots, a_4$와 같아 $2, 1, 1, 2$이고
  $$
  \begin{aligned}
  &p_5 = 10 \cdot 70 + 27 = 727, \\
  &q_5 = 10 \cdot 13 + 5 = 135, \\
  &(p_6, q_6) = (1524, 283), \\
  &(p_7, q_7) = (2251, 418), \\
  &(p_8, q_8) = (3775, 701), \\
  &p_9 = 2 \cdot 3775 + 2251 = 9801, \\
  &q_9 = 2 \cdot 701 + 418 = 1820
  \end{aligned}
  $$
  이다.
- (iii) $\eta^3 = \eta^2\eta$이므로 합성 공식으로
  $$
  \begin{aligned}
  &70 \cdot 9801 + 29 \cdot 13 \cdot 1820 \\
  &\quad = 1372210, \\
  &70 \cdot 1820 + 13 \cdot 9801 \\
  &\quad = 254813
  \end{aligned}
  $$
  에서 $\eta^3 = 1372210 + 254813\sqrt{29}$이고, 음의 펠 방정식의 (2)(iii)을 $n = 3$에 쓰면 이것은 $x^2 - 29y^2 = (-1)^3 = -1$의 양의 해에 해당한다. $\blacksquare$
:::

## 예시와 반례

:::counterexample[d = 7 에서 값이 2 인 수렴분수 3/1]
$2.5^2 = 6.25 < 7 < 9$이므로 $2.5 < \sqrt{7} < 3$이고, $\sqrt{7}$의 수렴분수 $3/1$은 $|\sqrt{7} - 3| < 1/2$로 $\sqrt{7}$에 가깝지만 $3^2 - 7 \cdot 1^2 = 2$이어서 어느 방정식의 해도 아닙니다. [[pell-solutions-are-convergents|펠 방정식의 양의 해는 수렴분수]]의 (2)에 의해 해가 되는 수렴분수는 번호 $k$가 $L \mid k + 1$을 만족하는 것뿐이고, $k = 1$에서 $L = 4 \nmid 2$입니다.
:::

## 확인 질문

:::check[d = 29 에서 (p_{14}, q_{14}) 는 어느 방정식의 해인가?]
$14 + 1 = 15 = 3 \cdot 5 = 3L$이므로 [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]의 (4)에 의해 $p_{14}^2 - 29q_{14}^2 = (-1)^{15} = -1$입니다. 곧 음의 펠 방정식의 해입니다. 점화식을 $k = 14$까지 계속하면 $(p_{14}, q_{14}) = (1372210, 254813)$이어서, 이것은 (2)(iii)의 $\eta^3$에 해당합니다.
:::

:::check[d = 7 에서 펠 방정식의 넷째로 작은 양의 해는?]
[[structure-of-pell-solutions|펠 방정식의 모든 해]]의 (4)에 의해 양의 해는 $\varepsilon^n$($n$은 자연수)에 해당하고, 그 (2)와 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 (5)에 의해 $n$이 커질수록 $x$도 커지므로, 넷째는 $\varepsilon^4 = (\varepsilon^2)^2$입니다. 합성 공식으로 $\varepsilon^4 = (127^2 + 7 \cdot 48^2) + (2 \cdot 127 \cdot 48)\sqrt{7} = 32257 + 12192\sqrt{7}$이므로 $(32257, 12192)$이고, $32257^2 - 7 \cdot 12192^2 = 1040514049 - 1040514048 = 1$입니다.
:::
