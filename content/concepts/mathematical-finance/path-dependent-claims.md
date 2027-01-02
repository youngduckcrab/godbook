---
title: 경로에 달린 청구권과 상태 늘리기
title_en: Path-Dependent Claims and Enlarging the State
aliases: [경로 의존 옵션, 경로 의존형 청구권, 상태 변수, 아시아형 옵션, path-dependent option, state variable, Asian option]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60J20"]
level: undergrad
summary: 이항 모형에서 보수가 마지막 주식 가격만으로 정해지지 않더라도, 한 걸음마다 앞의 값과 그 걸음만으로 고쳐지는 상태를 하나 두어 보수를 마지막 상태의 함수로 쓸 수 있으면 가격을 상태의 함수로 거꾸로 셈할 수 있다. 지금까지의 최댓값이나 합을 상태에 넣으면 최댓값과 평균에 달린 보수의 가격을 얻는다.
requires: [binomial-model, pricing-in-the-binomial-model, multi-period-market, finite-martingale, simple-walk-on-integers, walk-reflection-principle, maximum-of-finite-set, finite-sum-of-reals, number-of-elements-is-unique, mathematical-induction, real-number-arithmetic]
proof: full
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "3.3 Exercises, Exercise 3.11 (p.64–65)과 그 풀이 (p.176–178)"
    checked: original
    note: "출처는 두 시기의 모형에서 S_1 과 S_2 의 평균에 달린 콜의 가격과 복제를 경로마다 셈하게 하고, 그 값이 S_2 만으로 정해지지 않는 까닭을 묻는다. 이 항목은 상태를 늘려 거꾸로 셈하는 것을 일반으로 진술하고 증명한다. 첫 예는 u, d, R 가 이 연습문제와 같고, 처음 가격과 행사가격이 다르며 평균에 처음 가격도 넣는다. 반례는 연습문제의 (b)와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
[[binomial-model|이항 모형]]의 $N$, $S_0$, $u$, $d$, $R$가 $0 < d < R < u$를 만족한다고 하고, $\hat{p} = (R - d)/(u - d)$로 둔다. 청구권의 시각 $t$의 가격과 복제하는 전략의 주식의 양 $\theta^1_{t+1}$은 [[pricing-in-the-binomial-model|이항 모형의 가격과 복제]]의 것이다.

**상태 과정.** 공집합이 아닌 집합 $E_0, \dots, E_N$과 원소 $e_0 \in E_0$, 그리고 $1 \le t \le N$마다 함수 $\phi_t : E_{t-1} \times \{1, -1\} \to E_t$가 있다고 하자. $\omega \in \mathsf{W}_N$마다
$$
\begin{aligned}
y_0(\omega) &= e_0, \\
y_t(\omega) &= \phi_t\bigl(y_{t-1}(\omega), \omega(t)\bigr) \quad (1 \le t \le N)
\end{aligned}
$$
로 정한 함수들 $y_0, \dots, y_N$을 **상태 과정**이라 한다. $y_t : \Omega \to E_t$이다. 여기서 상태는 모형의 결과 $\omega$가 아니라 시각 $t$까지의 역사에서 간추린 자료 $y_t(\omega)$이다.

다음이 성립한다.

1. (**상태의 함수로 쓴 가격**) $g : E_N \to \mathbb{R}$가 함수라 하자. 함수 $v_t : E_t \to \mathbb{R}$를 $v_N = g$와, $t = N - 1, \dots, 0$의 차례로
   $$
   \begin{aligned}
   &v_t(y) \\
   &\quad = R^{-1}\hat{p}\,v_{t+1}(\phi_{t+1}(y, 1)) \\
   &\qquad + R^{-1}(1 - \hat{p}) \\
   &\qquad\quad \cdot v_{t+1}(\phi_{t+1}(y, -1))
   \end{aligned}
   $$
   로 정한다. 그러면 $y_t$는 시각 $t$까지로 정해지고, 보수가 $g(y_N)$인 청구권의 시각 $t$의 가격은 $v_t(y_t)$이다. $0 \le t < N$에서 복제하는 전략이 갖는 주식의 양은
   $$
   \begin{aligned}
   &\theta^1_{t+1} \\
   &\quad = \frac{v_{t+1}(\phi_{t+1}(y_t, 1))}{(u - d)\,S_t} \\
   &\qquad - \frac{v_{t+1}(\phi_{t+1}(y_t, -1))}{(u - d)\,S_t}
   \end{aligned}
   $$
   이다.
