---
title: 끌개 위의 자연스러운 확률
title_en: The Natural Probability on an Attractor
aliases: [자연스러운 확률, 자기닮음 확률, 끌개 위의 확률, 끌개 위의 평균, natural probability, self-similar measure, natural weights, invariant measure of an iterated function system]
kind: definition
field: measure-theory
msc: ["28A80", "28A33", "37A50"]
level: undergrad
summary: "사상의 번호를 고르는 확률을 정하면 번호의 무한 열의 공간에 확률이 생기고, 주소 사상이 그것을 끌개로 옮긴다. 조각마다의 확률과 연속함수의 평균을 정의하고, 평균이 조각을 대표하는 점들의 무게 있는 합의 극한으로 정해진다는 것과 사상마다 나누어 계산하는 식을 증명한다."
requires: [iterated-function-system, attractor-of-an-iterated-function-system, address-map, strongly-separated-attractors, probability-on-infinite-sequences, stationary-measure-on-sequences, set-algebra-probability, image-and-preimage, similarity-exponent, sum-over-a-finite-set, finite-product-of-reals, continuous-on-compact-is-uniformly-continuous, continuous-map, composition-of-continuous-maps, lipschitz-map, extreme-value-theorem-for-compact-spaces, geometric-sequence-limit, cauchy-iff-convergent, limit-of-sum-and-product, limits-preserve-inequalities]
sources:
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "Definition 1.5, Remark 1.6 (p.3), Theorem 2.21 (p.8)"
    checked: original
    note: "출처는 양수인 무게를 준 축소사상계에 마르코프 연산자를 정한다. Theorem 2.21 은 완비 거리공간의 Rakotch contraction 들에 대하여, 그 연산자가 바꾸지 않는 측도가 P₁(X) 라 쓰는 확률측도들의 집합에 하나뿐이고, 그 집합의 어느 측도에서 시작해도 연산자를 되풀이하면 그 측도로 약하게 수렴한다는 것이다. 한 점에 놓인 질량에서 시작한 경우가 (3)의 (i)에 해당한다. 이 항목은 측도 대신 무한 열의 공간의 집합대수 위의 확률을 쓰고, 연속함수의 평균을 유한 합의 극한으로 정한다. (4)의 (ii)는 Remark 1.6 의 식 (2)를 바뀌지 않는 측도에 쓴 것에 해당한다. 무게가 0 인 사상도 허락한다."
  - ref: shmerkin-projections-of-fractals
    loc: "3.2절 (p.5–6)"
    checked: original
    note: "확률벡터로 정하는 자기닮음 측도와, 닮음사상의 축소비의 s제곱을 무게로 쓰는 \"natural weights\" 의 이름을 따랐다. 출처는 모든 무게가 양수라고 가정한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbf{f} = (f_1, \dots, f_N)$은 공집합이 아닌 완비 거리공간 $(X, d)$ 위의 축소사상계이고, $c$와 $f_u$는 [[iterated-function-system|축소사상계와 허친슨 연산자]]의 것이다. $K$는 그 [[attractor-of-an-iterated-function-system|끌개]]이고 $S = \{1, \dots, N\}$이다. $\operatorname{adr}$는 [[address-map|주소 사상]]이고, $a \in X$에 대하여 $D_a = \max_{i \in S} d(a, f_i(a))$이다. 낱말, $S^n$, $S^{\mathbb{N}}$, $[u]$, $\mathcal{C}_S$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이고, 집합대수와 그 위의 확률은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이다. $\rho : S \to \mathbb{R}$는 값이 $0$ 이상이고 합이 $1$인 함수이고, $p_\rho(u) = \rho(u_1) \cdots \rho(u_n)$과 $\mathcal{C}_S$ 위의 베르누이 확률 $\mu_\rho$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 것이다.

