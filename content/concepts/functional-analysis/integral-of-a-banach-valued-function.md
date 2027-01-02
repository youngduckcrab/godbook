---
title: 바나흐 공간값 함수의 적분
title_en: The Integral of a Continuous Banach-Valued Function
aliases: [바나흐 공간값 적분, 벡터값 함수의 적분, 바나흐 공간값 경로 적분, Riemann integral of a Banach-valued function, vector-valued integral]
kind: definition
field: functional-analysis
msc: ["46G10", "28B05"]
level: grad
summary: 닫힌구간에서 바나흐 공간으로 가는 연속함수의 적분을 리만 합의 극한으로 정의한다. 유계 작용소와 적분의 순서를 바꿀 수 있다는 것, 적분의 노름의 어림, 미적분학의 기본정리를 증명하고, 복소평면의 경로를 따른 적분과 두 경로 적분의 순서 바꾸기로 넓힌다.
requires: [normed-space, banach-space, space-of-bounded-operators, partition-of-an-interval, mesh-of-a-partition, riemann-sum, integral-of-complex-valued-function, path-in-the-complex-plane, length-of-path-and-ml-inequality, homology-form-of-cauchy-theorem, path-integral, continuous-on-compact-is-uniformly-continuous, closed-interval-is-compact, riemann-integral-as-limit-of-riemann-sums, max-metric-and-product-topology, product-of-compact-spaces, space-of-bounded-functions-is-banach, banach-algebra]
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.7절, 식 (3.7.1), (3.7.2) (p.79), Proposition 3.6 과 Corollary 3.5 (p.80, 증명 p.81); 6.1.2절의 식 (6.1.7) (p.139)"
    checked: original
    note: "출처는 2ⁿ등분의 오른쪽 끝 리만 합의 극한으로 적분을 정하고, Proposition 3.6 에서 다른 분할의 리만 합도 같은 값으로 간다는 것을, Corollary 3.5 에서 유계 작용소와 순서를 바꿀 수 있다는 것을 보인다. 이 항목의 (1)과 (2)의 (iii)이 그것이다. 식 (6.1.7)은 분해작용소를 큰 원을 따라 적분하면 단위원이 된다는 것으로 '노이만 급수를 되찾는 적분'과 겹친다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 작용소의 공간 $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다. $[a, b]$의 분할은 [[partition-of-an-interval]], 메시 $\operatorname{mesh} P$는 [[mesh-of-a-partition|분할의 메시]], 표본점 함수 $c$와 표본점 $c_i$는 [[riemann-sum|리만 합]]의 것이다. 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. 경로 $\gamma$와 경로열은 [[path-in-the-complex-plane|경로]], 길이 $\ell$은 [[length-of-path-and-ml-inequality|경로의 길이와 적분의 어림]], 닫힌 경로열의 유한 열 $\boldsymbol{\Gamma}$는 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 것이다.

$X$와 $Y$는 $\mathbb{K}$ 위의 바나흐 공간이고 $a < b$는 실수이다. $f : [a, b] \to X$가 연속이고, $P$가 점이 $x_0, \dots, x_n$인 $[a, b]$의 분할이며 $c$가 $P$의 표본점 함수일 때
$$
R(P, c, f) = \sum_{i=1}^{n} (x_i - x_{i-1})\, f(c_i)
$$
로 둔다. 이것은 $X$의 벡터이다.

**적분.** 아래 (1)에 의해 하나뿐인 벡터 $v \in X$를 $\int_a^b f$ 또는 $\int_a^b f(t)\,dt$로 쓰고 $f$의 **적분**이라 한다. $\int_a^a f = 0_X$로 정한다.