2. (모든 청구권) $E_t$를 시각 $t$까지의 역사 전체의 집합 $Z_{\le t}(\Omega)$로, $\phi_t(h, 1) = h^+$, $\phi_t(h, -1) = h^-$로 두면 $y_t = Z_{\le t}$이고, 모든 청구권은 $g(y_N)$의 꼴이다.
3. (위치와 최댓값) $s_t$는 [[simple-walk-on-integers|걷기]]의 위치이고 $\mathsf{M}_t(\omega) = \max\{s_j(\omega) : 0 \le j \le t\}$라 하자. $y_t = (s_t, \mathsf{M}_t)$는 $E_t = \mathbb{Z} \times \mathbb{Z}$, $e_0 = (0, 0)$과
   $$
   \begin{aligned}
   &\phi_t\bigl((a, b), \varepsilon\bigr) \\
   &\quad = \bigl(a + \varepsilon,\ \max\{b, a + \varepsilon\}\bigr)
   \end{aligned}
   $$
   으로 된 상태 과정이고, $y_t$의 값은 $(t + 1)^2$개 이하이다.
4. (가격과 합) $A_t = \sum_{j=0}^{t} S_j$라 하자. $y_t = (S_t, A_t)$는 $E_t = (0, \infty) \times \mathbb{R}$, $e_0 = (S_0, S_0)$과
   $$
   \begin{aligned}
   \phi_t\bigl((x, a), 1\bigr) &= (ux,\ a + ux), \\
   \phi_t\bigl((x, a), -1\bigr) &= (dx,\ a + dx)
   \end{aligned}
   $$
   로 된 상태 과정이다. 따라서 평균 $A_N/(N + 1)$의 함수인 보수의 가격을 (1)로 셈할 수 있다.
:::

:::english
Let $N$, $S_0$, $u$, $d$, $R$ of the binomial model satisfy $0 < d < R < u$, and put $\hat{p} = (R - d)/(u - d)$. The price of a claim at time $t$ and the amount of stock $\theta^1_{t+1}$ of the replicating strategy are those of the entry on pricing and replication in the binomial model.

**State process.** Let $E_0, \dots, E_N$ be nonempty sets, $e_0 \in E_0$, and for $1 \le t \le N$ let $\phi_t : E_{t-1} \times \{1, -1\} \to E_t$ be a function. The functions $y_0, \dots, y_N$ defined for $\omega \in \mathsf{W}_N$ by
$$
\begin{aligned}
y_0(\omega) &= e_0, \\
y_t(\omega) &= \phi_t\bigl(y_{t-1}(\omega), \omega(t)\bigr) \quad (1 \le t \le N)
\end{aligned}
$$
are called a **state process**. Here $y_t : \Omega \to E_t$. In this entry a state is not an outcome $\omega$ of the model but the data $y_t(\omega)$ extracted from the history up to time $t$.

The following hold.

1. (**The price as a function of the state**) Let $g : E_N \to \mathbb{R}$ be a function. Define $v_t : E_t \to \mathbb{R}$ by $v_N = g$ and, for $t = N - 1, \dots, 0$ in this order,
   $$
   \begin{aligned}
   &v_t(y) \\
   &\quad = R^{-1}\hat{p}\,v_{t+1}(\phi_{t+1}(y, 1)) \\
   &\qquad + R^{-1}(1 - \hat{p}) \\
   &\qquad\quad \cdot v_{t+1}(\phi_{t+1}(y, -1)).
   \end{aligned}
   $$
   Then $y_t$ is determined by time $t$, and the price at time $t$ of the claim with payoff $g(y_N)$ is $v_t(y_t)$. For $0 \le t < N$ the amount of stock held by the replicating strategy is
   $$
   \begin{aligned}
   &\theta^1_{t+1} \\
   &\quad = \frac{v_{t+1}(\phi_{t+1}(y_t, 1))}{(u - d)\,S_t} \\
   &\qquad - \frac{v_{t+1}(\phi_{t+1}(y_t, -1))}{(u - d)\,S_t}.
   \end{aligned}
   $$
