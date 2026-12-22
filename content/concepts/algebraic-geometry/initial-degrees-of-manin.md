---
title: 점의 개수와 처음 두 차수
title_en: The Number of Points and the First Two Degrees
aliases: [매닌의 처음 두 차수, d₋₁ 과 점의 개수, initial degrees of Manin's sequence]
kind: lemma
field: algebraic-geometry
msc: ["11G20", "14H52"]
level: undergrad
proof: full
summary: 유리함수체 위의 비튼 곡선의 점의 열에서 0번째 점의 차수는 q 이고, −1번째 점의 차수는 원래 타원곡선의 점의 개수와 같다. −1번째 점의 x좌표를 분수로 적었을 때 약분되는 일차식을 x³ + ax + b 의 값이 0 인 곳과 제곱이 아닌 곳에서 세어 증명한다.
requires: [polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, irreducible-polynomial, divisibility-in-integral-domains, unique-factorization-of-polynomials, uniqueness-when-irreducibles-are-prime, product-over-a-finite-set-in-a-commutative-ring, squares-in-a-finite-field, elliptic-curve, cubic-multiple-root-criterion, addition-on-elliptic-curve, x-coordinates-of-sum-and-difference, point-count-by-quadratic-character, quadratic-twist-point-count, twisted-curve-over-rational-functions, degree-recurrence-of-manin]
sources:
  - ref: ruiz-duarte-top-hasse-weil
    loc: "1절 Manin's proof of the Hasse inequality for genus one, p.2; 3절의 Proposition 3.2 의 증명 (p.6), Proposition 3.5 와 그 증명 (pp.7–8), Proposition 3.6 (p.8)"
    checked: original
    note: "1절은 d_n = n² + (q + 1 − #E(F_q))n + q 를 적지만 d_{−1} 의 값을 따로 계산하지 않는다. 종수 2 인 곡선에 대한 Proposition 3.5 가 δ_{−1} = #H(F_q) + q + 1 을, F_q 의 원소 α 마다 f(α) 가 0 이 아닌 제곱인 경우, 0 인 경우, 제곱이 아닌 경우로 나누어 x − α 가 약분되는 횟수(0번, 1번, 2번)를 세어 증명한다. 이 항목의 (4)와 증명은 그 세는 방법을 타원곡선에 쓴 것이다. Proposition 3.6 (p.8)의 δ₁ = 3(q + 1) − #H(F_q) 는 예시 '1번째 차수' 의 d₁ = 2q + 2 − N 에 해당하는 종수 2 의 식이고, 분자의 마지막 항의 부호만 바뀐다고 적는다. 같은 예시가 쓰는, 곡선과 비튼 곡선의 점의 개수의 합이 2q + 2 라는 것은 종수 2 인 곡선에 대하여 p.6 에 있다. 출처는 f(α) = 0 일 때 약분이 한 번뿐임을 f 에 중근이 없다는 것에서 얻으며(p.8), 반례 '중근이 있는 삼차식에서 약분이 늘어나는 곳'은 그 가정이 없는 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$, $q = 2m + 1$, $(a, b)$, $F[T]$, $g = T^3 + aT + b$, $K$, $\iota$, $\gamma$, 점 $Q_0$과 $P_n$, 줄인 비, $d_n$은 [[twisted-curve-over-rational-functions|유리함수체 위의 비튼 곡선]]의 것이다. $F$의 부분집합 $Z$, $W$, $V$와 $u = |Z|$, $w = |W|$, $v = |V|$는 [[point-count-by-quadratic-character|제곱 판정값으로 세는 점의 개수]]의 것이다. 곧 $c \in F$에 대하여 $g(c)$가 $0$이면 $c \in Z$, $0$이 아닌 제곱이면 $c \in W$, 제곱이 아니면 $c \in V$이다. [[polynomial-ring|다항식환]] $F[T]$에서
$$
\begin{aligned}
L &= T^q - T, \\
h &= T^{2q+1} + T^{q+2} + aT^q \\
&\qquad + 2g^{m+1} + aT + 2b
\end{aligned}
$$
라 하고, [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]으로
$$
G = \prod_{c \in Z} (T - c) \cdot \prod_{c \in V} (T - c)^2
$$
이라 한다. $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]이다.

