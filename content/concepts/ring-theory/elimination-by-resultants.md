---
title: 종결식으로 변수 줄이기
title_en: Eliminating a Variable by Resultants
aliases: [종결식 소거, 종결식과 공통 영점, elimination by resultants]
kind: theorem
field: ring-theory
msc: ["13P15", "14Q99"]
level: undergrad
proof: full
summary: 여러 변수의 두 다항식을 마지막 변수의 다항식으로 보고 종결식을 구하면 변수가 하나 적은 다항식을 얻는다. 두 다항식의 공통 영점의 앞 좌표는 종결식의 영점이고, 최고차계수가 사라지지 않는 점에서는 거꾸로 앞 좌표를 공통 영점으로 이을 수 있음을 증명한다. 종결식이 영다항식일 조건과, 동차다항식의 종결식이 동차다항식이라는 것도 보인다.
requires: [function, mathematical-induction, ring, ring-homomorphism, field, unique-factorization-domain, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, splitting-field, polynomials-and-polynomial-functions, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, total-degree-and-homogeneous-polynomials, matrix-over-a-ring, determinant-over-a-commutative-ring, sylvester-matrix-and-resultant, resultant-and-common-factors]
sources:
  - ref: stevens-early-proofs-nullstellensatz
    loc: "Appendix A. The resultant, Proposition A.4 와 그 앞뒤 문단 (p.30); 4. Kronecker’s elimination theory (p.14–15)"
    checked: original
    note: "출처는 계수가 변수이어서 특정한 값을 넣을 수 있을 때 두 최고차계수가 함께 0 이 되는 일이 생긴다고 적고, 종결식이 0 인 것은 공통인수가 있거나 두 다항식 모두에서 최고차계수가 0 인 것이라고 한다. (3)이 이 두 경우를 앞 좌표의 점마다 나누어 말한 것이다. 4절은 여러 다항식에서 부정원 하나를 종결식으로 없애는 크로네커의 방법을 적는다. 종결식의 계수가 처음 다항식들의 아이디얼에 든다는 것이 (2)의 등식을 쓴 것이고, 줄어든 연립방정식의 해가 처음 연립방정식의 해로 이어진다는 것이 (3)의 (ii)에 해당한다. 출처는 좌표를 일반적으로 바꾸어 다항식이 없앨 부정원에 관하여 정칙(regular)이 되게 한다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.8 Hilbert’s Nullstellensatz (HNS 1′: Classical Version) 의 증명 (p.9)"
    checked: original
    note: "출처는 대수적으로 닫힌 체 위의 아이디얼 𝔞 에 든, X_n 에 대하여 모닉인 g 와 다른 원소 f 의 X_n 에 관한 종결식이 𝔞 에 들고 X_n 을 품지 않는다는 것을 쓴다. 이것이 (2)의 등식에 해당한다. 앞 좌표의 점 a′ 를 넣었을 때 f 가 상수 1 이 된다면 a′ 에서 종결식의 값이 1 이 되는데, a′ 가 𝔞 에 든 X_n 없는 다항식의 영점이라는 것과 어긋난다는 논법이다. 종결식에 앞 좌표를 넣는 단계가 (1)에 해당한다. 공통 영점은 (3)처럼 종결식이 0 이라는 것에서 얻지 않고, 한 변수 다항식환의 아이디얼이 원소 하나로 생성된다는 것에서 얻는다."
  - ref: mathlib4-polynomial-discriminant
    loc: "Mathlib/RingTheory/Polynomial/Resultant/Basic.lean:138 (resultant_map_map), 879 (exists_mul_add_mul_eq_C_resultant)"
    checked: original
    note: "계수를 환 준동형으로 옮긴 두 다항식의 종결식이 종결식을 옮긴 것이라는 정리(형식적 차수는 그대로 둔다)를 앞 좌표의 대입에 쓴 것이 (1)이다. (5)와 그 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $s \ge 1$이며
$$
\begin{aligned}
P &= k[X_1, \dots, X_s], \\
B &= k[X_1, \dots, X_{s-1}]
\end{aligned}
$$
이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 환 동형사상 $\operatorname{sep} : P \to B[X]$, 단사 준동형 $\varepsilon : B \to P$, $a \in k^{s-1}$에 대한 $f(a, \cdot) \in k[X]$, $X_s$에 대한 차수 $\deg_s$는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 것이다. $\operatorname{sep} f$는 $f$를 $X_s$의 다항식으로 보고 $X_s$를 $X$로 쓴 것이고, $f(a, \cdot)$은 앞의 $s - 1$개 부정원에 $a$를 넣은 것이다. 영점과 $f^\varphi$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다.

