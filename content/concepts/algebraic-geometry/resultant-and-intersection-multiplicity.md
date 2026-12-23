---
title: 종결식의 근의 중복도와 교점의 중복도
title_en: Roots of the Resultant and Intersection Multiplicities
aliases: [종결식으로 구하는 교점의 중복도, 세로줄마다 교점 세기, resultant and intersection multiplicity, intersection numbers from the resultant]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "13P15", "14C17"]
level: undergrad
summary: 두 곡선의 식에서 Y 를 없앤 종결식은 X 의 다항식이다. 한 식이 Y 에 대하여 모닉일 때, 종결식에서 a 의 중복도가 세로줄 x = a 위의 교점의 중복도의 합 이상이고, 복소수 위에서는 꼭 같음을 증명한다. 종결식의 차수는 좌표평면에서 두 곡선이 만나는 횟수가 된다.
requires: [field, complex-field, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, evaluation-homomorphism, factor-theorem-for-polynomials, factorization-into-irreducible-polynomials, polynomial-ring-in-several-variables, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, homogenization, ideal, principal-ideal-domain, euclidean-domain, unique-factorization-domain, splitting-field, sylvester-matrix-and-resultant, resultant-and-common-factors, resultant-as-determinant-of-multiplication, matrix-over-a-ring, matrix-product-over-a-ring, determinant-function-over-a-commutative-ring, smith-normal-form, invertible-matrix-over-a-domain, basis-of-quotient-of-polynomial-ring, dimension-over-a-field, rank-nullity-over-a-field, projective-plane-over-a-field, truncated-polynomials-at-points, intersection-multiplicity, local-membership-at-a-point, properties-of-intersection-multiplicity, line-and-plane-curve, intersection-multiplicity-examples, bezout-theorem]
proof: full
sources:
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "3절 The Algorithm, p.4–7; 4절 Proof of Bézout's Theorem, p.11"
    checked: original
    note: "출처는 두 식을 한 부정원의 다항식으로 보고 유클리드 호제법으로 그 부정원의 차수를 줄여, 교점의 모임을 부정원이 둘뿐인 식과의 교점으로 바꾸어 간다. 부정원 하나를 없애 교점을 세는 것은 이 항목도 같다. 출처의 도구는 종결식이 아니라 호제법이고, 이 항목은 종결식에서 근의 중복도를 직접 견준다. 진술과 증명은 이 사이트가 정리한 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $A = k[X, Y]$가 부정원이 둘인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $f, g \in A$가 $0$이 아니고, 둘을 모두 나누는 전체 차수 $1$ 이상의 다항식이 없다고 하자. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (ii)로 $A$의 원소를 $k[X][Y]$의 원소, 곧 계수가 $k[X]$에 있는 $Y$의 다항식으로도 본다. $f$가 $Y$에 대하여 모닉이고 $Y$에 대한 차수가 $\mu \ge 1$이라 하자. $\nu \ge 0$은 $g$의 $Y$에 대한 차수 이상인 정수이고
$$
\varrho = \mathfrak{R}_{\mu,\nu}(f, g) \in k[X]
$$
는 $k[X]$ 위의 다항식 $f$, $g$의 [[sylvester-matrix-and-resultant|종결식]]이라 하자.

$a \in k$일 때 $f(a, Y), g(a, Y) \in k[Y]$는 $X$에 $a$를 대입한 다항식이다. $0$이 아닌 $\varrho$에서 $a$의 **중복도**는 $(X - a)^e \mid \varrho$인 가장 큰 정수 $e \ge 0$이다. $f^{\mathrm{h}}$, $g^{\mathrm{h}}$는 [[homogenization|동차화]]이고 $\mathsf{i}_P$는 [[intersection-multiplicity|교점의 중복도]]이다. 다음이 성립한다.

