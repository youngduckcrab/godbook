---
title: 점집합의 소멸 아이디얼
title_en: The Vanishing Ideal of a Set of Points
aliases: [점집합의 소멸 아이디얼, 소멸 아이디얼, 점집합의 아이디얼, vanishing ideal, ideal of a set of points]
kind: proposition
field: ring-theory
msc: ["13", "14"]
level: undergrad
summary: 점집합 위에서 모두 0 인 다항식 전체가 아이디얼임을 보이고, 공통 영점을 취하는 대응과 번갈아 쓸 때의 관계, 대수적 집합의 판정, 한 점의 소멸 아이디얼의 생성원과 극대성, 모든 점에서 0 인 다항식, 원래 아이디얼보다 커질 수 있다는 것을 다룬다.
requires: [set, subset, set-operations, function, finite-set, natural-numbers-are-infinite, mathematical-induction, ring, field, integral-domain, ring-homomorphism, ideal, maximal-and-prime-ideals, ideal-generated-by-finitely-many-elements, finite-products-in-a-commutative-ring, integers-modulo-n, polynomial-ring, factor-theorem-for-polynomials, polynomial-ring-in-several-variables, substitution-in-several-variables, polynomials-vanishing-everywhere-in-several-variables, algebraic-set]
proof: full
sources:
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.1 Notation and Preliminaries 의 (5) (p.4), 2.5 The K-Ideals, K-coordinate rings and (Classical) Algebra-Geometry correspondences (p.7–8), 2.10 Theorem 의 (3′) (p.10)과 (3) ⇒ (3′)의 증명 (p.11)"
    checked: original
    note: "출처는 이 아이디얼을 'vanishing K-ideal of W'라 부르고 I_K(W) 로 쓴다. 이 항목은 Van(W) 로 쓴다. (2)와 (3)의 두 대응은 출처가 V_L 과 I_K 로 정의한 두 사상이다. 2.1 의 (5)는 아무 체에서 a 에서의 대입 준동형의 핵이 극대 아이디얼 ⟨X₁ − a₁, …, X_n − a_n⟩ 이라고 적고, 이 항목의 (4)가 그것이다. 한 점의 아이디얼 ⟨X₁ − a₁, …, X_n − a_n⟩ 은 (3′)에 𝔪_a 로 나오고, 증명은 그것이 대입 준동형의 핵이며 극대라는 것을 쓴다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.1 Basic facts of algebraic geometry in affine space I, Definition 2.9 의 (2.77) (p.24), Proposition 2.11 의 2, 3 과 증명 (p.25), Theorem 2.8 뒤의 문단 (p.24)"
    checked: original
    note: "출처는 (2.77)에서 점집합의 아이디얼을 정의하고, Proposition 2.11 의 3 에서 다시 공통 영점을 취하면 자리스키 폐포가 된다는 것을 보인다. 그것이 이 항목의 (3)의 둘째 문장이다. (6)과 같은 종류의 예로 출처는 I = ⟨(x − 1)²⟩ 와 f = x − 1 을 든다(p.24)."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/RingTheory/Nullstellensatz.lean:62–94 (vanishingIdeal 부터 le_zeroLocus_iff_le_vanishingIdeal 까지), 109–112 (한 점의 소멸 아이디얼이 극대라는 instance)"
    checked: original
    note: "(1)의 앞부분과 (2)의 첫 문장, (4)의 극대성이 형식화되어 있다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$F$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $P = F[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $F^n$과 대입한 값 $f(a)$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이고, 공통 영점 $\mathbf{Z}(T)$와 대수적 집합은 [[algebraic-set|대수적 집합]]의 것이다. $W \subseteq F^n$일 때
$$
\begin{aligned}
&\operatorname{Van}(W) = \{f \in P : \\
&\quad \text{모든 } a \in W \text{에서 } f(a) = 0\}
\end{aligned}
$$
으로 쓰고 $W$의 **소멸 아이디얼**(vanishing ideal)이라 한다. 선형사상이나 가군의 원소를 없애는 다항식과 스칼라의 소멸 아이디얼과는 이름이 같고 정의가 다르다. 다음이 성립한다. 아래에서 $W, W' \subseteq F^n$이고 $T \subseteq P$이다.