$m$, $n$이 $m + n \ge 1$인 $0$ 이상인 정수이고, $f, g \in P$이며 $f$는 $0$이거나 $\deg_s f \le m$, $g$는 $0$이거나 $\deg_s g \le n$이라 하자. $a_m = \operatorname{coef}_m(\operatorname{sep} f)$, $b_n = \operatorname{coef}_n(\operatorname{sep} g)$로 두고, [[sylvester-matrix-and-resultant|종결식]]
$$
\varrho = \mathfrak{R}_{m,n}(\operatorname{sep} f, \operatorname{sep} g) \in B
$$
를 정한다. 다음이 성립한다. $a \in k^{s-1}$이고, 길이 $s - 1$인 열 $a$ 뒤에 $t$를 붙인 길이 $s$인 열을 $(a, t)$로 쓴다.

1. (값 넣기) $\varrho(a) = \mathfrak{R}_{m,n}(f(a, \cdot), g(a, \cdot))$이다. $E$가 체이고 $\varphi : k \to E$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, $f^\varphi$와 $g^\varphi$로 같은 $m$, $n$에 관하여 만든 $E[X_1, \dots, X_{s-1}]$의 종결식은 $\varrho^\varphi$이다.
2. (공통 영점의 앞 좌표) $uf + vg = \varepsilon(\varrho)$인 $u, v \in P$가 있다. 따라서 $t \in k$이고 $f(a, t) = g(a, t) = 0$이면 $\varrho(a) = 0$이다.
3. (공통 영점으로 잇기) $\varrho(a) = 0$이라 하자.
   - (i) $a_m(a) \ne 0$이거나 $b_n(a) \ne 0$이면, 체 $E$와 $\varphi(1) = 1$인 환 준동형 $\varphi : k \to E$, $t \in E$가 있어 $(\varphi(a), t)$가 $f^\varphi$와 $g^\varphi$의 공통 영점이다. 여기서 $\varphi(a) = (\varphi(a_1), \dots, \varphi(a_{s-1}))$이다.
   - (ii) $a_m(a) \ne 0$이고 $f(a, \cdot)$이 $k$에서 [[splitting-field|분해되면]], $f(a, t) = g(a, t) = 0$인 $t \in k$가 있다. $b_n(a) \ne 0$이고 $g(a, \cdot)$이 $k$에서 분해될 때도 그렇다. $k = \mathbb{C}$이면 분해된다는 조건은 늘 채워진다.
   - (iii) (잇지 못할 수 있는 점) $m, n \ge 1$이고 $a_m(a) = b_n(a) = 0$이면 $f(a, \cdot)$과 $g(a, \cdot)$이 무엇이든 $\varrho(a) = 0$이다.
4. (종결식이 영다항식일 조건) $m, n \ge 1$이고 $f \ne 0$, $g \ne 0$이며, $a_m$과 $b_n$ 가운데 $0$이 아닌 것이 있다고 하자. $\varrho = 0$인 것은 정확히 $h \mid f$, $h \mid g$이고 $\deg_s h \ge 1$인 $h \in P$가 있을 때이다.
5. (동차다항식) $f$가 $m$차, $g$가 $n$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이면 $\varrho$는 $mn$차 동차다항식이다. $\varrho = 0$일 수도 있다. 이때 $f$와 $g$가 $0$이 아니면 $\deg_s f \le m$, $\deg_s g \le n$은 저절로 성립한다.
:::

:::english
Let $k$ be a field, $s \ge 1$, and
$$
\begin{aligned}
P &= k[X_1, \dots, X_s], \\
B &= k[X_1, \dots, X_{s-1}].
\end{aligned}
$$
The ring isomorphism $\operatorname{sep} : P \to B[X]$, the injective homomorphism $\varepsilon : B \to P$, the polynomial $f(a, \cdot) \in k[X]$ for $a \in k^{s-1}$ and the degree $\deg_s$ in $X_s$ are those of the entry on separating one indeterminate. Thus $\operatorname{sep} f$ is $f$ regarded as a polynomial in $X_s$, with $X_s$ written as $X$, and $f(a, \cdot)$ is obtained by substituting $a$ for the first $s - 1$ indeterminates. Zeros and $f^\varphi$ are those of the entry on substitution in several variables.

