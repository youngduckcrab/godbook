---
title: 방정식의 개수와 차원
title_en: Number of Equations and Dimension
aliases: [식 하나로 자른 성분의 차원, 초곡면으로 자르기, 공통 영점의 성분의 차원, 두 다양체의 교집합의 차원, hypersurface sections, Krull's principal ideal theorem for varieties, dimension of an intersection]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "13C15"]
level: undergrad
summary: 기약인 준사영 다양체를 0 이 아닌 식 하나로 자르면 남은 조각은 모두 차원이 꼭 하나 작다. 식 r 개로 자르면 남은 조각의 차원은 r 보다 많이 줄지 않는다. 아핀공간이나 사영공간에서 모든 성분의 차원이 하나 작은 닫힌집합은 정확히 상수가 아닌 식 하나로 적히는 것이고, 만나는 두 닫힌집합의 교집합의 차원에는 아래쪽 한계가 있다.
requires: [mathematical-induction, field, algebraically-closed-field, integral-domain, divisibility-in-integral-domains, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, total-degree-and-homogeneous-polynomials, algebraic-set, vanishing-ideal, irreducible-topological-space, irreducible-components-of-a-space, irreducible-algebraic-sets, coordinate-ring-of-an-algebraic-set, minimal-prime-ideals, krull-dimension, height-of-a-prime-ideal, minimal-primes-over-an-element-of-an-affine-domain, height-and-dimension-in-affine-domains, product-of-algebraic-sets, projective-space-over-a-field, projective-algebraic-set, homogeneous-coordinate-ring, projective-algebraic-set-examples, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, segre-embedding-and-products, veronese-embedding, dimension-of-a-variety, dimension-of-products-and-finite-maps]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Dimension, Lemma 00KV, Lemma 0BBZ, algebra.tex:14640–14698"
    checked: original
    note: "출처는 뇌터 환에서 원소 r 개로 생성한 아이디얼 위의 극소 소 아이디얼의 높이가 r 이하임을 보인다. (2)는 다양체에서 이에 해당하는 말이고, 이 항목은 (1)을 r 번 써서 증명한다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절, Definition 3.4 앞뒤의 문단 (p.9), 예의 목록 (p.13)"
    checked: original
    note: "출처는 차원에 관한 주장들을 증명하는 데 필요한 가환대수가 만만치 않다고 하고, 차원이 기대한 대로 움직인다는 것을 받아들인다고 적는다. 이 항목은 그런 사실 가운데 식의 개수와 차원의 관계를 증명한다. p.13 은 비틀린 삼차곡선을 이차식 셋으로 적는다. (5)는 이 곡선을 식의 개수의 눈으로 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. 준사영 다양체와 $\mathcal{O}(X)$는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 아핀은 [[regular-map|정칙사상]], $\dim$은 [[dimension-of-a-variety|다양체의 차원]]의 것이다. $\mathbf{Z}$는 [[algebraic-set|대수적 집합]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]], 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이다. 기약은 [[irreducible-topological-space|기약인 위상공간]], 성분은 [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 기약 성분을 뜻한다.

$\mathbb{P}^N(k)$는 [[projective-space-over-a-field|체 위의 사영공간]]의 것이다. (1)과 (2)에서 $X \subseteq \mathbb{P}^N(k)$는 기약인 준사영 다양체이고 $n = \dim X$이다.

1. (식 하나)
   - (i) $f \in \mathcal{O}(X)$, $f \ne 0$이고 $f$의 영점이 $X$에 있다고 하자. 그러면 $n \ge 1$이고, $\{p \in X : f(p) = 0\}$의 모든 성분의 차원은 $n - 1$이다.
   - (ii) $F \in k[X_1, \dots, X_{N+1}]$이 동차다항식이고, $X \not\subseteq \mathbf{Z}_{\mathbb{P}}(F)$이며 $X \cap \mathbf{Z}_{\mathbb{P}}(F) \ne \emptyset$이라 하자. 그러면 $n \ge 1$이고, $X \cap \mathbf{Z}_{\mathbb{P}}(F)$의 모든 성분의 차원은 $n - 1$이다.
2. (식 여러 개) $r \ge 0$이고 $g_1, \dots, g_r$이 저마다 $\mathcal{O}(X)$의 원소이거나 $k[X_1, \dots, X_{N+1}]$의 동차다항식이라 하자. $X$의 점 가운데 $g_1, \dots, g_r$이 모두 $0$인 것 전체를 $E$라 하자($r = 0$이면 $E = X$이다). $E \ne \emptyset$이면 $E$의 모든 성분의 차원은 $n - r$ 이상이다. 특히 $n - r \le \dim E$이다.
3. (식 하나로 적히는 집합) $m \ge 1$이라 하자.
   - (i) $Z$가 $k^m$의 공집합이 아닌 닫힌집합이면, $Z$의 모든 성분의 차원이 $m - 1$인 것은 정확히 $Z = \mathbf{Z}(f)$이고 상수 다항식이 아닌 $f \in k[X_1, \dots, X_m]$이 있을 때이다.
   - (ii) $Z$가 $\mathbb{P}^m(k)$의 공집합이 아닌 닫힌집합이면, $Z$의 모든 성분의 차원이 $m - 1$인 것은 정확히 $Z = \mathbf{Z}_{\mathbb{P}}(F)$이고 차수가 $1$ 이상이며 $0$이 아닌 동차다항식 $F \in k[X_1, \dots, X_{m+1}]$이 있을 때이다.
4. (교집합) $m \ge 0$이고 $V$와 $W$가 둘 다 $k^m$의 기약인 닫힌집합이거나 둘 다 $\mathbb{P}^m(k)$의 기약인 닫힌집합이라 하자. $V \cap W \ne \emptyset$이면 $V \cap W$의 모든 성분의 차원은 $\dim V + \dim W - m$ 이상이다.
5. (식 셋으로 적힌 곡선) $\mathbb{P}^3(k)$의 비틀린 삼차곡선
   $$
   \begin{aligned}
   C = \mathbf{Z}_{\mathbb{P}}(&XZ - Y^2,\ XW - YZ, \\
   &YW - Z^2)
   \end{aligned}
   $$
   의 차원은 $1$이다. 식은 셋이고 $3 - 3 = 0$이므로, (2)의 부등식은 등식이 아닐 수 있다.
:::

:::english
Let $k$ be an algebraically closed field. Quasi-projective varieties and $\mathcal{O}(X)$ are those of regular functions on quasi-projective varieties, affine is that of regular maps, and $\dim$ that of the dimension of a variety. $\mathbf{Z}$ is that of algebraic sets, $\mathbf{Z}_{\mathbb{P}}$ that of projective algebraic sets, and homogeneous polynomials are as in the entry on total degree. Irreducibility is that of irreducible topological spaces, and "component" means irreducible component.

$\mathbb{P}^N(k)$ is that of projective space over a field. In (1) and (2), $X \subseteq \mathbb{P}^N(k)$ is an irreducible quasi-projective variety and $n = \dim X$.

1. (One equation)
   - (i) Let $f \in \mathcal{O}(X)$, $f \ne 0$, and suppose that $f$ has a zero in $X$. Then $n \ge 1$, and every component of $\{p \in X : f(p) = 0\}$ has dimension $n - 1$.
   - (ii) Let $F \in k[X_1, \dots, X_{N+1}]$ be a homogeneous polynomial with $X \not\subseteq \mathbf{Z}_{\mathbb{P}}(F)$ and $X \cap \mathbf{Z}_{\mathbb{P}}(F) \ne \emptyset$. Then $n \ge 1$, and every component of $X \cap \mathbf{Z}_{\mathbb{P}}(F)$ has dimension $n - 1$.
2. (Several equations) Let $r \ge 0$ and let each of $g_1, \dots, g_r$ be either an element of $\mathcal{O}(X)$ or a homogeneous polynomial in $k[X_1, \dots, X_{N+1}]$. Let $E$ be the set of points of $X$ at which $g_1, \dots, g_r$ all vanish ($E = X$ if $r = 0$). If $E \ne \emptyset$, then every component of $E$ has dimension at least $n - r$. In particular $n - r \le \dim E$.
3. (Sets given by one equation) Let $m \ge 1$.
   - (i) Let $Z$ be a nonempty closed subset of $k^m$. Every component of $Z$ has dimension $m - 1$ if and only if $Z = \mathbf{Z}(f)$ for some nonconstant $f \in k[X_1, \dots, X_m]$.
   - (ii) Let $Z$ be a nonempty closed subset of $\mathbb{P}^m(k)$. Every component of $Z$ has dimension $m - 1$ if and only if $Z = \mathbf{Z}_{\mathbb{P}}(F)$ for some nonzero homogeneous polynomial $F \in k[X_1, \dots, X_{m+1}]$ of degree at least $1$.
4. (Intersections) Let $m \ge 0$, and let $V$ and $W$ be either both irreducible closed subsets of $k^m$ or both irreducible closed subsets of $\mathbb{P}^m(k)$. If $V \cap W \ne \emptyset$, then every component of $V \cap W$ has dimension at least $\dim V + \dim W - m$.
5. (A curve given by three equations) The twisted cubic
   $$
   \begin{aligned}
   C = \mathbf{Z}_{\mathbb{P}}(&XZ - Y^2,\ XW - YZ, \\
   &YW - Z^2)
   \end{aligned}
   $$
   in $\mathbb{P}^3(k)$ has dimension $1$. There are three equations and $3 - 3 = 0$, so the inequality in (2) need not be an equality.
:::

## 직관

선형대수에서 미지수 $m$개에 일차방정식 $r$개를 걸면, 해가 있는 한 해가 이루는 공간의 차원은 $m - r$ 이상입니다. 식 하나가 자유도를 많아야 하나 빼앗기 때문입니다. 다항식에서도 똑같은 말이 성립한다는 것이 이 항목입니다. 여기서도 해가 아예 없을 수 있으므로 "해가 있으면"이라는 조건이 붙습니다. 해의 집합이 여러 조각일 수 있으므로 조각마다 말합니다.

식 하나일 때는 더 정확합니다. 기약인 도형 위에서 $0$이 아닌 식은, 영점이 있는 한 자유도를 꼭 하나 빼앗습니다. 두 개를 빼앗는 일이 없다는 것이 핵심입니다. 실수에서는 그런 일이 일어납니다. $x^2 + y^2 = 0$은 식 하나이지만 실수 평면에서 한 점만 남깁니다. 대수적으로 닫힌 체에서는 이런 일이 없습니다. $x^2 + y^2$은 두 일차식의 곱이므로 영점은 직선들로 이루어지고, 일반의 경우는 앞에서 환의 말로 증명한 [[minimal-primes-over-an-element-of-an-affine-domain|원소 하나로 자르기]]가 답합니다.

식이 둘 이상이면 꼭 식의 개수만큼 줄지는 않습니다. 이미 자른 조각 위에서 다음 식이 통째로 $0$일 수 있기 때문입니다. 그래서 (2)는 부등식이고, (5)의 비틀린 삼차곡선은 등식이 깨지는 본보기입니다. 두 식만 쓰면 곡선 말고 직선 하나가 더 남고, 그 직선을 걷어 내려면 셋째 식이 필요합니다.

(4)는 (2)에서 나옵니다. $V$와 $W$의 교집합은 곱 $V \times W$에서 두 점의 좌표가 같다는 식 $m$개로 자른 것과 같습니다. 두 도형이 저마다 어떤 식으로 적히는지는 몰라도 됩니다.

## 증명

:::idea
(1)은 성분과 만나는 아핀 열린집합으로 잘라, 좌표환의 말로 된 원소 하나로 자르기로 옮긴다. 동차다항식은 한 좌표의 거듭제곱으로 나누어 함수로 만든다. (2)는 $r$에 관한 귀납법이다. (3)은 높이가 $1$인 소 아이디얼이 원소 하나로 생성된다는 것을 쓰고, 사영공간에서는 원뿔로 옮긴다. (4)는 대각선으로 자른다.
:::

:::hint
(1) $T$가 영점 집합의 성분이고 $U$가 $T$와 만나는 아핀 열린집합이면 $T \cap U$는 무엇의 성분인가요? $\mathcal{O}(U)$에서 $f$는 가역원인가요?
:::

:::hint
(2) $T$가 $E$의 성분이면 앞의 $r - 1$개의 식으로 자른 집합의 어떤 성분 $Z'$에 포함됩니다. $g_r$이 $Z'$ 전체에서 $0$인 경우와 그렇지 않은 경우를 나누세요.
:::

:::hint
(4) $V \times W$ 안에서 $(v, w)$가 $v = w$일 조건은 식 몇 개인가요?
:::

:::proof
$T$가 준사영 다양체 $E$의 성분이고 $U$가 $T \cap U \ne \emptyset$인 $E$의 열린집합이면, $T \cap U$는 $U$의 성분이고([[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (5)) $\dim (T \cap U) = \dim T$이다([[dimension-of-a-variety|다양체의 차원]]의 (2)). 이것을 $(\ast)$라 하자.

**1의 증명.** (i) $E = \{p \in X : f(p) = 0\}$은 $X$의 닫힌집합이다([[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]]의 (4)의 (ii)). $T$가 $E$의 성분이고 $q \in T$라 하자. $q$를 품는 $X$의 아핀 열린집합 $U$를 잡는다([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (2)의 (i)). $f|_U \ne 0$이고(같은 항목의 (3)) $f(q) = 0$이므로 $f|_U$는 $A = \mathcal{O}(U)$에서 $0$도 [[field|가역원]]도 아니다. $U$는 기약이므로 동형인 대수적 집합으로 옮겨 보면 $A$는 [[integral-domain|정역]]인 유한생성 가환 $k$-대수이고([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (1), (2)의 (ii)) [[krull-dimension|크룰 차원]]은 $\operatorname{kdim} A = \dim U = n$이다(다양체의 차원의 (1), (2)). $E \cap U$는 $f|_U$의 영점 전체이므로 그 성분은 정확히 $f|_U A$ 위의 [[minimal-prime-ideals|극소 소 아이디얼]] $P$의 영점 집합이고(좌표환의 (6)), $P$에 대응하는 성분의 좌표환은 $A/P$이다(좌표환의 (4), (5)). [[minimal-primes-over-an-element-of-an-affine-domain|체 위의 유한생성 정역에서 원소 하나로 자르기]]의 (2)에 의해 $n \ge 1$이고 $\operatorname{kdim} A/P = n - 1$이다. $T \cap U$는 $E \cap U$의 성분이므로 $(\ast)$에 의해 $\dim T = \dim (T \cap U) = n - 1$이다.

(ii) $F$의 차수를 $d$라 하자. $X \not\subseteq \mathbf{Z}_{\mathbb{P}}(F)$이므로 $F \ne 0$이고 $d$는 하나로 정해진다. $T$가 $X \cap \mathbf{Z}_{\mathbb{P}}(F)$의 성분이고 $q \in T$라 하자. $q \in U_i$인 좌표조각 $U_i$를 잡으면 $X' = X \cap U_i$는 $X$의 공집합이 아닌 열린집합이므로 기약이고 $X$에서 조밀하며([[irreducible-topological-space|기약인 위상공간]]의 (4)) $\dim X' = n$이다. $[w]$를 $F(w)w_i^{-d}$로 보내는 함수 $f$는 같은 차수의 두 동차다항식 $F$와 $X_i^d$의 몫이므로 $X'$ 위의 정칙함수이고, 그 영점은 $X' \cap \mathbf{Z}_{\mathbb{P}}(F)$이다. $f = 0$이면 닫힌집합 $\mathbf{Z}_{\mathbb{P}}(F)$가 $X'$을, 따라서 $X$를 포함하므로 가정에 어긋난다. $f(q) = 0$이므로 (i)을 $X'$과 $f$에 쓸 수 있고, $n \ge 1$이다. $T \cap U_i$는 $X' \cap \mathbf{Z}_{\mathbb{P}}(F)$의 성분이므로 $(\ast)$에 의해 $\dim T = n - 1$이다.

**2의 증명.** $Z' \subseteq X$가 기약인 닫힌집합이라 하자. $g_i$의 $Z'$에서의 영점 전체를 $Z'_i$라 하면, $Z'_i = Z'$이거나, $Z'_i = \emptyset$이거나, $Z'_i$의 모든 성분의 차원이 $\dim Z' - 1$이다. $g_i \in \mathcal{O}(X)$이면 $g_i|_{Z'} \in \mathcal{O}(Z')$에 (1)의 (i)을, $g_i$가 동차다항식이면 $Z'$에 (1)의 (ii)를 쓴 것이다. $(\dagger)$

$r$에 관한 [[mathematical-induction|귀납법]]을 쓴다. $r = 0$이면 $E = X$는 기약이고 성분은 $X$ 하나이다. $r \ge 1$이고 $r - 1$개일 때 성립한다고 하자. $g_1, \dots, g_{r-1}$의 $X$에서의 공통 영점 전체를 $E'$이라 하고, $T$가 $E$의 성분이라 하자. $T$는 $E'$의 기약 부분집합이므로 $E'$의 어떤 성분 $Z'$에 포함된다(위상공간의 기약 성분의 (3)). 귀납 가정에 의해 $\dim Z' \ge n - r + 1$이다. $Z'$은 $X$의 닫힌집합 $E'$에서 닫혀 있으므로 $X$에서 닫혀 있다. $g_r$의 $Z'$에서의 영점 전체를 $Z''$이라 하면 $T \subseteq Z'' \subseteq E$이다. $T$는 $E$의 기약 부분집합 가운데 극대이므로 $Z''$의 기약 부분집합 가운데에서도 극대이고, 따라서 $Z''$의 성분이다. $(\dagger)$에 의해 $Z'' = Z'$이면 $T = Z'$이고, 그렇지 않으면 $\dim T = \dim Z' - 1$이다. 어느 경우에나 $\dim T \ge n - r$이다. 마지막 문장은 $\dim T \le \dim E$에서 나온다.

**3의 증명.** (i) [[polynomial-ring-in-several-variables|다항식환]] $P = k[X_1, \dots, X_m]$은 $k^m$의 좌표환이고 정역이며, 그 가역원은 $0$이 아닌 상수 다항식이다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)). $k^m$은 기약이고 $m$차원이다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (7), 다양체의 차원의 (1)). $Z = \mathbf{Z}(f)$이고 $f$가 상수가 아니면 (1)의 (i)에 의해 모든 성분의 차원이 $m - 1$이다.

거꾸로 $Z$의 성분 $Z_1, \dots, Z_s$의 차원이 모두 $m - 1$이라 하자. $Z \ne \emptyset$이므로 $s \ge 1$이다. $I_j = \operatorname{Van}(Z_j)$([[vanishing-ideal|점집합의 소멸 아이디얼]])는 $P$의 소 아이디얼이고 $\operatorname{kdim} P/I_j = \dim Z_j = m - 1$이다. [[height-and-dimension-in-affine-domains|체 위의 유한생성 정역의 높이와 차원]]의 (1)에 의해 $I_j$의 높이는 $1$이다. $P$는 유일 인수분해 정역이므로(여러 변수의 다항식환이 물려받는 성질의 (5)) $I_j = p_jP$인 [[divisibility-in-integral-domains|기약원]] $p_j$가 있다([[height-of-a-prime-ideal|소 아이디얼의 높이]]의 (6)의 (ii)). $(\ddagger)$ $f = p_1 \cdots p_s$라 하면 $f$는 상수가 아니고, $Z_j = \mathbf{Z}(I_j) = \mathbf{Z}(p_j)$이므로 $Z = Z_1 \cup \cdots \cup Z_s = \mathbf{Z}(f)$이다.

(ii) $S = k[X_1, \dots, X_{m+1}]$이라 하자. $F$가 $0$이 아니고 차수가 $1$ 이상인 동차다항식이면 $\mathbb{P}^m(k) \not\subseteq \mathbf{Z}_{\mathbb{P}}(F)$이다([[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 (7), (3)의 (i)). $\mathbb{P}^m(k)$는 기약이고 $m$차원이므로(같은 항목의 (7), 다양체의 차원의 (2)) $Z = \mathbf{Z}_{\mathbb{P}}(F)$이면 (1)의 (ii)에 의해 모든 성분의 차원이 $m - 1$이다.

거꾸로 $Z$의 성분 $Z_1, \dots, Z_s$의 차원이 모두 $m - 1$이라 하자. $s \ge 1$이다. $\operatorname{Cone}(Z_j)$는 $k^{m+1}$의 기약인 닫힌집합이고([[homogeneous-coordinate-ring|동차 좌표환과 원뿔]]의 (1)의 (ii), (3)) 차원이 $m$이다([[dimension-of-products-and-finite-maps|유한 다항사상과 곱의 차원]]의 (5)). $(\ddagger)$를 $k^{m+1}$과 $\operatorname{Cone}(Z_j)$에 쓰면 $\operatorname{Van}(\operatorname{Cone}(Z_j)) = p_jS$인 기약원 $p_j \in S$가 있고, 이 아이디얼은 $\operatorname{Van}_{\mathbb{P}}(Z_j)$와 같으므로(동차 좌표환과 원뿔의 (1)의 (iii)) 동차 아이디얼이다. 따라서 $p_jS$의 원소의 동차 부분은 모두 $p_jS$에 속한다. $p_j$가 동차다항식임을 보이자. $d$를 $p_j$의 전체 차수라 하면 $d$차 동차 부분 $h$는 $0$이 아니고 $p_jS$에 속하므로 $h = p_jc$인 $c \in S$가 있다. 전체 차수를 비교하면 $c$는 $0$이 아닌 상수이다([[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (3)의 (iii), (i)). 따라서 $p_j = c^{-1}h$는 동차다항식이고, 기약원이므로 $d \ge 1$이다. $Z_j$는 닫혀 있으므로 $Z_j = \mathbf{Z}_{\mathbb{P}}(p_jS) = \mathbf{Z}_{\mathbb{P}}(p_j)$이다(사영 대수적 집합과 자리스키 위상의 (3)의 (iii), (1)의 (i)). $F = p_1 \cdots p_s$로 두면 $Z = \mathbf{Z}_{\mathbb{P}}(F)$이다.

**4의 증명.** *$k^m$에서.* $V \times W \subseteq k^{2m}$의 점을 $(v, w)$로 쓰고 $\Delta = \{(a, a) : a \in k^m\}$이라 하자. $v$를 $(v, v)$로 보내는 함수는 $V \cap W$에서 $(V \times W) \cap \Delta$로의 동형사상이다([[product-of-algebraic-sets|대수적 집합의 곱]]의 (6)의 (iii)). $V \times W$는 기약이고(같은 항목의 (3)), 준사영 다양체의 곱과 같으므로([[segre-embedding-and-products|세그레 매장과 곱]]의 (4)) 차원이 $\dim V + \dim W$이며(유한 다항사상과 곱의 차원의 (4)), $(V \times W) \cap \Delta$는 $V \times W$에서 $m$개의 정칙함수 $v_1 - w_1, \dots, v_m - w_m$의 공통 영점이다. (2)를 쓰고 동형사상으로 되돌린다.

*$\mathbb{P}^m(k)$에서.* $T$가 $V \cap W$의 성분이고 $q \in T \cap U_i$라 하자. $V \cap U_i$와 $W \cap U_i$는 $U_i$의 기약인 닫힌집합이고 차원은 $\dim V$와 $\dim W$이다. $U_i \cong k^m$이므로([[regular-map|정칙사상]]의 (4)의 (i)) 앞의 경우를 쓰면 $T \cap U_i$의 차원은 $\dim V + \dim W - m$ 이상이다. $(\ast)$에 의해 $\dim T = \dim (T \cap U_i)$이다.

**5의 증명.** $C$는 $[s : t]$를 $[s^3 : s^2t : st^2 : t^3]$으로 보내는 함수의 상이고([[projective-algebraic-set-examples|사영 대수적 집합의 예]]의 (3)의 (i)) $\mathbb{P}^1(k)$와 동형이다([[veronese-embedding|베로네세 매장]]의 (5)). 다양체의 차원의 (1), (2)에 의해 $\dim C = 1$이다. (2)에서 $X = \mathbb{P}^3(k)$, $r = 3$으로 두면 아래쪽 한계는 $0$이다.
:::

## 예시와 반례

:::example[두 이차식으로 자른 비틀린 삼차곡선]
$\mathbb{P}^3(k)$에서 앞의 두 식만 써서 $E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2, XW - YZ)$를 봅시다. $x \ne 0$이면 $x = 1$로 놓을 수 있고 $z = y^2$, $w = yz = y^3$이므로 점은 $C$에 있습니다. $x = 0$이면 $y = 0$이고, $x = y = 0$인 점은 모두 $E$에 있습니다. 따라서 $E$는 $C$와 직선 $\{x = y = 0\}$의 합집합입니다. 성분은 둘이고 차원은 모두 $1 = 3 - 2$입니다. 셋째 식 $YW - Z^2$은 $C$에서는 통째로 $0$이고, 직선에서는 $z = 0$인 한 점만 남깁니다. 그 점 $[0 : 0 : 0 : 1]$은 $C$에 있습니다.
:::

:::example[공간의 곡면과 직선]
$k^3$에서 $V = \mathbf{Z}(X_3 - X_1X_2)$는 $2$차원이고 기약입니다. 직선 $W$가 $V$와 만나면 (4)에 의해 $V \cap W$의 모든 성분은 $0$차원 이상입니다. $W$가 $X_1$축이면 $V$에 포함되므로 교집합은 $1$차원이고, $W = \{(a, a, 1) : a \in k\}$이면 $a^2 = 1$인 점만 남아 $0$차원입니다. $W = \{(0, b, 1) : b \in k\}$는 $V$와 만나지 않습니다.
:::

:::counterexample[기약이 아닐 때 식 하나로 자르기]
$X = \mathbf{Z}(X_1X_3, X_2X_3) \subseteq k^3$은 평면 $\{x_3 = 0\}$과 직선 $\{x_1 = x_2 = 0\}$의 합집합이고 $2$차원입니다. $x_3$의 영점은 평면이므로 여전히 $2$차원이고, $x_3 - 1$의 영점은 한 점 $(0, 0, 1)$이므로 $0$차원입니다. (1)에서 $X$가 기약이라는 조건을 뺄 수 없습니다.
:::

:::counterexample[실수에서 식 하나]
$\mathbb{R}$은 대수적으로 닫혀 있지 않습니다. $\mathbb{R}^2$에서 $X_1^2 + X_2^2$의 영점은 원점뿐입니다. 대수적으로 닫힌 체의 평면이라면 (3)의 (i)에 의해 모든 성분이 $1$차원이어서 한 점만 남을 수 없습니다. $X_1^2 + X_2^2 + 1$은 상수가 아니지만 영점이 없습니다.
:::

## 확인 질문

:::check[k³ 에서 한 점을 식 두 개로 적을 수 있는가?]
없습니다. $k^3$은 $3$차원이므로 (2)에 의해 식 두 개의 공통 영점은 공집합이거나 모든 성분의 차원이 $1$ 이상입니다. 한 점은 $0$차원입니다. 식 세 개로는 $X_1 - a_1$, $X_2 - a_2$, $X_3 - a_3$으로 적을 수 있습니다.
:::

:::check[k² 의 공집합이 아닌 닫힌집합 Z 가 식 하나로 적히지 않으면 어떤 모양인가?]
$Z = k^2$은 $\mathbf{Z}(0)$이므로 식 하나로 적힙니다. $Z \ne k^2$이고 식 하나로 적히지 않으면 (3)의 (i)에 의해 차원이 $1$이 아닌 성분이 있고, $Z$의 성분의 차원은 $1$ 이하이므로 그 성분은 한 점입니다. 곧 $Z$에는 다른 성분과 떨어진 외딴 점이 있습니다. 성분이 모두 한 점이면 $Z$는 유한집합입니다.
:::
