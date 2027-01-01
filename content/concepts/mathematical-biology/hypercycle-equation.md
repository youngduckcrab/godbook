---
title: 하이퍼사이클
title_en: The Hypercycle Equation
aliases: [하이퍼사이클 방정식, 초순환, hypercycle, hypercycle equation]
kind: theorem
field: mathematical-biology
msc: ["92D25", "37C75", "34D05"]
level: undergrad
proof: full
summary: "종류마다 바로 앞 종류의 비율에 비례하는 이득을 얻는 순환 꼴의 복제자 방정식이 영속적이고 안쪽 평형점이 하나뿐이며 시간 평균이 그 점으로 수렴함을 증명한다. 종류가 둘이나 셋이면 모든 종류가 있는 해 자신도 그 점으로 수렴한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, derivative-and-monotonicity, natural-logarithm, limit-at-infinity, limits-of-monotone-functions, matrix, matrix-vector-product, standard-inner-product, closed-subset-of-compact, heine-borel-in-rn, matrix-game, rules-for-k-times-continuously-differentiable-maps, equilibrium-and-stability, invariant-set-of-an-autonomous-system, derivative-along-solutions, omega-limit-set, limit-set-in-a-compact-set, replicator-equation, time-averages-of-the-replicator-equation, average-lyapunov-function, permanence-criterion-for-replicator]
sources:
  - ref: bratus-replicator-systems
    loc: "1.2절 식 (1.8) (p.5)과 안쪽 평형점의 식 (p.8), 좌표를 바꾼 식 (1.10)과 Proposition 1.2.1, 식 (1.11) (p.9), 1.3절의 하이퍼사이클의 영속성 (pp.12–13)과 Corollary 1.3.3 (p.13)"
    checked: original
    note: "방정식과 안쪽 평형점의 식, 영속성, 시간 평균은 출처에 있다. 출처는 영속성을 계수가 모두 1 인 방정식으로 바꾸어 보이고, 이 항목은 계수를 그대로 두고 보인다. p.9 는 야코비 행렬의 고윳값을 구해 n = 2, 3 이면 안쪽 평형점이 점근 안정이라고 적는다. (4)는 그 두 경우에 모든 안쪽 해가 수렴한다는 것을 해를 따라 줄지 않는 함수로 보인다. 그 증명에 쓰는 w_i = k_{i+1}x_i 는 출처가 좌표를 바꿀 때 쓰는 양과 같다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 $2$ 이상인 자연수이고 $k_1, \dots, k_n$은 양수이다. 번호는 순환하는 것으로 읽는다. 곧 $x \in \mathbb{R}^n$에서 $x_0 = x_n$이고 $k_{n+1} = k_1$이다.

**하이퍼사이클.** $(i, j)$ 성분이 $j = i - 1$이거나 $i = 1$, $j = n$이면 $k_i$이고 나머지는 $0$인 $n \times n$ [[matrix|행렬]]을 $A$라 하자. $A$가 정하는 [[replicator-equation|복제자 방정식]]을 **하이퍼사이클**(hypercycle) 방정식이라 한다. $i$번째 이득은 $(Ax)_i = k_ix_{i-1}$이므로 식은
$$
\begin{aligned}
x_i' &= x_i\bigl(k_ix_{i-1} - \phi(x)\bigr), \\
\phi(x) &= \langle x, Ax \rangle \\
&= \sum_{j=1}^{n} k_jx_jx_{j-1}
\end{aligned}
$$
이다. $\operatorname{Mix}_n$과 그 안쪽 점, 최대 해 $\varphi_x$는 복제자 방정식의 것이고, 경계점과 안쪽 평형점, 시간 평균은 [[time-averages-of-the-replicator-equation|복제자 방정식의 시간 평균과 안쪽 평형점]]의 것이며, 영속적이라는 말은 [[average-lyapunov-function|평균 랴푸노프 함수와 영속성]]의 것이다.

다음이 성립한다.

1. (안쪽 평형점) 안쪽 평형점은
   $$
   \begin{aligned}
   q_i &= \frac{1}{s\,k_{i+1}}, \\
   s &= \frac{1}{k_1} + \cdots + \frac{1}{k_n}
   \end{aligned}
   $$
   인 $q$ 하나뿐이고, $\phi(q) = \frac{1}{s}$이다.
2. (영속성) 하이퍼사이클 방정식은 영속적이다.
3. (시간 평균) $x$가 안쪽 점이면, $T$가 $\infty$로 갈 때 $\varphi_x$의 $0$부터 $T$까지의 시간 평균은 $q$로 수렴하고, $\phi(\varphi_x(t))$의 시간 평균은 $\frac{1}{s}$로 수렴한다.
4. (종류가 둘이나 셋일 때의 수렴) $n = 2$이거나 $n = 3$이면, 모든 안쪽 점 $x$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $q$로 수렴한다.
:::

