---
title: 콜모고로프 방정식
title_en: Kolmogorov Equations
aliases: [콜모고로프 앞쪽 방정식, 콜모고로프 뒤쪽 방정식, 전진방정식, 후진방정식, 으뜸방정식, Kolmogorov forward equation, Kolmogorov backward equation, master equation]
kind: theorem
field: probability
msc: ["60J27", "34A30"]
level: undergrad
summary: "비율이 유계인 비율행렬의 전이 반군이 시간에 대하여 미분가능하고 콜모고로프의 뒤쪽 방정식과 앞쪽 방정식을 만족함을 증명한다. 값의 크기가 고르게 유계인 해는 처음 값으로 하나뿐이어서, 방정식의 해를 짐작해 확인하는 것만으로 분포를 구할 수 있음을 보인다."
requires: [uniformized-transition-semigroup, markov-chain-on-countable-states, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, exponential-power-series, exponential-function, radius-of-convergence, derivatives-of-power-series, derivative, derivative-rules, chain-rule, mean-value-theorem]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "6.2절, Théorème 6.2.2 와 그 증명 (pp.86–87), 식 (6.2.10)과 그 뒤의 설명 (p.87), Exemple 6.2.4, Exemple 6.2.5 (p.88)"
    checked: original
    note: "Théorème 6.2.2 가 (1)의 두 방정식이다. 출처의 증명은 채프먼–콜모고로프 등식의 차분몫에서 극한을 취하고, 상태의 집합이 가산인데 극한과 합의 차례를 바꾸는 까닭은 적지 않는다. (6.2.10) 뒤에서는 급수를 항별로 미분하면 된다고 말한다. 이 항목은 균등화한 식을 항별로 미분한다. 출처는 P_0 = I 인 해를 (6.2.10)의 지수함수로 적고, 해가 하나뿐이라는 (3), (4)의 내용은 같은 절에서 다루지 않는다. 예시 '손님의 수'는 포아송 과정의 방정식을 푸는 Exemple 6.2.4 와, '두 상태의 방정식을 손으로 풀기'는 Exemple 6.2.5 와 같은 대상이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.2절, Theorem 5.2.5 와 그 증명 (pp.70–71), Example 5.2.6 (p.71)"
    checked: original
    note: "상태의 집합이 유한하다고 놓고 두 방정식을 적는다. P_0 = I 인 해가 행렬의 지수함수라고 적고, 그것이 유일한 해라는 증명은 적지 않는다. 예시 '두 상태의 방정식을 손으로 풀기'는 Example 5.2.6 과 같은 대상이다. (1)은 비율이 유계인 가산 상태의 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
비율행렬 $q$, 떠나는 비율 $q_i = -q(i, i)$, 균등화 상수 $c$, $R^{(c)}$, 전이 반군 $\Pi_t$, $\delta(i, j)$는 [[uniformized-transition-semigroup|비율행렬과 전이 반군]]의 것이다. 실숫값 함수의 합은 [[absolutely-summable-function|절대합가능한 함수와 그 합]], 미분가능과 미분계수는 [[derivative|미분계수와 도함수]]의 것이다. 구간 $[0, \infty)$ 위의 함수의 $0$에서의 미분계수는 $t > 0$에서만 다가간 극한이다. $S$는 공집합이 아닌 가산집합, $q$는 $S$ 위의 비율행렬, $c$는 $q$의 균등화 상수이다. 모든 $i$에서 $\sum_{j \in S} |q(i, j)| = 2q_i \le 2c$이다.

절대합가능한 함수 $v : S \to \mathbb{R}$와 유계인 함수 $g : S \to \mathbb{R}$에 대하여
$$
\begin{aligned}
(v\Pi_t)(j) &= \sum_{i \in S} v(i)\,\Pi_t(i, j), \\
(\Pi_t g)(i) &= \sum_{j \in S} \Pi_t(i, j)\,g(j)
\end{aligned}
$$
로 쓴다. 두 합의 항은 절대합가능하다.