1. (아이디얼) $\operatorname{Van}(W)$는 $P$의 [[ideal|아이디얼]]이다. $\operatorname{Van}(\emptyset) = P$이고, $W \ne \emptyset$이면 $\operatorname{Van}(W)$는 진아이디얼이다. $W \subseteq W'$이면 $\operatorname{Van}(W') \subseteq \operatorname{Van}(W)$이다. 또 $\operatorname{Van}(W \cup W') = \operatorname{Van}(W) \cap \operatorname{Van}(W')$이다.
2. (두 대응) $T \subseteq \operatorname{Van}(W)$인 것은 정확히 $W \subseteq \mathbf{Z}(T)$일 때이다. 따라서 $T \subseteq \operatorname{Van}(\mathbf{Z}(T))$이고 $W \subseteq \mathbf{Z}(\operatorname{Van}(W))$이며
   $$
   \begin{aligned}
   \mathbf{Z}(\operatorname{Van}(\mathbf{Z}(T))) &= \mathbf{Z}(T), \\
   \operatorname{Van}(\mathbf{Z}(\operatorname{Van}(W))) &= \operatorname{Van}(W)
   \end{aligned}
   $$
   이다.
3. (대수적 집합의 판정) $W$가 대수적 집합인 것은 정확히 $\mathbf{Z}(\operatorname{Van}(W)) = W$일 때이다. $\mathbf{Z}(\operatorname{Van}(W))$는 $W$를 품는 대수적 집합이고, $W$를 품는 모든 대수적 집합에 포함된다. $W$와 $W'$이 대수적 집합이고 $\operatorname{Van}(W) = \operatorname{Van}(W')$이면 $W = W'$이다.
4. (한 점) $a \in F^n$이면
   $$
   \begin{aligned}
   &\operatorname{Van}(\{a\}) = (X_1 - a_1)P \\
   &\qquad + \cdots + (X_n - a_n)P
   \end{aligned}
   $$
   이다. 이것은 $a$에서의 대입 준동형 $P \to F$의 핵이고 $P$의 [[maximal-and-prime-ideals|극대 아이디얼]]이다.
5. (모든 점) $F$가 [[finite-set|무한집합]]이거나 $n = 0$이면 $\operatorname{Van}(F^n) = \{0\}$이다. $F$가 유한집합이고 $n \ge 1$이면 $\operatorname{Van}(F^n) \ne \{0\}$이다.
6. (원래 아이디얼보다 클 수 있다) $n \ge 1$이고 $I = X_1^2P$이면 $X_1 \in \operatorname{Van}(\mathbf{Z}(I))$이지만 $X_1 \notin I$이다.
:::

:::english
Let $F$ be a field, let $n$ be an integer with $n \ge 0$, and let $P = F[X_1, \dots, X_n]$ be the polynomial ring in several variables. The set $F^n$ and the value $f(a)$ are those of the item on substitution in several variables, and the set of common zeros $\mathbf{Z}(T)$ and algebraic sets are those of the item on algebraic sets. For $W \subseteq F^n$ we write
$$
\begin{aligned}
&\operatorname{Van}(W) = \{f \in P : \\
&\quad f(a) = 0 \text{ for all } a \in W\}
\end{aligned}
$$
and call it the **vanishing ideal** of $W$. The Korean name is also used for the ideals of polynomials or scalars that annihilate a linear map or an element of a module; the definitions are different. The following hold. Below, $W, W' \subseteq F^n$ and $T \subseteq P$.