:::english
Let $n$ be a natural number with $n \ge 2$ and let $k_1, \dots, k_n$ be positive numbers. Indices are read cyclically. That is, $x_0 = x_n$ for $x \in \mathbb{R}^n$, and $k_{n+1} = k_1$.

**Hypercycle.** Let $A$ be the $n \times n$ matrix whose $(i, j)$ entry is $k_i$ if $j = i - 1$ or if $i = 1$ and $j = n$, and is $0$ otherwise. The replicator equation determined by $A$ is called the **hypercycle** equation. The $i$-th payoff is $(Ax)_i = k_ix_{i-1}$, so the equation is
$$
\begin{aligned}
x_i' &= x_i\bigl(k_ix_{i-1} - \phi(x)\bigr), \\
\phi(x) &= \langle x, Ax \rangle \\
&= \sum_{j=1}^{n} k_jx_jx_{j-1}.
\end{aligned}
$$
$\operatorname{Mix}_n$ with its interior points and the maximal solutions $\varphi_x$ are those of the entry on the replicator equation, boundary points, interior equilibrium points and time averages are those of the entry on time averages of the replicator equation, and the word permanent is that of the entry on average Lyapunov functions and permanence.

The following hold.

1. (The interior equilibrium point) The only interior equilibrium point is $q$ with
   $$
   \begin{aligned}
   q_i &= \frac{1}{s\,k_{i+1}}, \\
   s &= \frac{1}{k_1} + \cdots + \frac{1}{k_n},
   \end{aligned}
   $$
   and $\phi(q) = \frac{1}{s}$.
2. (Permanence) The hypercycle equation is permanent.
3. (Time averages) If $x$ is an interior point, then as $T$ tends to $\infty$ the time average of $\varphi_x$ from $0$ to $T$ converges to $q$, and the time average of $\phi(\varphi_x(t))$ converges to $\frac{1}{s}$.
4. (Convergence for two or three types) If $n = 2$ or $n = 3$, then for every interior point $x$, $\varphi_x(t)$ converges to $q$ as $t$ tends to $\infty$.
:::

## 직관

종류들이 고리를 이루어 서로를 돕는다고 합시다. 첫째가 많으면 둘째가 잘 늘고, 둘째가 많으면 셋째가 잘 늘고, 마지막이 많으면 다시 첫째가 잘 늡니다. 앞 종류가 없으면 아무도 늘지 못합니다. 이 방정식에서는 처음에 모두 조금씩 있었다면 아무도 사라지지 않습니다.

영속성 판정은 경계의 평형점만 보라고 했습니다. 고리의 한 곳이 비어 있는 평형점을 생각해 봅시다. 평균 이득이 양수라면, 있는 종류는 모두 양수의 이득을 얻어야 하므로 그 앞 종류도 있어야 합니다. 고리를 거슬러 가면 모두 있어야 하니 빈 곳이 있을 수 없습니다. 그래서 경계 평형점에서는 평균 이득이 $0$입니다. 그런데 있는 종류의 바로 다음 종류는 양수의 이득을 얻습니다. 평균 이득이 $0$이므로 그 다음 종류는 그 자리에 없는 종류입니다. 이렇게 없는 종류 가운데 평균보다 유리한 것이 늘 있습니다.

안쪽 평형점에서 $i$번째 비율은 다음 종류의 계수 $k_{i+1}$에 반비례합니다. 다음 종류의 계수가 크면 앞 종류가 적더라도 이득이 같아지기 때문입니다.

종류가 둘이나 셋이면 더 강한 결론이 나옵니다. 세 수의 합의 제곱이 둘씩 곱한 것의 합의 세 배 이상이라는 부등식이, 해를 따라 늘어나기만 하는 함수를 줍니다. 그래서 평균만이 아니라 해 자신이 안쪽 평형점으로 갑니다.

## 증명

:::idea
(2)는 영속성 판정을 $p = \bigl(\frac{1}{n}, \dots, \frac{1}{n}\bigr)$로 쓴다. (4)에서는 $w_i = k_{i+1}x_i$로 두고, $w_i$들이 서로 얼마나 고른지를 재는 함수가 해를 따라 줄지 않음을 보인다.
:::

:::hint
(2)에서 경계 평형점 $q$에서 $0 < \phi(q)$라 하고, $0 < q_i$인 $i$에서 $q_{i-1}$을 본다.
:::

:::hint
(4)에서 $R = w_1 + \cdots + w_n$이라 하고 $\ln w_1 + \cdots + \ln w_n - n\ln R$의 해를 따른 도함수를 계산한다.
:::

