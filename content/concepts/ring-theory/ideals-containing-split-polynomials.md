---
title: 일차식의 곱으로 나뉘는 다항식을 품는 아이디얼
title_en: Ideals Containing Products of Distinct Linear Factors
aliases: [일차식의 곱으로 나뉘는 다항식을 품는 아이디얼, 유한집합의 곱 위의 다항식 방정식, ideals containing split polynomials]
kind: theorem
field: ring-theory
msc: ["13", "05"]
level: undergrad
summary: 부정원마다 서로 다른 일차식의 곱을 하나씩 품는 아이디얼은 공통 영점으로 완전히 정해지고, 몫환의 차원이 공통 영점의 개수와 같음을 증명한다. 영점정리를 쓰지 않으므로 아무 체에서나 성립하고, 해가 없는 것과 아이디얼이 1 을 품는 것이 같다.
requires: [set, subset, function, injective-surjective-bijective, power-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, field, integral-domain, ideal, ideal-generated-by-finitely-many-elements, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, dimension-over-a-field, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, polynomials-vanishing-everywhere-in-several-variables, monomial-order, standard-monomial-orders, leading-exponent, multivariate-division, algebraic-set, vanishing-ideal, radical-of-an-ideal, standard-monomials, number-of-zeros-bound]
proof: full
sources:
  - ref: goel-patil-verma-nullstellensaetze
    loc: "5.1 Theorem (Combinatorial Nullstellensatz — N. Alon, 1999)과 그 증명, 5.2 Corollary (p.33)"
    checked: original
    note: "(1)의 (i)은 출처의 I_K(Λ) = ⟨g₁(X₁), …, g_n(X_n)⟩ 이다. 나머지의 차수를 줄이고 다항식의 항등 정리로 나머지가 0 임을 보이는 논법도 출처의 것이다. 출처의 증명은 앞부분에서 대수적 폐포와 영점정리를 거치고, 이 항목은 거치지 않는다. 출처의 5.2 Corollary 는 이 정리에서 상자 안에 0 이 아닌 값이 있다는 판정을 얻는다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.3 Application of Gröbner basis, Example 2.25 (p.35–38)"
    checked: original
    note: "스도쿠의 칸마다 (x − 1)(x − 2)⋯(x − 9) 를 두어 값을 아홉 개로 묶고, 서로 다르다는 조건을 다른 다항식으로 더하는 예. (5)의 상황이다. 출처는 둘째 스도쿠의 해가 두 개라는 것을 그뢰브너 기저의 선두항으로 센다(p.37)."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. 공통 영점 $\mathbf{Z}$는 [[algebraic-set|대수적 집합]], $\operatorname{Van}$은 [[vanishing-ideal|점집합의 소멸 아이디얼]], 근기 $\operatorname{rad}$는 [[radical-of-an-ideal|아이디얼의 근기]]의 것이고, 몫환을 $F$ 위의 벡터공간으로 보는 것은 [[standard-monomials|표준 단항식과 몫환의 기저]]의 (1)에 따른다.