**경로 적분.** $\mathbb{K} = \mathbb{C}$라 하자. $\gamma : [a, b] \to \mathbb{C}$가 C¹ 경로이고 $f$가 $\gamma$의 상에서 $X$로 가는 연속함수이면
$$
\int_\gamma f = \int_a^b \gamma'(t)\, f(\gamma(t))\, dt
$$
로 정하고 $\int_\gamma f(\zeta)\,d\zeta$로도 쓴다. 경로열과 닫힌 경로열의 유한 열에서는 그것을 이루는 경로를 따른 적분을 모두 더한 것으로 정하고, 빈 열에서는 $0_X$로 정한다. $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$의 길이를 $\ell(\boldsymbol{\Gamma}) = \sum_{j=1}^{m} \ell(\Gamma_j)$로 쓴다.

다음이 성립한다. (1)–(3)에서 $f, g : [a, b] \to X$는 연속이다.

1. (잘 정의된다) 정확히 하나의 $v \in X$가 다음을 만족한다. 모든 실수 $\varepsilon > 0$에 대하여 실수 $\delta > 0$이 있어, $\operatorname{mesh} P < \delta$인 모든 분할 $P$와 그 모든 표본점 함수 $c$에서 $\lVert R(P, c, f) - v \rVert_X < \varepsilon$이다.
2. (성질)
   - (i) $\alpha, \beta \in \mathbb{K}$이면 $\int_a^b (\alpha f + \beta g) = \alpha\int_a^b f + \beta\int_a^b g$이다. $a < c < b$이면 $\int_a^b f = \int_a^c f + \int_c^b f$이다.
   - (ii) $\bigl\lVert \int_a^b f \bigr\rVert_X \le \int_a^b \lVert f(t) \rVert_X\, dt$이다.
   - (iii) $T \in \mathscr{L}(X, Y)$이면 $T\int_a^b f(t)\,dt = \int_a^b Tf(t)\,dt$이다.
   - (iv) $E$가 $X$의 닫힌 부분공간이고 $f$의 값이 모두 $E$에 들면 $\int_a^b f \in E$이다.
   - (v) $X = \mathbb{K}$이면 이 적분은 스칼라값 함수의 리만 적분과 같다. $\varphi : [a, b] \to \mathbb{K}$가 연속이고 $x \in X$이면 $\int_a^b \varphi(t)x\,dt = \bigl(\int_a^b \varphi(t)\,dt\bigr)x$이다.
3. (미적분학의 기본정리)
   - (i) $F(t) = \int_a^t f$로 정한 $F : [a, b] \to X$는 연속이고, 모든 $t \in [a, b]$에서 $s$가 $t$로 갈 때 $(s - t)^{-1}(F(s) - F(t))$는 $f(t)$로 수렴한다.
   - (ii) $G : [a, b] \to X$가 연속이고 $a < t < b$인 모든 $t$에서 $s$가 $t$로 갈 때 $(s - t)^{-1}(G(s) - G(t))$가 $f(t)$로 수렴하면, $\int_a^b f = G(b) - G(a)$이다.
4. (경로 적분) $\mathbb{K} = \mathbb{C}$이고, $\boldsymbol{\Gamma}$는 닫힌 경로열의 유한 열, $K$는 그 상, $f, g : K \to X$는 연속이라 하자.
   - (i) $\int_{\boldsymbol{\Gamma}} f$는 $f$에 대하여 선형이고, $T \in \mathscr{L}(X, Y)$이면 $T\int_{\boldsymbol{\Gamma}} f = \int_{\boldsymbol{\Gamma}} Tf(\zeta)\,d\zeta$이다.
   - (ii) 실수 $M \ge 0$이 $K$의 모든 $\zeta$에서 $\lVert f(\zeta) \rVert_X \le M$을 만족하면 $\bigl\lVert \int_{\boldsymbol{\Gamma}} f \bigr\rVert_X \le M\,\ell(\boldsymbol{\Gamma})$이다. 따라서 $K$ 위에서 고르게 수렴하는 연속함수의 열은 적분과 극한의 순서를 바꿀 수 있다.
   - (iii) $E$가 $X$의 닫힌 부분공간이고 $f$의 값이 모두 $E$에 들면 $\int_{\boldsymbol{\Gamma}} f \in E$이다.
   - (iv) $X = \mathbb{C}$이면 이것은 [[path-integral|경로 적분]]의 것과 같다. $\varphi : K \to \mathbb{C}$가 연속이고 $x \in X$이면 $\int_{\boldsymbol{\Gamma}} \varphi(\zeta)x\,d\zeta = \bigl(\int_{\boldsymbol{\Gamma}} \varphi\bigr)x$이다.