1. (An ideal) $\operatorname{Van}(W)$ is an ideal of $P$. $\operatorname{Van}(\emptyset) = P$, and if $W \ne \emptyset$, then $\operatorname{Van}(W)$ is a proper ideal. If $W \subseteq W'$, then $\operatorname{Van}(W') \subseteq \operatorname{Van}(W)$. Moreover, $\operatorname{Van}(W \cup W') = \operatorname{Van}(W) \cap \operatorname{Van}(W')$.
2. (The two correspondences) $T \subseteq \operatorname{Van}(W)$ if and only if $W \subseteq \mathbf{Z}(T)$. Hence $T \subseteq \operatorname{Van}(\mathbf{Z}(T))$, $W \subseteq \mathbf{Z}(\operatorname{Van}(W))$ and
   $$
   \begin{aligned}
   \mathbf{Z}(\operatorname{Van}(\mathbf{Z}(T))) &= \mathbf{Z}(T), \\
   \operatorname{Van}(\mathbf{Z}(\operatorname{Van}(W))) &= \operatorname{Van}(W).
   \end{aligned}
   $$
3. (Criterion for algebraic sets) $W$ is an algebraic set if and only if $\mathbf{Z}(\operatorname{Van}(W)) = W$. The set $\mathbf{Z}(\operatorname{Van}(W))$ is an algebraic set containing $W$, and it is contained in every algebraic set containing $W$. If $W$ and $W'$ are algebraic sets and $\operatorname{Van}(W) = \operatorname{Van}(W')$, then $W = W'$.
4. (One point) If $a \in F^n$, then
   $$
   \begin{aligned}
   &\operatorname{Van}(\{a\}) = (X_1 - a_1)P \\
   &\qquad + \cdots + (X_n - a_n)P.
   \end{aligned}
   $$
   It is the kernel of the evaluation homomorphism $P \to F$ at $a$, and it is a maximal ideal of $P$.
5. (All points) If $F$ is an infinite set or $n = 0$, then $\operatorname{Van}(F^n) = \{0\}$. If $F$ is a finite set and $n \ge 1$, then $\operatorname{Van}(F^n) \ne \{0\}$.
6. (It can be larger than the original ideal) If $n \ge 1$ and $I = X_1^2P$, then $X_1 \in \operatorname{Van}(\mathbf{Z}(I))$ but $X_1 \notin I$.
:::

## 직관

$\mathbf{Z}$는 다항식의 모임을 점의 모임으로, $\operatorname{Van}$은 점의 모임을 다항식의 모임으로 바꿉니다. 두 방향 모두 같은 표를 읽습니다. 행에 다항식, 열에 점을 놓고 $f(a) = 0$인 칸에 표시를 하면, $\mathbf{Z}(T)$는 $T$의 모든 행에 표시가 있는 열이고 $\operatorname{Van}(W)$는 $W$의 모든 열에 표시가 있는 행입니다. 자물쇠와 열쇠의 표에서 "이 자물쇠들을 모두 여는 열쇠"와 "이 열쇠들로 모두 열리는 자물쇠"를 찾는 것과 같습니다.

한 번 왕복하면 모임이 커질 수 있지만 두 번째 왕복부터는 그대로입니다. 점 쪽에서는 $W$가 대수적 집합이 아닐 때 모자란 점이 채워집니다. 다항식 쪽에서는, 예컨대 $X_1^2P$에서 출발하면 $X_1^2$과 같은 자리에서 $0$이 되는 $X_1$이 채워집니다.

## 증명

:::idea
(2)의 첫 문장은 두 쪽이 모두 "모든 $f \in T$와 모든 $a \in W$에서 $f(a) = 0$"이라는 같은 말이라는 것이다. (4)는 $f - f(a)$가 오른쪽 아이디얼에 속하는 $f$를 모으면 상수와 부정원을 품는 부분환이 된다는 것으로 보인다.
:::

:::hint
(4)에서 $fg - f(a)g(a)$를 $f - f(a)$와 $g - g(a)$로 나타내 보세요.
:::

:::proof
**쓰는 사실.** $a$에서의 대입은 $1$을 $1$로 보내는 환 준동형이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)).

