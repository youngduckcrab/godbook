---
title: 탐색의 물음 하한
title_en: Query lower bound for search
aliases: [양자 탐색의 하한, 그로버 알고리즘의 최적성, 양자 검색의 하한, 혼성 논법, BBBV 정리, quantum search lower bound, "optimality of Grover's algorithm", hybrid argument, BBBV theorem]
kind: theorem
field: quantum-theory
msc: ["68Q12", "81P68"]
level: undergrad
summary: "점이 N 개일 때 하나뿐인 해를 확률 p 이상으로 찾는 양자 알고리즘은 (Np−1)/(2√N) 번 이상 물어야 합니다. 해가 있는지 가르는 데에도 √N 에 비례하는 물음이 필요하므로, 그로버 알고리즘의 물음의 수는 상수배를 빼면 줄일 수 없습니다."
requires: [quantum-query-algorithm, distinguishing-state-vectors, projective-measurement, quantum-register, quantum-state-vector, rank-one-operators, joint-register, partial-measurement-of-a-joint-register, unitary-map, triangle-inequality-in-complex-inner-product-space, norm-in-complex-inner-product-space, complex-cauchy-schwarz-inequality, grover-search-success-probability, sum-over-a-finite-set, mathematical-induction]
proof: full
sources:
  - ref: bennett-strengths-and-weaknesses
    loc: "3.1절 Lower Bounds on Quantum Search, Definition 3.2, Theorem 3.3, Corollary 3.4, pp.7–8"
    checked: original
    note: "점마다의 물음의 크기를 재고 답을 바꾸었을 때 끝의 벡터가 얼마나 달라지는지를 어림하는 방법이 여기에 있고, 이 항목의 (1)은 같은 방법이다. Corollary 3.4 는 끝의 벡터가 ε 보다 많이 달라지는 점이 많아야 2T²/ε² 개라는 꼴이다. 이 항목은 모든 점에 대한 제곱의 합으로 적는다."
  - ref: boyer-tight-bounds-quantum-searching
    loc: "Lemma 6, p.6; Theorem 7, p.7"
    checked: original
    note: "Theorem 7 은 고르게 뽑은 하나뿐인 해를 확률 1/2 이상으로 정하려면 물음의 수의 기댓값이 sin(π/8)√N 의 바닥 이상이어야 한다는 것이다. sin(π/8) 은 0.38 보다 크다. 이 항목의 (2)에서 p = 1/2 로 두면 √N 의 계수가 1/4 이므로 상수는 출처의 것이 더 크다. 이 항목의 (2)는 모든 p 에서 성립하는 꼴이다."
  - ref: de-wolf-quantum-computing
    loc: "11장 연습문제 12, p.96"
    checked: original
    note: "같은 방법의 하한을 단계로 나눈 연습문제이다. 이 항목의 증명은 스스로 쓴 것이다."
  - ref: watrous-quantum-information
    loc: "Lesson 8, 8.5 Concluding remarks, p.252"
    checked: original
    note: "물음의 수로 볼 때 그로버 알고리즘이 점근적으로 최적이고, 해가 하나뿐인 경우에도 √N 보다 낮은 차수로 물어서는 풀 수 없다고 증명 없이 적는다. (2)가 그 하한이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$T$번 묻는 양자 알고리즘, 상태벡터 $v_f^t$와 끝 상태벡터 $v_f$, $T$번 묻는 확률적 고전 알고리즘은 [[quantum-query-algorithm|물음 알고리즘]]의 것이고, 레지스터는 [[quantum-register|레지스터와 상태공간]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 해는 [[grover-search-success-probability|그로버 알고리즘]], 사건은 [[projective-measurement|사영 측정]]의 것이다.

$X$는 원소가 $N$개인 레지스터이다. $y \in X$일 때 $\delta_y : X \to \mathbb{Z}_2$는 $y$에서만 값이 $1$이고 나머지에서 $0$인 함수이다. $\mathbf{0} : X \to \mathbb{Z}_2$는 값이 늘 $0$인 함수이다. $\delta_y$의 해는 $y$ 하나이고 $\mathbf{0}$에는 해가 없다. $T \ge 0$은 정수이고 $\mathcal{Q}$는 $X$와 $m = 1$에 대한 $T$번 묻는 양자 알고리즘이다.