**끌개 위의 확률.** $K$의 부분집합 $A$에 대하여 $\operatorname{adr}^{-1}(A) = \{x \in S^{\mathbb{N}} : \operatorname{adr}(x) \in A\}$이다.
$$
\begin{aligned}
&\mathcal{A}_K = \{A \subseteq K : \\
&\qquad \operatorname{adr}^{-1}(A) \in \mathcal{C}_S\}
\end{aligned}
$$
로 정하고, $A \in \mathcal{A}_K$에 대하여
$$
\nu_\rho(A) = \mu_\rho\bigl(\operatorname{adr}^{-1}(A)\bigr)
$$
로 정한다. $\nu_\rho$를 **$\rho$가 정하는 끌개 위의 확률**이라 한다. $\mathbf{f}$의 축소 상수 $r_1, \dots, r_N$이 모두 양수이고 $s$가 그 [[similarity-exponent|축소비의 지수]]이면 $\rho(i) = r_i^s$의 합은 $1$이다. 이 $\rho$가 정하는 확률을 $K$ 위의 **자연스러운 확률**(natural probability)이라 한다. 이때 모든 낱말 $u$에서 $p_\rho(u) = r_u^s$이다.

다음이 성립한다.

1. (집합대수와 확률) $\mathcal{A}_K$는 $K$ 위의 집합대수이고 $\nu_\rho$는 $\mathcal{A}_K$ 위의 확률이다.
2. (조각의 확률) 모든 $f_i$가 단사이고 $\mathbf{f}$가 [[strongly-separated-attractors|강한 분리 조건]]을 만족한다고 하자. 그러면 $\mathcal{A}_K = \{\operatorname{adr}(C) : C \in \mathcal{C}_S\}$이다. 특히 모든 낱말 $u$에서 $f_u(K) \in \mathcal{A}_K$이고
   $$
   \nu_\rho(f_u(K)) = p_\rho(u)
   $$
   이다.
3. (연속함수의 평균) $g : X \to \mathbb{R}$가 [[continuous-map|연속]]이라 하자. $a \in X$와 $0$ 이상인 정수 $n$에 대하여
   $$
   M_n(g, a) = \sum_{u \in S^n} p_\rho(u)\, g(f_u(a))
   $$
   로 둔다.
   - (i) $n$이 커질 때 $M_n(g, a)$는 수렴하고, 그 극한은 $a$와 상관없다. 이 극한을 $\mathrm{E}_\rho(g)$로 쓰고 $\rho$에 대한 $g$의 끌개 위의 **평균**이라 한다.
   - (ii) $g$가 $L$-립시츠이면 $0$ 이상인 모든 정수 $n$과 $a \in X$에서
     $$
     \begin{aligned}
     &|M_n(g, a) - \mathrm{E}_\rho(g)| \\
     &\quad \le \frac{L c^n D_a}{1 - c}
     \end{aligned}
     $$
     이다.
4. (평균의 성질) $g, h : X \to \mathbb{R}$가 연속이고 $\lambda$가 실수라 하자.
   - (i) $\mathrm{E}_\rho(\lambda g + h) = \lambda\,\mathrm{E}_\rho(g) + \mathrm{E}_\rho(h)$이다. $K$의 모든 점에서 $g \le h$이면 $\mathrm{E}_\rho(g) \le \mathrm{E}_\rho(h)$이다. $K$의 모든 점에서 $g$의 값이 $\lambda$이면 $\mathrm{E}_\rho(g) = \lambda$이다. 따라서 $|\mathrm{E}_\rho(g)| \le \max_{p \in K} |g(p)|$이고, $\mathrm{E}_\rho(g)$는 $g$의 $K$ 위의 값만으로 정해진다.
   - (ii) (사상마다 나누기)
     $$
     \mathrm{E}_\rho(g) = \sum_{i=1}^{N} \rho(i)\, \mathrm{E}_\rho(g \circ f_i)
     $$
     이다.
:::