**1의 증명.** $0 \in \operatorname{Van}(W)$이고, $f, g \in \operatorname{Van}(W)$, $h \in P$, $a \in W$이면 $(f - g)(a) = 0$, $(hf)(a) = h(a)f(a) = 0$이다. [[ideal|아이디얼]]의 (1)에 의해 $\operatorname{Van}(W)$는 아이디얼이다. $W = \emptyset$이면 확인할 점이 없으므로 $\operatorname{Van}(\emptyset) = P$이다. $a \in W$이면 $1(a) = 1 \ne 0$이므로 $1 \notin \operatorname{Van}(W)$이고 진아이디얼이다(아이디얼의 (4)). 나머지 두 문장은 정의에서 나온다.

**2의 증명.** 두 조건은 모두 "모든 $f \in T$와 모든 $a \in W$에서 $f(a) = 0$"이라는 말이다. $W = \mathbf{Z}(T)$로 두면 $T \subseteq \operatorname{Van}(\mathbf{Z}(T))$이고, $T = \operatorname{Van}(W)$로 두면 $W \subseteq \mathbf{Z}(\operatorname{Van}(W))$이다. 첫째 포함과 [[algebraic-set|대수적 집합]]의 (1)에서 $\mathbf{Z}(\operatorname{Van}(\mathbf{Z}(T))) \subseteq \mathbf{Z}(T)$이고, 둘째 포함을 $W = \mathbf{Z}(T)$에 쓰면 반대쪽 포함이다. 둘째 포함과 (1)에서 $\operatorname{Van}(\mathbf{Z}(\operatorname{Van}(W))) \subseteq \operatorname{Van}(W)$이고, 첫째 포함을 $T = \operatorname{Van}(W)$에 쓰면 반대쪽 포함이다.