$k \in \{1, \dots, n\}$마다 $F$의 [[finite-set|유한]] 부분집합 $A_k$가 정해져 있다고 하자($\emptyset$도 허락한다). 이들로
$$
\begin{aligned}
p_k &= \prod_{c \in A_k} (X_k - c) \in P, \\
\mathbb{G} &= \{a \in F^n : \text{모든 } k \text{에서} \\
&\qquad a_k \in A_k\}, \\
K &= p_1P + \cdots + p_nP
\end{aligned}
$$
로 둔다. 곱은 $P$에서의 [[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]이고 빈 곱은 $1$이다. 다음이 성립한다.

1. (유한집합의 곱의 소멸 아이디얼)
   - (i) $\mathbf{Z}(K) = \mathbb{G}$이고 $\operatorname{Van}(\mathbb{G}) = K$이다.
   - (ii) $\mathbb{G}$는 유한집합이고 $\dim_F P/K = |\mathbb{G}| = |A_1| \cdots |A_n|$이다($n = 0$이면 오른쪽은 $1$이다).
2. (영점으로 정해지는 아이디얼) $I$가 $p_1, \dots, p_n$을 모두 품는 $P$의 [[ideal|아이디얼]]이면 $\mathbf{Z}(I) \subseteq \mathbb{G}$는 유한집합이고 $I = \operatorname{Van}(\mathbf{Z}(I))$이다. 곧 $f \in I$인 것은 정확히 모든 $a \in \mathbf{Z}(I)$에서 $f(a) = 0$일 때이다. 특히 $\operatorname{rad} I = I$이다.
3. (차원과 해의 개수) (2)의 $I$에 대하여 $\dim_F P/I = |\mathbf{Z}(I)|$이다. 또 $1 \in I$인 것은 정확히 $\mathbf{Z}(I) = \emptyset$일 때이다.
4. (부분집합과의 대응) $p_1, \dots, p_n$을 모두 품는 $P$의 아이디얼 전체의 집합에서 $\mathbb{G}$의 부분집합 전체의 집합으로 가는, $I$에 $\mathbf{Z}(I)$를 대응시키는 함수는 전단사이고, $T$에 $\operatorname{Van}(T)$를 대응시키는 함수가 그 역함수이다.
5. (유한집합의 곱 위의 연립방정식) $t \ge 0$이 정수이고 $q_1, \dots, q_t \in P$이며
   $$
   \begin{aligned}
   I = {} &p_1P + \cdots + p_nP \\
   &+ q_1P + \cdots + q_tP, \\
   S = \{&a \in \mathbb{G} : \text{모든 } j \text{에서} \\
   &q_j(a) = 0\}
   \end{aligned}
   $$
   라 하자. 그러면 $\mathbf{Z}(I) = S$이고 $\dim_F P/I = |S|$이다. 또 $1 \in I$인 것은 정확히 $S = \emptyset$일 때이다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field, and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. The sets of common zeros $\mathbf{Z}$ are those of the item on algebraic sets, $\operatorname{Van}$ is that of the item on vanishing ideals, the radical $\operatorname{rad}$ is that of the item on the radical of an ideal, and quotient rings are regarded as vector spaces over $F$ by (1) of the item on standard monomials.

For each $k \in \{1, \dots, n\}$ let a finite subset $A_k$ of $F$ be given ($\emptyset$ is allowed). From these put
$$
\begin{aligned}
p_k &= \prod_{c \in A_k} (X_k - c) \in P, \\
\mathbb{G} &= \{a \in F^n : a_k \in A_k \\
&\qquad \text{for all } k\}, \\
K &= p_1P + \cdots + p_nP.
\end{aligned}
$$
The products are products over finite sets in $P$, and an empty product is $1$. Then the following hold.

1. (The vanishing ideal of a product of finite sets)
   - (i) $\mathbf{Z}(K) = \mathbb{G}$ and $\operatorname{Van}(\mathbb{G}) = K$.
   - (ii) $\mathbb{G}$ is a finite set and $\dim_F P/K = |\mathbb{G}| = |A_1| \cdots |A_n|$ (if $n = 0$, the right-hand side is $1$).
2. (Ideals determined by their zeros) If $I$ is an ideal of $P$ containing all of $p_1, \dots, p_n$, then $\mathbf{Z}(I) \subseteq \mathbb{G}$ is a finite set and $I = \operatorname{Van}(\mathbf{Z}(I))$. That is, $f \in I$ if and only if $f(a) = 0$ for all $a \in \mathbf{Z}(I)$. In particular, $\operatorname{rad} I = I$.
3. (The dimension and the number of solutions) For $I$ as in (2), $\dim_F P/I = |\mathbf{Z}(I)|$. Moreover, $1 \in I$ if and only if $\mathbf{Z}(I) = \emptyset$.
4. (The correspondence with subsets) The function from the set of all ideals of $P$ containing all of $p_1, \dots, p_n$ to the set of all subsets of $\mathbb{G}$, sending $I$ to $\mathbf{Z}(I)$, is a bijection, and the function sending $T$ to $\operatorname{Van}(T)$ is its inverse.
5. (Systems of equations on a product of finite sets) Let $t \ge 0$ be an integer, $q_1, \dots, q_t \in P$, and
   $$
   \begin{aligned}
   I = {} &p_1P + \cdots + p_nP \\
   &+ q_1P + \cdots + q_tP, \\
   S = \{&a \in \mathbb{G} : q_j(a) = 0 \\
   &\text{for all } j\}.
   \end{aligned}
   $$
   Then $\mathbf{Z}(I) = S$ and $\dim_F P/I = |S|$. Moreover, $1 \in I$ if and only if $S = \emptyset$.
:::

## 직관

변수마다 들어갈 수 있는 값이 미리 유한 개로 정해져 있는 문제가 많습니다. 스위치는 $0$이나 $1$이고, 지도의 나라는 몇 가지 색 가운데 하나입니다. 객관식 시험지처럼 칸마다 보기가 정해져 있는 셈입니다. 이런 제한은 $p_k = 0$이라는 식 하나로 적을 수 있습니다. 스위치라면 $X_k(X_k - 1) = 0$입니다.

이 항목은 이런 식들이 아이디얼에 들어 있으면 점과 다항식 사이에 어긋나는 것이 없다고 말합니다. 일반적인 아이디얼에서는 두 가지가 어긋날 수 있었습니다. 해가 겹쳐 있을 수 있고, 해가 $F$ 밖에 있을 수 있습니다. $p_k$의 근은 서로 다르고 모두 $F$ 안에 있으므로 두 가지 모두 일어나지 않습니다. 그래서 $\mathbb{C}$가 아니어도 되고 거듭제곱도 필요하지 않습니다.

증명의 중심은 점 하나를 골라내는 다항식입니다. $\mathbb{G}$의 점 $a$가 $I$의 영점이 아니면 $a$에서 $0$이 아닌 $I$의 원소가 있습니다. 여기에 $a$만 켜는 다항식을 곱하면 $a$만 켜는 원소가 $I$ 안에 생깁니다. 영점이 아닌 점마다 이렇게 할 수 있으므로, 영점에서 $0$인 다항식은 모두 $I$ 안에서 조립됩니다.

## 증명

:::idea
먼저 $\mathbb{G}$ 위에서 $0$인 다항식을 $p_1, \dots, p_n$으로 나누면 나머지가 $0$임을 보여 $\operatorname{Van}(\mathbb{G}) = K$를 얻는다. 다음으로, $\mathbf{Z}(I)$에 속하지 않는 $\mathbb{G}$의 점 $a$마다 $a$를 골라내는 다항식이 $I$에 속함을 보인다. $\mathbf{Z}(I)$에서 $0$인 다항식은 $K$의 원소를 빼면 이런 다항식들의 일차결합이다.
:::

:::hint
$f$를 $p_1, \dots, p_n$으로 나눈 나머지의 $X_k$에 대한 차수는 얼마보다 작을까요? 그런 다항식이 $\mathbb{G}$의 모든 점에서 $0$이면?
:::

:::hint
$g \in I$이고 $g(a) \ne 0$일 때, $g$에 무엇을 곱하면 $\mathbb{G}$의 점 가운데 $a$에서만 $0$이 아니고 $a$에서의 값이 $1$인 $I$의 원소가 될까요?
:::

:::proof
$m_k = |A_k|$라 하자. 점에서의 값은 합과 곱을 지키므로([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)) 모든 $a \in F^n$에서
$$
p_k(a) = \prod_{c \in A_k} (a_k - c)
$$
이고([[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (5)의 (i)), $F$는 정역이므로 $p_k(a) = 0$인 것은 정확히 $a_k \in A_k$일 때이다(같은 항목의 (8)).

**1의 증명.** *(가) $\mathbf{Z}(K) = \mathbb{G}$.* $\mathbf{Z}(K)$는 $p_1, \dots, p_n$의 공통 영점의 집합이고([[algebraic-set|대수적 집합]]의 (2)), 위에서 본 것에 의해 이것은 $\mathbb{G}$이다. 따라서 $K \subseteq \operatorname{Van}(\mathbb{G})$이다([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (2)).

*(나) 나누기.* $\mathbb{Z}_{\ge 0}^n$ 위의 단항식 순서를 하나 정한다. 사전식 순서를 쓰면 된다([[standard-monomial-orders|사전식 순서와 차수 순서]]). $X_k$의 지수를 $\mathbf{u}_k$라 하면 $\mathbf{0} \prec \mathbf{u}_k$이므로([[monomial-order|단항식 순서]]의 (2)) $X_k - c$의 선두 지수는 $\mathbf{u}_k$이고 선두계수는 $1$이다. [[leading-exponent|선두 지수와 선두계수]]의 (3)의 (ii)와 원소 하나 떼기(가환환 값의 유한집합 위의 곱의 (6)의 (iii))를 $|A_k|$에 대한 귀납으로 거듭 쓰면 $p_k \ne 0$이고 $\operatorname{lead}(p_k)$는 $k$번째 성분이 $m_k$이고 다른 성분이 $0$인 지수이다($A_k = \emptyset$이면 $p_k = 1$이고 선두 지수는 $\mathbf{0}$이다).

$f \in P$라 하고 $f$를 열 $(p_1, \dots, p_n)$으로 나눈 나머지를 $r$라 하자([[multivariate-division|여러 다항식으로 나누는 나눗셈]]). 그 항목의 (5)의 (ii)에 의해 $f - r \in K$이다. 또 (2)에 의해 $r$의 받침의 모든 원소 $\beta$는 어느 $\operatorname{lead}(p_k)$ 이상도 아니다. $\operatorname{lead}(p_k) \le \beta$인 것은 정확히 $m_k \le \beta_k$일 때이므로, 모든 $k$에서 $\beta_k < m_k$이다. 따라서 $r = 0$이거나, 모든 $k$에서 $\deg_k r < m_k$이다.

*(다) $\operatorname{Van}(\mathbb{G}) \subseteq K$.* $f \in \operatorname{Van}(\mathbb{G})$이면 (나)의 $r = f - (f - r)$는 $\operatorname{Van}(\mathbb{G})$에 속하므로 $\mathbb{G}$의 모든 점에서 $0$이다. $r$와 $0$에 [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (2)를 쓰면 $r = 0$이고 $f \in K$이다.

*(라) 개수.* [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)에 의해 $\mathbb{G}$는 유한집합이고 $|\mathbb{G}| = m_1 \cdots m_n$이다. [[number-of-zeros-bound|공통 영점의 개수와 몫환의 차원]]의 (4)를 $T = \mathbb{G}$에 쓰면 $\dim_F P/K = \dim_F P/\operatorname{Van}(\mathbb{G}) = |\mathbb{G}|$이다.

**2의 증명.** $K \subseteq I$이므로 $\mathbf{Z}(I) \subseteq \mathbf{Z}(K) = \mathbb{G}$이고(대수적 집합의 (1)), 유한집합의 부분집합이므로 $\mathbf{Z}(I)$는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 1). $I \subseteq \operatorname{Van}(\mathbf{Z}(I))$는 언제나 성립한다(점집합의 소멸 아이디얼의 (2)).

$a \in \mathbb{G}$마다 $h_a = h_{\mathbb{G},a}$를 공통 영점의 개수와 몫환의 차원의 다항식이라 하자. $h_a$는 $a$에서 $1$이고 $\mathbb{G}$의 다른 점에서 $0$이다(그 항목의 (1)).

*(마) $a \in \mathbb{G} - \mathbf{Z}(I)$이면 $h_a \in I$이다.* $a \notin \mathbf{Z}(I)$이므로 $g(a) \ne 0$인 $g \in I$가 있다. $q = g(a)^{-1}h_ag$라 하면 $q \in I$이다. $q$는 $a$에서 $1$이고 $\mathbb{G}$의 다른 점에서 $0$이므로 $h_a - q$는 $\mathbb{G}$의 모든 점에서 $0$이다. (1)의 (i)에 의해 $h_a - q \in \operatorname{Van}(\mathbb{G}) = K \subseteq I$이다. 따라서 $h_a = q + (h_a - q) \in I$이다.

*(바) $\operatorname{Van}(\mathbf{Z}(I)) \subseteq I$.* $f \in \operatorname{Van}(\mathbf{Z}(I))$라 하고
$$
f_1 = \sum_{a \in \mathbb{G} - \mathbf{Z}(I)} f(a)h_a
$$
로 둔다. (마)에 의해 $f_1 \in I$이다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (ii)). $b \in \mathbb{G} - \mathbf{Z}(I)$이면 $f_1(b) = f(b)$이다. $b \in \mathbf{Z}(I)$이면 모든 항이 $b$에서 $0$이므로 $f_1(b) = 0 = f(b)$이다. 곧 $f - f_1$은 $\mathbb{G}$의 모든 점에서 $0$이므로 $f - f_1 \in K \subseteq I$이고, $f = f_1 + (f - f_1) \in I$이다.

이로써 $I = \operatorname{Van}(\mathbf{Z}(I))$이다. 점집합의 소멸 아이디얼은 근기 아이디얼이므로([[radical-of-an-ideal|아이디얼의 근기]]의 (5)의 (i)) $\operatorname{rad} I = I$이다.

**3의 증명.** (2)와 공통 영점의 개수와 몫환의 차원의 (4)를 $T = \mathbf{Z}(I)$에 쓰면 $\dim_F P/I = |\mathbf{Z}(I)|$이다. $\mathbf{Z}(I) = \emptyset$이면 $I = \operatorname{Van}(\emptyset) = P$이므로 $1 \in I$이다. $1 \in I$이면 $1$의 값은 어느 점에서도 $0$이 아니므로 $\mathbf{Z}(I) = \emptyset$이다.

**4의 증명.** $I$가 $p_1, \dots, p_n$을 모두 품으면 (2)에 의해 $\mathbf{Z}(I) \subseteq \mathbb{G}$이고 $\operatorname{Van}(\mathbf{Z}(I)) = I$이다. $T \subseteq \mathbb{G}$이면 $\operatorname{Van}(T) \supseteq \operatorname{Van}(\mathbb{G}) = K$이므로(점집합의 소멸 아이디얼의 (1)) $\operatorname{Van}(T)$는 $p_1, \dots, p_n$을 모두 품는다. $T$는 유한집합이므로 대수적 집합이고(대수적 집합의 (5)), $\mathbf{Z}(\operatorname{Van}(T)) = T$이다(점집합의 소멸 아이디얼의 (3)). 따라서 두 함수는 서로 역함수이다.

**5의 증명.** 대수적 집합의 (2)에 의해 $\mathbf{Z}(I)$는 $p_1, \dots, p_n, q_1, \dots, q_t$의 공통 영점의 집합이고, $p_1, \dots, p_n$의 공통 영점의 집합은 $\mathbb{G}$이므로 $\mathbf{Z}(I) = S$이다. $I$는 $p_1, \dots, p_n$을 모두 품으므로 나머지는 (3)이다.
:::

## 예시와 반례

:::example[$0$과 $1$만 쓰는 방정식 $x + y + z = 2$]
$P = \mathbb{Q}[X, Y, Z]$에서 $X^2 - X$, $Y^2 - Y$, $Z^2 - Z$와 $X + Y + Z - 2$로 생성한 아이디얼을 $I$라 합시다. $A_1 = A_2 = A_3 = \{0, 1\}$이고, $\mathbb{G}$의 여덟 점 가운데 넷째 식을 만족하는 것은 $(1, 1, 0)$, $(1, 0, 1)$, $(0, 1, 1)$입니다. (5)에 의해 $\dim_{\mathbb{Q}} P/I = 3$입니다. (2)에 의해, 세 점에서 모두 $0$인 $XYZ$는 $I$에 속합니다. 마지막 식을 $X + Y + Z - 4$로 바꾸면 해가 없으므로 (5)에 의해 아이디얼은 $1$을 품습니다.
:::

:::example[$\{0, 1, 2\}$와 $\{0, 1\}$에서 고른 두 수의 곱이 $0$인 경우]
$P = \mathbb{Q}[X, Y]$, $A_1 = \{0, 1, 2\}$, $A_2 = \{0, 1\}$, $q_1 = XY$라 합시다. $p_1 = X^3 - 3X^2 + 2X$, $p_2 = Y^2 - Y$입니다. $\mathbb{G}$의 여섯 점 가운데 $xy = 0$인 것은 $(0, 0)$, $(1, 0)$, $(2, 0)$, $(0, 1)$이므로 $\dim_{\mathbb{Q}} P/I = 4$입니다. 세 생성원으로 $X^3$, $Y^2$, $XY$를 더 낮은 차수의 항으로 바꿀 수 있으므로 $1, X, X^2, Y$의 잉여류가 $P/I$를 생성하고, 네 개이므로 기저입니다.
:::

:::counterexample[중근이 있는 $X^2$과 근이 없는 $X^2 + 1$]
$p_k$가 서로 다른 일차식의 곱이라는 가정을 부정원 하나만의 $0$이 아닌 다항식이라는 가정으로 바꿀 수는 없습니다. $\mathbb{R}[X]$에서 $I = X^2\mathbb{R}[X]$이면 공통 영점은 하나인데 몫환은 $2$차원이고, $X$는 영점에서 $0$이지만 $I$에 들지 않습니다. $I = (X^2 + 1)\mathbb{R}[X]$이면 공통 영점이 없지만 $1 \notin I$입니다.
:::

## 확인 질문

:::check[어떤 $A_k$가 공집합이면 (1)–(3)은 무엇을 말하는가?]
$p_k = 1$이므로 $K = P$이고 $\mathbb{G} = \emptyset$입니다. $p_1, \dots, p_n$을 모두 품는 아이디얼은 $P$뿐이고, 공통 영점의 개수와 몫환의 차원은 모두 $0$입니다.
:::

:::check[$n = 0$이면?]
$F^0$은 빈 열 하나로 이루어지고 $\mathbb{G} = F^0$, $K = \{0\}$입니다. $P$는 상수 다항식뿐이어서 아이디얼은 $\{0\}$과 $P$ 둘이고, $\mathbb{G}$의 부분집합도 $F^0$과 $\emptyset$ 둘입니다. (4)와 맞습니다.
:::

:::check[$|A_1| = 2$, $|A_2| = 3$이면 $p_1$과 $p_2$를 모두 품는 $F[X_1, X_2]$의 아이디얼은 몇 개인가?]
(4)에 의해 $\mathbb{G}$의 부분집합의 개수와 같습니다. $|\mathbb{G}| = 6$이므로 $2^6 = 64$개입니다.
:::