:::english
$\mathbf{f} = (f_1, \dots, f_N)$ is an iterated function system on a nonempty complete metric space $(X, d)$, with $c$ and $f_u$ as in the entry on iterated function systems. $K$ is its attractor and $S = \{1, \dots, N\}$. $\operatorname{adr}$ is the address map, and $D_a = \max_{i \in S} d(a, f_i(a))$ for $a \in X$. Words, $S^n$, $S^{\mathbb{N}}$, $[u]$ and $\mathcal{C}_S$ are as in the entry on probabilities on spaces of infinite sequences, and algebras of sets and probabilities on them are as in the entry on set-algebra probabilities. $\rho : S \to \mathbb{R}$ has nonnegative values with sum $1$, and $p_\rho(u) = \rho(u_1) \cdots \rho(u_n)$ and the Bernoulli probability $\mu_\rho$ on $\mathcal{C}_S$ are as in the entry on stationary probabilities on sequences.

**The probability on the attractor.** For a subset $A$ of $K$ we have $\operatorname{adr}^{-1}(A) = \{x \in S^{\mathbb{N}} : \operatorname{adr}(x) \in A\}$. Put
$$
\begin{aligned}
&\mathcal{A}_K = \{A \subseteq K : \\
&\qquad \operatorname{adr}^{-1}(A) \in \mathcal{C}_S\},
\end{aligned}
$$
and for $A \in \mathcal{A}_K$
$$
\nu_\rho(A) = \mu_\rho\bigl(\operatorname{adr}^{-1}(A)\bigr).
$$
$\nu_\rho$ is called **the probability on the attractor determined by $\rho$**. If the contraction constants $r_1, \dots, r_N$ of $\mathbf{f}$ are all positive and $s$ is their similarity exponent, then the numbers $\rho(i) = r_i^s$ have sum $1$. The probability determined by this $\rho$ is called the **natural probability** on $K$. In this case $p_\rho(u) = r_u^s$ for every word $u$.

1. (Algebra and probability) $\mathcal{A}_K$ is an algebra of sets on $K$ and $\nu_\rho$ is a probability on $\mathcal{A}_K$.
2. (Probability of a piece) Suppose that every $f_i$ is injective and $\mathbf{f}$ satisfies the strong separation condition. Then $\mathcal{A}_K = \{\operatorname{adr}(C) : C \in \mathcal{C}_S\}$. In particular, for every word $u$ we have $f_u(K) \in \mathcal{A}_K$ and
   $$
   \nu_\rho(f_u(K)) = p_\rho(u).
   $$
3. (Mean of a continuous function) Let $g : X \to \mathbb{R}$ be continuous. For $a \in X$ and an integer $n \ge 0$ put
   $$
   M_n(g, a) = \sum_{u \in S^n} p_\rho(u)\, g(f_u(a)).
   $$
   - (i) As $n$ grows, $M_n(g, a)$ converges, and the limit does not depend on $a$. The limit is written $\mathrm{E}_\rho(g)$ and called the **mean** of $g$ on the attractor with respect to $\rho$.
   - (ii) If $g$ is $L$-Lipschitz, then for every integer $n \ge 0$ and every $a \in X$
     $$
     \begin{aligned}
     &|M_n(g, a) - \mathrm{E}_\rho(g)| \\
     &\quad \le \frac{L c^n D_a}{1 - c}.
     \end{aligned}
     $$
4. (Properties of the mean) Let $g, h : X \to \mathbb{R}$ be continuous and $\lambda$ a real number.
   - (i) $\mathrm{E}_\rho(\lambda g + h) = \lambda\,\mathrm{E}_\rho(g) + \mathrm{E}_\rho(h)$. If $g \le h$ at every point of $K$, then $\mathrm{E}_\rho(g) \le \mathrm{E}_\rho(h)$. If $g$ has the value $\lambda$ at every point of $K$, then $\mathrm{E}_\rho(g) = \lambda$. Hence $|\mathrm{E}_\rho(g)| \le \max_{p \in K} |g(p)|$, and $\mathrm{E}_\rho(g)$ is determined by the values of $g$ on $K$.
   - (ii) (Splitting over the maps)
     $$
     \mathrm{E}_\rho(g) = \sum_{i=1}^{N} \rho(i)\, \mathrm{E}_\rho(g \circ f_i).
     $$