1. (종결식의 근) $\varrho \ne 0$이고 $\varrho$는 $\nu$를 어떻게 잡아도 같다. $a \in k$에 대하여 $\varrho(a) = 0$인 것은 정확히 $f(a, Y)$와 $g(a, Y)$가 $k[Y]$에서 차수가 $1$ 이상인 공통인수를 가질 때이다.
2. (한 세로줄) $a \in k$이고 $b_1, \dots, b_l$이 $f(a, Y)$와 $g(a, Y)$의 $k$ 안의 공통근을 한 번씩 모두 늘어놓은 열이라 하자($l \ge 0$). $P_j = [a : b_j : 1]$이라 하면
   $$
   \begin{aligned}
   &\mathsf{i}_{P_1}(f^{\mathrm{h}}, g^{\mathrm{h}}) + \cdots \\
   &\quad + \mathsf{i}_{P_l}(f^{\mathrm{h}}, g^{\mathrm{h}}) \le e
   \end{aligned}
   $$
   이다. 여기서 $e$는 $\varrho$에서 $a$의 중복도이다. $k[Y]$에서 $f(a, Y)$와 $g(a, Y)$를 모두 나누는 기약 다항식의 차수가 모두 $1$이면 등호가 성립한다. $k = \mathbb{C}$이면 이 조건은 늘 채워진다.
3. (좌표평면 전체) $k = \mathbb{C}$이면, $f(x, y) = g(x, y) = 0$인 모든 $(x, y) \in \mathbb{C}^2$에 대한 $\mathsf{i}_{[x : y : 1]}(f^{\mathrm{h}}, g^{\mathrm{h}})$의 합은 $\deg \varrho$이다. 따라서 $m = \operatorname{tdeg} f$, $n = \operatorname{tdeg} g$라 하면 $\deg \varrho \le mn$이고, 등호는 정확히 $f_{(m)}$과 $g_{(n)}$이 함께 $0$이 되는 $(x, y) \ne (0, 0)$이 없을 때 성립한다.
:::

:::english
Let $k$ be a field and $A = k[X, Y]$. Let $f, g \in A$ be nonzero, and suppose that no polynomial of total degree at least $1$ divides both. We also regard elements of $A$ as elements of $k[X][Y]$, polynomials in $Y$ with coefficients in $k[X]$. Suppose that $f$ is monic in $Y$ of degree $\mu \ge 1$ in $Y$. Let $\nu \ge 0$ be an integer not less than the degree of $g$ in $Y$, and let $\varrho = \mathfrak{R}_{\mu,\nu}(f, g) \in k[X]$ be the resultant of $f$ and $g$ as polynomials over $k[X]$.

For $a \in k$, let $f(a, Y), g(a, Y) \in k[Y]$ be obtained by substituting $a$ for $X$. The multiplicity of $a$ in a nonzero $\varrho$ is the largest integer $e \ge 0$ with $(X - a)^e \mid \varrho$. The polynomials $f^{\mathrm{h}}$, $g^{\mathrm{h}}$ are the homogenizations, and $\mathsf{i}_P$ is the intersection multiplicity. The following hold.

1. (Roots of the resultant) $\varrho \ne 0$, and $\varrho$ does not depend on the choice of $\nu$. For $a \in k$, we have $\varrho(a) = 0$ if and only if $f(a, Y)$ and $g(a, Y)$ have a common factor of degree at least $1$ in $k[Y]$.
2. (One vertical line) Let $a \in k$ and let $b_1, \dots, b_l$ list every common root of $f(a, Y)$ and $g(a, Y)$ in $k$ exactly once ($l \ge 0$). Put $P_j = [a : b_j : 1]$. Then $\mathsf{i}_{P_1}(f^{\mathrm{h}}, g^{\mathrm{h}}) + \cdots + \mathsf{i}_{P_l}(f^{\mathrm{h}}, g^{\mathrm{h}}) \le e$, where $e$ is the multiplicity of $a$ in $\varrho$. Equality holds if every irreducible polynomial in $k[Y]$ dividing both $f(a, Y)$ and $g(a, Y)$ has degree $1$. This condition always holds if $k = \mathbb{C}$.
3. (The whole coordinate plane) If $k = \mathbb{C}$, the sum of $\mathsf{i}_{[x : y : 1]}(f^{\mathrm{h}}, g^{\mathrm{h}})$ over all $(x, y) \in \mathbb{C}^2$ with $f(x, y) = g(x, y) = 0$ is $\deg \varrho$. Hence, with $m = \operatorname{tdeg} f$ and $n = \operatorname{tdeg} g$, we have $\deg \varrho \le mn$, and equality holds if and only if there is no $(x, y) \ne (0, 0)$ at which $f_{(m)}$ and $g_{(n)}$ both vanish.
:::