Let $m$, $n$ be integers $\ge 0$ with $m + n \ge 1$, and let $f, g \in P$ with $f = 0$ or $\deg_s f \le m$, and $g = 0$ or $\deg_s g \le n$. Put $a_m = \operatorname{coef}_m(\operatorname{sep} f)$, $b_n = \operatorname{coef}_n(\operatorname{sep} g)$ and define the resultant
$$
\varrho = \mathfrak{R}_{m,n}(\operatorname{sep} f, \operatorname{sep} g) \in B.
$$
The following hold. Here $a \in k^{s-1}$, and $(a, t)$ denotes the sequence of length $s$ obtained by appending $t$ to $a$.

1. (Substituting values) $\varrho(a) = \mathfrak{R}_{m,n}(f(a, \cdot), g(a, \cdot))$. If $E$ is a field and $\varphi : k \to E$ is a ring homomorphism with $\varphi(1) = 1$, then the resultant in $E[X_1, \dots, X_{s-1}]$ formed from $f^\varphi$ and $g^\varphi$ with the same $m$, $n$ is $\varrho^\varphi$.
2. (First coordinates of common zeros) There are $u, v \in P$ with $uf + vg = \varepsilon(\varrho)$. Hence if $t \in k$ and $f(a, t) = g(a, t) = 0$, then $\varrho(a) = 0$.
3. (Extending to common zeros) Let $\varrho(a) = 0$.
   - (i) If $a_m(a) \ne 0$ or $b_n(a) \ne 0$, there are a field $E$, a ring homomorphism $\varphi : k \to E$ with $\varphi(1) = 1$, and $t \in E$ such that $(\varphi(a), t)$ is a common zero of $f^\varphi$ and $g^\varphi$. Here $\varphi(a) = (\varphi(a_1), \dots, \varphi(a_{s-1}))$.
   - (ii) If $a_m(a) \ne 0$ and $f(a, \cdot)$ splits in $k$, there is $t \in k$ with $f(a, t) = g(a, t) = 0$. The same holds if $b_n(a) \ne 0$ and $g(a, \cdot)$ splits in $k$. If $k = \mathbb{C}$, the splitting condition is always satisfied.
   - (iii) (Points that may fail to extend) If $m, n \ge 1$ and $a_m(a) = b_n(a) = 0$, then $\varrho(a) = 0$ whatever $f(a, \cdot)$ and $g(a, \cdot)$ are.
4. (When the resultant is the zero polynomial) Let $m, n \ge 1$, $f \ne 0$, $g \ne 0$, and let at least one of $a_m$ and $b_n$ be nonzero. Then $\varrho = 0$ if and only if there is $h \in P$ with $h \mid f$, $h \mid g$ and $\deg_s h \ge 1$.
5. (Homogeneous polynomials) If $f$ is homogeneous of degree $m$ and $g$ is homogeneous of degree $n$, then $\varrho$ is homogeneous of degree $mn$. Possibly $\varrho = 0$. In this case $\deg_s f \le m$ and $\deg_s g \le n$ hold automatically when $f$ and $g$ are nonzero.
:::

## 직관

평면곡선 두 개가 만나는 점을 찾는다고 합시다. 점을 모두 가로축에 내려 그림자를 보면, 그림자가 놓일 수 있는 자리는 한 변수의 방정식 $\varrho = 0$의 근뿐입니다. 연립방정식에서 변수 하나를 없애 한 변수의 방정식으로 바꾸는 일을 종결식이 한 번의 행렬식 계산으로 해 줍니다. 가로 좌표 $a$를 고정하면 두 곡선의 식은 $X_s$만의 다항식 $f(a, \cdot)$, $g(a, \cdot)$이 되고, 이 둘에 공통근이 있는지를 종결식의 값 $\varrho(a)$가 알려 줍니다.

거꾸로 $\varrho(a) = 0$이면 $a$ 위에 만나는 점이 있을까요? 두 가지를 조심해야 합니다. 첫째, 공통근이 $k$ 안에 없고 더 큰 체에만 있을 수 있습니다. 둘째, $a$에서 두 최고차계수가 함께 $0$이 되면 공통근이 없어도 $\varrho(a) = 0$입니다. (3)이 이 두 경우를 가립니다.