:::

## 직관

모래 $1$ kg을 끌개 위에 뿌린다고 합시다. 먼저 $N$개의 조각에 $\rho(1), \dots, \rho(N)$의 비율로 나누고, 조각마다 그 안의 $N$개의 작은 조각에 다시 같은 비율로 나눕니다. 이 일을 끝없이 되풀이하면 낱말 $u$의 조각에는 $p_\rho(u)$만큼의 모래가 떨어집니다. 이 항목은 이 그림을 주소의 공간에서 정확하게 만듭니다. 무한 열의 공간에는 이미 베르누이 확률이 있으므로, $K$의 부분집합의 확률은 그 집합의 점을 가리키는 주소들의 확률로 정합니다.

조각들이 겹치면 문제가 생깁니다. 겹친 자리의 모래는 어느 조각의 것인지 구별되지 않고, 한 조각에 놓인 모래의 양을 주소의 앞 몇 자리만 보고는 셀 수 없게 되기도 합니다. 그래서 $\mathcal{A}_K$에 든 집합이 거의 없을 수도 있습니다. 조각들이 서로 떨어져 있으면 이런 일이 없고 조각마다의 양이 정확히 $p_\rho(u)$입니다((2)).

함수의 평균은 겹치는 것과 상관없이 언제나 정할 수 있습니다((3)). 단계 $n$의 조각마다 그 안이나 가까이에 있는 점 $f_u(a)$ 하나를 대표로 뽑아 무게를 곱해 더합니다. $n$이 크면 조각이 작아 연속함수의 값이 조각 안에서 거의 변하지 않으므로, 어떤 점을 대표로 뽑았는지는 중요하지 않습니다. 구간을 잘게 나누어 만든 합의 극한으로 적분을 얻는 것과 같은 생각입니다.

$\rho$로 무엇을 골라도 되지만, 조각의 크기에 맞춘 선택이 하나 있습니다. 축소비의 지수 $s$로 $\rho(i) = r_i^s$이라 하면 $r_u$배로 줄어든 조각에 $r_u^s$만큼의 모래가 놓입니다. 크기가 비슷한 조각에는 비슷한 양이 놓이는 셈입니다.

## 성질의 증명

:::proof
**정의에 관하여.** [[similarity-exponent|축소비의 지수]]의 (1)의 (i)에 의해 $\sum_{i=1}^{N} r_i^s = 1$이다. $p_\rho(u) = r_{u_1}^s \cdots r_{u_n}^s = r_u^s$인 것은 [[finite-product-of-reals|실수의 유한 곱]]의 (1)과 양수의 거듭제곱에서 $(ab)^s = a^s b^s$이라는 것을 되풀이해 쓴 것이다.

**1의 증명.** [[image-and-preimage|역상]]의 정의에 의해 $x \in \operatorname{adr}^{-1}(A)$인 것은 $\operatorname{adr}(x) \in A$인 것과 같으므로, 역상을 잡는 일은 합집합과 차집합을 보존하고 서로소인 집합을 서로소인 집합으로 보낸다. $\operatorname{adr}$의 값은 모두 $K$에 드므로 $\operatorname{adr}^{-1}(K) = S^{\mathbb{N}}$이고, $A, B \in \mathcal{A}_K$이면 $\operatorname{adr}^{-1}(K - A) = S^{\mathbb{N}} - \operatorname{adr}^{-1}(A)$와 $\operatorname{adr}^{-1}(A \cup B) = \operatorname{adr}^{-1}(A) \cup \operatorname{adr}^{-1}(B)$는 $\mathcal{C}_S$의 원소이다. 따라서 $\mathcal{A}_K$는 집합대수이다. $\nu_\rho$의 값은 $0$ 이상 $1$ 이하이고 $\nu_\rho(K) = \mu_\rho(S^{\mathbb{N}}) = 1$이다. $(A_n)$이 $\mathcal{A}_K$의 원소로 된 서로소인 집합열이고 그 합집합이 $\mathcal{A}_K$에 들면, $(\operatorname{adr}^{-1}(A_n))$은 $\mathcal{C}_S$의 원소로 된 서로소인 집합열이고 그 합집합은 $\operatorname{adr}^{-1}\bigl(\bigcup_n A_n\bigr) \in \mathcal{C}_S$이다. $\mu_\rho$가 (SP2)를 만족하므로 $\nu_\rho$도 만족한다.