**3의 증명.** $W = \mathbf{Z}(T)$이면 (2)의 첫 등식이 $\mathbf{Z}(\operatorname{Van}(W)) = W$이다. 거꾸로 이 등식이 성립하면 $W$는 $\mathbf{Z}$로 나타난 집합이다. $\mathbf{Z}(\operatorname{Van}(W))$가 $W$를 품는 것은 (2)이다. $W \subseteq W'$이고 $W'$이 대수적 집합이면 (1)과 대수적 집합의 (1)에 의해 $\mathbf{Z}(\operatorname{Van}(W)) \subseteq \mathbf{Z}(\operatorname{Van}(W')) = W'$이다. 마지막 문장은 첫 문장에서 나온다.

**4의 증명.** 오른쪽 아이디얼을 $M$이라 하자. 정의에 의해 $\operatorname{Van}(\{a\})$는 대입 준동형의 핵이고, $X_k - a_k$의 값은 $a_k - a_k = 0$이므로 $M \subseteq \operatorname{Van}(\{a\})$이다([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)). $E = \{f \in P : f - f(a) \in M\}$이라 하자. 여기서 $f(a)$는 상수 다항식으로 읽는다. $E$는 모든 상수 다항식과 $X_1, \dots, X_n$을 품는다. $f, g \in E$이면 $(f + g) - (f + g)(a) \in M$이고
$$
\begin{aligned}
&fg - f(a)g(a) \\
&\quad = (f - f(a))\,g \\
&\qquad + f(a)\,(g - g(a)) \in M
\end{aligned}
$$
이므로 $E$는 합과 곱에 닫혀 있고, 항의 개수에 대한 [[mathematical-induction|귀납법]]으로 유한 합과 유한 곱에 닫혀 있다. $P$의 모든 원소는 상수 다항식과 부정원의 거듭제곱의 곱을 유한 개 더한 것이므로([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (4)의 (ii)와 (5)의 (ii)) $E = P$이다. 따라서 $f(a) = 0$이면 $f = f - f(a) \in M$이고 $\operatorname{Van}(\{a\}) = M$이다.

이 아이디얼은 (1)에 의해 진아이디얼이다. $\operatorname{Van}(\{a\}) \subseteq J$이고 $J \ne \operatorname{Van}(\{a\})$인 아이디얼 $J$를 잡자. $c = f(a) \ne 0$인 $f \in J$가 있고 $f - c \in \operatorname{Van}(\{a\}) \subseteq J$이므로 $c \in J$이다. $c$는 체 $F$의 $0$이 아닌 원소이므로 $1 = c^{-1}c \in J$이고 $J = P$이다. 그러므로 $\operatorname{Van}(\{a\})$는 극대 아이디얼이다.

**5의 증명.** $F$가 무한집합이면 [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)이다. $n = 0$이면 모든 $f \in P$는 상수 다항식이고 빈 열에서의 값이 그 상수이므로, 값이 $0$이면 $f = 0$이다. $F$가 유한집합이고 $n \ge 1$이면 같은 항목의 (4)가 모든 점에서 값이 $0$인 $0$이 아닌 다항식을 준다.

**6의 증명.** $a \in \mathbf{Z}(I)$이면 $a_1^2 = 0$이고 체는 [[integral-domain|정역]]이므로 $a_1 = 0$이다. 곧 $X_1 \in \operatorname{Van}(\mathbf{Z}(I))$이다. $X_1$의 지수 벡터의 첫째 성분 $1$은 $2$보다 작으므로 여러 변수의 다항식환의 (7)에 의해 $X_1^2 \nmid X_1$이고 $X_1 \notin I$이다.
:::

## 예시와 반례

:::example[포물선의 소멸 아이디얼]
$W = \{(t, t^2) : t \in \mathbb{R}\} \subseteq \mathbb{R}^2$이면 $\operatorname{Van}(W) = (Y - X^2)P$입니다($P = \mathbb{R}[X, Y]$). 오른쪽이 왼쪽에 포함되는 것은 값을 넣어 보면 됩니다. 거꾸로 $f \in \operatorname{Van}(W)$라 합시다. $j \ge 1$이면 $Y^j - X^{2j}$은 $Y - X^2$의 배수이므로([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)) $f = (Y - X^2)q + h$이고 $h$는 $f$의 $Y$ 자리에 $X^2$을 넣은, $X$만 나타나는 다항식입니다. 모든 실수 $t$에서 $h(t, t^2) = f(t, t^2) = 0$이므로 $h$는 무한히 많은 $t$에서 $0$인 $X$의 다항식이고, 근의 개수([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (6))에 의해 $h = 0$입니다.
:::

:::counterexample[$x$축 위의 정수점만 모은 집합]
$W = \{(m, 0) : m \in \mathbb{Z}\} \subseteq \mathbb{R}^2$라 합시다. $f \in \operatorname{Van}(W)$이면 $f(X, 0)$은 모든 정수에서 $0$이므로 영다항식입니다. 따라서 $f$는 $x$축의 모든 점에서 $0$입니다. $Y \in \operatorname{Van}(W)$이므로 $\mathbf{Z}(\operatorname{Van}(W))$는 $x$축 전체입니다. $W$는 (3)의 등식을 만족하지 않으므로 대수적 집합이 아닙니다. 또 $W$와 $x$축은 다른 집합이지만 소멸 아이디얼이 같습니다. (3)의 마지막 문장에서 "대수적 집합"이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_2[X, Y]$에서 $\operatorname{Van}(\mathbb{Z}_2^2)$에 속하는 $0$이 아닌 다항식을 하나 들면?]
$X^2 + X$입니다. $[0]$과 $[1]$에서 모두 값이 $[0]$입니다.
:::

:::check[$a = (1, 2) \in \mathbb{R}^2$일 때 $XY - 2$를 $(X - 1)u + (Y - 2)v$ 꼴로 쓰면?]
$XY - 2 = (X - 1)Y + (Y - 2)$이므로 $u = Y$, $v = 1$이 한 답입니다. 증명의 식에 $f = X$, $g = Y$를 넣은 것입니다. $f(a)g(a) = 2$입니다.
:::