2. (Every claim) If $E_t$ is the set $Z_{\le t}(\Omega)$ of all histories up to time $t$ and $\phi_t(h, 1) = h^+$, $\phi_t(h, -1) = h^-$, then $y_t = Z_{\le t}$, and every claim has the form $g(y_N)$.
3. (Position and maximum) Let $s_t$ be the position of the walk and $\mathsf{M}_t(\omega) = \max\{s_j(\omega) : 0 \le j \le t\}$. Then $y_t = (s_t, \mathsf{M}_t)$ is the state process with $E_t = \mathbb{Z} \times \mathbb{Z}$, $e_0 = (0, 0)$ and
   $$
   \begin{aligned}
   &\phi_t\bigl((a, b), \varepsilon\bigr) \\
   &\quad = \bigl(a + \varepsilon,\ \max\{b, a + \varepsilon\}\bigr)
   \end{aligned},
   $$
   and $y_t$ has at most $(t + 1)^2$ values.
4. (Price and sum) Let $A_t = \sum_{j=0}^{t} S_j$. Then $y_t = (S_t, A_t)$ is the state process with $E_t = (0, \infty) \times \mathbb{R}$, $e_0 = (S_0, S_0)$ and
   $$
   \begin{aligned}
   \phi_t\bigl((x, a), 1\bigr) &= (ux,\ a + ux), \\
   \phi_t\bigl((x, a), -1\bigr) &= (dx,\ a + dx).
   \end{aligned}
   $$
   Hence the price of a payoff that is a function of the average $A_N/(N + 1)$ can be computed by (1).
:::

## 직관

가격을 거꾸로 셈할 때 필요한 것은 "지금부터 무엇이 일어날 수 있고 마지막에 얼마를 받는가"뿐입니다. 지금까지의 역사가 달라도 그 답이 같으면 가격도 같습니다. 그래서 역사 전체 대신, 답을 정하기에 충분한 자료만 들고 가면 됩니다.

보수가 마지막 가격만의 함수이면 지금의 가격이면 충분합니다. 지금까지의 최댓값에 달린 보수이면 지금의 가격만으로는 모자랄 수 있고 지금까지의 최댓값도 알아야 합니다. 다음 시각의 최댓값은 지금의 최댓값과 다음 가격 가운데 큰 것이므로, 이 두 수만 있으면 한 걸음씩 고쳐 갈 수 있습니다.

상태에 넣은 것이 많을수록 더 많은 보수를 다룰 수 있지만 셈할 값도 늘어날 수 있습니다. 역사 전체를 넣으면 모든 청구권을 다룰 수 있고, 시각 $t$의 값은 $2^t$개입니다.

## 증명

:::idea
이항 모형의 가격과 복제의 (1)은 역사마다 한 걸음씩 셈하는 식이다. 가격이 상태의 함수라는 성질이 $t + 1$에서 $t$로 넘어온다.
:::

:::hint
역사 $h$ 다음의 상태는 $\phi_{t+1}(y_t(h), 1)$이거나 $\phi_{t+1}(y_t(h), -1)$입니다.
:::

:::proof
**(1)의 증명.** $y_t$가 시각 $t$까지로 정해짐을 $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $y_0$은 상수함수이다. $y_{t-1}$이 시각 $t - 1$까지로 정해지면, $\omega(t) = Z_t(\omega)$는 시각 $t$까지로 정해지므로 $y_t$도 그렇다([[finite-martingale|유한 시각의 마팅게일]]의 (1)의 (i)과 (iii)). 또 시각 $t$까지의 역사 $h$($0 \le t < N$)에서
$$
\begin{aligned}
y_{t+1}(h^+) &= \phi_{t+1}(y_t(h), 1), \\
y_{t+1}(h^-) &= \phi_{t+1}(y_t(h), -1)
\end{aligned}
$$
이다.

$H = g(y_N)$의 가격 과정을 $W_0, \dots, W_N$이라 하자. $W_N = v_N(y_N)$이다. $W_{t+1} = v_{t+1}(y_{t+1})$이면 이항 모형의 가격과 복제의 (1)에 의해
$$
\begin{aligned}
&W_t(h) \\
&\quad = R^{-1}\hat{p}\,v_{t+1}(y_{t+1}(h^+)) \\
&\qquad + R^{-1}(1 - \hat{p})\,v_{t+1}(y_{t+1}(h^-))
\end{aligned}
$$
이고 이것은 $v_t(y_t(h))$이다. 따라서 $t = N$에서 내려오는 귀납법으로 모든 $t$에서 $W_t = v_t(y_t)$이다. 주식의 양은 같은 항목의 (1)의 $\theta^1_{t+1}$의 식에 이것을 넣은 것이다.