(5)는 행렬의 자리마다 성분의 차수를 적어 보면 보입니다. 오른쪽으로 한 칸 갈 때마다 차수가 $1$씩 커지고, 같은 다항식의 행을 한 줄 내려갈 때마다 $1$씩 작아집니다. 그러면 각 행과 각 열에서 하나씩 고른 성분의 곱은, $0$이 아니면 어떻게 골라도 차수가 같습니다.

## 증명

:::idea
(1)–(4)는 $B[X]$에서 종결식이 갖는 성질을 $\operatorname{sep}$으로 옮긴 것이다. (5)는 성분의 차수가 (열의 수) − (행의 수) 꼴인 행렬의 행렬식이 동차다항식임을 크기에 대한 귀납법으로 보인다.
:::

:::hint
$B \to k$에서 $a$를 대입하는 것은 환 준동형입니다. 종결식은 계수를 준동형으로 옮길 때 어떻게 되나요?
:::

:::hint
$f$가 $m$차 동차다항식이면 $\operatorname{sep} f$의 $X^i$의 계수는 몇 차 동차다항식인가요?
:::

:::proof
"종결식 항목"은 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]을, "공통인수 항목"은 [[resultant-and-common-factors|종결식과 공통인수]]를, "떼어 내기 항목"은 [[separating-one-indeterminate|부정원 하나 떼어 내기]]를 뜻한다. 떼어 내기 항목의 (6)의 (ii)에 의해 $\operatorname{sep} f$는 $0$이거나 차수가 $m$ 이하이고, $\operatorname{sep} g$는 $0$이거나 차수가 $n$ 이하이다. $B$는 정역이고 [[unique-factorization-domain|유일 인수분해 정역]]이다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)).

**1의 증명.** $f(a, \cdot)$은 $\operatorname{sep} f$의 계수를 $a$에서의 대입 준동형 $B \to k$로 옮긴 것이므로 종결식 항목의 (5)에서 첫 등식이 나온다. $\operatorname{sep}(f^\varphi)$의 $X^j$의 계수는 $\operatorname{coef}_j(\operatorname{sep} f)$의 계수를 $\varphi$로 옮긴 것이다(떼어 내기 항목의 (3)의 계수의 등식). 곧 $\operatorname{sep}(f^\varphi)$는 $\operatorname{sep} f$의 계수를 계수 사상 $B \to E[X_1, \dots, X_{s-1}]$으로 옮긴 것이고 $g$도 그러므로, 같은 (5)에서 둘째 문장이 나온다.

**2의 증명.** 공통인수 항목의 (1)을 정역 $B$에 쓰면 $U \operatorname{sep} f + V \operatorname{sep} g = \varrho$인 $U, V \in B[X]$가 있다. $\operatorname{sep}(u) = U$, $\operatorname{sep}(v) = V$인 $u, v \in P$를 잡으면, $\operatorname{sep} \varepsilon(\varrho)$는 상수 다항식 $\varrho \in B[X]$이고(떼어 내기 항목의 (3)) $\operatorname{sep}$은 단사인 환 준동형이므로 $uf + vg = \varepsilon(\varrho)$이다. $(a, t)$를 대입하면 떼어 내기 항목의 (1)의 (iii)에 의해 $\varepsilon(\varrho)(a, t) = \varrho(a)$이므로 $\varrho(a) = u(a, t)f(a, t) + v(a, t)g(a, t) = 0$이다.

**3의 증명.** 종결식 항목의 (3)에 의해 $f$와 $g$의 역할을 바꾸어도 종결식이 $0$인지는 달라지지 않으므로, (i)과 (ii)에서 $a_m(a) \ne 0$인 경우만 보이면 된다. 이때 $f(a, \cdot)$의 $m$차 계수는 $a_m(a) \ne 0$이다.

