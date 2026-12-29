---
title: 열린집합 위의 변수 바꾸기
title_en: Change of Variables on Open Sets
aliases: [열린집합 위의 치환적분, 절대적분가능한 함수의 변수 바꾸기, 이어 붙이는 순서 바꾸기, change of variables for absolutely integrable functions, substitution on open sets, change of variables for improper multiple integrals]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "열린집합 사이의 연속미분가능한 전단사이고 전미분이 어디서나 가역이면, 한쪽에서 상자마다 적분가능한 함수는 다른 쪽에서도 그렇고, 적분은 야코비 행렬식의 절댓값을 곱해 옮긴다. 함수가 연속일 필요도, 열린집합이 유계일 필요도 없고, 0 이상인 함수에서는 값이 무한대여도 성립한다. 아핀 사상, 좌표 묶음의 순서 바꾸기, 한 변수의 치환, 부피가 없는 부분을 빼고 쓰는 꼴을 함께 적는다."
requires: [continuously-differentiable-map, total-derivative, invertible-linear-maps, k-times-differentiable-inverse-function-theorem, integral-on-an-open-set, integral-over-a-jordan-measurable-set, iterated-integrals-on-open-sets, continuously-differentiable, change-of-variables-theorem, riemann-integral-on-a-box, properties-of-integral-over-jordan-sets, image-of-jordan-measurable-set, rules-for-k-times-continuously-differentiable-maps, euclidean-metric-on-rn, compact-space, oscillation-in-rn, riemann-lebesgue-criterion-in-rn, image-of-content-zero-under-c1-map, null-sets-and-content-zero, null-set-in-rn, volume-under-linear-map, closed-box-in-rn, intermediate-value-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.7절 Change of variables, Proposition 10.7.1, Theorem 10.7.2 와 그 증명 (p.134–137); 10.7.1 소절 Exercises, Exercise 10.7.2 (p.137), Exercise 10.7.5, 10.7.6 (p.138); 8.5절의 Exercise 8.5.8 (p.59)"
    checked: original
    note: "출처 Theorem 10.7.2 는 콤팩트 조르당 가측 집합 S 위에서 g 가 단사이고 연속미분가능하며 야코비 행렬식이 0 이 아닐 때, g(S) 위의 리만 적분가능한 f 에 대한 식이다. 출처의 J_g 는 행렬식 자체이고 식에 |J_g| 를 쓰지만, 이 항목의 J_g 는 처음부터 절댓값이다. Exercise 10.7.6(p.138)은 이것을 유계이고 조르당 가측인 열린집합으로 넓히는 문제이고, 힌트는 'Write 𝑆 as an increasing union of compact Jordan measurable sets, then apply the theorem of the section to those. Then prove that you can take the limit.'이다. 이 항목은 열린집합이 유계나 조르당 가측이라고 가정하지 않고, 함수가 상자마다 적분가능하다고만 가정한다. 콤팩트 집합의 적분의 상한으로 적분을 정했으므로 극한을 잡는 단계는 (3)에서 두 상한을 견주는 것으로 바뀐다. 이 사이트의 앞 항목 '변수 바꾸기 정리'는 연속함수에 대한 것이어서, 불연속인 함수로 넓히는 (1), (2)의 증명은 리만–르베그 판정과 부피의 식으로 이 사이트가 한 것이다. Exercise 10.7.2(p.137)는 콤팩트 조르당 가측 집합을 내부가 서로소인 유한 개의 닫힌 직사각형으로 덮는 문제로, 출처의 정리의 증명이 첫 단계(p.135)에서 쓴다. Exercise 10.7.5(p.138)는 받침이 콤팩트인 리만 적분가능한 함수에 대한 ℝⁿ 위의 식이다. Proposition 10.7.1(p.134)은 일차사상이 부피를 행렬식의 절댓값만큼 바꾼다는 것이고, (5)의 J_g 가 그 값이다. 예시 '극좌표와 평면 전체의 적분'의 사상 (r cos θ, r sin θ)는 Exercise 8.5.8(p.59)에 나오며, 그 연습문제는 연속미분가능하고 r 이 0 이 아니면 미분이 가역이라는 것과 원점을 뺀 평면으로의 전단사를 묻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. $V$는 $\mathbb{R}^n$의 열린집합이고, $g : V \to \mathbb{R}^n$은 [[continuously-differentiable-map|연속미분가능]]하고 단사이며, $V$의 모든 점 $x$에서 [[total-derivative|전미분]] $Dg(x)$가 [[invertible-linear-maps|가역]]이라 하자. $U = g(V)$로 두고,
$$
J_g(x) = |\det [Dg(x)]|
$$
로 쓴다. [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (4)에 의해 $U$는 $\mathbb{R}^n$의 열린집합이고, 역함수 $h : U \to V$를 $\mathbb{R}^n$으로의 사상으로 본 것도 연속미분가능하고 단사이며 전미분이 모든 점에서 가역이고, $J_h(y)\,J_g(h(y)) = 1$이다. $J_g$는 연속이고 모든 값이 양수이다. $\mathcal{K}(U)$, 상자마다 적분가능, 절대적분가능, $\int_U f$, 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, $\int_K f$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 함수 $f : U \to \mathbb{R}$에 대하여 $x$에서의 값이 $f(g(x))\,J_g(x)$인 함수 $V \to \mathbb{R}$를 $(f \circ g)J_g$로 쓴다.

1. (적분가능성이 옮겨진다) $f : U \to \mathbb{R}$에 대하여 다음 셋은 서로 같다. (가) $f$는 $U$에서 상자마다 적분가능하다. (나) $f \circ g$는 $V$에서 상자마다 적분가능하다. (다) $(f \circ g)J_g$는 $V$에서 상자마다 적분가능하다.
2. (콤팩트 집합 위의 식) $K \subseteq V$에 대하여 $K \in \mathcal{K}(V)$인 것은 정확히 $g(K) \in \mathcal{K}(U)$일 때이다. $f : U \to \mathbb{R}$가 상자마다 적분가능하고 $K \in \mathcal{K}(V)$이면
   $$
   \int_{g(K)} f = \int_K f(g(x))\,J_g(x)\,dx
   $$
   이다. $f$는 연속이 아니어도 된다.
3. (열린집합 위의 식) $f : U \to \mathbb{R}$가 상자마다 적분가능하다고 하자. $0 \le f$이면 $[0, \infty]$에서
   $$
   \int_U f = \int_V f(g(x))\,J_g(x)\,dx
   $$
   이다. $f$가 $U$에서 절대적분가능한 것은 정확히 $(f \circ g)J_g$가 $V$에서 절대적분가능할 때이고, 그때도 같은 식이 성립한다.
4. (거꾸로 옮기기) $w : V \to \mathbb{R}$가 상자마다 적분가능하면, $y$에서의 값이 $w(h(y))\,J_h(y)$인 함수는 $U$에서 상자마다 적분가능하다. $0 \le w$이거나 $w$가 절대적분가능하면
   $$
   \int_V w = \int_U w(h(y))\,J_h(y)\,dy
   $$
   이다.
5. (아핀 사상) $A \in L(\mathbb{R}^n, \mathbb{R}^n)$이 가역이고 $b \in \mathbb{R}^n$이면, 모든 열린집합 $V$에서 $g(x) = Ax + b$는 위의 가정을 만족하고 $J_g$는 상수 $|\det [A]|$이다. 특히 $0 \ne c \in \mathbb{R}$이고 $g(x) = cx + b$이면 $J_g = |c|^n$이고, $c = 1$인 평행이동에서는 $J_g = 1$이다.
6. (좌표 묶음의 순서) $k$, $l$이 자연수이고 $V' \subseteq \mathbb{R}^k$, $W' \subseteq \mathbb{R}^l$이 열린집합이며 $f : V' \frown W' \to \mathbb{R}$라 하자. $y \frown x$에서의 값이 $f(x \frown y)$인 함수를 $f^{\sigma} : W' \frown V' \to \mathbb{R}$로 쓴다($\frown$은 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 것).
   - (i) $f$가 상자마다 적분가능한 것은 정확히 $f^{\sigma}$가 그럴 때이다. 절대적분가능도 같다. $f$가 상자마다 적분가능하고 $0 \le f$이거나 $f$가 절대적분가능하면 $\int_{V' \frown W'} f = \int_{W' \frown V'} f^{\sigma}$이다.
   - (ii) $f$와 $f^{\sigma}$가 모두 그 항목의 단면 조건을 만족하고, $0 \le f$이거나 $f$가 절대적분가능하면
     $$
     \begin{aligned}
     &\int_{V'} \int_{W'} f(x \frown y)\,dy\,dx \\
     &= \int_{W'} \int_{V'} f(x \frown y)\,dx\,dy
     \end{aligned}
     $$
     이다.
7. ($n = 1$) $J$가 $\mathbb{R}$의 유계이거나 유계가 아닌 열린구간이고, $u : J \to \mathbb{R}$가 [[continuously-differentiable|연속미분가능]]하며 $J$의 모든 $t$에서 $u'(t) \ne 0$이라 하자. 그러면 $u$는 순단조이고 $I = u(J)$는 열린구간이다. $f : I \to \mathbb{R}$가 $I$에서 상자마다 적분가능한 것은 정확히 $t$에서의 값이 $f(u(t))\,|u'(t)|$인 함수가 $J$에서 그럴 때이고, $0 \le f$이거나 $f$가 절대적분가능하면
   $$
   \int_I f = \int_J f(u(t))\,|u'(t)|\,dt
   $$
   이다.
8. (뺄 수 있는 집합)
   - (i) $N$이 $V$에서 뺄 수 있는 집합이면 $g(N)$은 $U$에서 뺄 수 있는 집합이다.
   - (ii) $U_0$이 $\mathbb{R}^n$의 열린집합이고, $M$이 $U_0$에서 뺄 수 있는 집합이며, $U = g(V) = U_0 - M$이라 하자. $f : U_0 \to \mathbb{R}$가 $U_0$에서 상자마다 적분가능하고 $0 \le f$이거나 $f$가 절대적분가능하면 $\int_{U_0} f = \int_V f(g(x))\,J_g(x)\,dx$이다.
:::

:::english
Let $n$ be a natural number, $V$ an open subset of $\mathbb{R}^n$, and $g : V \to \mathbb{R}^n$ continuously differentiable and injective with $Dg(x)$ invertible at every $x \in V$. Put $U = g(V)$ and
$$
J_g(x) = |\det [Dg(x)]|.
$$
By the inverse function theorem $U$ is open, and the inverse $h : U \to V$, viewed as a map into $\mathbb{R}^n$, is again continuously differentiable and injective with invertible total derivative everywhere, and $J_h(y)\,J_g(h(y)) = 1$. The function $J_g$ is continuous and positive. The family $\mathcal{K}(U)$, integrability on every box, absolute integrability, $\int_U f$ and negligible relatively closed subsets are as in the entry on integrals over open sets. For $f : U \to \mathbb{R}$ write $(f \circ g)J_g$ for the function $V \to \mathbb{R}$ with value $f(g(x))\,J_g(x)$ at $x$.

1. (Integrability is transported) For $f : U \to \mathbb{R}$ the following are equivalent: (a) $f$ is integrable on every box of $U$; (b) $f \circ g$ is integrable on every box of $V$; (c) $(f \circ g)J_g$ is integrable on every box of $V$.
2. (Compact sets) For $K \subseteq V$, $K \in \mathcal{K}(V)$ exactly when $g(K) \in \mathcal{K}(U)$. If $f : U \to \mathbb{R}$ is integrable on every box and $K \in \mathcal{K}(V)$, then
   $$
   \int_{g(K)} f = \int_K f(g(x))\,J_g(x)\,dx.
   $$
   Continuity of $f$ is not required.
3. (Open sets) Let $f : U \to \mathbb{R}$ be integrable on every box. If $0 \le f$, then in $[0, \infty]$
   $$
   \int_U f = \int_V f(g(x))\,J_g(x)\,dx.
   $$
   The function $f$ is absolutely integrable on $U$ exactly when $(f \circ g)J_g$ is absolutely integrable on $V$, and then the same formula holds.
4. (The other direction) If $w : V \to \mathbb{R}$ is integrable on every box, then the function with value $w(h(y))\,J_h(y)$ at $y$ is integrable on every box of $U$. If $0 \le w$ or $w$ is absolutely integrable, then
   $$
   \int_V w = \int_U w(h(y))\,J_h(y)\,dy.
   $$
5. (Affine maps) If $A \in L(\mathbb{R}^n, \mathbb{R}^n)$ is invertible and $b \in \mathbb{R}^n$, then $g(x) = Ax + b$ satisfies the hypotheses on every open set $V$, and $J_g$ is the constant $|\det [A]|$. In particular $J_g = |c|^n$ for $g(x) = cx + b$ with $0 \ne c \in \mathbb{R}$, and $J_g = 1$ for translations, where $c = 1$.
6. (Order of the blocks of coordinates) Let $k$, $l$ be natural numbers, $V' \subseteq \mathbb{R}^k$ and $W' \subseteq \mathbb{R}^l$ open, and $f : V' \frown W' \to \mathbb{R}$. Let $f^{\sigma} : W' \frown V' \to \mathbb{R}$ have value $f(x \frown y)$ at $y \frown x$.
   - (i) $f$ is integrable on every box exactly when $f^{\sigma}$ is, and likewise for absolute integrability. If $f$ is integrable on every box and $0 \le f$, or if $f$ is absolutely integrable, then $\int_{V' \frown W'} f = \int_{W' \frown V'} f^{\sigma}$.
   - (ii) If both $f$ and $f^{\sigma}$ satisfy the section condition of the entry on iterated integrals, and $0 \le f$ or $f$ is absolutely integrable, then
     $$
     \begin{aligned}
     &\int_{V'} \int_{W'} f(x \frown y)\,dy\,dx \\
     &= \int_{W'} \int_{V'} f(x \frown y)\,dx\,dy.
     \end{aligned}
     $$
7. (The case $n = 1$) Let $J$ be a bounded or unbounded open interval in $\mathbb{R}$ and $u : J \to \mathbb{R}$ continuously differentiable with $u'(t) \ne 0$ for every $t \in J$. Then $u$ is strictly monotone and $I = u(J)$ is an open interval. A function $f : I \to \mathbb{R}$ is integrable on every box of $I$ exactly when the function with value $f(u(t))\,|u'(t)|$ at $t$ is so on $J$, and if $0 \le f$ or $f$ is absolutely integrable, then
   $$
   \int_I f = \int_J f(u(t))\,|u'(t)|\,dt.
   $$
8. (Negligible sets)
   - (i) If $N$ is a negligible relatively closed subset of $V$, then $g(N)$ is one of $U$.
   - (ii) Let $U_0$ be open in $\mathbb{R}^n$, let $M$ be a negligible relatively closed subset of $U_0$, and let $U = g(V) = U_0 - M$. If $f : U_0 \to \mathbb{R}$ is integrable on every box of $U_0$, and $0 \le f$ or $f$ is absolutely integrable, then $\int_{U_0} f = \int_V f(g(x))\,J_g(x)\,dx$.
:::

## 직관

모눈을 그린 고무판을 늘여 땅 위에 덮어 놓았다고 합시다. 땅의 자리마다 고인 물의 깊이를 알 때, 전체 물의 양을 고무판의 칸으로 세려면 칸마다 깊이에 칸의 넓이를 곱하고, 다시 그 칸이 땅 위에서 몇 배로 늘었는지를 곱해야 합니다. 그 배율이 $J_g(x)$입니다. 자리마다 배율이 달라도 작은 칸으로 나누어 곱하고 더하면 됩니다.

콤팩트 집합 위에서 연속함수를 옮기는 식은 [[change-of-variables-theorem|변수 바꾸기 정리]]에 있습니다. 여기서는 두 방향으로 넓힙니다. 하나는 연속이 아닌 함수입니다. 어떤 구간에서만 $1$인 함수처럼 끊어진 함수를 옮길 일이 많기 때문입니다. 다른 하나는 유계가 아닌 열린집합입니다.

두 번째는 거의 거저 얻습니다. 열린집합 위의 적분은 콤팩트 조르당 가측 집합 위의 적분들의 상한이고, $g$는 $V$ 안의 그런 집합과 $U$ 안의 그런 집합을 하나씩 짝짓습니다. 짝끼리 적분이 같으므로 상한도 같습니다. $g$가 경계 가까이에서 얼마나 심하게 늘이는지는 문제가 되지 않습니다.

## 증명

:::idea
끊어진 함수에서도 불연속점의 집합이 $h$로 옮겨져 영집합으로 남는다는 것을 먼저 봅니다. 불연속점의 집합을 부피가 $0$인 콤팩트 집합의 열로 나누면, 연속미분가능한 사상이 부피가 $0$인 콤팩트 집합을 그런 집합으로 보낸다는 것을 쓸 수 있습니다. 적분의 식은 $g(K)$를 작은 상자로 잘라 얻습니다. 조각마다 $f$를 상수로 어림하면 남는 것은 조각의 부피이고, 부피의 식은 이미 있습니다.
:::

:::hint
$L = g(K)$를 분할의 작은 상자 $R_\alpha$로 잘라 $L_\alpha = R_\alpha \cap L$이라 하세요. $\operatorname{vol}(L_\alpha) = \int_{h(L_\alpha)} J_g$이고, $h(L_\alpha)$에서 $m_\alpha J_g \le (f \circ g)J_g \le M_\alpha J_g$입니다.
:::

:::proof
"적분 ($n$)", "집합적분 ($n$)", "성질 ($n$)", "상 ($n$)", "정리 ($n$)", "열린 적분 ($n$)"은 차례로 [[riemann-integral-on-a-box]], [[integral-over-a-jordan-measurable-set]], [[properties-of-integral-over-jordan-sets]], [[image-of-jordan-measurable-set]], [[change-of-variables-theorem]], [[integral-on-an-open-set]]의 번호이다.

**(진술 첫머리의 사실)** $Dh(y) = \bigl(Dg(h(y))\bigr)^{-1}$이므로 $Dh(y)$는 가역이고, 역함수 정리 (4)의 행렬식의 등식에서 $J_h(y)J_g(h(y)) = 1$이다. [[rules-for-k-times-continuously-differentiable-maps]]의 (9)를 $k = 0$으로 쓰면 $J_g$는 연속함수의 절댓값이어서 연속이고, 위의 등식에서 $J_g(h(y)) \ne 0$이므로 모든 값이 양수이다. $V$와 $g$에 대해 보인 것은 $U$와 $h$에도 쓸 수 있다.

**1의 증명.** (가)이면 (나): $Q \subseteq V$를 비퇴화 닫힌 상자라 하자. $g(Q)$는 $U$에 포함되는 콤팩트 집합이다(상 (1)). $f$는 $g(Q)$에서 유계이므로(열린 적분 (2)의 (i)) $f \circ g$는 $Q$에서 유계이다. $U$의 점 $q$에서 $B(q, r) \subseteq U$인 $r > 0$을 잡으면, 모든 $j$에서 $|y_j - q_j| \le r/(2n)$인 $y$ 전체의 집합은 $q$를 내부에 품고 $U$에 포함되는 비퇴화 닫힌 상자이다([[euclidean-metric-on-rn]]의 (3)). 그래서 그런 상자 전체의 내부가 $g(Q)$를 덮고, [[compact-space]]의 (3)에 의해 유한 개 $B_1, \dots, B_p$의 내부가 $g(Q)$를 덮는다. $x \in Q$이고 $f \circ g$를 $Q$로 제한한 함수가 $x$에서 불연속이라 하자. $g(x) \in \operatorname{Int} B_i$인 $i$가 있다. $f|_{B_i}$가 $g(x)$에서 연속이면 $g(x)$가 $B_i$의 내부의 점이므로 $f$가 $g(x)$에서 연속이고, $g$가 연속이므로 $f \circ g$는 $x$에서 연속이 되어 어긋난다. 그래서 $f|_{B_i}$는 $g(x)$에서 불연속이고, [[oscillation-in-rn]]의 (2)에 의해 $g(x)$는
$$
S^{(i)}_r = \Bigl\{y \in B_i : \frac{1}{r} \le o(f|_{B_i}, y)\Bigr\}
$$
인 자연수 $r$이 있는 집합 $S^{(i)}_r$에 든다. 곧 $x \in h(S^{(i)}_r)$이다.

$f|_{B_i}$는 리만 적분가능하므로 [[riemann-lebesgue-criterion-in-rn]]의 (1), (3)에 의해 $S^{(i)}_r$의 부피는 $0$이고, [[oscillation-in-rn]]의 (3)의 (ii)에 의해 콤팩트이다. $S^{(i)}_r \subseteq U$이므로 [[image-of-content-zero-under-c1-map]]의 (1)을 $h$에 쓰면 $h(S^{(i)}_r)$의 부피는 $0$이고, 유한 개의 합집합 $T_r = \bigcup_{i=1}^{p} h(S^{(i)}_r)$의 부피도 $0$이다. [[null-sets-and-content-zero]]의 (1)이 $T_r$마다 $T_r$만으로 정해지는 상자 덮개열을 주므로 [[null-set-in-rn]]의 (4)에 의해 $\bigcup_{r=1}^{\infty} T_r$은 영집합이고, 그 부분집합인 $f \circ g|_Q$의 불연속점의 집합도 영집합이다. [[riemann-lebesgue-criterion-in-rn]]의 (1)에 의해 $f \circ g$는 $Q$에서 리만 적분가능하다.

(나)이면 (가): 방금 보인 것을 $h$와 함수 $f \circ g$에 쓰면 $(f \circ g) \circ h = f$는 $U$에서 상자마다 적분가능하다. (나)와 (다): $J_g$와 $1/J_g$는 연속이므로 상자마다 적분가능하고, 상자마다 적분가능한 두 함수의 곱도 그렇다(열린 적분 (2)의 (ii), (iv)).

**2의 증명.** $K \in \mathcal{K}(V)$이면 상 (1), (4)에 의해 $g(K) \in \mathcal{K}(U)$이다. 거꾸로는 $h$에 같은 것을 쓰면 된다.

$L = g(K)$라 하고 $f$를 $L$ 밖에서 $0$으로 늘인 함수를 $\tilde{f}$, $L$을 포함하는 비퇴화 닫힌 상자를 $R$라 하자. 집합적분 (1)에 의해 $\tilde{f}$는 $R$에서 리만 적분가능하다. $\varepsilon > 0$이라 하고, $\tilde{f}$의 상합과 하합의 차가 $\varepsilon$보다 작은 $R$의 분할 $\mathbf{P}$를 잡아(적분 (9)) 작은 상자 $R_\alpha$에서 $\tilde{f}$의 하한과 상한을 $m_\alpha$, $M_\alpha$라 하자. $L_\alpha = R_\alpha \cap L$은 콤팩트이고 조르당 가측이므로 $K_\alpha = h(L_\alpha)$도 그렇고, $K$는 $K_\alpha$들의 합집합이다. $\alpha \ne \beta$이면 $L_\alpha \cap L_\beta$는 부피가 $0$인 콤팩트 집합이고 $h$는 단사이므로 $K_\alpha \cap K_\beta = h(L_\alpha \cap L_\beta)$의 부피도 $0$이다([[image-of-content-zero-under-c1-map]]의 (1)).

정리 (2)를 $K_\alpha$에 쓰면 $\operatorname{vol}(L_\alpha) = \int_{K_\alpha} J_g$이다. $K_\alpha$에서 $m_\alpha J_g \le (f \circ g)J_g \le M_\alpha J_g$이고 $L_\alpha$에서 $m_\alpha \le f \le M_\alpha$이므로, $\int_{K_\alpha} (f \circ g)J_g$와 $\int_{L_\alpha} f$는 둘 다 $m_\alpha \operatorname{vol}(L_\alpha)$ 이상 $M_\alpha \operatorname{vol}(L_\alpha)$ 이하이다. ($L_\alpha = \emptyset$이면 모두 $0$이다.) 성질 (5)에 의해 $\alpha$에 대해 더하면
$$
\begin{aligned}
&\Bigl|\int_K (f \circ g)J_g - \int_L f\Bigr| \\
&\quad \le \sum_\alpha (M_\alpha - m_\alpha)\operatorname{vol}(L_\alpha) \\
&\quad \le \sum_\alpha (M_\alpha - m_\alpha)\operatorname{vol}(R_\alpha) < \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 두 적분은 같다.

**3의 증명.** $0 \le f$이면 $0 \le (f \circ g)J_g$이고 (1)에 의해 상자마다 적분가능하다. (2)에 의해 $K$에 $g(K)$를 짝지으면 $\mathcal{K}(V)$에서 $\mathcal{K}(U)$로의 전단사이고 짝끼리 적분이 같으므로, 두 적분은 같은 집합의 상한이다.

일반의 $f$에서 $J_g > 0$이므로 $|(f \circ g)J_g| = (|f| \circ g)J_g$이고, 앞의 결과를 $|f|$에 쓰면 절대적분가능에 대한 문장을 얻는다. $((f \circ g)J_g)^{\pm} = (f^{\pm} \circ g)J_g$이므로 앞의 결과를 $f^+$, $f^-$에 쓰고 빼면 식을 얻는다.

**4의 증명.** $g$ 대신 $h : U \to V$, $f$ 대신 $w$에 (1)과 (3)을 쓴 것이다.

**5의 증명.** $Dg(x) = A$이므로([[total-derivative]]의 (3)) $Dg$는 상수여서 $g$는 연속미분가능하고, $A$가 가역이므로 단사이다. $g(x) = cx + b$이고 $Q$가 변의 길이가 $s_1, \dots, s_n$인 비퇴화 닫힌 상자이면 $g(Q)$는 변의 길이가 $|c|s_1, \dots, |c|s_n$인 닫힌 상자이므로 부피는 $|c|^n \operatorname{vol}(Q)$이다. [[volume-under-linear-map]]의 (4)에 의해 이것은 $J_g \operatorname{vol}(Q)$이고 $\operatorname{vol}(Q) \ne 0$이므로 $J_g = |c|^n$이다.

**6의 증명.** $y \frown x$를 $x \frown y$로 보내는 사상을 $\sigma : \mathbb{R}^{l+k} \to \mathbb{R}^{k+l}$이라 하자. 좌표의 자리만 바꾸므로 $\sigma$는 선형이고 전단사이며, $\sigma(W' \frown V') = V' \frown W'$이고 $f^{\sigma} = f \circ \sigma$이다. 비퇴화 닫힌 상자 $S \frown R$에서 $\sigma(S \frown R) = R \frown S$이고 두 부피는 $\operatorname{vol}(R)\operatorname{vol}(S)$로 같으므로([[closed-box-in-rn]]의 (8)), [[volume-under-linear-map]]의 (3)에 의해 $|\det [\sigma]| = 1$이다. 그래서 (5)에 의해 $J_\sigma = 1$이고, (1)과 (3)이 (i)이다. (ii)의 왼쪽은 [[iterated-integrals-on-open-sets]]의 (2)의 (ii)에 의해 $\int_{V' \frown W'} f$이고 오른쪽은 같은 까닭으로 $\int_{W' \frown V'} f^{\sigma}$이므로 (i)에 의해 같다.

**7의 증명.** $te_1$에서의 값이 $u(t)e_1$인 사상을 $G : \{te_1 : t \in J\} \to \mathbb{R}^1$이라 하자. 정리 (3)의 (i)에 의해 $u$는 순단조이고, $G$는 연속미분가능하고 단사이며, 모든 $t \in J$에서 $\det [DG(te_1)] = u'(t)$이고 $DG(te_1)$은 가역이다. 그래서 $G$는 이 항목의 가정을 만족하고 $J_G(te_1) = |u'(t)|$이다. $G$의 상 $\{se_1 : s \in I\}$는 열린집합이므로 $I$는 열린집합이고, $u$가 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $I$의 두 점 사이의 모든 수가 $I$에 든다. 곧 $I$는 열린구간이다. 나머지는 (1)과 (3)을 실수의 열린집합의 약속으로 옮겨 적은 것이다.

**8의 증명.** (i): $V - N$은 열린집합이고 $g$를 $V - N$으로 제한한 사상도 처음의 가정을 만족하므로, $U - g(N) = g(V - N)$은 열린집합이다. $R \subseteq U$를 비퇴화 닫힌 상자라 하자. (2)에 의해 $h(R) \in \mathcal{K}(V)$이다. $N \cap h(R) = h(R) - (V - N)$은 콤팩트 집합에서 열린집합을 뺀 것이므로 콤팩트이다. 열린 적분 (1)에 의해 $h(R)$는 $V$에 포함되는 유한 개의 비퇴화 닫힌 상자로 덮이고 $N$과 그 상자의 교집합은 부피가 $0$이므로, $N \cap h(R)$의 부피는 $0$이다. $g(N) \cap R = g(N \cap h(R))$이므로 [[image-of-content-zero-under-c1-map]]의 (1)에 의해 그 부피는 $0$이다.

(ii): 열린 적분 (6)의 (ii)에 의해 $\int_{U_0} f = \int_U f$이고, 여기에 (3)을 쓴다.
:::

## 예시와 반례

:::example[극좌표와 평면 전체의 적분]
$V = (0, \infty) \times (0, 2\pi)$에서 $g(r, t) = (r\cos t, r\sin t)$는 연속미분가능하고 단사이며 $J_g(r, t) = r$입니다. 상은 평면에서 $M = \{(x, 0) : 0 \le x\}$를 뺀 것입니다. $M$은 닫힌집합이고 둘째 좌표가 $0$인 직선에 들어 있으므로 $\mathbb{R}^2$에서 뺄 수 있는 집합입니다. $f(x, y) = e^{-(x^2 + y^2)}$에 (8)의 (ii)를 쓰면 옮긴 함수는 곱꼴 $re^{-r^2} \cdot 1$이고
$$
\begin{aligned}
&\int_{\mathbb{R}^2} f \\
&\quad = \int_0^\infty r e^{-r^2}\,dr \cdot \int_0^{2\pi} 1\,dt \\
&\quad = \frac{1}{2} \cdot 2\pi = \pi
\end{aligned}
$$
입니다. $f$ 자신도 곱꼴 $e^{-x^2} \cdot e^{-y^2}$이므로 이 값은 $\bigl(\int_{\mathbb{R}} e^{-x^2}\,dx\bigr)^2$이고, 따라서 $\int_{\mathbb{R}} e^{-x^2}\,dx = \sqrt{\pi}$입니다.
:::

:::example[합과 한 성분으로 바꾸기]
$g(x, y) = (x, x + y)$는 $\mathbb{R}^2$에서 $\mathbb{R}^2$로의 가역인 선형사상이고 행렬식은 $1$입니다. $V = (0, 1) \times (0, 1)$의 상은 $U = \{(x, z) : 0 < x < 1,\ x < z < x + 1\}$입니다. $f$가 $U$에서 절대적분가능하면
$$
\int_U f = \int_V f(x, x + y)\,d(x, y)
$$
입니다. $U$는 기울어진 평행사변형이고, 상자가 아닌 열린집합의 적분을 상자 위의 적분으로 바꾼 것입니다.
:::

:::example[유계인 구간과 직선 전체]
$J = (0, 1)$에서 $u(t) = \log\dfrac{t}{1 - t}$는 연속미분가능하고 $u'(t) = \dfrac{1}{t(1 - t)} > 0$이며 $u(J) = \mathbb{R}$입니다. $f(s) = \dfrac{e^{s}}{(1 + e^{s})^2}$에서 $f(u(t)) = t(1 - t)$이므로 $f(u(t))\,|u'(t)| = 1$이고, (7)에 의해 $\int_{\mathbb{R}} f = 1$입니다. $u'$은 $J$에서 유계가 아니지만 (7)은 그것을 묻지 않습니다.
:::

:::counterexample[단사가 아닌 사상]
$V = \mathbb{R} - \{0\}$에서 $u(t) = t^2$은 연속미분가능하고 $u'(t) = 2t \ne 0$이지만 단사가 아닙니다. 상은 $(0, \infty)$이고 $f(s) = e^{-s}$에서 $\int_{(0, \infty)} f = 1$인데
$$
\begin{aligned}
&\int_V f(u(t))\,|u'(t)|\,dt \\
&\quad = \int_{\mathbb{R}} 2|t| e^{-t^2}\,dt = 2
\end{aligned}
$$
입니다. 상의 점마다 $V$의 점이 둘씩 있어서 두 번 센 것입니다. $V$를 $(-\infty, 0)$과 $(0, \infty)$로 나누면 조각마다 (7)을 쓸 수 있습니다. (7)에서 $J$가 구간이라는 가정은 단사를 보장하는 데 쓰였습니다.
:::

:::counterexample[전미분이 한 점에서 가역이 아닌 사상]
$V = (-1, 1)$에서 $u(t) = t^3$은 연속미분가능하고 단사이지만 $u'(0) = 0$입니다. $s \ne 0$이면 $f(s) = |s|^{-1/3}$, $f(0) = 0$으로 정한 $f$는 $0$의 둘레에서 유계가 아니므로 $U = (-1, 1)$에서 상자마다 적분가능하지 않습니다. 그런데 $f(u(t))\,|u'(t)| = 3|t|$는 $V$에서 연속입니다($t = 0$에서의 값도 $0$입니다). (1)에서 (다)로부터 (가)를 얻을 때 모든 점에서 $J_g \ne 0$이라는 가정을 쓰며, 이 예에서는 그 가정이 $t = 0$에서 깨집니다. $0$을 $U$와 $V$에서 빼면 (3)을 쓸 수 있고, 두 적분은 모두 $3$입니다.
:::

## 확인 질문

:::check[$f$가 $U$에서 유계이고 상자마다 적분가능하면 $(f \circ g)J_g$도 $V$에서 유계인가?]
아닙니다. $J_g$가 유계가 아닐 수 있습니다. $V = (0, 1)$에서 $u(t) = \dfrac{1}{t}$이면 $|u'(t)| = \dfrac{1}{t^2}$이고, 상수함수 $1$을 옮기면 $\dfrac{1}{t^2}$이 됩니다. 상자마다 적분가능하다는 것은 $V$에 포함되는 닫힌 상자에서만 유계일 것을 요구하므로 (1)은 그대로 성립합니다. 두 적분은 모두 $\infty$입니다.
:::

:::check[$\mathbb{R}^n$에서 $\int f = 1$이고 $c > 0$일 때, $x$에서의 값이 $f(x/c)$인 함수의 적분은 얼마인가?]
$f$가 $0$ 이상이거나 절대적분가능하면 $c^n$입니다. (4)를 $g(x) = cx$에 쓰면 $h(y) = y/c$이고 $J_h = c^{-n}$이므로 $1 = \int f = c^{-n}\int f(y/c)\,dy$입니다. 적분을 다시 $1$로 만들려면 $c^{-n}$을 곱해야 합니다.
:::