:::hint
$n = 3$이면 $R^2 - 3(w_1w_3 + w_2w_1 + w_3w_2)$를 제곱의 합으로 쓴다.
:::

:::proof
$\operatorname{Mix}_n$은 [[matrix-game|행렬 게임]]의 (1)의 (ii)에 의해 콤팩트이다.

**(1)** $x$가 안쪽 점이라 하자. 복제자 방정식의 (3)에 의해 $x$가 평형점인 것은 정확히 모든 $i$에서 $k_ix_{i-1} = c$인 실수 $c$가 있을 때이고, 이때 $c = \phi(x)$이다. 이 식은 모든 $i$에서 $x_i = \frac{c}{k_{i+1}}$라는 것과 같다. 좌표의 합이 $1$이므로 $cs = 1$이고 $c = \frac{1}{s}$이다. 거꾸로 이 식으로 정한 $q$는 좌표가 양수이고 합이 $1$이며 $k_iq_{i-1} = \frac{1}{s}$이므로 안쪽 평형점이다.

**(2)** $q$가 경계점인 평형점이라 하자. $0 < \phi(q)$라 하자. $q_i$가 양수이면 복제자 방정식의 (3)의 (i)에 의해 $k_iq_{i-1} = \phi(q)$이므로 $q_{i-1}$도 양수이다. 양수인 좌표가 적어도 하나 있으므로, 거기서 번호를 하나씩 줄여 고리를 한 바퀴 돌면 모든 좌표가 양수이다. 이것은 $q$가 경계점이라는 것에 모순이다. $\phi(q)$는 $0$ 이상이므로 $\phi(q) = 0$이다.

$p$를 모든 좌표가 $\frac{1}{n}$인 점이라 하자. $0 < q_{i-1}$인 $i \in \{1, \dots, n\}$이 있으므로
$$
\begin{aligned}
\langle p, Aq \rangle &= \frac{1}{n}\sum_{i=1}^{n} k_iq_{i-1} \\
&> 0 = \langle q, Aq \rangle
\end{aligned}
$$
이다. [[permanence-criterion-for-replicator|복제자 방정식의 영속성 판정]]의 (1)에 의해 이 방정식은 영속적이다.

**(3)** $\delta$를 영속성의 정의의 것이라 하자. 안쪽 점 $x$에 대하여 $t_0$이 있어 $t_0 \le t$이면 $\varphi_x(t)$의 좌표가 모두 $\delta$ 이상이다. $[0, t_0]$에서 좌표들은 양수인 연속함수이므로 최솟값이 양수이다. 따라서 $0 \le t$인 모든 $t$에서 모든 좌표가 어떤 양수 이상이다. 복제자 방정식의 시간 평균과 안쪽 평형점의 (2)의 (iii)을 (1)의 하나뿐인 안쪽 평형점 $q$에 쓰면 된다.

**(4)** 좌표가 모두 양수인 $x \in \mathbb{R}^n$ 전체의 집합을 $P$라 하자. $P$는 열린집합이다. $x \in P$에서 $w_i = k_{i+1}x_i$, $w_0 = w_n$, $R = w_1 + \cdots + w_n$이라 하고
$$
V(x) = \sum_{i=1}^{n}\ln w_i - n\ln R
$$
이라 하자. $V$는 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 연속미분가능하다. $k_ix_{i-1} = w_{i-1}$이므로 방정식의 $i$번째 식은 $x_i(w_{i-1} - \phi(x))$이고, $w_i$의 해를 따른 도함수는 $w_i(w_{i-1} - \phi(x))$이다. $Q = w_1w_0 + w_2w_1 + \cdots + w_nw_{n-1}$이라 하면 $R$의 해를 따른 도함수는 $Q - R\,\phi(x)$이다. 따라서 [[derivative-along-solutions|해를 따른 도함수]]는
$$
\begin{aligned}
V_f(x) &= \sum_{i=1}^{n}\bigl(w_{i-1} - \phi(x)\bigr) \\
&\quad - \frac{n}{R}\bigl(Q - R\,\phi(x)\bigr) \\
&= \frac{R^2 - nQ}{R}
\end{aligned}
$$
이다.

$n = 2$이면 $Q = 2w_1w_2$이므로
$$
R^2 - 2Q = (w_1 - w_2)^2
$$
이다. $n = 3$이면 $Q = w_1w_3 + w_2w_1 + w_3w_2$이므로
$$
\begin{aligned}
R^2 - 3Q &= \frac{1}{2}\bigl((w_1 - w_2)^2 \\
&\quad + (w_2 - w_3)^2 + (w_3 - w_1)^2\bigr)
\end{aligned}
$$
이다. 어느 경우에나 $0 \le V_f(x)$이고, $V_f(x) = 0$인 것은 정확히 $w_i$가 모두 같을 때이다. $x$가 $\operatorname{Mix}_n$의 안쪽 점이면 $w_i$가 모두 같다는 것은 모든 $i$에서 $k_ix_{i-1}$이 같다는 것이므로, (1)에 의해 $x = q$라는 것과 같다.