(i) $m = 0$이면 (1)과 종결식 항목의 (2)에 의해 $\varrho(a) = a_0(a)^n \ne 0$이므로 $m \ge 1$이다. 분해체의 (10)에 의해 $f(a, \cdot)^\varphi$가 $E$에서 분해되는 체 $E$와 $\varphi$가 있고, 공통인수 항목의 (4)에 의해 $f(a, \cdot)^\varphi$와 $g(a, \cdot)^\varphi$의 공통근 $t \in E$가 있다. $f(a, \cdot)^\varphi$의 $X^j$의 계수는 $\varphi(\operatorname{coef}_j(\operatorname{sep} f)(a))$이고, 여러 변수의 대입 준동형의 (5)에 의해 이것은 $\operatorname{coef}_j(\operatorname{sep} f)$를 $\varphi$로 옮긴 것에 $\varphi(a)$를 대입한 값이다. 따라서 $f(a, \cdot)^\varphi = f^\varphi(\varphi(a), \cdot)$이고 $g$도 같으므로, 떼어 내기 항목의 (5)의 (ii)에 의해 $(\varphi(a), t)$가 공통 영점이다.

(ii) (i)의 논법에서 $E = k$로, $\varphi$를 항등함수로 둔다. $\mathbb{C}$에서 분해된다는 것은 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (4)의 (i)이다.

(iii) (1)과 종결식 항목의 (6)의 (iii)이다.

**4의 증명.** $\operatorname{sep} f \ne 0$, $\operatorname{sep} g \ne 0$이고 $a_m = b_n = 0$이 아니므로, 공통인수 항목의 (2)와 (3)을 $D = B$에 쓰면 $\varrho = 0$인 것은 정확히 $\operatorname{sep} f$와 $\operatorname{sep} g$가 $B[X]$에서 차수가 $1$ 이상인 공통인수를 가질 때이다. $\operatorname{sep}$은 환 동형사상이고 $0$이 아닌 $h \in P$에서 $\deg_s h = \deg(\operatorname{sep} h)$이므로(떼어 내기 항목의 (6)의 (ii)) 결론을 얻는다.

**5의 증명.** 마지막 문장은 전체 차수와 동차다항식의 (3)의 (i)이다. $i > m$이면 $\operatorname{coef}_i(\operatorname{sep} f) = 0$이고, $0 \le i \le m$이면 $\operatorname{coef}_i(\operatorname{sep} f)$는 $m - i$차 동차다항식이다. $\operatorname{coef}_\rho(\operatorname{coef}_i(\operatorname{sep} f)) = \operatorname{coef}_{\rho \frown i}(f)$가 $0$이 아니면 $|\rho| + i = m$이기 때문이다. $g$도 같다.

$\operatorname{Sylv}_{m,n}(\operatorname{sep} f, \operatorname{sep} g)$의 행 번호 $j \in \{1, \dots, n\}$에 $w_j = j$, $n + i$($1 \le i \le m$)에 $w_{n+i} = i$를 주고, 열 번호 $l$에 $z_l = l$을 준다. 종결식 항목의 (1)의 (ii)에 의해 $(j, l)$ 성분은 $\operatorname{sep} f$의 $m + j - l$번째 계수이므로, $l < j$이면 $0$이고 $l \ge j$이면 $l - j$차 동차다항식이다($m + j - l < 0$이면 $0$이다). $(n + i, l)$ 성분도 같은 까닭으로 $l < i$이면 $0$이고 $l \ge i$이면 $l - i$차 동차다항식이다. 이제 다음을 보이면 된다.

*(다)* $M \in M_{K \times K}(B)$이고 정수 $w_1, \dots, w_K$, $z_1, \dots, z_K$가 있어, $(j, l)$ 성분이 $z_l < w_j$이면 $0$이고 $z_l \ge w_j$이면 $z_l - w_j$차 동차다항식이라 하자. $e = (z_1 + \cdots + z_K) - (w_1 + \cdots + w_K)$라 하면, $\det M$은 $e < 0$이면 $0$이고 $e \ge 0$이면 $e$차 동차다항식이다.