다음이 성립한다.

1. (두 방정식) $i, j \in S$마다 $t$에서의 값이 $\Pi_t(i, j)$인 함수는 $[0, \infty)$에서 미분가능하고, 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   \frac{d}{dt}\Pi_t(i, j) &= \sum_{k \in S} q(i, k)\,\Pi_t(k, j), \\
   \frac{d}{dt}\Pi_t(i, j) &= \sum_{k \in S} \Pi_t(i, k)\,q(k, j)
   \end{aligned}
   $$
   이다. 첫째 식을 **뒤쪽 방정식**(backward equation), 둘째 식을 **앞쪽 방정식**(forward equation)이라 한다. 특히 $t = 0$에서의 미분계수는 $q(i, j)$이다.
2. (분포와 함수의 방정식) $v : S \to \mathbb{R}$가 절대합가능하고 $g : S \to \mathbb{R}$가 유계이면, $t$에서의 값이 $(v\Pi_t)(j)$, $(\Pi_t g)(i)$인 함수는 $[0, \infty)$에서 미분가능하고
   $$
   \begin{aligned}
   \frac{d}{dt}(v\Pi_t)(j) &= \sum_{k \in S} (v\Pi_t)(k)\,q(k, j), \\
   \frac{d}{dt}(\Pi_t g)(i) &= \sum_{k \in S} q(i, k)\,(\Pi_t g)(k)
   \end{aligned}
   $$
   이다.
3. (앞쪽 방정식의 해는 하나뿐이다) $t \ge 0$마다 함수 $v_t : S \to \mathbb{R}$가 정해져 있고 다음이 성립한다고 하자.
   - (a) 모든 실수 $A > 0$에 대하여, $0 \le t \le A$인 모든 $t$에서 $\sum_{j \in S} |v_t(j)| \le K$인 실수 $K$가 있다.
   - (b) $j \in S$마다 $t$에서의 값이 $v_t(j)$인 함수는 $[0, \infty)$에서 연속이고, $t > 0$에서 미분가능하며 그 미분계수는 $\sum_{k \in S} v_t(k)\,q(k, j)$이다.

   그러면 모든 $t \ge 0$에서 $v_t = v_0\Pi_t$이다.
4. (뒤쪽 방정식의 해는 하나뿐이다) $t \ge 0$마다 함수 $g_t : S \to \mathbb{R}$가 정해져 있고 다음이 성립한다고 하자.
   - (a) 모든 실수 $A > 0$에 대하여, $0 \le t \le A$인 모든 $t$와 모든 $i \in S$에서 $|g_t(i)| \le K$인 실수 $K$가 있다.
   - (b) $i \in S$마다 $t$에서의 값이 $g_t(i)$인 함수는 $[0, \infty)$에서 연속이고, $t > 0$에서 미분가능하며 그 미분계수는 $\sum_{k \in S} q(i, k)\,g_t(k)$이다.

   그러면 모든 $t \ge 0$에서 $g_t = \Pi_t g_0$이다.
:::

:::english
Rate matrices $q$, the rates of leaving $q_i = -q(i, i)$, uniformization constants $c$, $R^{(c)}$, the transition semigroup $\Pi_t$ and $\delta(i, j)$ are as in the entry on rate matrices and transition semigroups. Sums of real-valued functions are as in the entry on absolutely summable functions, and differentiability and derivatives as in the entry on the derivative. The derivative at $0$ of a function on the interval $[0, \infty)$ is a limit taken through $t > 0$ only. $S$ is a nonempty countable set, $q$ is a rate matrix on $S$ and $c$ is a uniformization constant of $q$. For every $i$ we have $\sum_{j \in S} |q(i, j)| = 2q_i \le 2c$.