5. (순서 바꾸기) $\mathbb{K} = \mathbb{C}$이고, $\boldsymbol{\Gamma}$와 $\boldsymbol{\Delta}$는 닫힌 경로열의 유한 열, $K$와 $L$은 그 상이라 하자. $K \times L$에 $\mathbb{C} \times \mathbb{C}$의 최대 거리를 주고 $h : K \times L \to X$가 연속이라 하자. 그러면
   $$
   \begin{aligned}
   &\int_{\boldsymbol{\Gamma}} \Bigl(\int_{\boldsymbol{\Delta}} h(\zeta, w)\,dw\Bigr)d\zeta \\
   &\quad = \int_{\boldsymbol{\Delta}} \Bigl(\int_{\boldsymbol{\Gamma}} h(\zeta, w)\,d\zeta\Bigr)dw
   \end{aligned}
   $$
   이고, 안쪽의 적분은 바깥 변수에 대하여 연속이다.
:::

:::english
The scalars $\mathbb{K}$, normed and Banach spaces and $\mathscr{L}(X, Y)$ are as in their entries. Partitions of $[a, b]$, their mesh, and sample-point functions $c$ with sample points $c_i$ are as in the entries on partitions, the mesh and Riemann sums; integrals of complex-valued functions, paths, chains, lengths $\ell$ and finite sequences $\boldsymbol{\Gamma}$ of closed chains are as in the corresponding entries of complex analysis.

Let $X$, $Y$ be Banach spaces over $\mathbb{K}$ and $a < b$ real. For a continuous $f : [a, b] \to X$, a partition $P$ with points $x_0, \dots, x_n$ and a sample-point function $c$ of $P$, put $R(P, c, f) = \sum_{i=1}^{n} (x_i - x_{i-1}) f(c_i) \in X$.

**Integral.** The unique vector of (1) below is written $\int_a^b f$; also $\int_a^a f = 0_X$.

**Path integral.** Let $\mathbb{K} = \mathbb{C}$. For a C¹ path $\gamma$ and a continuous $f$ from its image to $X$, $\int_\gamma f = \int_a^b \gamma'(t) f(\gamma(t))\,dt$. Over a chain, or a finite sequence of closed chains, one adds the integrals along all its paths; the empty sequence gives $0_X$. The length of $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$ is $\ell(\boldsymbol{\Gamma}) = \sum_j \ell(\Gamma_j)$.

Below $f, g : [a, b] \to X$ are continuous in (1)–(3).