## 직관

연립방정식 $f(x, y) = g(x, y) = 0$에서 $y$를 없애면 $x$만의 방정식 $\varrho(x) = 0$이 남습니다. 이 방정식의 근 $a$는 교점이 있는 세로줄 $x = a$를 알려 줍니다. 이 항목은 근의 중복도까지 읽으면 그 줄 위에서 두 곡선이 만나는 횟수도 알 수 있다고 말합니다. 한 세로줄에 교점이 여럿 있으면 종결식은 그 합만 알려 주고 나누어 알려 주지는 않습니다.

왜 같은 수가 나올까요. 교점의 중복도는 점 가까이에서 $f$와 $g$로 나눈 몫의 차원입니다. 한 세로줄의 점들에서 구한 차원을 모두 더하면, $f$, $g$와 $X - a$의 높은 거듭제곱으로 나눈 몫의 차원이 됩니다. 이 몫을 $f$로 먼저 나누면 $k[X]$의 원소를 $\mu$개 늘어놓은 행들의 공간에서 어떤 행렬의 행들로 나눈 것이 되고, 그 행렬의 행렬식이 종결식입니다. 행렬을 대각행렬로 바꾸면 대각성분에 든 $X - a$의 개수의 합이 차원이 되고, 이것이 행렬식에 든 $X - a$의 개수입니다.

$f$가 $Y$에 대하여 모닉이라는 가정은 세로줄을 따라 멀리 가도 $f$의 근이 달아나지 않게 해 줍니다. 이 가정이 없으면 세로 방향의 무한원점에서 만나는 것이 종결식에 섞여 들어올 수 있습니다.

등식이 $\mathbb{C}$에서 온전한 까닭은 세로줄 위의 공통인수가 모두 일차식으로 쪼개지기 때문입니다. $\mathbb{R}$에서는 $Y^2 + 1$ 같은 공통인수가 점으로 보이지 않으면서 종결식에는 남습니다.

## 증명

:::idea
$X - a$의 높은 거듭제곱을 더한 아이디얼 $J_t = fA + gA + (X - a)^tA$로 나눈 몫의 차원을 두 가지로 센다. 한쪽에서는 세로줄 위의 점마다의 교점의 중복도의 합을 얻고, 다른 쪽에서는 스미스 표준형으로 종결식에서 $a$의 중복도를 얻는다.
:::

:::hint
$f$가 $Y$에 대하여 모닉이므로 $A$의 원소를 $f$로 나누면 $Y$에 대한 차수가 $\mu - 1$ 이하인 나머지가 남습니다. 나머지의 계수를 행으로 적으면 $gA$는 어떤 행들의 일차결합이 됩니까?
:::

:::hint
$k[X]$는 유클리드 정역입니다. 행렬식이 종결식인 행렬을 기본연산으로 대각행렬로 바꾸어 보세요.
:::

:::hint
점마다의 조건을 모두 채우는 $u$가 $J_t$에 속함을 보이려면, $su \in J_t$인 $s$ 전체의 아이디얼이 $1$을 품는지 보면 됩니다. 이 아이디얼에 $X = a$를 대입한 것을 $k[Y]$에서 살펴보세요.
:::

:::proof
$D = k[X]$, $I = fA + gA$라 하고, 정수 $t \ge 1$마다 $J_t = I + (X - a)^tA$라 하자. $A = D[Y]$로도 본다. $X$에 $a$를 대입하는 함수 $A \to k[Y]$는 전사인 환 준동형이고, 그 핵은 $(X - a)A$이다. 핵에 관한 말은 $u \in A = D[Y]$의 각 계수에서 $a$가 근이라는 것과 그 계수가 $X - a$의 배수라는 것이 같다는 데서 나온다([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)).