1. (끝 상태벡터의 차이) $\mathcal{Q}$의 끝 상태벡터는 다음을 만족한다.
   $$
   \sum_{y \in X} \lVert v_{\delta_y} - v_{\mathbf{0}} \rVert^2 \le 4T^2
   $$
2. (해를 찾기) $\mathcal{Q}$의 결과의 집합이 $X$를 포함하고, 모든 $y \in X$에서 $f = \delta_y$일 때 결과가 $y$일 확률이 $p$ 이상이면
   $$
   Np \le 1 + 2T\sqrt{N}
   $$
   이다. 곧 $T \ge \dfrac{Np - 1}{2\sqrt{N}}$이다.
3. (해가 있는지 가르기) $0 \le \varepsilon \le \tfrac{1}{2}$이고 $\mathcal{Q}$의 결과의 집합이 $\{0, 1\}$이라 하자. $f = \mathbf{0}$일 때 결과가 $1$일 확률이 $\varepsilon$ 이하이고, 모든 $y \in X$에서 $f = \delta_y$일 때 결과가 $1$일 확률이 $1 - \varepsilon$ 이상이면
   $$
   T \ge \frac{1 - 2\varepsilon}{2}\sqrt{N}
   $$
   이다.
4. (고전 알고리즘) $R$이 $T$번 묻는 확률적 고전 알고리즘이고 그 결과의 집합이 $X$를 포함하며, 모든 $y \in X$에서 $f = \delta_y$일 때 결과가 $y$일 확률이 $p$ 이상이면 $Np \le T + 1$이다.
:::

:::english
Quantum algorithms making $T$ queries, the state vectors $v_f^t$ and the final state vector $v_f$, and randomized classical algorithms making $T$ queries are as in the item on query algorithms; registers, norms, solutions, and events are as in the items on registers and state spaces, on the norm of a complex inner product space, on Grover's algorithm, and on projective measurements.

Let $X$ be a register with $N$ elements. For $y \in X$ let $\delta_y : X \to \mathbb{Z}_2$ be the function with value $1$ at $y$ only and $0$ elsewhere, and let $\mathbf{0} : X \to \mathbb{Z}_2$ be the function that is always $0$. The only solution of $\delta_y$ is $y$, and $\mathbf{0}$ has no solution. Let $T \ge 0$ be an integer and let $\mathcal{Q}$ be a quantum algorithm making $T$ queries for $X$ and $m = 1$.

1. (Differences of the final state vectors) The final state vectors of $\mathcal{Q}$ satisfy
   $$
   \sum_{y \in X} \lVert v_{\delta_y} - v_{\mathbf{0}} \rVert^2 \le 4T^2 .
   $$
2. (Finding the solution) If the set of results of $\mathcal{Q}$ contains $X$ and, for every $y \in X$, the probability that the result is $y$ when $f = \delta_y$ is at least $p$, then
   $$
   Np \le 1 + 2T\sqrt{N} ,
   $$
   that is, $T \ge \dfrac{Np - 1}{2\sqrt{N}}$.
3. (Deciding whether there is a solution) Let $0 \le \varepsilon \le \tfrac{1}{2}$ and let the set of results of $\mathcal{Q}$ be $\{0, 1\}$. If the probability of the result $1$ is at most $\varepsilon$ when $f = \mathbf{0}$, and at least $1 - \varepsilon$ when $f = \delta_y$ for every $y \in X$, then
   $$
   T \ge \frac{1 - 2\varepsilon}{2}\sqrt{N} .
   $$
4. (Classical algorithms) If $R$ is a randomized classical algorithm making $T$ queries whose set of results contains $X$ and, for every $y \in X$, the probability that the result is $y$ when $f = \delta_y$ is at least $p$, then $Np \le T + 1$.
:::

## 직관

해가 없는 함수 $\mathbf{0}$에서 알고리즘을 돌린다고 합시다. 물을 때마다 상태벡터의 노름의 제곱 $1$이 $N$개의 점에 나뉘어 있습니다. $T$번을 모두 더해도 $T$이므로, 대부분의 점 $y$는 아주 적은 몫만 받습니다. 몫이 적은 $y$에서는 $f(y)$를 $0$에서 $1$로 바꾸어도 상태벡터가 거의 달라지지 않고, 알고리즘은 그것을 알아챌 수 없습니다.