$x$가 안쪽 점이라 하자. (2)에 의해 양수 $\delta$와 $0 \le t_0$인 $t_0$이 있어, $t_0 \le t$이면 $\varphi_x(t)$는 $K = \{y \in \operatorname{Mix}_n : \text{모든 } i \text{에서 } \delta \le y_i\}$에 든다. $K$는 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이고 $P$에 포함된다. [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (2)에 의해 $\omega_f(x)$는 공집합이 아니고 $K$에 포함된다. $V(\varphi_x(t))$는 도함수가 $0$ 이상이므로 단조증가이고, $t_0 \le t$에서 $K$에서의 $V$의 최댓값 이하이다. 따라서 [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $\infty$에서 어떤 실수로 수렴하고, [[omega-limit-set|ω-극한집합]]의 (7)에 의해 $V$는 $\omega_f(x)$에서 상수이다.

$y \in \omega_f(x)$라 하자. ω-극한집합의 (3)에 의해 $\omega_f(x)$는 불변이므로 $V(\varphi_y(t))$는 상수이고, 해를 따른 도함수의 (1)에 의해 $V_f(y) = 0$이다. 따라서 $y = q$이다. 그러므로 $\omega_f(x) = \{q\}$이고, 콤팩트 집합에 머무는 해의 ω-극한집합의 (5)에 의해 $\varphi_x(t)$는 $q$로 수렴한다.
:::

## 예시와 반례

:::example[종류가 셋일 때의 안쪽 평형점]
$n = 3$이고 $(k_1, k_2, k_3) = (1, 2, 3)$이면 $s = 1 + \frac{1}{2} + \frac{1}{3} = \frac{11}{6}$이고
$$
q = \Bigl(\frac{3}{11}, \frac{2}{11}, \frac{6}{11}\Bigr)
$$
입니다. 세 이득은 $1 \cdot \frac{6}{11}$, $2 \cdot \frac{3}{11}$, $3 \cdot \frac{2}{11}$로 모두 $\frac{6}{11} = \frac{1}{s}$입니다. (4)에 의해 세 종류가 모두 있는 해는 어디서 출발해도 $q$로 수렴합니다.
:::

:::example[종류가 다섯일 때의 시간 평균]
$n = 5$이고 $(k_1, \dots, k_5) = (1, 2, 1, 3, 1)$이면 $s = \frac{23}{6}$이고
$$
q = \Bigl(\frac{3}{23}, \frac{6}{23}, \frac{2}{23}, \frac{6}{23}, \frac{6}{23}\Bigr)
$$
입니다. (3)에 의해 다섯 종류가 모두 있는 해의 시간 평균은 $q$로 수렴합니다. (4)는 종류가 둘이나 셋일 때의 정리이므로, 여기서 해 자신이 $q$로 간다고는 말하지 않습니다.
:::

:::counterexample[고리가 끊기면 영속적이 아닙니다]
$k_i$가 모두 양수라는 가정이 필요합니다. $n = 2$이고 $k_1 = 0$, $k_2 = 1$이면 첫째 식은 $x_1' = -x_1\phi(x)$이고 $\phi(x) = x_1x_2$입니다. $x_2 = 1 - x_1$이므로 안쪽 해에서 $x_1$은 줄어들기만 하고 $0$으로 갑니다. 첫째 종류는 둘째를 돕지만 자기는 도움을 받지 못합니다.
:::

## 확인 질문

:::check[$n = 2$일 때 (4)의 극한을 복제자 방정식의 (5)에서도 얻을 수 있습니까?]
얻을 수 있습니다. $A = \begin{pmatrix} 0 & k_1 \\ k_2 & 0 \end{pmatrix}$이므로 $\alpha = -k_2$, $\beta = -k_1$이 모두 음수이고, 안쪽 해의 첫째 비율은 $\frac{\beta}{\alpha + \beta} = \frac{k_1}{k_1 + k_2}$로 수렴합니다. (1)의 $q_1 = \frac{1}{s\,k_2}$도 같은 수입니다.
:::

:::check[경계 평형점은 꼭짓점뿐입니까?]
종류가 셋 이하이면 그렇지만 늘 그렇지는 않습니다. 경계점 $q$가 평형점인 것은 정확히 $\phi(q) = 0$일 때이고, 이것은 고리에서 이웃한 두 종류가 함께 있는 곳이 없다는 말입니다. 예컨대 $n = 5$이면 첫째와 셋째만 있는 점은 모두 평형점입니다.
:::