**2의 증명.** [[strongly-separated-attractors|강한 분리 조건]]의 (1)에 의해 $\operatorname{adr}$는 단사이다. $C \in \mathcal{C}_S$이면 $\operatorname{adr}^{-1}(\operatorname{adr}(C)) = C$이므로 $\operatorname{adr}(C) \in \mathcal{A}_K$이다. 거꾸로 $A \in \mathcal{A}_K$이면 $\operatorname{adr}(S^{\mathbb{N}}) = K$이므로 $A = \operatorname{adr}(\operatorname{adr}^{-1}(A))$이다. 특히 [[attractor-of-an-iterated-function-system|끌개]]의 (5)에 의해 $f_u(K) = \operatorname{adr}([u])$이므로 $\nu_\rho(f_u(K)) = \mu_\rho([u]) = p_\rho(u)$이다.

**3의 (i)의 증명.** $a, b \in X$와 실수 $\varepsilon > 0$을 잡자. $K$는 콤팩트이고 $g$는 연속이므로 [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 고른 연속]]의 (2)에 의해, $p \in K$, $q \in X$이고 $d(p, q) < \eta$이면 $|g(p) - g(q)| < \varepsilon$인 실수 $\eta > 0$이 있다. $0 \le c < 1$이므로 [[geometric-sequence-limit|거듭제곱 수열의 극한]]의 (1)에 의해 자연수 $n_0$이 있어 $n \ge n_0$이면 $\frac{c^n D_a}{1 - c} < \eta$이고 $\frac{c^n D_b}{1 - c} < \eta$이다.