$K$에 대한 귀납법을 쓴다. $K = 1$이면 가정 그대로이다. $K \ge 2$라 하고 첫째 열로 전개한다([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (2)). $M$의 $(j, 1)$ 성분을 $\mu_j$라 하면 $\det M$은 $(-1)^{j+1}\mu_j \det M^{(j,1)}$의 합이다. $M^{(j,1)}$은 $w_j$와 $z_1$을 뺀 정수들에 대하여 같은 가정을 만족하고, 그때의 $e$에 해당하는 수는 $e - z_1 + w_j$이다. $\mu_j \ne 0$이고 $\det M^{(j,1)} \ne 0$이면 $\mu_j$는 $z_1 - w_j \ge 0$차 동차다항식이고, 귀납 가정에 의해 $e - z_1 + w_j \ge 0$이며 $\det M^{(j,1)}$은 그 차수의 동차다항식이다. 이때 $e \ge 0$이고 두 다항식의 곱은 $e$차 동차다항식이다(전체 차수와 동차다항식의 (2)). 따라서 $e < 0$이면 모든 항이 $0$이고, $e \ge 0$이면 모든 항이 $e$차 동차다항식($0$일 수 있다)이므로 합도 그렇다.

실베스터 행렬에서 $l$이 $1$부터 $m + n$까지일 때의 합에서 $1$부터 $n$까지의 합과 $1$부터 $m$까지의 합을 빼면 $n + 1, \dots, n + m$의 합에서 $1, \dots, m$의 합을 뺀 것이므로 $e = mn$이다. $mn \ge 0$이므로 $\varrho$는 $mn$차 동차다항식이다.
:::

## 예시와 반례

:::example[포물선과 원]
$\mathbb{C}[X_1, X_2]$에서 $f = X_2 - X_1^2$, $g = X_1^2 + X_2^2 - 2$라 하고 $m = 1$, $n = 2$로 둡니다. $\operatorname{sep} f = X - X_1^2$의 근이 $X_1^2$이므로 종결식은 $\operatorname{sep} g$에 $X_1^2$을 넣은 값입니다.
$$
\begin{aligned}
\varrho &= X_1^4 + X_1^2 - 2 \\
&= (X_1^2 - 1)(X_1^2 + 2)
\end{aligned}
$$
$f$는 $X_2$에 대하여 모닉이므로 $\varrho$의 근 $1$, $-1$, $\sqrt{2}i$, $-\sqrt{2}i$는 모두 공통 영점으로 이어집니다. 차례로 $X_2$의 값은 $1$, $1$, $-2$, $-2$입니다. 실수만 보면 두 점에서 만납니다.
:::

:::example[동차다항식의 종결식]
$k[X_1, X_2, X_3]$에서 $f = X_2X_3 - X_1^2$은 $2$차, $g = X_3 - X_2$는 $1$차 동차다항식입니다. $m = 2$, $n = 1$로 두면 $\operatorname{sep} g = X - X_2$의 근이 $X_2$이므로 $\varrho = (-1)^2(X_2 \cdot X_2 - X_1^2) = X_2^2 - X_1^2$이고, $2 \cdot 1$차 동차다항식입니다. $f$의 $X_3$에 대한 차수는 $1$이지만 형식적 차수는 $2$로 두었습니다.
:::

:::counterexample[종결식은 0인데 이을 수 없는 점]
$k[X_1, X_2]$에서 $f = X_1X_2 - 1$, $g = X_1X_2 - X_1$이고 $m = n = 1$이라 합시다.
$$
\begin{aligned}
\varrho &= X_1 \cdot (-X_1) - (-1) \cdot X_1 \\
&= X_1(1 - X_1)
\end{aligned}
$$
입니다. $a = 1$은 공통 영점 $(1, 1)$로 이어집니다. 그런데 $a = 0$에서는 $f(0, \cdot) = -1$이라 어떤 체로 옮겨도 영점이 없습니다. $a = 0$에서 두 최고차계수 $X_1$, $X_1$이 함께 $0$이 되기 때문입니다.
:::

## 확인 질문

:::check[$\varrho$가 $0$이 아닌 상수이면 $f$와 $g$에 대하여 무엇을 알 수 있는가?]
(2)에 의해 $f$와 $g$는 $k^s$에 공통 영점이 없습니다. (1)에 의해 $\varphi : k \to E$로 계수를 옮긴 뒤의 종결식도 $0$이 아닌 상수이므로 $E^s$에서도 공통 영점이 없습니다.
:::

:::check[$s = 1$이면 (2)와 (3)은 무엇을 말하는가?]
$B$는 상수 다항식만 있는 환이고 $a$는 빈 열입니다. $\varrho$는 상수이고, (2)는 공통근이 있으면 종결식이 $0$이라는 것, (3)은 최고차계수 가운데 하나가 $0$이 아닐 때 그 역이 더 큰 체에서 성립한다는 것입니다.
:::