For an absolutely summable function $v : S \to \mathbb{R}$ and a bounded function $g : S \to \mathbb{R}$ we write
$$
\begin{aligned}
(v\Pi_t)(j) &= \sum_{i \in S} v(i)\,\Pi_t(i, j), \\
(\Pi_t g)(i) &= \sum_{j \in S} \Pi_t(i, j)\,g(j).
\end{aligned}
$$
The terms of both sums are absolutely summable.

The following hold.

1. (The two equations) For $i, j \in S$ the function whose value at $t$ is $\Pi_t(i, j)$ is differentiable on $[0, \infty)$, and for all $t \ge 0$
   $$
   \begin{aligned}
   \frac{d}{dt}\Pi_t(i, j) &= \sum_{k \in S} q(i, k)\,\Pi_t(k, j), \\
   \frac{d}{dt}\Pi_t(i, j) &= \sum_{k \in S} \Pi_t(i, k)\,q(k, j).
   \end{aligned}
   $$
   The first is called the **backward equation** and the second the **forward equation**. In particular the derivative at $t = 0$ is $q(i, j)$.
2. (Equations for distributions and functions) If $v : S \to \mathbb{R}$ is absolutely summable and $g : S \to \mathbb{R}$ is bounded, then the functions whose values at $t$ are $(v\Pi_t)(j)$ and $(\Pi_t g)(i)$ are differentiable on $[0, \infty)$ and
   $$
   \begin{aligned}
   \frac{d}{dt}(v\Pi_t)(j) &= \sum_{k \in S} (v\Pi_t)(k)\,q(k, j), \\
   \frac{d}{dt}(\Pi_t g)(i) &= \sum_{k \in S} q(i, k)\,(\Pi_t g)(k).
   \end{aligned}
   $$
3. (The forward equation has only one solution) Suppose that a function $v_t : S \to \mathbb{R}$ is given for each $t \ge 0$ and that the following hold.
   - (a) For every real $A > 0$ there is a real number $K$ with $\sum_{j \in S} |v_t(j)| \le K$ for all $t$ with $0 \le t \le A$.
   - (b) For each $j \in S$ the function whose value at $t$ is $v_t(j)$ is continuous on $[0, \infty)$ and differentiable at every $t > 0$, with derivative $\sum_{k \in S} v_t(k)\,q(k, j)$.

   Then $v_t = v_0\Pi_t$ for all $t \ge 0$.
4. (The backward equation has only one solution) Suppose that a function $g_t : S \to \mathbb{R}$ is given for each $t \ge 0$ and that the following hold.
   - (a) For every real $A > 0$ there is a real number $K$ with $|g_t(i)| \le K$ for all $t$ with $0 \le t \le A$ and all $i \in S$.
   - (b) For each $i \in S$ the function whose value at $t$ is $g_t(i)$ is continuous on $[0, \infty)$ and differentiable at every $t > 0$, with derivative $\sum_{k \in S} q(i, k)\,g_t(k)$.

   Then $g_t = \Pi_t g_0$ for all $t \ge 0$.
:::

## 직관

방 여러 개에 사람들이 흩어져 있고, 방 $k$의 사람은 비율 $q(k, j)$로 방 $j$로 옮긴다고 합시다. 시각 $t$에 방 $j$에 있는 사람의 몫 $v_t(j)$는 다른 방에서 들어오는 만큼 늘고 나가는 만큼 줍니다. 들어오는 빠르기는 $\sum_{k \ne j} v_t(k)\,q(k, j)$이고 나가는 빠르기는 $v_t(j)\,q_j$이므로, 늘어나는 빠르기는 $\sum_k v_t(k)\,q(k, j)$입니다. 앞쪽 방정식은 이 셈을 그대로 적은 것입니다.

뒤쪽 방정식은 출발점을 움직입니다. $i$에서 출발해 시간 $t$ 뒤에 $j$에 있을 확률을, 맨 처음의 아주 짧은 시간에 무엇이 일어났는지로 나누어 봅니다. 그 사이 $k$로 옮겼다면 남은 시간의 확률은 $k$에서 출발한 것이 됩니다. 앞쪽 방정식은 마지막 순간에서, 뒤쪽 방정식은 처음 순간에서 시간을 조금 늘린 것입니다.

