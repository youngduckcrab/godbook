---
title: 유계 함수의 공간은 바나흐 공간이다
title_en: The Space of Bounded Functions Is a Banach Space
aliases: [유계 함수의 바나흐 공간, 연속함수의 바나흐 공간, 고른 노름, 상한 노름, uniform norm, supremum norm, space of continuous functions]
kind: theorem
field: functional-analysis
msc: ["46E15", "54E50"]
level: undergrad
summary: 집합에서 노름공간으로 가는 유계 함수 전체는 값의 노름의 상한을 노름으로 하는 노름공간이고, 공역이 바나흐 공간이면 바나흐 공간이다. 유계인 연속함수의 공간은 그 닫힌 부분공간이며, 닫힌구간 위의 연속함수의 공간에서는 다항함수가 조밀하다.
requires: [normed-space, cantor-complete-metric-space, banach-space, metric-space, open-ball, topological-space, neighborhood, closed-set, continuous-map, compact-space, closed-interval-is-compact, compact-metric-closed-and-bounded, closure-in-a-metric-space, interior-and-closure, diameter, lipschitz-map, bounded-maps-and-uniform-metric, space-of-continuous-maps, uniform-convergence, extreme-value-theorem-for-compact-spaces, vector-space-over-a-field, span-and-independence-over-a-field, finite-sums-in-a-ring, recursion-theorem, upper-bound-and-supremum, order-properties-of-reals, interval, polynomial-function, power-of-a-real-number, complex-field, modulus-of-complex-number, weierstrass-approximation-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.2.1 Continuity, 고른 노름의 정의와 그 뒤 문단 (p.145), Corollary 11.2.9 와 그 앞 문단 (p.148); 11.2.4 Exercises, Exercise 11.2.3 (p.151); 11.2.1 의 Proposition 11.2.3 (p.145); 11.7.1 Weierstrass approximation, Theorem 11.7.1 (p.179)"
    checked: original
    note: "출처는 함수 f : X → ℂ 의 ∥f∥_X = sup |f(x)| 를 'supremum norm or uniform norm' 이라 부르고, X 가 콤팩트 거리공간일 때 C(X, ℂ) 의 노름이라는 것(연습문제 11.2.3)과 코시 수열의 뜻으로 완비라는 것(Corollary 11.2.9)을 적는다. 이 항목의 (1), (4)의 X 가 콤팩트이고 Y = ℂ 인 경우이며, 완비는 칸토어 완비로 바꾸었다. 반례 '점마다 다가가지만 고른 노름으로는 다가가지 않는 열'과 같은 식 xⁿ 을 출처는 열린구간 (0, 1) 에서 영함수로 고르게 수렴하지 않는 예로 든다(p.148). Theorem 11.7.1 의 바이어슈트라스 근사 정리가 (5)의 (ii)이다."
  - ref: arcozzi-functional-analysis
    loc: "1.1.1 Normed linear spaces, 'uniform norm' (p.2); 1.2.1 Borel measures on the real line, C₀(X) (p.6); 6.1.1 Definition and basic properties, 보기 (5) (p.136)"
    checked: original
    note: "닫힌구간 위의 연속함수 f : [a, b] → ℂ 의 고른 노름을 max |f(x)| = sup |f(x)| 로 정한다. (5)의 (i)이다. p.136 의 보기 (5)는 국소 콤팩트 공간 위의 유계인 연속함수 전체 C_b(Ω) 가 바나흐 대수라고 적는다. (4)의 C_b(Z, 𝕂) 의 경우이다."
  - ref: lebl-basic-analysis
    loc: "6.1.2 Uniform convergence, Example 6.1.8 (p.230); 6.1.3 Convergence in uniform norm, Definition 6.1.9 (p.230), Proposition 6.1.10, Proposition 6.1.13 (p.231–232); 6.1.4 Exercises, Exercise 6.1.1 (p.232); 7.1 Metric spaces, Example 7.1.8 (p.259–260); 7.4.1 Cauchy sequences and completeness, Proposition 7.4.5 (p.280)"
    checked: original
    note: "유계인 실함수의 고른 노름을 정하고, 유계 함수의 열이 그 노름으로 코시인 것과 고르게 수렴하는 것이 같음을 보인다. Exercise 6.1.1 은 고른 노름의 삼각부등식, Proposition 7.4.5 는 C([a, b], ℝ) 이 코시 수열의 뜻으로 완비라는 것이다. (3)과 (5)의 (i)에서 𝕂 = ℝ 인 경우이고, 완비는 칸토어 완비로 바꾸었다. Example 6.1.8 의 x²ⁿ 은 반례 '점마다 다가가지만 고른 노름으로는 다가가지 않는 열'의 tⁿ 과 같은 종류의 예이다."
  - ref: trench-real-analysis
    loc: "8.1 Introduction to Metric Spaces, Example 8.1.7, trench_real_analysis.tex:37364–37386"
    checked: original
    note: "C[a, b] 의 노름을 절댓값의 최댓값으로 정하고 코시 수열의 뜻으로 완비임을 적는다. (5)의 (i)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 칸토어 완비는 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 것이다. 유계 사상, $\operatorname{Bd}(S, Y)$, 고른 거리 $d_\infty$, 상수 사상은 [[bounded-maps-and-uniform-metric|유계 사상의 공간과 고른 거리]]의 것이고, $C_b(Z, Y)$는 [[space-of-continuous-maps|유계인 연속 사상의 공간]]의 것이다. 아래에서 $S$는 집합이고 공집합이어도 된다. $Y$는 $\mathbb{K}$ 위의 노름공간이고 노름이 정하는 거리를 준다.

$f, g : S \to Y$와 $\alpha \in \mathbb{K}$에 대하여 $f + g$와 $\alpha f$는 $s \in S$에서의 값이 각각 $f(s) + g(s)$, $\alpha f(s)$인 함수이다.

1. (노름공간)
   - (i) $f : S \to Y$가 유계인 것은 정확히 모든 $s \in S$에서 $\lVert f(s) \rVert_Y \le M$인 실수 $M$이 있을 때이다.
   - (ii) $\operatorname{Bd}(S, Y)$는 위의 두 연산으로 $\mathbb{K}$ 위의 벡터공간이고, 영벡터는 모든 값이 $0_Y$인 상수 사상이다.
   - (iii) $f \in \operatorname{Bd}(S, Y)$와 영벡터 사이의 고른 거리를 $\lVert f \rVert_\infty$로 쓰면, 이것은 $\operatorname{Bd}(S, Y)$ 위의 노름이고 그것이 정하는 거리는 $d_\infty$이다. $S \ne \emptyset$이면
     $$
     \begin{aligned}
     &\lVert f \rVert_\infty \\
     &\quad = \sup\{\lVert f(s) \rVert_Y : s \in S\}
     \end{aligned}
     $$
     이고, $S = \emptyset$이면 $\operatorname{Bd}(S, Y)$는 원소가 하나인 영공간이다.
   - (iv) $f \in \operatorname{Bd}(S, Y)$이고 $s \in S$이면 $\lVert f(s) \rVert_Y \le \lVert f \rVert_\infty$이다. 거꾸로 실수 $c \ge 0$이 모든 $s \in S$에서 $\lVert f(s) \rVert_Y \le c$를 만족하면 $\lVert f \rVert_\infty \le c$이다.

   이 노름을 **고른 노름**(uniform norm)이라 하고, $\operatorname{Bd}(S, Y)$를 노름공간이라 하면 이 노름을 준 것이다.
2. (칸토어 완비인 공역) $(M, d)$가 칸토어 완비인 거리공간이면 $(\operatorname{Bd}(S, M), d_\infty)$는 칸토어 완비이다.
3. (바나흐 공간) $Y$가 바나흐 공간이면 $\operatorname{Bd}(S, Y)$는 바나흐 공간이다. 특히 $\operatorname{Bd}(S, \mathbb{K})$는 바나흐 공간이다.
4. (연속함수) $Z$가 위상공간이라 하자. $C_b(Z, Y)$는 $\operatorname{Bd}(Z, Y)$의 부분공간이고 닫힌집합이다. $Y$가 바나흐 공간이면 $C_b(Z, Y)$는 고른 노름으로 바나흐 공간이다. $Z$가 콤팩트이면 $C_b(Z, Y)$는 연속함수 $Z \to Y$ 전체의 집합이고, 이때 $C(Z, Y)$로도 쓴다.
5. (닫힌구간) $a < b$인 실수 $a$, $b$에 대하여 $[a, b]$에 보통 거리를 준다.
   - (i) $C([a, b], \mathbb{K})$는 고른 노름으로 바나흐 공간이고, 그 원소 $f$마다 $\lVert f \rVert_\infty = |f(t_0)|$인 $t_0 \in [a, b]$가 있다.
   - (ii) 정수 $k \ge 0$에 대하여 $t \in [a, b]$에서의 값이 $t^k$인 함수를 $p_k \in C([a, b], \mathbb{K})$라 하자. 모든 $f \in C([a, b], \mathbb{K})$와 양의 실수 $\varepsilon$에 대하여
     $$
     \Bigl\lVert f - \sum_{k=0}^{n} \alpha_k p_k \Bigr\rVert_\infty < \varepsilon
     $$
     인 정수 $n \ge 0$과 $\alpha_0, \dots, \alpha_n \in \mathbb{K}$가 있다.
:::

:::english
The convention on scalars $\mathbb{K}$ and normed spaces are as in the entry on normed spaces, Banach spaces as in the entry on Banach spaces, and Cantor completeness as in the entry on Cantor complete metric spaces. Bounded maps, $\operatorname{Bd}(S, Y)$, the uniform metric $d_\infty$ and constant maps are as in the entry on the space of bounded maps and the uniform metric, and $C_b(Z, Y)$ is as in the entry on the space of bounded continuous maps. Below, $S$ is a set, possibly empty. $Y$ is a normed space over $\mathbb{K}$ with the metric given by its norm.

For $f, g : S \to Y$ and $\alpha \in \mathbb{K}$, $f + g$ and $\alpha f$ are the functions whose values at $s \in S$ are $f(s) + g(s)$ and $\alpha f(s)$.

1. (Normed space)
   - (i) $f : S \to Y$ is bounded exactly when there is a real number $M$ with $\lVert f(s) \rVert_Y \le M$ for all $s \in S$.
   - (ii) $\operatorname{Bd}(S, Y)$ is a vector space over $\mathbb{K}$ with these two operations, and its zero vector is the constant map with value $0_Y$.
   - (iii) Write $\lVert f \rVert_\infty$ for the uniform distance between $f \in \operatorname{Bd}(S, Y)$ and the zero vector. This is a norm on $\operatorname{Bd}(S, Y)$, and the metric it gives is $d_\infty$. If $S \ne \emptyset$, then
     $$
     \begin{aligned}
     &\lVert f \rVert_\infty \\
     &\quad = \sup\{\lVert f(s) \rVert_Y : s \in S\},
     \end{aligned}
     $$
     and if $S = \emptyset$, then $\operatorname{Bd}(S, Y)$ is the zero space with one element.
   - (iv) If $f \in \operatorname{Bd}(S, Y)$ and $s \in S$, then $\lVert f(s) \rVert_Y \le \lVert f \rVert_\infty$. Conversely, if a real number $c \ge 0$ satisfies $\lVert f(s) \rVert_Y \le c$ for all $s \in S$, then $\lVert f \rVert_\infty \le c$.

   This norm is called the **uniform norm**, and $\operatorname{Bd}(S, Y)$ as a normed space carries this norm.
2. (Cantor complete codomain) If $(M, d)$ is a Cantor complete metric space, then $(\operatorname{Bd}(S, M), d_\infty)$ is Cantor complete.
3. (Banach space) If $Y$ is a Banach space, then $\operatorname{Bd}(S, Y)$ is a Banach space. In particular, $\operatorname{Bd}(S, \mathbb{K})$ is a Banach space.
4. (Continuous functions) Let $Z$ be a topological space. Then $C_b(Z, Y)$ is a subspace and a closed set of $\operatorname{Bd}(Z, Y)$. If $Y$ is a Banach space, then $C_b(Z, Y)$ is a Banach space with the uniform norm. If $Z$ is compact, then $C_b(Z, Y)$ is the set of all continuous functions $Z \to Y$, and it is then also written $C(Z, Y)$.
5. (Closed intervals) For real numbers $a < b$, give $[a, b]$ the standard metric.
   - (i) $C([a, b], \mathbb{K})$ is a Banach space with the uniform norm, and for each of its elements $f$ there is $t_0 \in [a, b]$ with $\lVert f \rVert_\infty = |f(t_0)|$.
   - (ii) For an integer $k \ge 0$ let $p_k \in C([a, b], \mathbb{K})$ be the function with value $t^k$ at $t \in [a, b]$. For every $f \in C([a, b], \mathbb{K})$ and every positive real number $\varepsilon$ there are an integer $n \ge 0$ and $\alpha_0, \dots, \alpha_n \in \mathbb{K}$ with
     $$
     \Bigl\lVert f - \sum_{k=0}^{n} \alpha_k p_k \Bigr\rVert_\infty < \varepsilon.
     $$
:::

## 직관

함수 하나를 벡터 하나로 보고, 그 크기를 "값이 가장 커지는 곳에서의 크기"로 잽니다. 이렇게 재면 두 함수의 거리가 $\varepsilon$ 이하라는 것은 모든 점에서 한꺼번에 값의 차가 $\varepsilon$ 이하라는 뜻입니다. 그래프로 보면 한 함수의 둘레에 두께가 일정한 띠를 두르고 다른 함수가 그 띠 안에 들어 있는지 보는 것입니다.

(2)의 증명은 함수의 모임을 점마다 잘라 보는 것입니다. 함수들의 집합 $A_n$이 작아지면, 점 $s$를 하나 정했을 때 그 함수들이 $s$에서 갖는 값의 집합도 작아집니다. $M$에 구멍이 없으므로 값의 집합들은 한 점으로 좁혀지고, 그 점을 $f(s)$라고 정하면 함수 $f$가 생깁니다. 값이 하나로 정해지기 때문에 $s$가 아무리 많아도 고르는 일이 없습니다. 남는 것은 이렇게 점마다 만든 $f$가 모든 점에서 한꺼번에 $A_n$의 함수들과 가깝다는 것인데, 값의 집합의 지름이 어느 $s$에서나 $A_n$의 지름을 넘지 않으므로 따라 나옵니다.

연속함수만 모아도 구멍이 생기지 않는 까닭은 띠의 두께가 일정하기 때문입니다. 연속함수들이 고르게 다가간 끝은 연속입니다. 점마다 따로 다가가는 것만으로는 그렇지 않을 수 있습니다.

## 증명

:::idea
(2)에서 $s$마다 값의 집합 $\{g(s) : g \in A_n\}$의 감소열을 만들고, 그것이 좁혀 가는 한 점을 $f(s)$로 정한다. 지름의 어림이 $s$와 상관없으므로 $f$가 모든 $A_n$에 든다.
:::

:::hint
$g, h \in A_n$이면 모든 $s$에서 $d(g(s), h(s)) \le \operatorname{diam} A_n$이다. 이것으로 $s$에서의 값의 집합의 지름을 어림하라.
:::

:::hint
$f$가 유계라는 것은 $A_1$의 원소 하나와 견주면 된다. $f \in A_n$은 $A_n$이 닫힌집합이라는 것으로 보인다.
:::

:::proof
"고른 거리 (n)"은 [[bounded-maps-and-uniform-metric|유계 사상의 공간과 고른 거리]]의 번호이다.

**(1).** (i) $f$가 유계인 것은 상 $f(S)$가 $Y$에서 유계인 것이므로 [[normed-space|노름공간]]의 (2)의 (iv)이다.

(ii) $\lVert f(s) \rVert_Y \le M$이고 $\lVert g(s) \rVert_Y \le M'$이면 $\lVert f(s) + g(s) \rVert_Y \le M + M'$이고 $\lVert \alpha f(s) \rVert_Y \le |\alpha| M$이므로, (i)에 의해 $f + g$와 $\alpha f$는 유계이다. 벡터공간의 조건은 $s$마다 $Y$의 조건이다.

(iii) 영벡터를 $o$라 하면 $s \in S$에서 $\lVert f(s) - o(s) \rVert_Y = \lVert f(s) \rVert_Y$이므로 $\lVert f \rVert_\infty = d_\infty(f, o)$의 식은 고른 거리의 정의이다. $S = \emptyset$이면 고른 거리 (10)의 (i)에 의해 원소가 하나이다. $f(s) - g(s) = (f - g)(s) - o(s)$이므로 고른 거리의 정의에 의해 $d_\infty(f, g) = d_\infty(f - g, o) = \lVert f - g \rVert_\infty$이다. 노름의 조건을 확인한다. $d_\infty$가 거리이므로 $0 \le \lVert f \rVert_\infty$이고, $\lVert f \rVert_\infty = 0$인 것은 정확히 $f = o$일 때이다. 고른 거리 (2)는 (iv)와 같은 말이다. 이것으로 $\lVert f(s) + g(s) \rVert_Y \le \lVert f \rVert_\infty + \lVert g \rVert_\infty$에서 삼각부등식이 나오고, $\lVert \alpha f(s) \rVert_Y \le |\alpha|\, \lVert f \rVert_\infty$에서 $\lVert \alpha f \rVert_\infty \le |\alpha|\, \lVert f \rVert_\infty$가 나온다. $\alpha \ne 0$이면 같은 부등식을 $\alpha^{-1}$과 $\alpha f$에 써서 $\lVert f \rVert_\infty \le |\alpha|^{-1} \lVert \alpha f \rVert_\infty$를 얻으므로 등호가 성립하고, $\alpha = 0$이면 두 쪽이 $0$이다.

(iv) 고른 거리 (2)의 (i), (ii)를 $g = o$로 쓴 것이다.

**(2).** $S = \emptyset$이면 $\operatorname{Bd}(S, M)$은 한 점으로 된 거리공간이고, [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (10)에 의해 칸토어 완비이다. $S \ne \emptyset$이라 하자. $(A_n)$을 $\operatorname{Bd}(S, M)$의 공집합이 아니고 유계인 닫힌집합의 감소열이라 하고, $\delta_n = \operatorname{diam} A_n$이 $0$으로 수렴한다고 하자.

*점마다 극한을 정한다.* $s \in S$에 대하여 $B_n^s = \{g(s) : g \in A_n\}$으로 둔다. $(B_n^s)$는 $M$의 공집합이 아닌 부분집합들의 감소열이다. $g, h \in A_n$이면 고른 거리 (2)의 (i)에 의해 $d(g(s), h(s)) \le d_\infty(g, h) \le \delta_n$이므로, [[diameter|지름]]의 (1)과 (2)의 (iii)에 의해 $B_n^s$는 유계이고 $\operatorname{diam} B_n^s \le \delta_n$이다. 칸토어 완비인 거리공간의 (1)에 의해 모든 $\overline{B_n^s}$에 드는 점이 하나 있고 하나뿐이다. 그 점을 $f(s)$라 하면 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $f : S \to M$이 정해지고, 같은 (1)의 (ii)에 의해 모든 자연수 $n$, 모든 $g \in A_n$, 모든 $s \in S$에서
$$
d(g(s), f(s)) \le \delta_n
$$
이다.

*$f$는 유계이다.* $g \in A_1$을 잡고 $g(S) \subseteq B(y, r)$라 하자. 모든 $s$에서 $d(y, f(s)) \le d(y, g(s)) + d(g(s), f(s)) < r + \delta_1$이므로 $f(S)$는 유계이다. 따라서 $f \in \operatorname{Bd}(S, M)$이고, 위 부등식과 고른 거리 (2)의 (ii)에 의해 $g \in A_n$이면 $d_\infty(g, f) \le \delta_n$이다.

*$f$는 모든 $A_n$에 든다.* $n$을 고정하고 양의 실수 $\varepsilon$을 잡자. $m \ge n$이고 $\delta_m < \varepsilon$인 $m$이 있다. $A_m$의 원소 $g$는 $A_n$의 원소이고 $d_\infty(g, f) < \varepsilon$이다. [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $f \in \overline{A_n} = A_n$이다.

**(3).** (1)의 (iii)에 의해 노름이 정하는 거리가 $d_\infty$이므로 (2)를 $M = Y$로 쓴다. $\mathbb{K}$는 바나흐 공간의 (4)에 의해 바나흐 공간이다.

**(4).** 영벡터는 상수 사상이므로 연속이다. $f, g \in C_b(Z, Y)$이고 $\alpha \in \mathbb{K}$, $c \in Z$라 하고 양의 실수 $\varepsilon$을 잡자. $\eta = \varepsilon (|\alpha| + 1)^{-1}$로 두면 $f$와 $g$의 연속에 의해 $c$를 원소로 갖는 열린집합 $U$가 있어 모든 $z \in U$에서 $\lVert f(z) - f(c) \rVert_Y < \eta$이고 $\lVert g(z) - g(c) \rVert_Y < \eta$이다(두 열린집합의 교집합을 쓴다). 노름공간의 (3)의 (i)에 의해 $z \in U$에서
$$
\begin{aligned}
&\lVert (\alpha f + g)(z) - (\alpha f + g)(c) \rVert_Y \\
&\quad \le |\alpha|\, \lVert f(z) - f(c) \rVert_Y \\
&\qquad + \lVert g(z) - g(c) \rVert_Y \\
&\quad < |\alpha|\, \eta + \eta = \varepsilon
\end{aligned}
$$
이다. 따라서 $\alpha f + g$는 연속이고 $C_b(Z, Y)$는 부분공간이다. 닫힌집합이라는 것은 [[space-of-continuous-maps|유계인 연속 사상의 공간]]의 (1)이고, $Y$가 바나흐 공간이면 (3)과 바나흐 공간의 (3)의 (i)에 의해 $C_b(Z, Y)$는 바나흐 공간이다. 콤팩트인 경우는 유계인 연속 사상의 공간의 (3)이다.

**(5).** $[a, b]$는 [[closed-interval-is-compact|닫힌구간의 콤팩트성]]에 의해 콤팩트이므로 (4)에 의해 $C([a, b], \mathbb{K})$는 바나흐 공간이다. $t$를 $|f(t)|$로 보내는 함수는 연속함수와 $1$-립시츠 사상의 합성이므로 연속이고, [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)에 의해 어떤 $t_0$에서 최댓값을 갖는다. 그 값이 $\lVert f \rVert_\infty$이다.

(ii) $\mathbb{K} = \mathbb{R}$이면 [[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)을 $\varepsilon / 2$에 써서 $[a, b]$의 모든 $t$에서 $|f(t) - p(t)| < \varepsilon / 2$인 [[polynomial-function|다항함수]] $p$를 얻는다. $p$의 계수를 $\alpha_0, \dots, \alpha_n$이라 하면 $p$를 $[a, b]$로 제한한 함수는 $\sum_{k=0}^{n} \alpha_k p_k$이고, (1)의 (iv)에 의해 $\lVert f - \sum_{k=0}^{n} \alpha_k p_k \rVert_\infty \le \varepsilon / 2 < \varepsilon$이다. $\mathbb{K} = \mathbb{C}$이면 같은 정리의 (2)를 써서 모든 $t$에서 $|f(t) - (q_1(t) + q_2(t)\, i)| < \varepsilon / 2$인 다항함수 $q_1$, $q_2$를 얻는다. 다항함수의 (2)에 의해 두 다항함수를 같은 $n$으로 나타낼 수 있다. 그 계수를 각각 $a_k$, $b_k$라 하고 $\alpha_k = a_k + b_k i$로 두면 같은 방식으로 나온다.
:::

## 예시와 반례

:::example[1차함수와 2차함수의 고른 거리]
$C([0, 1], \mathbb{R})$에서 $f(t) = t$, $g(t) = t^2$이라 합시다. $f(t) - g(t) = t(1 - t) = 1/4 - (t - 1/2)^2$이므로 $\lVert f - g \rVert_\infty = 1/4$이고, 이 값은 $t = 1/2$에서 나옵니다. $\lVert f \rVert_\infty = \lVert g \rVert_\infty = 1$이므로 두 벡터의 크기가 같아도 거리는 $0$이 아닙니다.
:::

:::counterexample[닫힌집합이 아닌 다항함수의 공간]
$C([0, 1], \mathbb{K})$의 원소 가운데 $\sum_{k=0}^{n} \alpha_k p_k$ 꼴인 것 전체를 $W$라 하면 $W$는 부분공간이고 (5)의 (ii)에 의해 조밀합니다. $h(t) = |t - 1/2|$는 연속이지만 $W$에 들지 않습니다. $W$의 원소는 $(0, 1)$의 모든 점에서 미분가능한데 $h$는 $1/2$에서 미분가능하지 않기 때문입니다. 따라서 $W$는 닫힌집합이 아니고, [[banach-space|바나흐 공간]]의 (3)의 (ii)에 의해 고른 노름으로 바나흐 공간이 아닙니다.
:::

:::counterexample[점마다 다가가지만 고른 노름으로는 다가가지 않는 열]
$C([0, 1], \mathbb{R})$에서 $f_n(t) = t^n$으로 둡시다. $0 \le t < 1$이면 $f_n(t)$는 $0$으로 수렴하고 $f_n(1) = 1$입니다. $(f_n)$이 고른 노름으로 어떤 $f$에 수렴한다면 (1)의 (iv)에 의해 점마다도 $f$로 수렴해야 하므로 $f$는 $[0, 1)$에서 $0$, $1$에서 $1$입니다. 이 함수는 연속이 아니므로 그런 $f \in C([0, 1], \mathbb{R})$는 없습니다.
:::

## 확인 질문

:::check[$S$가 원소를 두 개 갖는 집합 $\{p, q\}$이면 $\operatorname{Bd}(S, \mathbb{K})$의 고른 노름은 어떤 식인가?]
원소가 두 개뿐이므로 모든 함수가 유계이고 $\lVert f \rVert_\infty = \max\{|f(p)|, |f(q)|\}$입니다. $f$를 순서쌍 $(f(p), f(q))$로 보내면 [[normed-space|노름공간]]의 (7)에서 정한 $\mathbb{K} \times \mathbb{K}$의 노름과 같은 값입니다.
:::

:::check[$\{f \in C([0, 1], \mathbb{K}) : f(0) = f(1)\}$은 고른 노름으로 바나흐 공간인가?]
그렇습니다. 합과 스칼라배에 닫혀 있고 영함수를 원소로 가지므로 부분공간입니다. 폐포의 원소 $f$를 하나 잡고 $\lVert f - g \rVert_\infty < \varepsilon$인 이 집합의 원소 $g$를 쓰면 $|f(0) - f(1)| \le |f(0) - g(0)| + |g(1) - f(1)| < 2\varepsilon$입니다. $\varepsilon$이 임의이므로 $f(0) = f(1)$이고, 이 집합은 닫힌집합입니다. 바나흐 공간의 (3)의 (i)을 쓰면 됩니다.
:::