1. (0번째 차수) $d_0 = q$이다.
2. ($P_{-1}$의 $x$좌표) $L \ne 0$이고 $L = \prod_{c \in F} (T - c)$이다. 또
   $$
   h = g(g^m + 1)^2 - (T + T^q)L^2
   $$
   이고, $P_{-1} = P_0 - Q_0$은 좌표를 갖는 점이며 $(\gamma\iota(h), \iota(L^2))$은 $P_{-1}$의 [[x-coordinates-of-sum-and-difference|x좌표의 비]]이다. $h$는 차수가 $2q + 1$인 모닉 다항식이다.
3. (약분) $h = Gh_1$, $L^2 = GL_1$인 $h_1, L_1 \in F[T]$가 하나씩 있고, $(h_1, L_1)$은 $P_{-1}$의 줄인 비이다. $\deg h_1 = 1 + u + 2w$이고 $\deg L_1 = u + 2w$이다.
4. ($-1$번째 차수) $d_{-1} = |E_{a,b}(F)|$이다.
:::

:::english
We use the notation of the twisted curve over the field of rational functions, and the subsets $Z$, $W$, $V$ of $F$ with $u = |Z|$, $w = |W|$, $v = |V|$ from counting points by the quadratic character: for $c \in F$ we have $c \in Z$ if $g(c) = 0$, $c \in W$ if $g(c)$ is a nonzero square, and $c \in V$ if $g(c)$ is not a square. In $F[T]$ put
$$
\begin{aligned}
L &= T^q - T, \\
h &= T^{2q+1} + T^{q+2} + aT^q \\
&\qquad + 2g^{m+1} + aT + 2b, \\
G &= \prod_{c \in Z} (T - c) \cdot \prod_{c \in V} (T - c)^2.
\end{aligned}
$$

1. (The degree at $0$) $d_0 = q$.
2. (The $x$-coordinate of $P_{-1}$) We have $L \ne 0$ and $L = \prod_{c \in F} (T - c)$. Moreover
   $$
   h = g(g^m + 1)^2 - (T + T^q)L^2,
   $$
   the point $P_{-1} = P_0 - Q_0$ has coordinates, and $(\gamma\iota(h), \iota(L^2))$ is a ratio for its $x$-coordinate. The polynomial $h$ is monic of degree $2q + 1$.
3. (Cancellation) There are unique $h_1, L_1 \in F[T]$ with $h = Gh_1$ and $L^2 = GL_1$, and $(h_1, L_1)$ is a reduced ratio of $P_{-1}$. We have $\deg h_1 = 1 + u + 2w$ and $\deg L_1 = u + 2w$.
4. (The degree at $-1$) $d_{-1} = |E_{a,b}(F)|$.
:::

## 직관

점을 세는 일이 다항식의 약분을 세는 일로 바뀝니다. $P_0$의 $X$좌표는 $T^q$, $Q_0$의 $X$좌표는 $T$이므로 $P_0 - Q_0$을 기울기로 계산하면 분모에 $(T^q - T)^2$이 생깁니다. $T^q - T$의 근은 $F$의 원소 전부이고, 그래서 분모에는 $F$의 원소 $c$마다 $(T - c)^2$이 하나씩 들어 있습니다.

이 가운데 얼마가 약분되는지는 $g(c)$의 값이 정합니다. 분자는 $T = c$에서 $g(c)(g(c)^m + 1)^2$과 같고, $g(c)^m$은 $g(c)$가 $0$이 아닌 제곱이면 $1$, 제곱이 아니면 $-1$입니다.

| $g(c)$ | $x = c$인 점 | 약분되는 횟수 | 분모에 남는 횟수 |
|---|---|---|---|
| $0$이 아닌 제곱 | 2개 | 0번 | 2번 |
| $0$ | 1개 | 1번 | 1번 |
| 제곱이 아님 | 0개 | 2번 | 0번 |