(3)은 쓸모가 많습니다. 분포를 구하려고 급수를 계산하는 대신, 답을 짐작한 뒤 방정식을 만족하는지만 확인하면 됩니다. 처음 값이 맞고 크기가 유계이면 그 짐작이 답입니다. 유일성의 까닭은 두 해의 차에 있습니다. 차가 $0$에서 출발하고 늘어나는 빠르기가 차의 크기의 상수배를 넘지 못하면, 짧은 시간 동안 차는 자기 크기의 절반을 넘을 수 없습니다. 그런 양은 $0$뿐입니다.

## 증명

:::idea
$\exp(ct)\,\Pi_t(i, j)$는 $t$의 멱급수이므로 항별로 미분한다. 미분하면 $R_n$이 $R_{n+1}$로 바뀌고, $R_{n+1}$을 $R\,R_n$으로 읽으면 뒤쪽, $R_n R$로 읽으면 앞쪽 방정식이다. 유일성은 평균값 정리로 짧은 시간의 크기를 어림해 얻는다.
:::

:::hint
$q = c(R - \delta)$를 쓰면 두 방정식의 오른쪽을 $R$만으로 적을 수 있다.
:::

:::hint
(3)에서 두 해의 차 $w_t$를 유한 개의 상태에서만 보고, 시각 $t$에서의 부호를 곱해 더한 함수에 평균값 정리를 쓴다.
:::

:::proof
$R = R^{(c)}$로 쓴다. $q = c(R - \delta)$이다. $R_n(i, j) \le 1$이다.

**(1), (2)의 미분** $(a_n)_{n \ge 0}$이 모든 $n$에서 $|a_n| \le M$인 수열이라 하자. $f(t) = \sum_{n=0}^{\infty} \frac{c^n a_n}{n!}\,t^n$은 [[exponential-power-series|지수함수의 멱급수]]의 (1)과 비교하면 모든 실수에서 절대수렴하므로 모든 실수에서 수렴하는 멱급수이고([[radius-of-convergence|수렴 반지름]]의 (4)), [[derivatives-of-power-series|멱급수의 고계 도함수]]의 (3)에 의해
$$
f'(t) = \sum_{n=0}^{\infty} \frac{c^{n+1}a_{n+1}}{n!}\,t^n
$$
이다. $\sum_n \psi_{ct}(n)a_n = \exp(-ct)f(t)$이므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4), [[chain-rule|연쇄 법칙]], [[exponential-function|지수함수]]의 (3)에 의해 $[0, \infty)$에서
$$
\begin{aligned}
&\frac{d}{dt} \sum_{n=0}^{\infty} \psi_{ct}(n)\,a_n \\
&\ = c\sum_{n=0}^{\infty} \psi_{ct}(n)\,(a_{n+1} - a_n)
\end{aligned} \quad (*)
$$
이다.

