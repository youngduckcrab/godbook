---
title: 교점의 중복도와 점의 중복도
title_en: Intersection Multiplicity and Multiplicities of the Point
aliases: [교점의 중복도의 아래 어림, 점의 중복도의 곱, 가로질러 만나는 두 곡선, lower bound for intersection multiplicity, transversal intersection of plane curves]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14H20"]
level: undergrad
summary: 두 곡선의 교점의 중복도는 그 점에서 각 곡선의 중복도의 곱 이상이고, 같은 것은 두 가장 낮은 부분에 공통인수가 없을 때이다. 복소수 위에서는 공통인 접선이 없을 때이다. 교점의 중복도가 1인 것은 두 곡선이 그 점을 단순점으로 갖고 접선이 다를 때이다.
requires: [field, total-degree-and-homogeneous-polynomials, intersection-multiplicity, multiplicity-of-a-point-on-a-curve, truncated-polynomials-at-points, subspace-sum-over-a-field, basis-extension-over-a-field, quotient-by-two-coprime-forms, homogenization, properties-of-intersection-multiplicity, binary-forms]
proof: full
sources:
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "5절 Appendix: Intersection multiplicity of algebraic curves, p.12–13, Lemma 3 (a), (e)"
    checked: original
    note: "출처의 (a)는 교점의 중복도가 1 이상인 것이 정확히 P 가 두 곡선 위에 모두 있을 때라는 것이고, (e)는 서로 다른 두 직선이 중복도 1 로 만난다는 것이다. (a)는 (1)에서 두 점의 중복도가 모두 1 이상일 때를 말하고, (e)는 (3)의 두 곡선이 직선인 경우이다."
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, Theorem 6 (Bézout's Theorem) 다음의 문단, p.9"
    checked: original
    note: "출처는 두 곡선이 점 P 에서 가로질러 만나면, 곧 접공간 사이에 포함 관계가 없으면 P 를 한 번으로 세고, 접하거나 한 곡선의 가지가 여럿 지나면 여러 번으로 센다고 말한다. 증명은 적지 않는다. (3)이 앞의 말에 해당하고, (1)과 (2)가 뒤의 말에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$이며 $F, G \in S$가 $0$이 아닌 [[total-degree-and-homogeneous-polynomials|동차다항식]]이고 $P \in \mathbb{P}^2(k)$라 하자. [[intersection-multiplicity|교점의 중복도]] $\mathsf{i}_P(F, G)$가 정해진다고 하자. $P$에서의 중복도 $\mathsf{m}_P$, 가장 낮은 부분, 단순점, 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도]]의 것이다. $p = \mathsf{m}_P(F)$, $q = \mathsf{m}_P(G)$라 하고, $M[0 : 0 : 1] = P$인 $M \in GL_3(k)$로 본 $P$에서 $F$와 $G$의 가장 낮은 부분을 $f_p, g_q \in k[X, Y]$라 하자. $f_p$는 $p$차, $g_q$는 $q$차이고 둘 다 $0$이 아닌 동차다항식이다.

1. (아래 어림) $\mathsf{i}_P(F, G) \ge pq$이다.
2. (등호) $\mathsf{i}_P(F, G) = pq$인 것은 정확히 $f_p$와 $g_q$를 모두 나누는 전체 차수 $1$ 이상의 다항식이 $k[X, Y]$에 없을 때이다.
3. (중복도가 $1$인 교점) $\mathsf{i}_P(F, G) = 1$인 것은 정확히 $P$가 $F$와 $G$ 모두의 단순점이고 $P$에서 두 곡선의 접선이 서로 다를 때이다.
4. (접선으로 하는 판정) $P$가 $F$와 $G$ 위에 모두 있다고 하자.
   - (i) $P$에서 $F$의 접선이면서 $G$의 접선인 직선이 있으면 $\mathsf{i}_P(F, G) > pq$이다.
   - (ii) $k = \mathbb{C}$이면 (i)의 역도 성립한다. 곧 $\mathsf{i}_P(F, G) = pq$인 것은 정확히 $P$에서 두 곡선에 공통인 접선이 없을 때이다.
   - (iii) $P$가 $F$의 단순점이고 $\ell$이 $P$에서 $F$의 접선이면, $\mathsf{i}_P(F, G) \ge q$이고, $\mathsf{i}_P(F, G) > q$인 것은 정확히 $\ell$이 $P$에서 $G$의 접선일 때이다. 이것은 아무 체에서나 성립한다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$, let $F, G \in S$ be nonzero homogeneous polynomials, and let $P \in \mathbb{P}^2(k)$. Suppose that the intersection multiplicity $\mathsf{i}_P(F, G)$ is defined. The multiplicity $\mathsf{m}_P$ at $P$, lowest parts, simple points and tangent lines are those of the entry on the multiplicity of a point on a curve. Let $p = \mathsf{m}_P(F)$ and $q = \mathsf{m}_P(G)$, and let $f_p, g_q \in k[X, Y]$ be the lowest parts of $F$ and $G$ at $P$ seen through a matrix $M \in GL_3(k)$ with $M[0 : 0 : 1] = P$. Both $f_p$, of degree $p$, and $g_q$, of degree $q$, are nonzero homogeneous polynomials.

1. (Lower bound) $\mathsf{i}_P(F, G) \ge pq$.
2. (Equality) $\mathsf{i}_P(F, G) = pq$ exactly when no polynomial of total degree at least $1$ in $k[X, Y]$ divides both $f_p$ and $g_q$.
3. (Intersections of multiplicity $1$) $\mathsf{i}_P(F, G) = 1$ exactly when $P$ is a simple point of both $F$ and $G$ and the tangent lines of the two curves at $P$ are different.
4. (Criterion in terms of tangent lines) Suppose that $P$ lies on both $F$ and $G$.
   - (i) If some line is a tangent line at $P$ of both $F$ and $G$, then $\mathsf{i}_P(F, G) > pq$.
   - (ii) If $k = \mathbb{C}$, the converse of (i) also holds. That is, $\mathsf{i}_P(F, G) = pq$ exactly when the two curves have no common tangent line at $P$.
   - (iii) If $P$ is a simple point of $F$ and $\ell$ is the tangent line of $F$ at $P$, then $\mathsf{i}_P(F, G) \ge q$, and $\mathsf{i}_P(F, G) > q$ exactly when $\ell$ is a tangent line of $G$ at $P$. This holds over any field.
:::

## 직관

원점을 지나는 직선 $p$개를 합친 곡선과, 원점을 지나는 다른 직선 $q$개를 합친 곡선을 생각해 봅시다. 직선 하나와 하나가 만날 때마다 $1$씩 세면 모두 $pq$번입니다. 일반 곡선은 원점 가까이에서 가장 낮은 부분, 곧 접선들을 합친 모양과 닮았으므로 적어도 $pq$번 만납니다. 접선을 함께 갖고 있으면 두 곡선은 그 방향으로 더 오래 붙어 있고 횟수가 늘어납니다.

이 그림은 가장 낮은 부분이 일차식의 곱으로 나누어질 때의 것입니다. 실수에서 $x^2 + y^2$은 나누어지지 않으므로 접선이 하나도 없습니다. 그래서 아무 체에서나 맞는 조건은 "공통인 접선이 없다"가 아니라 "가장 낮은 부분에 공통인수가 없다"입니다.

증명에서는 차수가 $p + q$ 이상인 항을 버리고 셉니다. 그러면 $af + bg$에서 $a$는 $q$차 미만의 항만, $b$는 $p$차 미만의 항만 쓰이므로 $f$와 $g$의 결합은 생각보다 적고, 남는 차원이 $pq$ 이상입니다. 가장 낮은 부분에 공통인수가 없으면 이 셈에서 겹치는 것이 하나도 없고, $p + q$차부터는 모든 다항식이 결합으로 채워져 차원이 더 늘지 않습니다.

## 증명

:::idea
$\mathsf{U}_{p+q}$에서 $f$와 $g$의 결합 전체는 $\mathsf{U}_q$와 $\mathsf{U}_p$의 원소의 짝 $(a, b)$를 $af + bg$로 보낸 상이다. 차원을 세면 몫은 $pq$차원 이상이고, 등호는 이 사상이 단사일 때이다. 단사인지는 가장 낮은 차수의 항을 비교해 $af_p + bg_q = 0$의 문제로 바꾼다. 공통인수가 있으면 핵의 원소를 직접 만든다.
:::

:::hint
$a \in \mathfrak{m}^q$이면 $af$는 몇 차 이상의 항만 갖습니까?
:::

:::hint
$f_p = wf_0$, $g_q = wg_0$이면 $g_0f - f_0g$의 $p + q - \operatorname{tdeg} w$차 부분은 무엇입니까? $w$의 차수가 $1$보다 크면 무엇을 더 곱해야 합니까?
:::

:::proof
$A = k[X, Y]$, $\mathfrak{m}^N$, $\mathsf{U}_N$은 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]]의 것이고, $\mathsf{h}_N$과 $M$으로 본 식 $f$, $g$는 교점의 중복도의 것이다. $I = fA + gA$라 하자. $j$차 동차다항식 전체에 영다항식을 넣은 $A$의 부분공간을 $A_j$로 쓴다. $j \ge 0$이면 $X^iY^{j-i}$($0 \le i \le j$)가 기저이므로 $\dim_k A_j = j + 1$이다. $A_{-1} = \{0\}$으로 두면 $j = -1$에서도 $\dim_k A_j = j + 1$이다. 점에서 곡선의 중복도의 정의에 의해 $f \in \mathfrak{m}^p$이고 $f$의 $p$차 부분이 $f_p$이며, $g \in \mathfrak{m}^q$이고 $g$의 $q$차 부분이 $g_q$이다.