**(1)** $\nu$와 무관하다는 것은 [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]의 (1)이고, 이때
$$
\varrho = \det \Gamma, \qquad \Gamma = \operatorname{Rem}_f(g)
$$
이다. 그러므로 $\nu \ge 1$로 잡아도 된다. $\varrho = 0$이라 하자. $f$의 $Y^\mu$의 계수는 $1$이고 $f \ne 0$, $g \ne 0$이므로 [[resultant-and-common-factors|종결식과 공통인수]]의 (2)에 의해 $f$와 $g$는 $D$의 분수체 위에서 차수가 $1$ 이상인 공통인수를 갖는다. $D$는 [[unique-factorization-domain|유일 인수분해 정역]]이므로 같은 항목의 (3)에 의해 $D[Y]$에도 $Y$에 대한 차수가 $1$ 이상인 공통인수가 있다. 이것은 $A$에서 전체 차수가 $1$ 이상이므로 가정과 어긋난다.

실베스터 행렬과 종결식의 (5)에 의해 $\varrho(a) = \mathfrak{R}_{\mu,\nu}(f(a, Y), g(a, Y))$이고, $f(a, Y)$는 차수가 $\mu$인 모닉 다항식이다. $g(a, Y) = 0$이면 $\varrho(a) = 0$이고($\mu \ge 1$, 같은 항목의 (6)의 (iii)) $f(a, Y)$ 자신이 공통인수이다. $g(a, Y) \ne 0$이면 종결식과 공통인수의 (2)와 (3)을 체 $k$에 쓴다.

**(2) 첫째 셈.** $a$와 $b_1, \dots, b_l$을 (2)에서와 같이 잡는다. $1 \le j \le l$마다 $\tau_j : A \to A$를 $u(X, Y)$에 $u(X + a, Y + b_j)$를 대응시키는 환 동형사상이라 하고
$$
M_j = \begin{pmatrix} 1 & 0 & a \\ 0 & 1 & b_j \\ 0 & 0 & 1 \end{pmatrix}
$$
이라 하자. $M_j[0 : 0 : 1] = P_j$이고, 모든 동차다항식 $H \in k[X, Y, Z]$에서
$$
(H \circ M_j)(X, Y, 1) = \tau_j(H(X, Y, 1))
$$
이다. $f^{\mathrm{h}}(X, Y, 1) = f$, $g^{\mathrm{h}}(X, Y, 1) = g$이므로 $M_j$로 본 $P_j$에서의 두 식은 $\tau_j(f)$, $\tau_j(g)$이고, 그 아이디얼은 $\tau_j(I)$이다. $f^{\mathrm{h}}$와 $g^{\mathrm{h}}$에는 공통인수가 없으므로(동차화의 (5)) $i_j = \mathsf{i}_{P_j}(f^{\mathrm{h}}, g^{\mathrm{h}})$가 정해진다. $N \ge 1$을 모든 $i_j$ 이상인 정수라 하고, $\mathfrak{m}^N$을 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]]의 아이디얼이라 하자. $Q$를 모든 $j$에서 $\tau_j(u) \in \tau_j(I) + \mathfrak{m}^N$인 $u \in A$ 전체의 집합이라 하자. $l = 0$이면 $Q = A$이다. $Q$는 $A$의 아이디얼이고 $I \subseteq Q$이다.

$\dim_k A/Q = i_1 + \cdots + i_l$이다. $l = 0$이면 양쪽이 $0$이다. $l \ge 1$이면 $d \ge 0$, $d \ge Nl - 1$인 $d$를 잡고, $d$차 동차다항식의 공간 $S_d$에서 $H$에 $H(X, Y, 1) + Q$를 대응시키는 선형사상 $S_d \to A/Q$를 보자. $u \in A$이면 교점의 중복도의 (7)의 (i)을 $u_j = \tau_j(u)$에 써서, 모든 $j$에서 $\tau_j(H(X, Y, 1) - u) \in \tau_j(I) + \mathfrak{m}^N$인 $H \in S_d$를 얻는다. 곧 $H(X, Y, 1) - u \in Q$이므로 이 사상은 전사이다. 핵은 그 항목의 (7)의 $R_d$이다. (7)의 (ii)와 [[rank-nullity-over-a-field|체 위의 차원 정리]]에 의해 $\dim_k A/Q = \dim_k S_d - \dim_k R_d = i_1 + \cdots + i_l$이다.