**(2)의 증명.** $Z_{\le t}(\omega)$는 $h = Z_{\le t-1}(\omega)$의 다음 역사 가운데 걸음이 $\omega(t)$인 것이므로 $y_t = Z_{\le t}$이다. 청구권은 시각 $N$까지로 정해지는 함수이므로 유한 시각의 마팅게일의 (1)의 (ii)에 의해 $Z_{\le N}$의 함수이다.

**(3)의 증명.** $s_t = s_{t-1} + \omega(t)$이고 $\mathsf{M}_t = \max\{\mathsf{M}_{t-1}, s_t\}$이므로 상태 과정이다. $s_t$의 값은 $-t, -t + 2, \dots, t$ 가운데 있어 $t + 1$개 이하이고, $0 \le \mathsf{M}_t \le t$이므로 $\mathsf{M}_t$의 값도 $t + 1$개 이하이다.

**(4)의 증명.** $S_t$는 $\omega(t) = 1$이면 $uS_{t-1}$, $-1$이면 $dS_{t-1}$이고 $A_t = A_{t-1} + S_t$이다.
:::

## 예시와 반례

:::example[세 가격의 평균에 달린 보수]
$S_0 = 8$, $u = 2$, $d = \frac{1}{2}$, $R = \frac{5}{4}$, $N = 2$라 합시다. $\hat{p} = \frac{1}{2}$입니다. 보수는 $\bigl(\frac{A_2}{3} - 8\bigr)^+$입니다.

경로 $(1, 1)$, $(1, -1)$, $(-1, 1)$, $(-1, -1)$에서 $A_2$는 $56$, $32$, $20$, $14$이고 보수는 $\frac{32}{3}$, $\frac{8}{3}$, $0$, $0$입니다. 시각 $1$의 가격은 상태 $(16, 24)$에서 $\frac{2}{5} \cdot \frac{40}{3} = \frac{16}{3}$, 상태 $(4, 12)$에서 $0$입니다. 시각 $0$의 가격은 $\frac{2}{5} \cdot \frac{16}{3} = \frac{32}{15}$입니다.

복제하는 전략은 처음에 주식을 $\frac{16/3}{12} = \frac{4}{9}$만큼 갖고, 가격이 $16$으로 오르면 $\frac{32/3 - 8/3}{24} = \frac{1}{3}$로 줄입니다. 가격이 $4$로 내리면 주식을 갖지 않습니다.
:::

:::counterexample[가격만으로는 모자라는 경우]
위의 예에서 경로 $(1, -1)$과 $(-1, 1)$은 마지막 주식 가격이 모두 $8$이지만 보수는 $\frac{8}{3}$과 $0$입니다. 이 보수는 $g(S_2)$의 꼴로 쓸 수 없습니다.
:::

:::remark[합을 상태에 넣을 때의 값의 개수]
(3)의 상태는 많아야 $(t + 1)^2$개의 값을 갖지만, (4)의 상태에는 이런 상계를 주장하지 않았습니다. 위의 $S_0$, $u$, $d$에서 시각 $3$의 $(S_3, A_3)$은 여덟 경로에서 모두 다릅니다.
:::

## 확인 질문

:::check[보수가 "주식 가격이 한 번이라도 $16$ 이상이었으면 $1$, 아니면 $0$"입니다. 최댓값을 통째로 기억하지 않는 상태를 하나 말해 보세요.]
$y_t = (S_t, c_t)$이면 됩니다. $c_t$는 시각 $t$까지 $16$ 이상인 적이 있으면 $1$, 없으면 $0$입니다. 다음 $c_{t+1}$은 $c_t = 1$이거나 다음 가격이 $16$ 이상이면 $1$이고 아니면 $0$입니다.
:::

:::check[$N \ge 3$일 때 $y_t = \mathsf{M}_t$만으로 상태 과정이 됩니까?]
되지 않습니다. 시각 $2$까지의 두 역사 $(-1, 1)$과 $(-1, -1)$은 최댓값이 모두 $0$입니다. 다음에 오르면 앞의 것은 위치가 $1$이 되어 최댓값이 $1$이 되고, 뒤의 것은 위치가 $-1$이므로 최댓값이 그대로 $0$입니다. 지금의 최댓값과 다음 걸음만으로는 다음 최댓값이 정해지지 않습니다.
:::