고전 알고리즘이라면 $T$번 물어 $T$개의 점만 살핀 것이므로 (4)처럼 성공 확률이 $(T + 1)/N$을 넘지 못합니다. 양자 알고리즘에서는 달라지는 것이 확률이 아니라 벡터입니다. 벡터의 차이는 물을 때마다 더해지고 확률은 그 제곱으로 커질 수 있습니다. 그래서 $T$가 $\sqrt{N}$에 비례하면 충분할 수 있고, (2)는 그보다 적어서는 안 된다는 것을 말합니다.

[[grover-search-success-probability|그로버 알고리즘]]의 (3)과 견주어 봅시다. 해가 하나이면 $\tfrac{\pi}{4}\sqrt{N}$번 이하로 물어 확률 $1 - \tfrac{1}{N}$ 이상으로 찾습니다. (2)에 $p = 1 - \tfrac{1}{N}$을 넣으면 $T \ge \tfrac{N - 2}{2\sqrt{N}}$이고, $N$이 크면 $\tfrac{1}{2}\sqrt{N}$에 가깝습니다. 상한과 하한이 모두 $\sqrt{N}$의 상수배입니다. 이 하한은 $f$를 물음으로만 볼 수 있을 때의 것이고, $f$의 식을 들여다보는 방법에 관해서는 아무것도 말하지 않습니다.

## 증명

:::idea
$\delta_y$로 돌린 것과 $\mathbf{0}$으로 돌린 것을 한 걸음씩 견줍니다. 유니터리 사상은 이미 생긴 차이를 바꾸지 않고, 물음 한 번이 새로 만드는 차이는 [[quantum-query-algorithm|물음 알고리즘]]의 (1)의 (iii)에 의해 $\mathbf{0}$ 쪽의 상태벡터가 $y$에 둔 몫으로 어림됩니다. 이 몫들의 제곱을 $y$에 대하여 더하면 $1$입니다.
:::

:::hint
$v_{\delta_y}^t - v_{\mathbf{0}}^t$를, 앞 걸음의 차이에 유니터리 사상을 쓴 것과 $\mathbf{0}$ 쪽 벡터에서 물음 작용소만 바꾼 차이로 나누어 보세요.
:::

:::hint
(2)에서는 $f = \mathbf{0}$일 때 $y$가 나올 확률을 모두 더하면 $1$ 이하라는 것을 쓰세요. $f = \delta_y$일 때의 확률과의 차이는 [[distinguishing-state-vectors|상태벡터의 구별]]이 어림합니다.
:::