분모에 남는 횟수가 $x = c$인 점의 개수와 꼭 맞습니다. 그래서 약분한 분모의 차수는 좌표를 갖는 점의 개수이고, 분자의 차수는 그보다 $1$이 큽니다. 그 $1$이 무한원점의 몫입니다.

## 증명

:::idea
기울기 공식으로 $P_0 + (-Q_0)$의 $x$좌표를 적고, $c \in F$마다 $T - c$가 분자 $h$를 몇 번 나누는지 센다. $c \in Z$에서 정확히 한 번이라는 데에 삼차식이 중근을 갖지 않는다는 것이 쓰인다.
:::

:::hint
$c \in Z$이면 $h = (T - c)S$로 적고 $S(c)$를 계산해 보라. $m \ge 1$이라 $g(c)^m = 0$이다.
:::

:::proof
$F$의 원소 $c$에서의 값은 [[evaluation-homomorphism|대입 준동형]]의 것이다. $T - c$는 [[irreducible-polynomial|기약 다항식]]의 (3)과 (1)에 의해 $F[T]$의 기약원이고, [[unique-factorization-of-polynomials|체 위의 다항식의 유일 분해]]의 (1)과 [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 기약원은 모두 소원이다.

**1의 증명.** $(T^q, 1)$이 $P_0$의 줄인 비이므로 $d_0 = q$이다.

**2의 증명.** *$L$.* $L$과 $\prod_{c \in F} (T - c)$는 둘 다 차수가 $q$인 모닉 다항식이므로(가환환 값의 유한집합 위의 곱의 (10)) 그 차는 $0$이거나 차수가 $q - 1$ 이하이다. [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (7)에 의해 두 다항식은 $F$의 $q$개의 원소에서 모두 값이 $0$이므로, [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (5)에 의해 같다.

*$h$의 다른 꼴.* 유리함수체 위의 비튼 곡선의 (2)와 $q = 2m + 1$에 의해
$$
\begin{aligned}
g(g^m + 1)^2 &= g^q + 2g^{m+1} + g \\
&= T^{3q} + aT^q + b \\
&\qquad + 2g^{m+1} + g
\end{aligned}
$$
이고
$$
\begin{aligned}
(T + T^q)L^2 &= T^{3q} - T^{2q+1} \\
&\qquad - T^{q+2} + T^3
\end{aligned}
$$
이다. 앞의 것에서 뒤의 것을 빼고 $g - T^3 = aT + b$를 쓰면 $h$를 얻는다.

*차수.* $h$의 정의에서 $T^{2q+1}$ 다음의 항들은 각각 $0$이거나 차수가 $q + 2$, $q$, $3m + 3$, $1$, $0$ 이하이다. $q > 1$이므로 $q + 2 < 2q + 1$이고, $m \ge 1$이므로 $3m + 3 < 4m + 3 = 2q + 1$이다. 따라서 $h$는 차수가 $2q + 1$인 모닉 다항식이다.

*$P_{-1}$.* $-Q_0 = (\gamma t, -\gamma^2)$이다. $P_0$의 $x$좌표 $\gamma t^q$와 $-Q_0$의 $x$좌표 $\gamma t$의 차는 $\gamma\iota(L) \ne 0$이므로 $P_0 \ne -(-Q_0)$이다. [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)에 의해 $P_{-1} = P_0 + (-Q_0)$은 좌표를 갖는 점이고, 두 점의 기울기는
$$
\lambda = \frac{\gamma^{m+2} + \gamma^2}{\gamma\iota(L)} = \frac{\gamma(\gamma^m + 1)}{\iota(L)}
$$
이며 $x$좌표는
$$
\begin{aligned}
&\lambda^2 - \gamma t^q - \gamma t \\
&\ = \gamma\,\frac{\gamma(\gamma^m + 1)^2 - (t + t^q)\iota(L)^2}{\iota(L)^2} \\[1ex]
&\ = \frac{\gamma\iota(h)}{\iota(L^2)}
\end{aligned}
$$
이다.

**3의 증명.** *단계 1. $T - c$가 $h$를 나누는 횟수.* $c \in F$라 하자. $L(c) = 0$이므로 (2)에 의해
$$
h(c) = g(c)\bigl(g(c)^m + 1\bigr)^2
$$
이고, 유한체의 제곱인 원소의 (2)에 의해 $g(c)^m$은 $c \in Z$, $W$, $V$에 따라 $0$, $1$, $-1$이다.

- $c \in W$이면 $h(c) = 4g(c) \ne 0$이다([[elliptic-curve|타원곡선의 방정식]]의 (1)).
- $c \in V$이면 $c$는 $g^m + 1$과 $L$의 근이므로 $T - c$가 둘을 나누고, (2)의 식에서 $(T - c)^2 \mid h$이다.
- $c \in Z$이면 $h = (T - c)S$이고 $S(c) \ne 0$인 $S \in F[T]$가 있다. $b = -c^3 - ac$이므로
  $$
  g = (T - c)(T^2 + cT + c^2 + a)
  $$
  이다. $L = (T - c)L'$으로 적으면
  $$
  \begin{aligned}
  S &= (T^2 + cT + c^2 + a) \\
  &\qquad\quad \cdot (g^m + 1)^2 \\
  &\qquad - (T + T^q)(T - c)L'^2
  \end{aligned}
  $$
  로 $h = (T - c)S$이고, $S(c) = (3c^2 + a)(0 + 1)^2 = 3c^2 + a$이다. 이것은 [[cubic-multiple-root-criterion|x³ + ax + b 의 중근과 4a³ + 27b²]]의 (3)(i)에 의해 $0$이 아니다.

*단계 2. $G \mid h$이다.* $c \in Z$이면 $\varepsilon_c = 1$, $c \in V$이면 $\varepsilon_c = 2$라 하자. $A \subseteq Z \cup V$이면 $G_A = \prod_{c \in A} (T - c)^{\varepsilon_c}$이 $h$를 나눈다는 것을 $|A|$에 대한 귀납법으로 보인다. $A = \emptyset$이면 $G_A = 1$이다. $c \in (Z \cup V) - A$이고 $h = G_A k$라 하자. $c \notin A$이므로 $G_A(c) \ne 0$이다. 단계 1에 의해 $h(c) = 0$이므로 $k(c) = 0$이고 $k = (T - c)k'$이다. $\varepsilon_c = 2$이면 $h = (T - c)G_A k'$이 $(T - c)^2$으로 나누어지므로 $T - c \mid G_A k'$이고, 같은 까닭으로 $k'(c) = 0$이어서 $(T - c)^2 \mid k$이다. 어느 경우에나 $G_A(T - c)^{\varepsilon_c}$은 $h$를 나눈다. $A = Z \cup V$이면 $G_A = G$이다.

*단계 3. 몫과 차수.* $F$는 서로소인 $Z$, $W$, $V$의 합집합이므로 $L^2 = GL_1$이고
$$
L_1 = \prod_{c \in Z} (T - c) \cdot \prod_{c \in W} (T - c)^2
$$
이다. $F[T]$는 정역이고 $G \ne 0$이므로 $h_1$과 $L_1$은 하나씩이다. $\deg G = u + 2v$이고 $u + w + v = q$이므로
$$
\begin{aligned}
\deg h_1 &= 2q + 1 - u - 2v \\
&= 1 + u + 2w, \\
\deg L_1 &= u + 2w
\end{aligned}
$$
이다.

*단계 4. 줄인 비이다.* $\iota(G) \ne 0$이고 $\gamma\iota(h) = \iota(G)\gamma\iota(h_1)$, $\iota(L^2) = \iota(G)\iota(L_1)$이므로 합과 차의 x좌표의 (1)(ii)에 의해 $(\gamma\iota(h_1), \iota(L_1))$도 $P_{-1}$의 $x$좌표의 비이다. [[divisibility-in-integral-domains|기약원]] $\pi$가 $h_1$과 $L_1$을 모두 나눈다고 하자. $\pi$는 소원이므로 $L_1$의 인수인 어떤 $T - c$, $c \in Z \cup W$를 나누고, $T - c$가 기약원이므로 $\pi$는 $T - c$와 연관원이다. 따라서 $T - c \mid h_1$이다. $c \in W$이면 $h(c) = G(c)h_1(c) = 0$이 되어 단계 1에 어긋난다. $c \in Z$이면 $T - c$가 $G$와 $h_1$을 모두 나누므로 $(T - c)^2 \mid h = (T - c)S$이고 $S(c) = 0$이 되어 단계 1에 어긋난다. 그러므로 $(h_1, L_1)$은 줄인 비이다.

**4의 증명.** (3)에 의해 $d_{-1}$은 $1 + u + 2w$와 $u + 2w$ 가운데 큰 것이므로 $1 + u + 2w$이고, 제곱 판정값으로 세는 점의 개수의 (2)에 의해 이것은 $|E_{a,b}(F)|$이다.
:::

## 예시와 반례

:::example[원소가 5개인 체에서 약분 세기]
$F = \mathbb{Z}_5$, $a = b = 1$이면 $T = 0, 1, 2, 3, 4$에서 $g$의 값은 $1, 3, 1, 1, 4$입니다. $1$과 $4$는 제곱이고 $3$은 제곱이 아니므로 $Z = \emptyset$, $W = \{0, 2, 3, 4\}$, $V = \{1\}$입니다. $h$의 차수는 $11$이고 $G = (T - 1)^2$이므로 $\deg h_1 = 9$, $\deg L_1 = 8$입니다. 점은 $x = 0, 2, 3, 4$마다 둘씩과 $\mathbf{o}$로 $9$개입니다.
:::

:::example[1번째 차수]
[[degree-recurrence-of-manin|매닌의 차수 등식]]을 $n = 0$에서 쓰면 $d_1 = 2d_0 + 2 - d_{-1} = 2q + 2 - |E_{a,b}(F)|$입니다. [[quadratic-twist-point-count|비튼 곡선의 점의 개수]]의 (3)에 의해 이것은 $(a, b)$를 $F$의 제곱이 아닌 원소로 비튼 곡선의 점의 개수입니다. $P_0 + Q_0$을 직접 계산하면 $g^m + 1$ 자리에 $g^m - 1$이 들어가서, 약분이 두 번 일어나는 곳이 $V$에서 $W$로 바뀝니다.
:::

:::counterexample[중근이 있는 삼차식에서 약분이 늘어나는 곳]
$F = \mathbb{Z}_5$에서 $a = b = 0$, $g = T^3$이면 $4a^3 + 27b^2 = 0$입니다. $Z = \{0\}$인데, $h = T^{11} + T^7 + 2T^9$은 $T$로 일곱 번 나누어지고 $L^2$은 $T$로 두 번 나누어지므로 $T = 0$에서 한 번이 아니라 두 번 약분됩니다. $c \in Z$에서 정확히 한 번 약분된다는 데에 $3c^2 + a \ne 0$이 쓰였습니다.
:::

## 확인 질문

:::check[$x^3 + ax + b$의 값이 $F$의 모든 원소에서 제곱이 아니라면 $(h_1, L_1)$은 무엇인가?]
$Z = W = \emptyset$, $V = F$이므로 $G = \prod_{c \in F}(T - c)^2 = L^2$이고 $L_1 = 1$, $\deg h_1 = 1$입니다. 이때 점은 $\mathbf{o}$뿐이고 $d_{-1} = 1$입니다. 이것은 (3)의 식에 그런 경우를 넣어 본 것이고, 그런 곡선이 실제로 있는지는 다른 문제입니다.
:::

:::check[$\deg h = 2q + 1$에서 $m \ge 1$은 어디에 쓰이는가?]
$2g^{m+1}$의 차수 $3m + 3$이 $2q + 1 = 4m + 3$보다 작다는 데에 쓰입니다. $m = 0$이면 두 차수가 같아집니다. $m \ge 1$은 $c \in Z$에서 $g(c)^m = 0$이라는 데에도 쓰입니다.
:::