$t \ge N$이면 $J_t \subseteq Q$이다. $\tau_j((X - a)^t) = X^t \in \mathfrak{m}^N$이기 때문이다. 따라서 $A/J_t$가 유한차원이면
$$
i_1 + \cdots + i_l \le \dim_k A/J_t \qquad (*)
$$
이고, $Q = J_t$이면 등호가 성립한다.

**(2) 등호.** $f(a, Y)$와 $g(a, Y)$를 모두 나누는 $k[Y]$의 기약 다항식의 차수가 모두 $1$이라 하고, $t \ge N$일 때 $Q \subseteq J_t$임을 보이자. $u \in Q$라 하고 $\mathfrak{c} = \{s \in A : su \in J_t\}$라 하자. $\mathfrak{c}$는 $A$의 아이디얼이고 $f$, $g$, $(X - a)^t$을 품는다. $1 \le j \le l$이면 [[local-membership-at-a-point|한 점에서 두 다항식의 결합이 될 조건]]의 (2)의 (i)에 의해, $s_j(0, 0) = 1$이고 $\tau_j(I) + \mathfrak{m}^N$의 모든 원소를 곱해 $\tau_j(I)$로 보내는 $s_j \in A$가 있다. $\sigma_j = \tau_j^{-1}(s_j)$라 하면 $\sigma_j(a, b_j) = 1$이고 $\sigma_ju \in I \subseteq J_t$이므로 $\sigma_j \in \mathfrak{c}$이다.

$\mathfrak{c}$의 원소에 $X = a$를 대입한 것 전체의 집합은 $k[Y]$의 아이디얼이고 $f(a, Y) \ne 0$을 품는다. [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (i)에 의해 이것은 모닉 다항식 $c$의 배수 전체이고, $c$는 $f(a, Y)$와 $g(a, Y)$를 나눈다. $\deg c \ge 1$이면 $c$를 나누는 모닉 기약 다항식이 있고([[factorization-into-irreducible-polynomials|기약 다항식으로의 분해]]의 (1)), 가정에 의해 그것은 $Y - b$ 꼴이다. $b$는 공통근이므로 $b = b_j$인 $j$가 있다. 그런데 $c$는 $\sigma_j(a, Y)$를 나누므로 $\sigma_j(a, b_j) = 0$이 되어 모순이다. 따라서 $c = 1$이고, $s(a, Y) = 1$인 $s \in \mathfrak{c}$가 있다. $1 - s$는 $X = a$를 대입하면 $0$이므로 $1 - s = (X - a)w$인 $w \in A$가 있고 $(1 - s)^t = (X - a)^tw^t \in \mathfrak{c}$이다. $1 - (1 - s)^t$은 $s$의 배수이므로 $\mathfrak{c}$에 속한다. 두 원소를 더하면 $1 \in \mathfrak{c}$이고, $u \in J_t$이다.

**(2) 둘째 셈.** $D^\mu$를 길이가 $\mu$인 행 전체 $M_{1 \times \mu}(D)$라 하자. 행 $v = (v_1, \dots, v_\mu)$에 $\sum_{i=1}^{\mu} v_iY^{\mu-i} + J_t$를 대응시키는 함수 $\Phi : D^\mu \to A/J_t$는 덧셈과 $D$의 원소를 곱하는 것을 지킨다. $f$가 모닉이므로 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)에 의해 $A$의 모든 원소는 $fA$의 원소와 $Y$에 대한 차수가 $\mu - 1$ 이하인 원소의 합이고, 따라서 $\Phi$는 전사이다.

