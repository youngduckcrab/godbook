---
title: 버코프의 에르고딕 정리
title_en: Birkhoff Ergodic Theorem
aliases: [버코프 정리, 점별 에르고딕 정리, 개별 에르고딕 정리, Birkhoff's ergodic theorem, pointwise ergodic theorem, individual ergodic theorem, Birkhoff–Khinchin theorem]
kind: theorem
field: dynamical-systems
msc: ["37A30", "37A05", "28D05"]
level: undergrad
summary: "확률을 보존하는 변환과 적분가능한 함수에서 시간 평균이 거의 모든 점에서 수렴한다는 것을 증명한다. 극한은 한 걸음 나아가도 값이 같은 적분가능한 함수이고, 적분이 처음 함수와 같으며, 시간 평균은 적분의 뜻으로도 그 극한에 가까워진다."
requires: [measure-preserving-map, maximal-ergodic-inequality, birkhoff-theorem-for-simple-functions, integral-on-a-set-algebra, null-sets-for-a-set-algebra, set-algebra-probability-from-a-measure-space, operations-on-measurable-functions, measurable-function, limits-preserve-inequalities, geometric-series, cauchy-iff-convergent, measure-preserving-map-examples, algebra-of-intervals-in-unit-interval]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "7.5절 Theorem 7.7 (p.35), 증명 (p.39), Corollary 7.12 (p.40), Corollary 7.13 (pp.40–41)"
    checked: original
    note: "출처의 정리는 확률공간의 적분가능한 함수에서 시간 평균이 거의 어디서나 적분가능한 함수로 수렴하고, 그 적분이 같으며, 극한이 T 를 합성해도 거의 어디서나 같다는 것이다. (1)과 (2)의 (i), (ii)가 이것에 해당한다. 적분의 등식은 Corollary 7.13 에서 증명한다. Corollary 7.12 는 1 ≤ p < ∞ 일 때 극한의 p-노름이 함수의 p-노름 이하라는 것이고, Corollary 7.13 은 p-노름에서의 수렴이다. p = 1 이면 (2)의 (ii)의 부등식과 (iii)이다. 출처는 상극한과 하극한이 다른 점의 집합에 극대 정리를 쓴다. 이 항목은 단순함수의 경우에서 넘어가고, 극한을 모든 점에서 T 를 합성해도 같은 함수로 정한다."
  - ref: keane-petersen-ergodic-theorem
    loc: Corollary (p.249–250)
    checked: original
    note: "적분가능한 함수의 시간 평균이 거의 어디서나 수렴한다는 것이다. 출처는 상극한의 적분이 함수의 적분 이하라는 것을 극대 정리의 일반화에서 끌어낸다."
  - ref: afp-ergodic-theory
    loc: "birkhoff_theorem_AE_nonergodic (Invariants.thy:813), birkhoff_theorem_L1_nonergodic (Invariants.thy:1184)"
    checked: original
    note: "에르고딕이라고 가정하지 않은 두 정리이다. 첫째는 거의 어디서나의 수렴이고 둘째는 (2)의 (iii)의 수렴이다. 두 정리 모두 극한을 역상이 자기 자신인 가측집합들의 σ-대수에 대한 조건부 기댓값으로 적는다. (4)의 적분의 등식은 이 극한의 성질에 해당한다."
  - ref: planetmath-ergodic-theory
    loc: "ergodic theorem, 37A30-ErgodicTheorem.tex:52–56"
    checked: original
    note: "거의 모든 점에서의 수렴, T 를 합성해도 거의 어디서나 같다는 것, 적분의 등식을 증명 없이 적는다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, Theorem C.19 와 Exercise C.20 (p.232), 증명에 관한 문장 (p.234)"
    checked: original
    note: "적분가능한 함수의 시간 평균이 거의 어디서나, 또 L¹ 에서 T 로 바뀌지 않는 함수로 수렴한다는 정리이고, 적분의 등식은 연습문제로 둔다. (1)과 (2)의 (i)–(iii)에 해당한다. 출처는 거의 어디서나의 수렴은 증명하지 않는다고 밝힌다."
  - ref: shi-ergodic-theory-notes
    loc: "Theorem 3.1, Theorem 3.2, Remark 3.1 (p.7)"
    checked: original
    note: "L¹ 에서의 수렴과 거의 어디서나의 수렴을 두 정리로 나누어 적고, 부분수열을 잡으면 두 극한이 거의 어디서나 같다고 말한다. 앞의 것은 (2)의 (iii)에, 뒤의 말은 (3)의 (b)에 해당한다. 거의 어디서나의 수렴의 증명은 다 적지 않고 생략한다고 밝힌다."
  - ref: neri-finitely-additive-ergodic
    loc: "Example 1.1 (pp.2–3)"
    checked: original
    note: "확률이 유한 가법이기만 하면 어느 점에서도 시간 평균이 수렴하지 않을 수 있다는 예이다. 정수에서 1 을 더하는 사상과, 점근 밀도가 없는 집합의 지시함수를 쓴다. 반례 '확률을 보존하지 않으면 거의 모든 점에서 수렴하지 않을 수 있다'도 밀도가 없는 번호의 집합을 쓰는 같은 발상이다. 깨진 가정은 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
보측계, 시간 평균 $\operatorname{Av}_n f$, $T^{-1}(A)$는 [[measure-preserving-map|보측변환]]의 것이고, 적분가능한 함수와 $\int f\,d\mu$, $\int_A f\,d\mu$, $\lVert f \rVert_1$은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것이다. 적분가능한 함수는 모든 점에서 값이 실수이다. $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다. $\operatorname{Av}_\infty f$는 [[birkhoff-theorem-for-simple-functions|단순함수의 버코프 정리]]에서 정한 함수이다. 곧 $(\operatorname{Av}_n f(x))$가 수렴하는 $x$에서는 그 극한이고, 수렴하지 않는 $x$에서는 $0$이다. 아래에서 $(X, \mathcal{A}, \mu, T)$는 보측계이고 $f$, $g$는 적분가능한 함수이다.

다음이 성립한다.

1. (거의 어디서나 수렴한다) $\mu$-거의 모든 $x$에서 $(\operatorname{Av}_n f(x))$는 수렴한다. 곧 $\mu$-거의 모든 $x$에서 $\operatorname{Av}_n f(x)$는 $\operatorname{Av}_\infty f(x)$로 수렴한다.
2. (극한의 성질)
   - (i) 모든 $x \in X$에서 $\operatorname{Av}_\infty f(T(x)) = \operatorname{Av}_\infty f(x)$이다.
   - (ii) $\operatorname{Av}_\infty f$는 적분가능하고 $\int \operatorname{Av}_\infty f\,d\mu = \int f\,d\mu$, $\lVert \operatorname{Av}_\infty f \rVert_1 \le \lVert f \rVert_1$이다.
   - (iii) $\lVert \operatorname{Av}_n f - \operatorname{Av}_\infty f \rVert_1$은 $n$이 커질 때 $0$으로 수렴한다.
   - (iv) $\alpha$, $\beta$가 실수이면 $\mu$-거의 모든 $x$에서 $\operatorname{Av}_\infty (\alpha f + \beta g)(x) = \alpha \operatorname{Av}_\infty f(x) + \beta \operatorname{Av}_\infty g(x)$이다. $\mu$-거의 모든 $x$에서 $f(x) \le g(x)$이면, $\mu$-거의 모든 $x$에서 $\operatorname{Av}_\infty f(x) \le \operatorname{Av}_\infty g(x)$이다.
3. (거의 어디서나 하나뿐이다) $h$가 $X$ 위의 실숫값 함수이고 다음 둘 가운데 하나가 성립하면, $\mu$-거의 모든 $x$에서 $h(x) = \operatorname{Av}_\infty f(x)$이다.
   - (a) $\mu$-거의 모든 $x$에서 $\operatorname{Av}_n f(x)$가 $h(x)$로 수렴한다.
   - (b) $h$가 적분가능하고 $\lVert \operatorname{Av}_n f - h \rVert_1$이 $0$으로 수렴한다.
4. (역상이 자기 자신인 집합 위의 적분) $A \in \mathcal{A}$이고 $T^{-1}(A) = A$이면
   $$
   \int_A \operatorname{Av}_\infty f\,d\mu = \int_A f\,d\mu
   $$
   이다.
5. (측도공간의 경우) $(X, \mathcal{M}, \mu)$가 $\mu(X) = 1$인 측도공간이고 $\mathcal{A} = \mathcal{M}$이며 $f$가 $\mathcal{M}$-가측이라 하자. 그러면 $\operatorname{Av}_\infty f$는 $\mathcal{M}$-가측이고, (1)–(4)의 "$\mu$-거의 어디서나", "적분가능"과 이 함수들의 적분은 [[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 두 가지 뜻 어느 쪽으로 읽어도 같다.
:::

:::english
Measure-preserving systems, the time averages $\operatorname{Av}_n f$ and $T^{-1}(A)$ are as in the entry on measure-preserving maps, and integrable functions and $\int f\,d\mu$, $\int_A f\,d\mu$, $\lVert f \rVert_1$ are as in the entry on integrable functions on an algebra of sets. The value of an integrable function is a real number at every point. "$\mu$-almost everywhere" is as in the entry on null sets for a set-algebra probability space. $\operatorname{Av}_\infty f$ is the function defined in the entry on Birkhoff's theorem for simple functions; that is, it is the limit of $(\operatorname{Av}_n f(x))$ at every $x$ where this sequence converges, and $0$ at every $x$ where it does not converge. Below, $(X, \mathcal{A}, \mu, T)$ is a measure-preserving system and $f$, $g$ are integrable functions.

The following hold.

1. (Convergence almost everywhere) $(\operatorname{Av}_n f(x))$ converges for $\mu$-almost every $x$. That is, $\operatorname{Av}_n f(x)$ converges to $\operatorname{Av}_\infty f(x)$ for $\mu$-almost every $x$.
2. (Properties of the limit)
   - (i) $\operatorname{Av}_\infty f(T(x)) = \operatorname{Av}_\infty f(x)$ for every $x \in X$.
   - (ii) $\operatorname{Av}_\infty f$ is integrable, $\int \operatorname{Av}_\infty f\,d\mu = \int f\,d\mu$, and $\lVert \operatorname{Av}_\infty f \rVert_1 \le \lVert f \rVert_1$.
   - (iii) $\lVert \operatorname{Av}_n f - \operatorname{Av}_\infty f \rVert_1$ converges to $0$ as $n$ grows.
   - (iv) If $\alpha$, $\beta$ are real numbers, then $\operatorname{Av}_\infty (\alpha f + \beta g)(x) = \alpha \operatorname{Av}_\infty f(x) + \beta \operatorname{Av}_\infty g(x)$ for $\mu$-almost every $x$. If $f(x) \le g(x)$ for $\mu$-almost every $x$, then $\operatorname{Av}_\infty f(x) \le \operatorname{Av}_\infty g(x)$ for $\mu$-almost every $x$.
3. (Uniqueness almost everywhere) If $h$ is a real-valued function on $X$ and one of the following two holds, then $h(x) = \operatorname{Av}_\infty f(x)$ for $\mu$-almost every $x$.
   - (a) $\operatorname{Av}_n f(x)$ converges to $h(x)$ for $\mu$-almost every $x$.
   - (b) $h$ is integrable and $\lVert \operatorname{Av}_n f - h \rVert_1$ converges to $0$.
4. (Integrals over sets equal to their preimage) If $A \in \mathcal{A}$ and $T^{-1}(A) = A$, then
   $$
   \int_A \operatorname{Av}_\infty f\,d\mu = \int_A f\,d\mu.
   $$
5. (The case of a measure space) Let $(X, \mathcal{M}, \mu)$ be a measure space with $\mu(X) = 1$, let $\mathcal{A} = \mathcal{M}$, and let $f$ be $\mathcal{M}$-measurable. Then $\operatorname{Av}_\infty f$ is $\mathcal{M}$-measurable, and "$\mu$-almost everywhere", "integrable" and the integrals of these functions in (1)–(4) mean the same in either of the two senses in the entry on the agreement of set-algebra probability spaces and measure spaces.
:::

## 직관

한 점에서 출발하여 오래 재면서 평균한 값은 결국 자리를 잡습니다. 이 정리는 그 일이 거의 모든 출발점에서 일어난다고 말합니다. 정리가 요구하는 것은 $T$가 확률을 보존한다는 것과 $f$의 적분이 유한하다는 것뿐입니다.

[[birkhoff-theorem-for-simple-functions|단순함수의 버코프 정리]]에서 일반적인 $f$로 넘어가는 길은 근사입니다. $f$에 아주 가까운 단순함수 $G_k$를 잡으면 $G_k$의 시간 평균은 거의 어디서나 수렴합니다. 남은 것은 차 $f - G_k$의 시간 평균입니다. 이 차는 적분이 작을 뿐이고 어떤 점에서는 클 수 있습니다. 그래도 극대 부등식에 의해, 차의 시간 평균이 한 번이라도 커지는 점은 드뭅니다. 거의 모든 점에서는 $k$가 어느 번호를 넘으면 모든 $n$에서 한꺼번에 $\operatorname{Av}_n f$와 $\operatorname{Av}_n G_k$가 가깝습니다.

극한 $\operatorname{Av}_\infty f$는 $f$를 $T$의 움직임을 따라 고르게 편 것입니다. 전체의 적분은 그대로이고, 궤도를 따라가면 값이 변하지 않습니다. $T^{-1}(A) = A$인 집합 $A$는 점들이 드나들지 않는 구역이므로, (4)는 구역마다 따로 고르게 폈다는 뜻입니다.

## 증명

:::idea
$f$의 급수 표현을 자른 단순함수 $G_k$를 쓴다. 표현의 꼬리의 절댓값을 더한 것에 [[maximal-ergodic-inequality|극대 에르고딕 부등식]]의 (4)를 쓰면 모든 $n$에서 $\operatorname{Av}_n f$와 $\operatorname{Av}_n G_k$의 차가 $(1/2)^k$ 이하이다.
:::

:::hint
꼬리의 합은 무한 급수이므로 단순함수가 아니다. 꼬리의 처음 $m$개를 더한 단순함수는 $m$과 함께 커진다.
:::

:::hint
$k$마다 $G_k$의 시간 평균이 수렴하지 않는 점의 집합이 하나씩 나온다. 이 집합들의 합집합이 영집합인지 보려면 덮개열이 $k$에서 어떻게 정해지는지 본다.
:::

:::hint
$\operatorname{Av}_\infty f$가 적분가능하다는 것은 이웃한 두 극한 $\operatorname{Av}_\infty G_{k+1}$과 $\operatorname{Av}_\infty G_k$의 차의 크기가 $\lVert G_{k+1} - G_k \rVert_1$ 이하라는 데서 나온다.
:::

:::proof
[[measure-preserving-map|보측변환]]의 번호는 "보측변환의 (n)"으로, [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 번호는 "적분의 (n)"으로, [[birkhoff-theorem-for-simple-functions|단순함수의 버코프 정리]]의 번호는 "단순함수의 정리 (n)"으로 인용한다.

**근사.** $f$의 급수 표현 $(\varphi_j)$를 하나 잡자. 자연수 $k$마다 $\sum_{j=n+1}^{\infty} \lVert \varphi_j \rVert_1 \le (1/4)^k$인 가장 작은 자연수 $n$을 $n_k$라 하고
$$
G_k = \sum_{j=1}^{n_k} \varphi_j, \qquad h_k = \operatorname{Av}_\infty G_k
$$
로 둔다. $n_k \le n_{k+1}$이다. $G_k$는 단순함수이고, 적분의 (4)의 (i)에 의해 $\lVert f - G_k \rVert_1 \le (1/4)^k$이다. 또 $\lVert G_{k+1} - G_k \rVert_1 \le \sum_{j=n_k+1}^{\infty} \lVert \varphi_j \rVert_1 \le (1/4)^k$이다.

**세 예외집합.** 다음 세 집합이 $\mu$-영집합임을 보인다.

- $N_1$은 다음을 만족하는 정수 $q \ge 0$이 있는 $x$ 전체의 집합이다. $y = T^q(x)$에서 "$j$번째 항이 $\varphi_j(y)$인 급수가 수렴하고 그 합이 $f(y)$이다"가 거짓이다. 이 조건이 거짓인 $y$의 집합은 급수 표현의 정의에 의해 $\mu$-영집합이므로, 보측변환의 (4)의 (ii)에 의해 $N_1$은 $\mu$-영집합이다.
- 자연수 $k$, $m$에 대하여 $w_{k,m} = \sum_{j=n_k+1}^{n_k+m} |\varphi_j|$라 하자. 이것은 단순함수이고 $0 \le w_{k,m} \le w_{k,m+1}$이며 $\lVert w_{k,m} \rVert_1 \le (1/4)^k$이다. $\lambda_k = (1/2)^k$, $C_k = (1/4)^k$로 두면 $\frac{C_k}{\lambda_k} = (1/2)^k$의 합은 $1$이다. $N_2$를 이들에 대한 극대 에르고딕 부등식의 (4)의 집합 $F$라 하면 $N_2$는 $\mu$-영집합이다.
- $N_3$은 어떤 자연수 $k$에서 단순함수 $G_k$에 대한 단순함수의 정리 (3)의 (i)과 (ii) 가운데 하나라도 성립하지 않는 $x$ 전체의 집합이다. $k$마다의 예외집합을 $P_k$라 하자. 단순함수의 정리 (3)은 $P_k$의 $\mu$-영 덮개열 하나를 $G_k$, $T$, $\mu$에서 식으로 정한다. 그 $i$번째 항을 $B_{k,i}$라 하면, $(\varphi_j)$에서 $n_k$와 $G_k$가 정해지고 거기에서 $B_{k,i}$가 정해지므로 모든 $k$, $i$에서 $B_{k,i}$가 한꺼번에 주어진다. 따라서 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (3)에 의해 $N_3 = \bigcup_{k=1}^{\infty} P_k$는 $\mu$-영집합이다.

영집합 세 개의 합집합 $N = N_1 \cup N_2 \cup N_3$은 $\mu$-영집합이다(같은 항목의 (2)의 (ii)).

**(1)** $x \notin N$이라 하자. $x \notin N_2$이므로 자연수 $J$가 있어, $k \ge J$인 모든 $k$와 모든 자연수 $n$, $m$에서 $\operatorname{Av}_n w_{k,m}(x) \le (1/2)^k$이다. $q$가 $0$ 이상인 정수이고 $y = T^q(x)$이면 $x \notin N_1$이므로 $f(y) - G_k(y)$는 $\sum_{j=n_k+1}^{n_k+m} \varphi_j(y)$의 $m$이 커질 때의 극한이다. 이 합의 절댓값은 $w_{k,m}(y)$ 이하이다. $q = 0, 1, \dots, n - 1$에서 더하여 $n$으로 나누면
$$
\begin{aligned}
&\Bigl| \frac{1}{n} \sum_{q=0}^{n-1} \sum_{j=n_k+1}^{n_k+m} \varphi_j(T^q(x)) \Bigr| \\
&\quad \le \operatorname{Av}_n w_{k,m}(x) \le \bigl(\tfrac{1}{2}\bigr)^k
\end{aligned}
$$
이다. $n$을 그대로 두고 $m$을 키우면, 절댓값 안은 유한 개의 극한의 합이므로 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해
$$
|\operatorname{Av}_n f(x) - \operatorname{Av}_n G_k(x)| \le \bigl(\tfrac{1}{2}\bigr)^k
$$
이 $k \ge J$인 모든 $k$와 모든 $n$에서 성립한다. 이것을 식 (∗)이라 하자.

$k, l \ge J$이면 식 (∗)에 의해 모든 $n$에서 $|\operatorname{Av}_n G_k(x) - \operatorname{Av}_n G_l(x)| \le (1/2)^k + (1/2)^l$이다. $x \notin N_3$이므로 $n$을 키우면 $|h_k(x) - h_l(x)| \le (1/2)^k + (1/2)^l$이다. 따라서 $(h_k(x))$는 코시 수열이고 어떤 실수 $\ell$로 수렴하며([[cauchy-iff-convergent|코시 수열은 수렴한다]]의 (1)), $l$을 키우면 $k \ge J$에서 $|h_k(x) - \ell| \le (1/2)^k$이다. 그러므로 $k \ge J$인 모든 $k$와 모든 $n$에서
$$
\begin{aligned}
&|\operatorname{Av}_n f(x) - \ell| \\
&\quad \le 2\,\bigl(\tfrac{1}{2}\bigr)^k + |\operatorname{Av}_n G_k(x) - h_k(x)|
\end{aligned}
$$
이다. 양의 실수 $\varepsilon$에 대하여 $2\,(1/2)^k < \frac{\varepsilon}{2}$인 $k \ge J$를 잡으면, 충분히 큰 모든 $n$에서 둘째 항이 $\frac{\varepsilon}{2}$보다 작으므로 왼쪽이 $\varepsilon$보다 작다. 곧 $\operatorname{Av}_n f(x)$는 $\ell$로 수렴하고 $\ell = \operatorname{Av}_\infty f(x)$이다. $x \notin N$이면 $h_k(x)$가 $\operatorname{Av}_\infty f(x)$로 수렴한다는 것도 얻었다.

**(2)** (i) 단순함수의 정리 (1)이다.

(ii), (iii) 모든 $n$에서
$$
\begin{aligned}
&\lVert h_{k+1} - h_k \rVert_1 \\
&\quad \le \lVert h_{k+1} - \operatorname{Av}_n G_{k+1} \rVert_1 \\
&\qquad + \lVert \operatorname{Av}_n (G_{k+1} - G_k) \rVert_1 \\
&\qquad + \lVert \operatorname{Av}_n G_k - h_k \rVert_1
\end{aligned}
$$
이다. 가운데 항은 $\lVert G_{k+1} - G_k \rVert_1 \le (1/4)^k$ 이하이고(보측변환의 (6)의 (iii)) 나머지 두 항은 단순함수의 정리 (4)에 의해 $n$이 커질 때 $0$으로 수렴하므로 $\lVert h_{k+1} - h_k \rVert_1 \le (1/4)^k$이다.

$f_1 = h_1$, $f_{k+1} = h_{k+1} - h_k$로 두고 적분의 (6)을 쓴다. $k$마다 단순함수의 정리 (4)가 $h_k$의 급수 표현 하나를 $G_k$에서 식으로 정한다. 그 $j$번째 항을 $\theta_{k,j}$라 하고 $\varphi_{1,j} = \theta_{1,j}$, $\varphi_{k+1,j} = \theta_{k+1,j} - \theta_{k,j}$로 두자. 급수 표현의 크기의 합은 유한하므로 조건 (a)가 성립한다. $x \notin N_3$이면 단순함수의 정리 (3)의 (ii)에 의해 모든 $k$에서 $h_k(x) = \sum_{j=1}^{\infty} \theta_{k,j}(x)$이므로 조건 (b)가 성립한다. $\sum_{k=1}^{\infty} \lVert f_k \rVert_1 \le \lVert h_1 \rVert_1 + \sum_{k=1}^{\infty} (1/4)^k < \infty$이므로 조건 (c)도 성립한다. $f_1, \dots, f_K$의 합은 $h_K$이고 $x \notin N$이면 $h_K(x)$가 $\operatorname{Av}_\infty f(x)$로 수렴한다. 따라서 $\operatorname{Av}_\infty f$는 적분가능하고
$$
\begin{aligned}
\lVert \operatorname{Av}_\infty f - h_K \rVert_1 &\le \sum_{k=K}^{\infty} \bigl(\tfrac{1}{4}\bigr)^k \\
&\le 2\,\bigl(\tfrac{1}{4}\bigr)^K
\end{aligned}
$$
이다([[geometric-series|등비급수]]의 (2)). 그러면 모든 자연수 $K$, $n$에서
$$
\begin{aligned}
&\lVert \operatorname{Av}_n f - \operatorname{Av}_\infty f \rVert_1 \\
&\quad \le \lVert \operatorname{Av}_n (f - G_K) \rVert_1 \\
&\qquad + \lVert \operatorname{Av}_n G_K - h_K \rVert_1 \\
&\qquad + \lVert h_K - \operatorname{Av}_\infty f \rVert_1 \\
&\quad \le 3\,\bigl(\tfrac{1}{4}\bigr)^K + \lVert \operatorname{Av}_n G_K - h_K \rVert_1
\end{aligned}
$$
이다. $K$를 먼저 크게 잡고 $n$을 키우면 (iii)이 나온다. $\int \operatorname{Av}_n f\,d\mu = \int f\,d\mu$이고 $\lVert \operatorname{Av}_n f \rVert_1 \le \lVert f \rVert_1$이므로(보측변환의 (6)의 (iii)), (iii)과 적분의 (3)의 (ii), (iii)에서 (ii)의 등식과 부등식이 나온다.

(iv) $f$, $g$, $\alpha f + \beta g$에 (1)을 쓰면 $\mu$-거의 모든 $x$에서 세 시간 평균이 모두 수렴하고, $\operatorname{Av}_n (\alpha f + \beta g) = \alpha \operatorname{Av}_n f + \beta \operatorname{Av}_n g$이므로 등식이 성립한다. $\mu$-거의 모든 $x$에서 $f(x) \le g(x)$이면 보측변환의 (4)의 (iii)에 의해 $\mu$-거의 모든 $x$에서 "$0$ 이상인 모든 정수 $q$에 대하여 $f(T^q(x)) \le g(T^q(x))$"이다. 이런 $x$에서는 모든 $n$에서 $\operatorname{Av}_n f(x) \le \operatorname{Av}_n g(x)$이므로 극한과 부등식의 (1)을 쓴다.

**(3)** (a)이면 $\mu$-거의 모든 $x$에서 $\operatorname{Av}_n f(x)$가 $h(x)$와 $\operatorname{Av}_\infty f(x)$로 모두 수렴하고 극한은 하나뿐이다. (b)이면 $\lVert h - \operatorname{Av}_\infty f \rVert_1 \le \lVert h - \operatorname{Av}_n f \rVert_1 + \lVert \operatorname{Av}_n f - \operatorname{Av}_\infty f \rVert_1$이고 오른쪽이 $0$으로 수렴하므로 왼쪽은 $0$이다. 적분의 (5)를 쓴다.

**(4)** $T^{-1}(A) = A$이면 $\chi_A \circ T = \chi_A$이므로 $0$ 이상인 모든 정수 $q$에서 $\chi_A \circ T^q = \chi_A$이고, 모든 점에서 $\operatorname{Av}_n (f\chi_A) = \chi_A \operatorname{Av}_n f$이다. 적분하면 $\int_A f\,d\mu = \int_A \operatorname{Av}_n f\,d\mu$이다. 적분의 (3)의 (iv)에 의해 $\lVert \chi_A \operatorname{Av}_n f - \chi_A \operatorname{Av}_\infty f \rVert_1 \le \lVert \operatorname{Av}_n f - \operatorname{Av}_\infty f \rVert_1$이고 이것은 $0$으로 수렴하므로, $\int_A \operatorname{Av}_n f\,d\mu$는 $\int_A \operatorname{Av}_\infty f\,d\mu$로 수렴한다.

**(5)** $f$가 $\mathcal{M}$-가측이고 $T$가 보측변환이면, $0$ 이상인 모든 정수 $q$와 실수 $c$에서 $\{f \circ T^q < c\} = T^{-q}(\{f < c\}) \in \mathcal{M}$이므로 $f \circ T^q$는 $\mathcal{M}$-가측이다([[measurable-function|가측함수]]의 (2)). 따라서 $\operatorname{Av}_n f$도 $\mathcal{M}$-가측이고([[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (3)), 같은 항목의 (4)의 (iii)에 의해 $\operatorname{Av}_\infty f$는 $\mathcal{M}$-가측이다. 두 뜻이 같다는 것은 집합대수 확률공간과 측도공간의 일치의 (1)과 (3)이다.
:::

## 예시와 반례

:::example[유계가 아닌 함수]
2배 사상 $T_2$([[measure-preserving-map-examples|보측변환의 예]])에서 $f(0) = 0$이고, 자연수 $j$와 $(\tfrac{1}{2})^j \le x < (\tfrac{1}{2})^{j-1}$인 $x$에서 $f(x) = j$라 합시다. 곧 $f(x)$는 $x$의 이진 숫자에서 처음으로 $1$이 나오는 자리입니다. $f$는 유계가 아니므로 단순함수가 아닙니다. $j$번째 항이 $j\,\chi_{[2^{-j},\,2^{-j+1})}$인 단순함수열의 크기의 합은 $\sum_{j=1}^{\infty} j\,(\tfrac{1}{2})^j = 2$이므로 $f$는 적분가능하고 적분은 $2$입니다. 정리에 의해 거의 모든 $x$에서, $x, T_2(x), T_2^2(x), \dots$마다 처음으로 $1$이 나오는 자리를 적어 평균하면 그 평균이 수렴합니다. 극한 함수의 적분은 $2$입니다.
:::

:::counterexample[확률을 보존하지 않으면 거의 모든 점에서 수렴하지 않을 수 있다]
[[algebra-of-intervals-in-unit-interval|단위구간]]에서 $H(x) = \tfrac{x}{2}$라 합시다. $H$는 보측변환이 아닙니다. 자연수 $k$에 대하여, $4^i \le k < 2 \cdot 4^i$인 정수 $i \ge 0$이 있으면 $c_k = 1$, 없으면 $c_k = 0$이라 하고, $(\tfrac{1}{2})^k \le x < (\tfrac{1}{2})^{k-1}$이면 $f(x) = c_k$, $f(0) = 0$이라 합시다. $k$번째 항이 $c_k\,\chi_{[2^{-k},\,2^{-k+1})}$인 단순함수열이 급수 표현이므로 $f$는 적분가능합니다.

$(\tfrac{1}{2})^m \le x < (\tfrac{1}{2})^{m-1}$이면 $f(H^q(x)) = c_{m+q}$이므로 $\operatorname{Av}_n f(x)$는 $c_m, c_{m+1}, \dots, c_{m+n-1}$의 평균입니다. $c_1, \dots, c_n$의 평균은 $n = 2 \cdot 4^i - 1$일 때 $\tfrac{2}{3}$으로 다가가고 $n = 4^{i+1} - 1$일 때 $\tfrac{1}{3}$입니다. 앞의 유한 개를 빼도 이 사실은 그대로이므로 $0$이 아닌 모든 $x$에서 시간 평균이 수렴하지 않습니다.
:::

## 확인 질문

:::check[$f$가 적분가능하고 $\mu$-거의 모든 $x$에서 $f(T(x)) = f(x)$이면 $\operatorname{Av}_\infty f$는 무엇인가?]
$\mu$-거의 모든 $x$에서 $f(x)$와 같습니다. [[measure-preserving-map|보측변환]]의 (4)의 (iii)에 의해 $\mu$-거의 모든 $x$에서, $0$ 이상인 모든 정수 $k$에 대하여 $f(T^{k+1}(x)) = f(T^k(x))$입니다. 이런 $x$에서는 $f(T^k(x))$가 모두 $f(x)$이므로 $\operatorname{Av}_n f(x) = f(x)$입니다.
:::

:::check[측도공간에서 $A$가 가측집합이면, $A$의 거의 모든 점이 $A$에 머무는 시간의 비율의 극한은 양수인가?]
그렇습니다. $h = \operatorname{Av}_\infty \chi_A$라 하면 거의 모든 $x$에서 $h(x)$가 그 비율의 극한입니다. $B = \{h = 0\}$은 (5)에 의해 가측이고, $h(T(x)) = h(x)$가 모든 점에서 성립하므로 $T^{-1}(B) = B$입니다. (4)에 의해 $\mu(A \cap B) = \int_B \chi_A\,d\mu = \int_B h\,d\mu = 0$입니다. $h$의 값은 $0$ 이상이므로 $A$의 거의 모든 점에서 $h(x) > 0$입니다. 거의 모든 점이 끝없이 많이 돌아온다는 것보다 강한 말입니다.
:::