$n, l \ge n_0$이라 하고 $|M_n(g, a) - M_l(g, b)| \le 2\varepsilon$임을 보이자. $a$와 $b$의 역할을 바꿀 수 있으므로 $n \le l$이라 해도 된다. $v \in S^l$의 처음 $n$글자로 된 낱말을 $v|_n$으로 쓰자. [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (2)의 (i)에 의해 $u \in S^n$이면 $p_\rho(u)$는 $v|_n = u$인 $v \in S^l$에 걸친 $p_\rho(v)$의 합이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해
$$
M_n(g, a) = \sum_{v \in S^l} p_\rho(v)\, g(f_{v|_n}(a))
$$
이다. $v \in S^l$마다 $v$로 시작하는 열 $x$ 하나(예컨대 $v$ 뒤의 글자가 모두 $1$인 열)의 점 $q_v = \operatorname{adr}(x) \in K$를 보자. [[address-map|주소 사상]]의 (1)에 의해 $d(f_{v|_n}(a), q_v) \le \frac{c^n D_a}{1 - c} < \eta$이고 $d(f_v(b), q_v) \le \frac{c^l D_b}{1 - c} < \eta$이다. 따라서
$$
|g(f_{v|_n}(a)) - g(f_v(b))| < 2\varepsilon
$$
이고, 무게 $p_\rho(v)$를 곱해 더하면 $\sum_{v \in S^l} p_\rho(v) = 1$이므로 원하는 부등식을 얻는다.

$b = a$로 두면 $(M_n(g, a))$는 코시 수열이므로 [[cauchy-iff-convergent|코시 수열과 수렴]]의 (1)에 의해 수렴한다. $l = n$으로 두고 $n$을 키우면 $a$와 $b$에서의 극한의 차는 $2\varepsilon$ 이하이고, $\varepsilon$은 임의의 양수이므로 두 극한은 같다.

**3의 (ii)의 증명.** $l \ge n$이고 $v \in S^l$이라 하자. $v = (v|_n) w$로 쓰면 $f_v(a) = f_{v|_n}(f_w(a))$이고, [[iterated-function-system|축소사상계와 허친슨 연산자]]의 (2)와 (3)에 의해
$$
\begin{aligned}
&d(f_{v|_n}(a), f_v(a)) \\
&\quad \le c^n d(a, f_w(a)) \le \frac{c^n D_a}{1 - c}
\end{aligned}
$$
이다. 위의 식과 $g$가 $L$-립시츠라는 것에서 $|M_n(g, a) - M_l(g, a)| \le \frac{L c^n D_a}{1 - c}$이다. $l$을 키우면 [[limits-preserve-inequalities|극한과 부등식]]에 의해 원하는 식을 얻는다.

**4의 증명.** $K \ne \emptyset$이므로 점 $a \in K$를 하나 잡는다. $f_i(K) \subseteq K$이므로 모든 낱말 $u$에서 $f_u(a) \in K$이다. 유한 합의 성질에 의해 $M_n(\lambda g + h, a) = \lambda\, M_n(g, a) + M_n(h, a)$이다. $K$ 위에서 $g \le h$이면 $p_\rho(u) \ge 0$이므로 $M_n(g, a) \le M_n(h, a)$이다. $K$ 위에서 $g$의 값이 $\lambda$이면 $M_n(g, a) = \lambda$이다. [[limit-of-sum-and-product|수열의 합과 곱의 극한]]과 [[limits-preserve-inequalities|극한과 부등식]]을 쓰면 (i)의 처음 세 주장을 얻는다. $K$는 공집합이 아닌 콤팩트 집합이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]의 (2)에 의해 $G = \max_{p \in K} |g(p)|$가 있다. $K$ 위에서 $-G \le g \le G$이므로 $|\mathrm{E}_\rho(g)| \le G$이다. $K$ 위에서 $g = h$이면 이것을 $g - h$에 써서 $\mathrm{E}_\rho(g) = \mathrm{E}_\rho(h)$를 얻는다.

(ii)를 보이자. $f_i$는 립시츠 사상이므로 [[lipschitz-map|립시츠 사상]]의 (3)에 의해 연속이고, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $g \circ f_i$도 연속이다. 길이 $n + 1$인 낱말은 글자 $i$와 $u \in S^n$에 대하여 $iu$로 정확히 한 가지로 쓰이고 $p_\rho(iu) = \rho(i)\, p_\rho(u)$, $f_{iu} = f_i \circ f_u$이므로
$$
\begin{aligned}
&M_{n+1}(g, a) \\
&\quad = \sum_{i=1}^{N} \rho(i) \sum_{u \in S^n} p_\rho(u)\, g(f_i(f_u(a))) \\
&\quad = \sum_{i=1}^{N} \rho(i)\, M_n(g \circ f_i, a)
\end{aligned}
$$
이다. $n$을 키우면 (ii)를 얻는다.
:::

## 예시와 반례

:::example[칸토어의 삼분 집합 위의 확률]
$\mathbb{R}$에서 $f_1(x) = \frac{x}{3}$, $f_2(x) = \frac{x + 2}{3}$이면 끌개는 칸토어의 삼분 집합이고 강한 분리 조건을 만족합니다. 두 비가 같으므로 축소비의 지수 $s$에서 $r_1^s = r_2^s = \frac12$이고, 자연스러운 확률에서 길이 $n$인 낱말의 조각의 확률은 모두 $2^{-n}$입니다.