$\Phi$의 핵은 $\Lambda + (X - a)^tD^\mu$이다. 여기서 $\Lambda = \{w\Gamma : w \in D^\mu\}$는 $\Gamma$의 행들의 일차결합 전체이다. $h = \sum_i v_iY^{\mu-i}$가 $J_t$에 속한다고 하자. $h = h_1 + (X - a)^tw_1$이고 $h_1 \in I$, $w_1 \in A$이다. $w_1$을 $f$로 나눈 나머지로 바꾸고 차를 $h_1$에 넣으면, $w_1$은 $0$이거나 $Y$에 대한 차수가 $\mu - 1$ 이하이고 $h_1$도 그렇다. 항목 "종결식은 곱하기 사상의 행렬식이다"의 (2)의 (ii)에 의해 $h_1$의 계수 행은 $\Lambda$에 속한다. 거꾸로 $\Lambda$와 $(X - a)^tD^\mu$의 원소가 핵에 속하는 것은 같은 항목에서 바로 나온다.

$D$는 [[euclidean-domain|유클리드 정역]]이므로 [[smith-normal-form|스미스 표준형의 존재]]의 (1)에 의해 기본행렬의 곱 $U$, $V$가 있어 $U\Gamma V$는 대각행렬 $\operatorname{diag}(d_1, \dots, d_\mu)$이다. [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (4)와 (6), [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)에 의해
$$
d_1 \cdots d_\mu = \det U \cdot \varrho \cdot \det V
$$
이고 $\det U$와 $\det V$는 $D$의 가역원, 곧 $0$이 아닌 상수이다. $\varrho \ne 0$이므로 $d_i$는 모두 $0$이 아니다. $d_i = (X - a)^{e_i}q_i$, $q_i(a) \ne 0$으로 쓰면 $\varrho$에서 $a$의 중복도는 $e = e_1 + \cdots + e_\mu$이다.

$v$에 $vV$를 대응시키는 함수는 $D^\mu$에서 자신으로의 전단사이고 덧셈과 $D$의 원소를 곱하는 것을 지키며, $(X - a)^tD^\mu$를 자신으로 옮긴다. $U$가 가역이므로 이 함수는 $\Lambda$를 $\{w\operatorname{diag}(d_1, \dots, d_\mu) : w \in D^\mu\}$로 옮긴다. 따라서 $\Phi$의 핵은, $i$번째 성분이 아이디얼 $d_iD + (X - a)^tD$에 속하는 행 전체의 집합으로 옮겨진다. $t$를 모든 $e_i$ 이상으로 잡으면 이 아이디얼은 $(X - a)^{e_i}D$이다. 실제로 이 아이디얼의 모닉 생성원은 $(X - a)^t$을 나누므로 $(X - a)^{e'}$ 꼴이고, $d_i$를 나누므로 $e' \le e_i$이며, $(X - a)^{e_i}$가 $d_i$와 $(X - a)^t$을 모두 나누므로 $e' \ge e_i$이다. 그러므로 $A/J_t$의 차원은 $\dim_k D/(X - a)^{e_i}D$를 $1 \le i \le \mu$에서 더한 것이다. [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)에 의해
$$
\dim_k A/J_t = e_1 + \cdots + e_\mu = e
$$
이다.

$t$를 $N$과 모든 $e_i$ 이상으로 잡으면 $(*)$에서 부등식이 나오고, 등호의 조건 아래에서 $Q = J_t$이므로 등호가 나온다. $k = \mathbb{C}$이면 $k[Y]$의 기약 다항식의 차수는 모두 $1$이다.

**(3)** $f(x, y) = g(x, y) = 0$이면 $y$는 $f(x, Y)$와 $g(x, Y)$의 공통근이므로 (1)에 의해 $\varrho(x) = 0$이다. $\varrho$의 서로 다른 근을 $a_1, \dots, a_q$라 하자($q \ge 0$). (2)에 의해 세로줄 $x = a_i$ 위의 합은 $\varrho$에서 $a_i$의 중복도이다. $\mathbb{C}$에서 $\varrho$는 일차식의 곱으로 [[splitting-field|분해]]되므로 중복도를 모두 더하면 $\deg \varrho$이다. 나머지는 [[bezout-theorem|베주 정리]]의 (4)이다.
:::

## 예시와 반례

:::example[원과 포물선]
$k = \mathbb{C}$이고 $f = Y - X^2$, $g = X^2 + Y^2 - Y$라 합시다. $f$는 $Y$에 대하여 모닉이고 $\mu = 1$입니다. $g$를 $f$로 나눈 나머지는 $Y$에 $X^2$을 넣은 $X^2 + X^4 - X^2 = X^4$이므로 $\varrho = X^4$입니다. $x = 0$ 위의 공통점은 $(0, 0)$ 하나이고 거기서의 교점의 중복도는 $4$입니다. [[intersection-multiplicity-examples|교점의 중복도 계산]]의 (4)에서 얻은 값과 같습니다. $\deg \varrho = 4 = mn$이므로 (3)에 의해 무한원점에서는 만나지 않습니다.
:::

:::example[한 세로줄에 교점이 둘일 때]
$f = Y^2 - 1$, $g = X$이고 $k$의 표수가 $2$가 아니라 합시다. $\nu = 0$으로 두면 $\varrho = X^2$이고 $0$의 중복도는 $2$입니다. 세로줄 $x = 0$ 위의 공통점은 $(0, 1)$과 $(0, -1)$이고 교점의 중복도는 각각 $1$입니다. $\varrho$에서 근 $0$이 중근인 까닭은 접해서가 아니라 한 줄에 점이 둘 있어서입니다. 종결식만으로는 두 까닭을 가를 수 없습니다.
:::

:::counterexample[실수에서 부등식이 엄격한 경우]
$k = \mathbb{R}$이고 $f = Y^2 + 1$, $g = X$라 합시다. $\varrho = X^2$이고 $0$의 중복도는 $2$이지만, $f(0, Y) = Y^2 + 1$은 실근을 갖지 않으므로 세로줄 $x = 0$ 위에 공통점이 없습니다. (2)의 부등식은 $0 < 2$입니다. 이때 $f(0, Y)$와 $g(0, Y) = 0$을 모두 나누는 기약 다항식 $Y^2 + 1$의 차수가 $2$입니다.
:::

:::counterexample[둘 다 모닉이 아닌 두 쌍곡선]
$k = \mathbb{C}$이고 $f = XY - 1$, $g = XY - 2$라 합시다. 두 식 모두 $Y$에 대하여 모닉이 아닙니다. $\mathfrak{R}_{1,1}(f, g) = X \cdot (-2) - (-1) \cdot X = -X$는 $0$을 근으로 갖지만, 세로줄 $x = 0$에는 두 곡선의 점이 없습니다. 좌표평면에 공통점이 아예 없습니다. 두 곡선은 무한원점 $[1 : 0 : 0]$과 $[0 : 1 : 0]$에서만 만나고, 세로줄 $x = 0$은 뒤의 점을 지납니다.
:::

## 확인 질문

:::check[$g = Y$이고 $f = Y - X^3$이면 (2)는 무엇을 줍니까?]
$g$를 $f$로 나눈 나머지는 $X^3$이므로 $\varrho = X^3$입니다. $(0, 0)$에서의 교점의 중복도는 $3$입니다. 직선 $y = 0$ 위에서 곡선 $YZ^2 - X^3$의 $[0 : 0 : 1]$에서의 [[line-and-plane-curve|중복도]]가 $3$이라는 것과 맞습니다.
:::

:::check[$\varrho$에서 $a$의 중복도가 $1$이고 $k = \mathbb{C}$이면 세로줄 $x = a$ 위의 공통점에 대하여 무엇을 알 수 있습니까?]
공통점이 하나이고 거기서의 교점의 중복도가 $1$입니다. 공통점에서의 교점의 중복도는 $1$ 이상이고([[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (1)) (2)에 의해 합이 $1$이기 때문입니다.
:::