1. (Well defined) There is exactly one $v \in X$ such that for every $\varepsilon > 0$ there is $\delta > 0$ with $\lVert R(P, c, f) - v \rVert_X < \varepsilon$ for all partitions $P$ with $\operatorname{mesh} P < \delta$ and all their sample-point functions $c$.
2. (Properties) (i) The integral is linear in $f$, and $\int_a^b f = \int_a^c f + \int_c^b f$ for $a < c < b$. (ii) $\bigl\lVert \int_a^b f \bigr\rVert_X \le \int_a^b \lVert f(t) \rVert_X\,dt$. (iii) $T\int_a^b f(t)\,dt = \int_a^b Tf(t)\,dt$ for $T \in \mathscr{L}(X, Y)$. (iv) If $f$ takes its values in a closed subspace $E$, then $\int_a^b f \in E$. (v) For $X = \mathbb{K}$ this is the Riemann integral of a scalar function, and $\int_a^b \varphi(t)x\,dt = \bigl(\int_a^b \varphi\bigr)x$ for continuous $\varphi : [a, b] \to \mathbb{K}$ and $x \in X$.
3. (Fundamental theorem) (i) $F(t) = \int_a^t f$ is continuous on $[a, b]$, and $(s - t)^{-1}(F(s) - F(t)) \to f(t)$ as $s \to t$, for every $t \in [a, b]$. (ii) If $G : [a, b] \to X$ is continuous and $(s - t)^{-1}(G(s) - G(t)) \to f(t)$ as $s \to t$ whenever $a < t < b$, then $\int_a^b f = G(b) - G(a)$.
4. (Path integrals) Let $\mathbb{K} = \mathbb{C}$, let $\boldsymbol{\Gamma}$ be a finite sequence of closed chains with image $K$, and let $f, g : K \to X$ be continuous. (i) $\int_{\boldsymbol{\Gamma}} f$ is linear in $f$ and $T\int_{\boldsymbol{\Gamma}} f = \int_{\boldsymbol{\Gamma}} Tf(\zeta)\,d\zeta$ for $T \in \mathscr{L}(X, Y)$. (ii) If $\lVert f(\zeta) \rVert_X \le M$ on $K$, where $M \ge 0$, then $\bigl\lVert \int_{\boldsymbol{\Gamma}} f \bigr\rVert_X \le M\,\ell(\boldsymbol{\Gamma})$; hence integration may be exchanged with uniform limits on $K$. (iii) If $f$ takes its values in a closed subspace $E$, then $\int_{\boldsymbol{\Gamma}} f \in E$. (iv) For $X = \mathbb{C}$ this is the usual path integral, and $\int_{\boldsymbol{\Gamma}} \varphi(\zeta)x\,d\zeta = \bigl(\int_{\boldsymbol{\Gamma}} \varphi\bigr)x$ for continuous $\varphi : K \to \mathbb{C}$ and $x \in X$.
5. (Exchanging the order) Let $\mathbb{K} = \mathbb{C}$, let $\boldsymbol{\Gamma}$, $\boldsymbol{\Delta}$ be finite sequences of closed chains with images $K$, $L$, and let $h : K \times L \to X$ be continuous for the maximum metric. Then the two iterated integrals $\int_{\boldsymbol{\Gamma}} (\int_{\boldsymbol{\Delta}} h(\zeta, w)\,dw)\,d\zeta$ and $\int_{\boldsymbol{\Delta}} (\int_{\boldsymbol{\Gamma}} h(\zeta, w)\,d\zeta)\,dw$ are equal, and each inner integral is continuous in the outer variable.
:::

## 직관

실함수의 적분은 넓이로 그려 볼 수 있지만 벡터값 함수에는 넓이가 없습니다. 대신 적분을 "값의 평균에 구간의 길이를 곱한 것"으로 보면 벡터에도 그대로 통합니다. 리만 합은 벡터에 실수를 곱해 더한 것이고, 극한을 잡으려면 공간이 완비이기만 하면 됩니다.

실함수에서는 상합과 하합으로 적분가능을 따집니다. 벡터에는 크기 순서가 없으므로 그 방법을 쓸 수 없습니다. 연속함수만 다루면 그럴 필요도 없습니다. 연속함수는 닫힌구간에서 고르게 연속이어서, 잔 분할의 리만 합끼리 서로 가깝습니다.

가장 자주 쓰는 성질은 (2)의 (iii)입니다. 유계 작용소는 유한 합과 극한을 보존하므로 적분도 보존합니다. 벡터값 적분에 관한 많은 문제를 이것으로 스칼라값 적분의 문제로 바꿀 수 있습니다. (5)도 그 보기입니다. 한 변수로 적분하는 것 자체를 연속함수의 공간 위의 유계 작용소로 보면 순서 바꾸기가 (4)의 (i)이 됩니다.

## 증명