:::proof
$W$를 $\mathcal{Q}$의 작업 레지스터, $B = \mathbb{Z}_2$라 하고, $y \in X$일 때 $\Pi_y = e_ye_y^* \otimes \mathsf{I}_B \otimes \mathsf{I}_W$로 쓴다. [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (1)의 (i)에 의해 $(\Pi_y)_{y \in X}$는 사영 측정이다. [[projective-measurement|사영 측정]]의 (2)에 의해 모든 상태벡터 $\psi$에서 $\sum_{y \in X} \lVert \Pi_y\psi \rVert^2 = 1$이다.

**(1)의 증명.** $T = 0$이면 $v_{\delta_y} = U_0v_0 = v_{\mathbf{0}}$이므로 양변이 $0$이다. $T \ge 1$이라 하자. $y \in X$를 고정하고 $0 \le t \le T$에서 $d_t = \lVert v_{\delta_y}^t - v_{\mathbf{0}}^t \rVert$로 두자. $d_0 = 0$이다. $1 \le t \le T$이면
$$
\begin{aligned}
&v_{\delta_y}^t - v_{\mathbf{0}}^t \\
&\ = U_t(O_{\delta_y})_{(1,2)}\bigl(v_{\delta_y}^{t-1} - v_{\mathbf{0}}^{t-1}\bigr) \\
&\quad + U_t\bigl((O_{\delta_y})_{(1,2)} - (O_{\mathbf{0}})_{(1,2)}\bigr)v_{\mathbf{0}}^{t-1}
\end{aligned}
$$
이다. $U_t$와 $(O_{\delta_y})_{(1,2)}$는 [[unitary-map|유니터리 사상]]이므로 노름을 바꾸지 않는다. $\delta_y$와 $\mathbf{0}$의 값이 다른 점은 $y$ 하나이므로 [[quantum-query-algorithm|물음 알고리즘]]의 (1)의 (iii)에 의해 둘째 항의 노름은 $2\lVert \Pi_yv_{\mathbf{0}}^{t-1} \rVert$ 이하이다. [[triangle-inequality-in-complex-inner-product-space|복소 내적공간의 삼각부등식]]의 (1)에 의해
$$
d_t \le d_{t-1} + 2\lVert \Pi_yv_{\mathbf{0}}^{t-1} \rVert
$$
이고, $t$에 대한 [[mathematical-induction|귀납법]]으로 $d_T \le 2\sum_{t=1}^{T} \lVert \Pi_yv_{\mathbf{0}}^{t-1} \rVert$이다. [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (4)를 이 $T$개의 수와 $1, \dots, 1$에 쓰면
$$
\begin{aligned}
&\lVert v_{\delta_y} - v_{\mathbf{0}} \rVert^2 = d_T^2 \\
&\quad \le 4T \sum_{t=1}^{T} \lVert \Pi_yv_{\mathbf{0}}^{t-1} \rVert^2
\end{aligned}
$$
이다. 이것을 $y$에 대하여 더하고 합의 순서를 바꾸면([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)), $v_{\mathbf{0}}^{t-1}$이 상태벡터이므로 $t$마다 $y$에 대한 합이 $1$이고 오른쪽은 $4T \cdot T = 4T^2$이다.

**(2)의 증명.** $\mathcal{Q}$의 측정을 $(P_a)_{a \in A}$라 하자. $X \subseteq A$이다. 가정과 [[distinguishing-state-vectors|상태벡터의 구별]]의 (1)에 의해 모든 $y \in X$에서
$$
\begin{aligned}
p &\le \lVert P_yv_{\delta_y} \rVert^2 \\
&\le \lVert P_yv_{\mathbf{0}} \rVert^2 + \lVert v_{\delta_y} - v_{\mathbf{0}} \rVert
\end{aligned}
$$
이다. $y$에 대하여 더한다. $\sum_{y \in X} \lVert P_yv_{\mathbf{0}} \rVert^2$은 $f = \mathbf{0}$일 때 결과가 $X$에 속할 확률이므로 $1$ 이하이다. 코시–슈바르츠 부등식의 (4)와 (1)에 의해
$$
\begin{aligned}
&\sum_{y \in X} \lVert v_{\delta_y} - v_{\mathbf{0}} \rVert \\
&\quad \le \sqrt{N}\, \Bigl(\sum_{y \in X} \lVert v_{\delta_y} - v_{\mathbf{0}} \rVert^2\Bigr)^{1/2} \\
&\quad \le 2T\sqrt{N}
\end{aligned}
$$
이다. 두 어림을 합하면 $Np \le 1 + 2T\sqrt{N}$이다.

**(3)의 증명.** 사건 $E = \{1\}$에 상태벡터의 구별의 (2)를 쓰면 모든 $y \in X$에서
$$
\begin{aligned}
(1 - \varepsilon) - \varepsilon &\le \lVert P_Ev_{\delta_y} \rVert^2 - \lVert P_Ev_{\mathbf{0}} \rVert^2 \\
&\le \lVert v_{\delta_y} - v_{\mathbf{0}} \rVert
\end{aligned}
$$
이다. $1 - 2\varepsilon \ge 0$이므로 제곱하여 $y$에 대하여 더하면 (1)에 의해 $N(1 - 2\varepsilon)^2 \le 4T^2$이고, 양변의 제곱근을 취하면 된다.

**(4)의 증명.** $T \ge N$이면 $p \le 1$이므로 $Np \le N < T + 1$이다. $T \le N - 1$이라 하자. 함수들의 집합 $\{\delta_y : y \in X\}$에서 $\delta_y$의 맞는 결과를 $y$ 하나로 한 물음 문제에 물음 알고리즘의 (5)를 쓴다. $\nu(\delta_y) = 1/N$로 두면, $T$번 묻는 결정적 고전 알고리즘 $D$로서 $D(\delta_y) = y$인 $y$가 $Np$개 이상인 것이 있다. $f = \mathbf{0}$일 때 $D$가 묻는 점들의 집합을 $K$라 하자. $|K| \le T$이다. $y \notin K$이면 $\delta_y$는 $K$에서 $\mathbf{0}$과 같으므로 물음 알고리즘의 (3)의 (i)에 의해 $D(\delta_y) = D(\mathbf{0})$이다. 그래서 $K$ 밖에서 $D(\delta_y) = y$인 $y$는 $D(\mathbf{0})$ 하나뿐이다. $D(\delta_y) = y$인 $y$는 많아야 $T + 1$개이므로 $Np \le T + 1$이다.
:::

## 예시와 반례

:::example[묻지 않을 때와 점이 하나일 때]
$T = 0$이면 (2)는 $p \le \tfrac{1}{N}$이 됩니다. 묻지 않고 $X$의 한 점을 고르게 답하면 확률이 정확히 $\tfrac{1}{N}$이므로 이보다 좋은 어림은 없습니다. $N = 1$이고 $T = 0$이면 $p \le 1$인데, 이때는 하나뿐인 점을 답하면 언제나 맞습니다. (3)에서 $N = 1$이면 $\varepsilon < \tfrac{1}{2}$일 때 $T > 0$이 나옵니다. 점이 하나여도 그것이 해인지는 물어야 알 수 있습니다.
:::

:::example[(1)에서 등호가 성립하는 경우]
$N = 4$이고 $\mathcal{Q}$가 반복이 한 번인 그로버 알고리즘이면, $f = \delta_y$일 때 끝 상태벡터는 $e_y \otimes h_1$이고 $f = \mathbf{0}$일 때는 $u \otimes h_1$입니다. $\lVert e_y - u \rVert^2 = \tfrac{1}{4} + 3 \cdot \tfrac{1}{4} = 1$이므로 네 $y$에 대한 합은 $4 = 4T^2$입니다. 이때 $p = 1$이고 (2)는 $4 \le 1 + 4$입니다.
:::

:::example[(4)에서 등호가 성립하는 경우]
$0 \le T \le N - 1$이라 합시다. 원소가 $T$개인 $X$의 부분집합 $K$와 $K$ 밖의 점 $x$를 고르게 뽑고 $K$의 점을 모두 묻습니다. 답이 $1$인 점이 있으면 그 점을, 없으면 $x$를 답합니다. $f = \delta_y$일 때 $y \in K$이거나 $y = x$이면 맞으므로 확률은 $\tfrac{T + 1}{N}$입니다.
:::

:::counterexample[약속이 더 있으면 하한이 성립하지 않는다]
$X = \mathbb{Z}_2^n$이고 해가 어떤 정해진 네 점 가운데 있다는 것을 안다고 합시다. 그 네 점만 세 번까지 물으면 고전 알고리즘으로도 해를 찾습니다. $N = 2^n$이 아무리 커도 그렇습니다. (2)는 모든 $y \in X$에서 $\delta_y$를 맞혀야 한다고 가정하기 때문에 이 경우에는 쓸 수 없습니다.
:::

## 확인 질문

:::check[$N = 10^{12}$일 때 하나뿐인 해를 확률 $\tfrac{1}{2}$ 이상으로 찾으려면 양자 알고리즘과 고전 알고리즘은 적어도 몇 번 물어야 합니까?]
(2)에 의해 양자 알고리즘은 $\tfrac{10^{12}/2 - 1}{2 \cdot 10^6}$번 이상, 곧 $250000$번 이상 물어야 합니다. 이 수는 $249999.9$보다 크고 물음의 수는 정수이기 때문입니다. (4)에 의해 고전 알고리즘은 $5 \cdot 10^{11} - 1$번 이상 물어야 합니다.
:::

:::check[(1)의 증명에서 $y$에 둔 몫을 $\delta_y$로 돌린 상태벡터가 아니라 $\mathbf{0}$으로 돌린 상태벡터에서 재는 까닭은 무엇입니까?]
$\mathbf{0}$으로 돌린 상태벡터 $v_{\mathbf{0}}^{t-1}$은 $y$에 달려 있지 않습니다. 그래서 $y$에 대하여 더하면 $\sum_y \lVert \Pi_yv_{\mathbf{0}}^{t-1} \rVert^2 = 1$입니다. $\delta_y$로 돌린 상태벡터는 $y$마다 다르므로 $\sum_y \lVert \Pi_yv_{\delta_y}^{t-1} \rVert^2$은 $1$을 넘을 수 있습니다. 그로버 알고리즘에서 바로 그런 일이 일어납니다.
:::