**(1)** $a_n = R_n(i, j)$에 $(*)$를 쓴다. $R_{n+1}(i, j) = \sum_k R(i, k)R_n(k, j) = \sum_k R_n(i, k)R(k, j)$이고([[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (2)) 항이 $0$ 이상인 합의 차례는 바꿀 수 있으므로([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9))
$$
\begin{aligned}
&\sum_{n=0}^{\infty} \psi_{ct}(n)\,R_{n+1}(i, j) \\
&= \sum_{k \in S} R(i, k)\,\Pi_t(k, j) \\
&= \sum_{k \in S} \Pi_t(i, k)\,R(k, j)
\end{aligned}
$$
이다. 여기서 $\Pi_t(i, j) = \sum_k \delta(i, k)\Pi_t(k, j) = \sum_k \Pi_t(i, k)\delta(k, j)$를 빼고 $c$를 곱하면 두 방정식이다. $t = 0$에서 $\Pi_0 = \delta$이므로 미분계수는 $q(i, j)$이다.

**(2)** 첫째 식은 $a_n = \sum_i v(i)R_n(i, j)$에, 둘째 식은 $a_n = \sum_j R_n(i, j)g(j)$에 $(*)$를 쓴다. $|a_n|$은 각각 $\sum_i |v(i)|$와 $|g|$의 상계 이하이다. $\sum_n\sum_i \psi_{ct}(n)|v(i)|R_n(i, j) < \infty$이므로 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (8)에 의해 합의 차례를 바꿀 수 있어 $\sum_n \psi_{ct}(n)a_n = (v\Pi_t)(j)$이고, 같은 까닭으로 $\sum_n \psi_{ct}(n)a_{n+1} = \sum_k (v\Pi_t)(k)R(k, j)$이다. $q = c(R - \delta)$에서 첫째 식을 얻는다. 둘째 식도 $a_{n+1} = \sum_k R(i, k)(R_ng)(k)$에서 같은 방법으로 얻는다. 여기서 $(R_ng)(k) = \sum_j R_n(k, j)g(j)$이다.

**(3)** (a)에서 $t = 0$으로 두면 $v_0$은 절대합가능하고, $\sum_j |(v_0\Pi_t)(j)| \le \sum_i |v_0(i)|$이다. (2)에 의해 $v_0\Pi_t$도 (a)와 (b)를 만족하고, 두 조건은 차를 취해도 유지되므로([[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (3)) $w_t = v_t - v_0\Pi_t$도 그러하다. $w_0 = 0$이다. $w_t = 0$을 보이면 된다.

$t_0 = \frac{1}{4c}$로 두고, (a)와 (b)를 만족하며 $w_0 = 0$인 $w_t$는 $0 \le t \le t_0$에서 $0$임을 보인다. $K$를 $0 \le s \le t_0$에 걸친 $\sum_j |w_s(j)|$의 상한이라 하자. $0 < t \le t_0$과 유한집합 $F \subseteq S$를 정하고, $w_t(j) \ge 0$이면 $\varepsilon_j = 1$, 아니면 $\varepsilon_j = -1$이라 하자. $\varphi(s) = \sum_{j \in F} \varepsilon_j w_s(j)$는 $[0, t]$에서 연속이고 $(0, t)$에서 미분가능하며
$$
\begin{aligned}
|\varphi'(s)| &\le \sum_{j \in F} \sum_{k \in S} |w_s(k)|\,|q(k, j)| \\
&\le \sum_{k \in S} |w_s(k)| \cdot 2q_k \\
&\le 2cK
\end{aligned}
$$
이다. $\varphi(0) = 0$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $\sum_{j \in F} |w_t(j)| = \varphi(t) \le 2cKt \le \frac{K}{2}$이다. $F$와 $t$는 임의이고 $w_0 = 0$이므로 $K \le \frac{K}{2}$, 곧 $K = 0$이다.

이제 $l \ge 0$에 대하여 $0 \le t \le lt_0$에서 $w_t = 0$이면, $t$에서의 값이 $w_{lt_0 + t}$인 것도 (a)와 (b)를 만족하고 $0$에서 $0$이므로 $0 \le t \le (l+1)t_0$에서 $w_t = 0$이다. $l$에 대한 귀납법으로 모든 $t \ge 0$에서 $w_t = 0$이다.

**(4)** $|(\Pi_tg_0)(i)|$는 $|g_0|$의 상계 이하이므로, (2)에 의해 $w_t = g_t - \Pi_tg_0$도 (a)와 (b)를 만족하고 $w_0 = 0$이다. $K$를 $0 \le s \le t_0$과 $i \in S$에 걸친 $|w_s(i)|$의 상한이라 하자. $0 < s \le t_0$이면 $s$에서의 값이 $w_s(i)$인 함수의 미분계수의 절댓값은 $\sum_k |q(i, k)|K \le 2cK$ 이하이므로, 평균값 정리에 의해 $|w_t(i)| \le 2cKt \le \frac{K}{2}$이고 $K = 0$이다. 나머지는 (3)과 같다.
:::

## 예시와 반례

:::example[두 상태의 방정식을 손으로 풀기]
$S = \{0, 1\}$, $q(0, 1) = 1$, $q(1, 0) = 3$이라 하고 $0$에서 출발합시다. $x(t) = \Pi_t(0, 1)$이면 $\Pi_t(0, 0) = 1 - x(t)$이므로 앞쪽 방정식은
$$
\begin{aligned}
x'(t) &= 1 \cdot (1 - x(t)) - 3x(t) \\
&= 1 - 4x(t)
\end{aligned}
$$
입니다. $x(t) = \tfrac{1}{4}(1 - e^{-4t})$는 $x(0) = 0$이고 $x'(t) = e^{-4t} = 1 - 4x(t)$입니다. (3)에 의해 이것이 답입니다. 급수를 더하지 않았습니다.
:::

:::example[손님의 수]
$S = \mathbb{Z}_{\ge 0}$이고 $n$에서 $n + 1$로만 비율 $\lambda > 0$으로 옮긴다고 합시다. $0$에서 출발한 분포의 앞쪽 방정식은 $n \ge 1$에서 $v_t'(n) = \lambda v_t(n-1) - \lambda v_t(n)$이고 $v_t'(0) = -\lambda v_t(0)$입니다. $v_t(n) = \psi_{\lambda t}(n)$을 넣으면 $n \ge 1$에서
$$
\begin{aligned}
&\frac{d}{dt}\Bigl(e^{-\lambda t}\frac{(\lambda t)^n}{n!}\Bigr) \\
&\quad = -\lambda\psi_{\lambda t}(n) + \lambda\psi_{\lambda t}(n-1)
\end{aligned}
$$
이므로 방정식을 만족하고, 값의 합은 언제나 $1$입니다. 그러므로 $\Pi_t(0, n) = \psi_{\lambda t}(n)$입니다.
:::

:::counterexample[처음 순간의 연속을 빼면]
(3)의 (b)에서 $0$에서의 연속을 빼면 결론이 거짓입니다. 위의 두 상태에서 $v_0 = (1, 0)$이라 하고, $t > 0$에서는 상태 $1$에서 출발한 분포 $v_t = (\Pi_t(1, 0), \Pi_t(1, 1))$이라 합시다. $t > 0$에서 방정식을 만족하고 $\sum_j |v_t(j)| = 1$이지만, $v_0\Pi_t$는 상태 $0$에서 출발한 분포이므로 $v_t$와 다릅니다. $t$가 $0$으로 갈 때 $v_t(1)$은 $1$로 가는데 $v_0(1) = 0$입니다. 방정식은 $t > 0$에서의 움직임만 말하므로, 처음 값과 이어져 있다는 조건이 따로 필요합니다.
:::

## 확인 질문

:::check[앞쪽 방정식의 오른쪽을 $j$에 대해 모두 더하면 얼마인가?]
$0$입니다. $\sum_j\sum_k |\Pi_t(i, k)\,q(k, j)| \le 2c$이므로 합의 차례를 바꿀 수 있고, 모든 $k$에서 $\sum_j q(k, j) = 0$입니다. 나간 만큼 어딘가로 들어가므로 전체의 확률이 $1$로 유지됩니다.
:::

:::check[뒤쪽 방정식과 앞쪽 방정식의 오른쪽은 왜 같은가?]
둘 다 왼쪽의 같은 미분계수이기 때문입니다. $R\,R_n = R_{n+1} = R_nR$이므로 $\Pi_t$는 $R$과 교환하고, 따라서 $q = c(R - \delta)$와도 교환합니다.
:::