:::idea
고른 연속으로 두 리만 합의 차를 어림하고, 균등 분할의 리만 합이 코시 수열임을 보인다. 성질은 리만 합에서 확인하고 극한으로 옮긴다. (5)에서는 $\zeta$를 함수 $h(\zeta, \cdot)$로 보내는 연속함수를 $C(L, X)$에서 적분한다.
:::

:::hint
분할 $P$에 점을 더한 분할 $Q$를 잡고, $P$의 작은 구간 하나가 $Q$의 작은 구간들로 나뉘는 것을 써서 $R(P, c, f)$와 $R(Q, c', f)$를 견주어 보라.
:::

:::hint
(3)의 (ii)에서는 $H(t) = G(t) - \int_a^t f$의 차분몫이 $0$으로 간다. $\lVert H(t) - H(a) \rVert_X \le \varepsilon(t - a)$가 어디까지 성립하는지 보라.
:::

:::proof
**(1).** $f$는 [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)과 [[closed-interval-is-compact|닫힌구간은 콤팩트하다]]에 의해 고르게 연속이다. $\varepsilon > 0$이라 하고, $|s - t| < \delta$이면 $\lVert f(s) - f(t) \rVert_X \le \varepsilon$인 $\delta > 0$을 잡는다.

$P$가 $\operatorname{mesh} P < \delta$인 분할이고 $Q$가 그 세분이라 하자. $P$의 작은 구간 $[x_{i-1}, x_i]$는 $Q$의 작은 구간 몇 개로 나뉘고 그 길이의 합은 $x_i - x_{i-1}$이다. $[x_{i-1}, x_i]$에 포함되는 $Q$의 작은 구간의 표본점은 $c_i$와 거리가 $\delta$보다 작다. 그러므로 $(x_i - x_{i-1})f(c_i)$를 그 길이들로 나누어 견주면
$$
\begin{aligned}
&\lVert R(P, c, f) - R(Q, c', f) \rVert_X \\
&\quad \le \varepsilon(b - a)
\end{aligned}
$$
이다. 메시가 $\delta$보다 작은 두 분할 $P$, $P'$에서는 공통 세분 $P \cup P'$을 거쳐 두 리만 합의 차의 노름이 $2\varepsilon(b - a)$ 이하이다.

$v_n$을 $n$등분 균등 분할과 오른쪽 끝 표본점의 리만 합이라 하자. 분할의 메시의 (5)와 방금 본 것에 의해 $(v_n)$은 코시 수열이므로 $X$에서 극한 $v$를 갖는다. $\operatorname{mesh} P < \delta$이면 충분히 큰 모든 $n$에서 $\lVert R(P, c, f) - v_n \rVert_X \le 2\varepsilon(b - a)$이므로 $\lVert R(P, c, f) - v \rVert_X \le 2\varepsilon(b - a)$이다. $\varepsilon$은 아무 양수이므로 $v$는 조건을 만족한다. 조건을 만족하는 벡터는 모두 $(v_n)$의 극한이므로 하나뿐이다.

**(2).** (i) 첫 등식은 리만 합에서 성립하고 극한으로 옮겨 간다. 둘째 등식은 $c$를 점으로 갖는 분할에서 리만 합이 둘로 나뉘는 것에서 나온다. (ii) $\lVert R(P, c, f) \rVert_X \le \sum_i (x_i - x_{i-1})\lVert f(c_i) \rVert_X$이고, 오른쪽은 연속함수 $\lVert f \rVert_X$의 리만 합이므로 [[riemann-integral-as-limit-of-riemann-sums|리만 합의 극한으로 본 리만 적분]]의 (1)에 의해 메시가 $0$으로 갈 때 $\int_a^b \lVert f(t) \rVert_X\,dt$로 간다. (iii) $TR(P, c, f) = R(P, c, Tf)$이고 $T$가 연속이므로 극한도 같다. (iv) 리만 합이 모두 $E$의 벡터이고 $E$는 닫혀 있다. (v) $\mathbb{K} = \mathbb{R}$이면 리만 합의 극한으로 본 리만 적분의 (1)이고, $\mathbb{K} = \mathbb{C}$이면 실수부와 허수부에 같은 것을 쓴다. 둘째 문장은 $\alpha$를 $\alpha x$로 보내는 유계 작용소 $\mathbb{K} \to X$에 (iii)을 쓴 것이다.

**(3).** (i) $s \ne t$가 $[a, b]$의 점이고 $t < s$라 하자. (2)의 (i), (ii), (v)에 의해
$$
\begin{aligned}
&\lVert F(s) - F(t) - (s - t)f(t) \rVert_X \\
&\quad = \Bigl\lVert \int_t^s (f(u) - f(t))\,du \Bigr\rVert_X \\
&\quad \le (s - t) \max_{t \le u \le s} \lVert f(u) - f(t) \rVert_X
\end{aligned}
$$
이다. $s < t$일 때도 두 점의 역할만 바꾼 부등식이 성립한다. $f$가 $t$에서 연속이므로 차분몫이 $f(t)$로 수렴하고, $F$는 연속이다.

(ii) $H = G - F$라 하자. $H$는 연속이고 $a < t < b$에서 차분몫이 $0_X$로 수렴한다. $\varepsilon > 0$과 $a < a' < b$를 정하고, $[a', t]$의 모든 $u$에서 $\lVert H(u) - H(a') \rVert_X \le \varepsilon(u - a')$인 $t \in [a', b]$ 전체의 집합을 $S$라 하자. $a' \in S$이고, $t_0 = \sup S$라 하면 $H$가 연속이므로 $t_0 \in S$이다. $t_0 < b$라 하자. $t_0$에서의 차분몫이 $0_X$로 수렴하므로, $t_0$보다 조금 큰 모든 $u$에서 $\lVert H(u) - H(t_0) \rVert_X \le \varepsilon(u - t_0)$이고 더하면 $\lVert H(u) - H(a') \rVert_X \le \varepsilon(u - a')$이다. 이것은 $t_0$이 상한이라는 것에 어긋난다. 따라서 $t_0 = b$이고 $\lVert H(b) - H(a') \rVert_X \le \varepsilon(b - a')$이다. $\varepsilon$은 아무 양수이므로 $H(b) = H(a')$이고, $a'$을 $a$로 보내면 $H(b) = H(a) = G(a)$이다. 곧 $G(b) - \int_a^b f = G(a)$이다.

**(4).** (i)과 (iii)은 경로마다 (2)의 (i), (iii), (iv)를 쓴 것이다. $T(\gamma'(t)f(\gamma(t))) = \gamma'(t)Tf(\gamma(t))$라는 것에 $T$가 복소선형이라는 것을 썼다. (ii) 경로마다 (2)의 (ii)에 의해 $\lVert \int_\gamma f \rVert_X \le \int_a^b |\gamma'(t)|M\,dt = M\ell(\gamma)$이고, 모두 더한다. 둘째 문장은 차 $f_n - f$에 첫 문장을 쓴 것이다. (iv)는 (2)의 (v)이다.

**(5).** $K$나 $L$이 공집합이면 양쪽이 $0_X$이다. 그렇지 않다고 하자. $K$와 $L$은 콤팩트이므로 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)과 [[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (2)에 의해 $K \times L$은 콤팩트이고, $h$는 고르게 연속이다. 따라서 $\hat{h}(\zeta) = h(\zeta, \cdot)$로 정한 함수 $\hat{h} : K \to C(L, X)$는 고른 노름에 대하여 연속이다. $C(L, X)$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (4)에 의해 바나흐 공간이다.

$T(k) = \int_{\boldsymbol{\Delta}} k$로 정한 $T : C(L, X) \to X$는 (4)의 (i)과 (ii)에 의해 유계 작용소이고, $w \in L$마다 $E_w(k) = k(w)$로 정한 $E_w : C(L, X) \to X$도 그렇다. $k_0 = \int_{\boldsymbol{\Gamma}} \hat{h} \in C(L, X)$라 하자. (4)의 (i)을 $E_w$에 쓰면 $k_0(w) = \int_{\boldsymbol{\Gamma}} h(\zeta, w)\,d\zeta$이므로 오른쪽은 $w$에 대하여 연속이다. (4)의 (i)을 $T$에 쓰면
$$
\begin{aligned}
&\int_{\boldsymbol{\Delta}} \Bigl(\int_{\boldsymbol{\Gamma}} h(\zeta, w)\,d\zeta\Bigr)dw = Tk_0 \\
&\quad = \int_{\boldsymbol{\Gamma}} T\hat{h}(\zeta)\,d\zeta \\
&\quad = \int_{\boldsymbol{\Gamma}} \Bigl(\int_{\boldsymbol{\Delta}} h(\zeta, w)\,dw\Bigr)d\zeta
\end{aligned}
$$
이다. 여기서 $T\hat{h}$는 연속함수의 합성이므로 연속이다.
:::

## 예시와 반례

:::example[연속함수의 공간에서 하는 적분]
$X = C([0, 1], \mathbb{R})$이고 $t \in [0, 1]$에서 $f(t)$가 $s$를 $ts$로 보내는 함수라 합시다. $\int_0^1 f(t)\,dt$는 $X$의 벡터, 곧 함수입니다. 점 $s$에서의 값을 구하는 유계 범함수에 (2)의 (iii)을 쓰면 그 함수의 $s$에서의 값은 $\int_0^1 ts\,dt = \frac{s}{2}$입니다.
:::

:::example[노이만 급수를 되찾는 적분]
$A$가 [[banach-algebra|바나흐 대수]]이고 $a \in A$, $r > \lVert a \rVert_A$라 합시다. $\gamma_{0,r}$의 상 위에서 $(\zeta 1 - a)^{-1} = \sum_{n=0}^{\infty} \zeta^{-n-1}a^n$은 고르게 수렴합니다. (4)의 (ii)와 (iv)에 의해 $\int_{\gamma_{0,r}} (\zeta 1 - a)^{-1}d\zeta = \sum_{n=0}^{\infty} \bigl(\int_{\gamma_{0,r}} \zeta^{-n-1}d\zeta\bigr)a^n$입니다. 스칼라 적분은 $n = 0$에서 $2\pi i$이고 나머지에서 $0$이므로 값은 $2\pi i\,1$입니다.
:::

:::counterexample[적분의 값이 구간의 길이 곱하기 한 값이 아닌 경우]
실함수에서는 적분의 평균값 정리에 의해 $\int_a^b f = (b - a)f(c)$인 $c$가 있습니다. 벡터값 함수에서는 그렇지 않습니다. $f(t) = (\cos t, \sin t) \in \mathbb{R}^2$를 $[0, 2\pi]$에서 적분하면 $(0, 0)$이지만 $f$는 $(0, 0)$을 값으로 갖지 않습니다. (2)의 (ii)는 이때 $0 \le 2\pi$입니다.
:::

## 확인 질문

:::check[공역이 완비가 아니면 (1)에서 무엇이 깨지는가?]
리만 합이 서로 가까워진다는 것은 그대로이지만 극한이 공간 안에 없을 수 있습니다. 유한 개의 항만 $0$이 아닌 수열의 공간에 $\ell^2$의 노름을 준 것에서는, 값이 점점 더 많은 좌표를 쓰는 연속함수의 적분이 무한히 많은 좌표에서 $0$이 아닌 수열이 될 수 있습니다. 완비화에서는 적분이 있습니다.
:::

:::check[바나흐 대수의 원소 $c$와 연속함수 $f$에서 $\int_a^b cf(t)\,dt = c\int_a^b f(t)\,dt$인 까닭은 무엇인가?]
$c$를 왼쪽에서 곱하는 사상 $L_c$는 유계 작용소이므로 (2)의 (iii)을 쓰면 됩니다. 오른쪽에서 곱하는 사상에도 같은 이유가 통합니다.
:::