**(1)** $L = p + q$라 하자. $L = 0$이면 $pq = 0$이다. $L \ge 1$이라 하자. $a \in \mathfrak{m}^q$이면 $af \in \mathfrak{m}^L$이고 $b \in \mathfrak{m}^p$이면 $bg \in \mathfrak{m}^L$이므로, $a + \mathfrak{m}^q$을 $af + \mathfrak{m}^L$으로 보내는 선형사상 $\alpha_1 : \mathsf{U}_q \to \mathsf{U}_L$과 $b + \mathfrak{m}^p$을 $bg + \mathfrak{m}^L$으로 보내는 선형사상 $\alpha_2 : \mathsf{U}_p \to \mathsf{U}_L$이 있다. $I$의 원소의 잉여류 전체는 두 상의 합 $\operatorname{Ran} \alpha_1 + \operatorname{Ran} \alpha_2$이다. 두 상의 기저를 이어 붙인 열이 이 합을 생성하므로([[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (3)) 그 차원은 $\dim_k \mathsf{U}_q + \dim_k \mathsf{U}_p$ 이하이다. 그러므로
$$
\begin{aligned}
2\mathsf{h}_L(I) &\ge L(L + 1) \\
&\quad - q(q + 1) - p(p + 1) \\
&= 2pq
\end{aligned}
$$
이다. 교점의 중복도의 (1)의 (i)과 (4)에 의해 $\mathsf{h}_L(I) \le \mathsf{i}_P(F, G)$이므로 (1)이 나온다.

이 계산에서 다음도 나온다.

(ㄱ) $\mathsf{h}_L(I) = pq$인 것은 정확히 $a, b \in A$이고 $af + bg \in \mathfrak{m}^L$이면 늘 $a \in \mathfrak{m}^q$이고 $b \in \mathfrak{m}^p$일 때이다.

등호는 정확히 $\dim_k(\operatorname{Ran} \alpha_1 + \operatorname{Ran} \alpha_2) = \dim_k \mathsf{U}_q + \dim_k \mathsf{U}_p$일 때이다. $\mathsf{U}_q$의 기저를 $\alpha_1$로, $\mathsf{U}_p$의 기저를 $\alpha_2$로 옮겨 이어 붙인 열의 길이는 이 수이고 이 열은 합을 생성하므로, [[basis-extension-over-a-field|기저로 늘리기]]의 (1), (3)에 의해 등호는 이 열이 일차독립인 것과 같다. 이것은 (ㄱ)의 오른쪽 조건이다. $L = 0$이면 (ㄱ)의 양쪽이 모두 성립한다.

**(2)** *공통인수가 없으면 같다.* $f_p$와 $g_q$가 차수 $1$ 이상인 공통인수를 갖지 않는다고 하자. $af + bg \in \mathfrak{m}^L$이고 $a \notin \mathfrak{m}^q$이거나 $b \notin \mathfrak{m}^p$이라 하자. $a \notin \mathfrak{m}^q$이면 $a$의 $0$이 아닌 가장 낮은 동차 부분의 차수는 $q$보다 작고, $b \notin \mathfrak{m}^p$이면 $b$의 그런 차수는 $p$보다 작다. $a \ne 0$일 때 그 차수에 $p$를 더한 수와 $b \ne 0$일 때 그 차수에 $q$를 더한 수 가운데 가장 작은 것을 $l$이라 하면 $l < L$이다. $af + bg$의 $l$차 부분은 $a_{(l-p)}f_p + b_{(l-q)}g_q$이고($l < p$이면 앞의 항이, $l < q$이면 뒤의 항이 없는 것으로 본다) 두 계수 $a_{(l-p)}$, $b_{(l-q)}$ 가운데 적어도 하나는 $0$이 아니다. $af + bg \in \mathfrak{m}^L$이므로 이 부분은 $0$이다. [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]의 (1)의 (ii)에 의해 $a_{(l-p)} = cg_q$, $b_{(l-q)} = -cf_p$인 $c \in A$가 있고 $c \ne 0$이다. $g_q \ne 0$이므로 $a_{(l-p)} \ne 0$이고 그 차수 $l - p$는 $q$ 이상이다. 그래서 $l \ge L$이 되어 모순이다. (ㄱ)에 의해 $\mathsf{h}_L(I) = pq$이다.

이제 $\mathfrak{m}^L \subseteq I + \mathfrak{m}^{L+1}$임을 보인다. $\{af_p + bg_q : a \in A_q,\ b \in A_p\}$는 $A_L$의 부분공간이다. $(a, b)$에서 $af_p = -bg_q$이면 같은 항목의 (1)의 (ii)에 의해 $a = cg_q$, $b = -cf_p$인 $c \in A$가 있고, 차수를 비교하면 $c$는 상수이다. 그러므로 두 부분공간 $\{af_p : a \in A_q\}$와 $\{bg_q : b \in A_p\}$의 교집합은 $f_pg_q$의 상수배 전체인 $1$차원 공간이다. 앞의 것의 차원은 $q + 1$이고 뒤의 것의 차원은 $p + 1$이다. 뒤의 것의 기저를 $f_pg_q$로 시작하게 잡고 $f_pg_q$를 뺀 $p$개가 생성하는 부분공간을 $T$라 하면, $T$와 앞의 것의 교집합은 $\{0\}$이고 체 위의 부분공간의 합과 교집합의 (5)의 (iii)에 의해 합의 차원은 $q + 1 + p = L + 1 = \dim_k A_L$이다. 따라서 $A_L$의 모든 원소는 $af_p + bg_q$($a \in A_q$, $b \in A_p$) 꼴이고, $af + bg - (af_p + bg_q) \in \mathfrak{m}^{L+1}$이므로 $I + \mathfrak{m}^{L+1}$에 속한다. $\mathfrak{m}^L$의 원소는 $A_L$의 원소와 $\mathfrak{m}^{L+1}$의 원소의 합이므로 원하는 포함 관계를 얻는다. 그래서 $\mathsf{h}_{L+1}(I) = \mathsf{h}_L(I) = pq$이고 $\mathsf{i}_P(F, G) = pq$이다.

*공통인수가 있으면 크다.* 차수가 $1$ 이상인 $w$가 $f_p$와 $g_q$를 모두 나눈다고 하자. $f_p = wf_0$, $g_q = wg_0$이라 하면 [[homogenization|동차화]]의 (4)에 의해 $w$, $f_0$, $g_0$은 모두 동차이다. $\epsilon = \operatorname{tdeg} w \ge 1$이라 하면 $\operatorname{tdeg} g_0 = q - \epsilon$, $\operatorname{tdeg} f_0 = p - \epsilon$이다. $a = X^{\epsilon-1}g_0$, $b = -X^{\epsilon-1}f_0$이라 하자. $g_0f - f_0g$의 $p + q - \epsilon$차 부분은 $g_0wf_0 - f_0wg_0 = 0$이고 더 낮은 부분도 $0$이므로 $g_0f - f_0g \in \mathfrak{m}^{L-\epsilon+1}$이다. 따라서 $af + bg \in \mathfrak{m}^L$이다. $a$는 $0$이 아니고 차수가 $q - 1$이므로 $a \notin \mathfrak{m}^q$이다. (ㄱ)에 의해 $\mathsf{h}_L(I) \ne pq$이고, (1)의 증명에 의해 $\mathsf{h}_L(I) \ge pq$이므로 $\mathsf{i}_P(F, G) \ge \mathsf{h}_L(I) > pq$이다.

**(3)** $\mathsf{i}_P(F, G) = 1$이라 하자. [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (1)에 의해 $P$는 두 곡선 위에 모두 있고 $p, q \ge 1$이다. (1)에 의해 $pq \le 1$이므로 $p = q = 1$이고 (2)에 의해 $1$차 동차다항식 $f_1$과 $g_1$에 공통인수가 없다. 점에서 곡선의 중복도의 (5)의 (i)에 의해 $P$에서 $F$의 접선은 $f_1$로 정해지는 직선 하나이고 $G$의 접선은 $g_1$로 정해지는 직선 하나이다. $g_1$이 $f_1$의 상수배가 아니므로 두 직선은 다르다. 거꾸로 $p = q = 1$이고 접선이 다르면 $f_1$과 $g_1$은 서로 상수배가 아니다. $f_1$을 나누는 차수 $1$ 이상의 다항식은 $f_1$의 상수배이므로 $f_1$과 $g_1$에는 공통인수가 없고, (2)에 의해 $\mathsf{i}_P(F, G) = 1$이다.

**(4)** $p, q \ge 1$이다. (i) 점에서 곡선의 중복도의 (5)의 (i)에 의해 $P$를 지나는 직선은 직선 $ax + by = 0$($(a, b) \ne (0, 0)$)을 $M$으로 옮긴 것이고, 이것이 $F$와 $G$의 접선이면 $aX + bY$가 $f_p$와 $g_q$를 모두 나눈다. (2)를 쓴다. (ii) $f_p$와 $g_q$를 모두 나누는 $w$가 있고 $\operatorname{tdeg} w \ge 1$이면, $w$는 동차이고 $k = \mathbb{C}$이므로 [[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (4)의 (iii)에 의해 $w$에는 영점 $[s : t]$가 있다. $f_p(s, t) = g_q(s, t) = 0$이므로 점에서 곡선의 중복도의 (5)의 (i)의 직선 $\ell_{s,t}$는 두 곡선의 공통인 접선이다. (iii) $p = 1$이므로 (1)에 의해 $\mathsf{i}_P(F, G) \ge q$이다. $f_1$은 기약원이므로 (2)에 의해 $\mathsf{i}_P(F, G) > q$인 것은 정확히 $f_1 \mid g_q$일 때이고, 점에서 곡선의 중복도의 (5)의 (i)에 의해 정확히 $f_1$로 정해지는 직선 $\ell$이 $G$의 접선일 때이다.
:::

## 예시와 반례

:::example[마디점과 직선]
$2 \ne 0$인 체에서 $F = Y^2Z - X^3 - X^2Z$와 $P = [0 : 0 : 1]$을 봅시다. $\mathsf{m}_P(F) = 2$이고 가장 낮은 부분은 $Y^2 - X^2 = (Y - X)(Y + X)$입니다. $P$를 지나는 직선 $L$에서는 $\mathsf{m}_P(L) = 1$이므로 $\mathsf{i}_P(L, F) \ge 2$이고, $2$보다 큰 것은 $L$이 접선 $y = x$나 $y = -x$의 식일 때뿐입니다. $L = Y - X$에서는 [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (6)에 의해 $x^2 - x^3 - x^2 = -x^3$에서 $3$을 읽습니다.
:::

:::example[두 첨점]
$F = Y^2Z - X^3$과 $G = X^2Z - Y^3$은 $P = [0 : 0 : 1]$에서 가장 낮은 부분이 $Y^2$과 $X^2$이고 공통인수가 없습니다. 두 점의 중복도가 $2$이므로 $\mathsf{i}_P(F, G) = 4$입니다.
:::

:::counterexample[$\mathbb{R}$에서 공통인 접선이 없는데 등호가 깨지는 경우]
$\mathbb{R}$ 위에서 $F = (X^2 + Y^2)Z + X^3$과 $G = X^2 + Y^2$을 $P = [0 : 0 : 1]$에서 봅시다. 가장 낮은 부분이 모두 $X^2 + Y^2$이고 이것은 $\mathbb{R}^2$에서 $(0, 0)$에서만 $0$이므로 두 곡선에는 $P$에서의 접선이 하나도 없습니다. 그러나 $F = ZG + X^3$이므로 교점의 중복도의 성질의 (3), (4)에 의해 $\mathsf{i}_P(G, F) = 3\,\mathsf{i}_P(G, X) = 6$이고 $pq = 4$보다 큽니다. (4)의 (ii)에서 $k = \mathbb{C}$를 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathsf{i}_P(F, G) = 2$이면 $P$에서 두 곡선의 중복도는 무엇입니까?]
$(1, 1)$이거나 $(1, 2)$, $(2, 1)$입니다. $P$는 두 곡선 위에 있으므로 $p, q \ge 1$이고 $pq \le 2$입니다. $(1, 1)$이면 등호가 성립하지 않으므로 두 접선이 같습니다. $(1, 2)$이면 등호가 성립하므로 $F$의 접선은 $G$의 접선이 아닙니다.
:::

:::check[두 곡선이 모두 $P$를 특이점으로 가지면 $\mathsf{i}_P(F, G)$는 얼마 이상입니까?]
정해진다면 $4$ 이상입니다. $p, q \ge 2$이므로 (1)에서 나옵니다. 두 첨점의 예에서처럼 꼭 $4$일 수 있습니다.
:::