$\rho(2) = q$, $\rho(1) = 1 - q$로 일반화해 평균을 계산해 봅시다. $g(x) = x$이면 $g(f_1(x)) = \frac{x}{3}$, $g(f_2(x)) = \frac{x + 2}{3}$이므로 $e = \mathrm{E}_\rho(g)$는 (4)에 의해
$$
e = (1 - q)\,\frac{e}{3} + q\,\frac{e + 2}{3} = \frac{e + 2q}{3}
$$
를 만족하고, $e = q$입니다. $g(x) = x^2$의 평균 $e'$은 $e' = \frac{e'}{9} + q\,\frac{4e + 4}{9}$에서 $\frac{q(q + 1)}{2}$입니다. 자연스러운 확률에서는 $q = \frac12$이므로 두 평균이 $\frac12$과 $\frac38$입니다. 극한을 직접 계산하지 않고 일차방정식을 풀어 얻었습니다.
:::

:::example[고르지 않는 사상이 있을 때]
앞의 예에서 $q = 1$, 곧 $\rho(1) = 0$이고 $\rho(2) = 1$이라 합시다. 글자 $1$이 하나라도 든 낱말의 $p_\rho$는 $0$이고, 모래는 모두 $f_2$의 고정점 $1$ 쪽으로 몰립니다. 모든 $n$에서 $\nu_\rho(f_{22\cdots2}(K)) = 1$이고 $\mathrm{E}_\rho(g) = g(1)$입니다. 끌개 $K$는 $\rho$와 상관없이 정해지므로, $K$의 조각의 확률이 $0$일 수도 있습니다.
:::

:::counterexample[조각이 맞닿기만 해도 조각의 확률이 정해지지 않을 수 있다]
$\mathbb{R}$에서 $f_1(x) = \frac{x}{2}$, $f_2(x) = \frac{x + 1}{2}$이면 끌개는 $[0, 1]$입니다. 두 조각 $\left[0, \frac12\right]$과 $\left[\frac12, 1\right]$은 한 점에서만 만나는데도 $\mathcal{A}_K$의 원소는 $\emptyset$과 $[0, 1]$뿐입니다.

$A \in \mathcal{A}_K$가 공집합이 아니라 합시다. 어떤 자연수 $n$과 $W \subseteq S^n$에 대하여 $\operatorname{adr}^{-1}(A) = [W]_n$이고 $W \ne \emptyset$입니다. 길이 $n$인 낱말들의 조각은 $[0, 1]$을 $2^n$등분한 구간들입니다. 이웃한 두 구간의 낱말을 $u$, $v$라 하면, 두 구간이 공유하는 끝점은 $u$로 시작하는 주소와 $v$로 시작하는 주소를 모두 갖습니다. 이 점이 $A$에 드는지는 주소를 어느 것으로 보든 같으므로 $u \in W$인 것과 $v \in W$인 것은 같은 말입니다. 이웃을 따라가면 $W = S^n$이고 $A = [0, 1]$입니다.

그래서 겹치는 끌개에 관한 정리는 $\nu_\rho$ 대신 무한 열의 공간의 $\mu_\rho$나 평균 $\mathrm{E}_\rho$로 말해야 합니다.
:::

## 확인 질문

:::check[사상이 하나뿐일 때의 평균]
$N = 1$이면 $\mathrm{E}_\rho(g)$는 무엇일까요?

---

$\rho(1) = 1$이고 $M_n(g, a) = g(f_1^n(a))$입니다. $f_1^n(a)$는 $f_1$의 고정점 $p$로 수렴하므로 $\mathrm{E}_\rho(g) = g(p)$입니다. 끌개도 $\{p\}$입니다.
:::

:::check[평균의 어림과 오차]
칸토어의 삼분 집합과 $\rho(1) = \rho(2) = \frac12$, $g(x) = x$, $a = 0$에서 $M_1(g, a)$는 얼마일까요? (3)의 (ii)의 오차의 한계와 실제 오차를 비교해 보세요.

---

$M_1(g, 0) = \frac12 \cdot 0 + \frac12 \cdot \frac23 = \frac13$입니다. $L = 1$, $c = \frac13$, $D_0 = \frac23$이므로 한계는 $\frac13 \cdot \frac23 \div \frac23 = \frac13$입니다. 실제 평균은 $\frac12$이므로 오차는 $\frac16$이고 한계보다 작습니다.
:::
