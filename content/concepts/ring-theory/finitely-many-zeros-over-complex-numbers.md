---
title: 복소수 위에서 공통 영점이 유한 개일 조건
title_en: Finitely Many Common Zeros over the Complex Numbers
aliases: [복소수 위에서 공통 영점이 유한 개일 조건, 해가 유한 개일 조건, finiteness theorem for zeros]
kind: theorem
field: ring-theory
msc: ["13", "14"]
level: undergrad
summary: 복소수 위의 연립방정식의 해가 유한 개인 것이 몫환이 유한차원인 것과 같음을 힐베르트 영점정리의 강한 꼴로 증명한다. 그때 해의 개수는 근기로 나눈 몫환의 차원이다. 실수 위에서는 해가 하나뿐이어도 몫환이 무한차원일 수 있다.
requires: [set, function, finite-set, number-of-elements-is-unique, image-of-finite-set, field, integral-domain, ideal, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, order-properties-of-reals, complex-field, dimension-over-a-field, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, monomial-order, normal-form-modulo-an-ideal, algebraic-set, vanishing-ideal, radical-of-an-ideal, strong-nullstellensatz, standard-monomials, finiteness-of-standard-monomials, number-of-zeros-bound]
proof: full
sources:
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.4 Examples 의 (4) (p.6), 2.12 Theorem (Finiteness Theorem)과 그 증명 (p.12–13)"
    checked: original
    note: "(1)은 출처가 대수적으로 닫힌 체 위의 진아이디얼에서 진술하는 동치이다. 좌표마다 일차식을 곱한 다항식을 만들고 강한 꼴을 쓰는 길도 출처의 (i) ⇒ (iii) 과 같다. 출처는 먼저 아이디얼을 근기로 바꾸어 근기 아이디얼이라고 두고, 이 항목은 바꾸지 않고 거듭제곱을 쓴다. 2.4 의 (4)는 대수적으로 닫힌 체에서 n ≥ 2 이면 다항식 하나의 공통 영점이 무한히 많다고 적고, 최고차계수가 0 이 아닌 점마다 마지막 좌표를 구해 증명한다. 확인 질문 '$n = 2$일 때 상수가 아닌 다항식 하나로 이루어진 연립방정식 $f = 0$의 복소수 해가 유한 개일 수 있는가?'와 같은 결론이고, 이 항목은 (c)로 답한다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.4 Polynomial System Solving, Remark 1.24, Theorem 1.25, Definition 1.26 과 Theorem 1.29 (p.18)"
    checked: original
    note: "세 조건의 동치를 증명 없이 적는다. 출처의 공통 영점은 대수적 폐포 위의 것이다. Remark 1.24 는 해가 없는 것과 I = R 인 것이 같다고 적는다. 확인 질문 '$\\mathbf{Z}(I) = \\emptyset$이면 (2)의 세 수는?'의 상황이다. Theorem 1.29 는 근기 아이디얼이고 마지막 좌표가 해마다 다를 때 사전식 축소 그뢰브너 기저의 마지막 다항식의 차수가 해의 개수와 같다고 적는다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.3 Application of Gröbner basis, Theorem 2.23 과 Example 2.24 (p.35); 2.4.4 Basic facts of algebraic geometry in affine space II, Proposition 2.30 뒤의 문단 (p.41)"
    checked: original
    note: "출처는 해를 중복도로 센 개수가 몫환의 차원과 같다고 적는다. (2)는 중복도를 쓰지 않고 서로 다른 해의 개수를 근기로 나눈 몫환의 차원으로 적는다. Example 2.24 는 선두항이 x², y² 인 두 식의 ℂ² 안의 해를 네 개로 세며, 예시 '두 포물선 $y = x^2$과 $x = y^2$'과 같은 꼴이다. p.41 의 ℂ[x] 의 아이디얼 ((x − 1)²) 은 예시 '접하는 직선이 있을 때'에서 $Y$를 없앤 뒤에 남는 식과 같다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수이고 $P = \mathbb{C}[X_1, \dots, X_n]$은 [[complex-field|복소수체]] 위의 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며 $I$는 $P$의 [[ideal|아이디얼]]이다. 공통 영점 $\mathbf{Z}(I)$는 [[algebraic-set|대수적 집합]], 근기 $\operatorname{rad} I$는 [[radical-of-an-ideal|아이디얼의 근기]], $X_k$만 나타나는 다항식 전체의 집합 $P_{\{k\}}$는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 것이다. $P/I$를 벡터공간으로 보는 것은 [[standard-monomials|표준 단항식과 몫환의 기저]]의 (1)에 따른다. 다음이 성립한다.

1. (유한할 조건) 다음 세 조건은 서로 동치이다.
   - (a) $\mathbf{Z}(I)$는 유한집합이다.
   - (b) $P/I$는 $\mathbb{C}$ 위에서 [[dimension-over-a-field|유한차원]]이다.
   - (c) 모든 $k \in \{1, \dots, n\}$에서 $I \cap P_{\{k\}} \ne \{0\}$이다.

   $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]]를 하나 정하면, 이 조건들은 다음과도 동치이다.
   - (d) 모든 $k \in \{1, \dots, n\}$에서, $k$번째 성분이 $m$이고 다른 성분이 $0$인 지수가 [[normal-form-modulo-an-ideal|선두 지수의 집합]] $\operatorname{Lead}(I)$에 속하는 정수 $m \ge 0$이 있다.
2. (해의 개수) (1)의 조건들이 성립하면 $P/\operatorname{rad} I$도 유한차원이고
   $$
   \begin{aligned}
   |\mathbf{Z}(I)| &= \dim_{\mathbb{C}} P/\operatorname{rad} I \\
   &\le \dim_{\mathbb{C}} P/I
   \end{aligned}
   $$
   이다. 부등식에서 등호가 성립하는 것은 정확히 $I$가 근기 아이디얼일 때이다.
3. (실수에서는 성립하지 않는다) $n \ge 2$이고 $P' = \mathbb{R}[X_1, \dots, X_n]$, $I' = (X_1^2 + \cdots + X_n^2)P'$이라 하자. $\mathbf{Z}(I')$은 모든 성분이 $0$인 점 하나로 이루어지지만 $P'/I'$은 $\mathbb{R}$ 위에서 유한차원이 아니다. 따라서 (1)의 (a)와 (b)의 동치에서 $\mathbb{C}$를 $\mathbb{R}$로 바꿀 수 없다.
:::

:::english
Let $n \ge 0$ be an integer, $P = \mathbb{C}[X_1, \dots, X_n]$ the polynomial ring in several variables over the field of complex numbers, and $I$ an ideal of $P$. The set of common zeros $\mathbf{Z}(I)$ is that of the item on algebraic sets, the radical $\operatorname{rad} I$ is that of the item on the radical of an ideal, and the set $P_{\{k\}}$ of all polynomials in which only $X_k$ appears is that of the item on separating one indeterminate. The quotient $P/I$ is regarded as a vector space by (1) of the item on standard monomials. Then the following hold.

1. (Conditions for finiteness) The following three conditions are equivalent.
   - (a) $\mathbf{Z}(I)$ is a finite set.
   - (b) $P/I$ is finite-dimensional over $\mathbb{C}$.
   - (c) For all $k \in \{1, \dots, n\}$, $I \cap P_{\{k\}} \ne \{0\}$.

   If a monomial order on $\mathbb{Z}_{\ge 0}^n$ is fixed, these conditions are also equivalent to the following.
   - (d) For all $k \in \{1, \dots, n\}$, there is an integer $m \ge 0$ such that the exponent whose $k$th component is $m$ and whose other components are $0$ belongs to the set of leading exponents $\operatorname{Lead}(I)$.
2. (The number of solutions) If the conditions in (1) hold, then $P/\operatorname{rad} I$ is also finite-dimensional and
   $$
   \begin{aligned}
   |\mathbf{Z}(I)| &= \dim_{\mathbb{C}} P/\operatorname{rad} I \\
   &\le \dim_{\mathbb{C}} P/I.
   \end{aligned}
   $$
   Equality holds in the inequality if and only if $I$ is a radical ideal.
3. (It fails over the real numbers) Let $n \ge 2$, $P' = \mathbb{R}[X_1, \dots, X_n]$ and $I' = (X_1^2 + \cdots + X_n^2)P'$. Then $\mathbf{Z}(I')$ consists of the single point whose components are all $0$, but $P'/I'$ is not finite-dimensional over $\mathbb{R}$. Hence $\mathbb{C}$ cannot be replaced by $\mathbb{R}$ in the equivalence of (a) and (b) in (1).
:::

## 직관

연립방정식을 풀기 전에 해가 유한 개인지부터 알고 싶을 때가 많습니다. (1)은 해를 하나도 구하지 않고 이것을 판정하는 방법입니다. (b), (c), (d)는 모두 식에 관한 조건이고 $\operatorname{Lead}(I)$에서 읽을 수 있습니다.

해가 유한 개이면 첫째 좌표로 나올 수 있는 값도 유한 개입니다. 그 값들을 근으로 갖는 $X_1$만의 다항식 $p$는 모든 해에서 $0$입니다. 강한 꼴에 따르면 $p$의 어떤 거듭제곱이 $I$에 듭니다. 이렇게 (c)를 얻습니다. 섞여 있던 식들에서 부정원 하나만 남은 식이 나오는 것은, 출석한 사람이 몇 명뿐이면 이름의 첫 글자 목록도 짧다는 것과 비슷합니다.

이 논법에서 $\mathbb{C}$가 쓰이는 곳은 강한 꼴입니다. 거꾸로 몫환이 유한차원이면 영점이 유한 개라는 방향은 아무 체에서나 성립합니다([[number-of-zeros-bound|공통 영점의 개수와 몫환의 차원]]의 (5)).

## 증명

:::idea
(a)에서 (c)로 가는 것만 새롭다. $\mathbf{Z}(I)$의 점들의 $k$번째 좌표를 근으로 갖는 $X_k$만의 다항식을 만들고 강한 꼴로 그 거듭제곱을 $I$에 넣는다. 나머지는 앞의 두 항목이다. (2)는 $\operatorname{rad} I = \operatorname{Van}(\mathbf{Z}(I))$에서 나온다.
:::

:::hint
$\mathbf{Z}(I)$의 모든 점에서 $0$이면서 $X_1$만 나타나는 다항식을 하나 만들어 보세요.
:::

:::proof
**1의 증명.** (b), (c), (d)가 동치인 것은 [[finiteness-of-standard-monomials|표준 단항식이 유한 개일 조건]]의 (1)이다. (b)이면 (a)인 것은 [[number-of-zeros-bound|공통 영점의 개수와 몫환의 차원]]의 (5)이다.

*(a)이면 (c)이다.* $k \in \{1, \dots, n\}$이라 하자. $C_k = \{a_k : a \in \mathbf{Z}(I)\}$는 유한집합의 상이므로 유한집합이다([[image-of-finite-set|유한집합의 상]]의 (1)). $P$에서의 유한집합 위의 곱
$$
p = \prod_{c \in C_k} (X_k - c)
$$
를 생각하자. $P_{\{k\}}$는 모든 상수를 품는 $P$의 부분환이므로(부정원 하나 떼어 내기의 (1)의 (ii)) $p \in P_{\{k\}}$이다([[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (5)의 (ii)). $P$는 [[integral-domain|정역]]이고([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) 인수 $X_k - c$가 모두 $0$이 아니므로 $p \ne 0$이다(가환환 값의 유한집합 위의 곱의 (8)). $C_k = \emptyset$이면 $p = 1$이다.

$a \in \mathbf{Z}(I)$이면 $a_k \in C_k$이므로 $p(a) = \prod_{c \in C_k}(a_k - c) = 0$이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2), 가환환 값의 유한집합 위의 곱의 (5)의 (i)과 (8)). 곧 $p \in \operatorname{Van}(\mathbf{Z}(I))$이고, [[strong-nullstellensatz|힐베르트 영점정리의 강한 꼴]]의 (1)에 의해 $p^m \in I$인 $m \ge 1$이 있다. $p^m \in P_{\{k\}}$이고 $P$가 정역이므로 $p^m \ne 0$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (7)).

**2의 증명.** (a)에 의해 $\mathbf{Z}(I)$는 유한집합이고, 강한 꼴의 (1)에 의해 $\operatorname{rad} I = \operatorname{Van}(\mathbf{Z}(I))$이다. 공통 영점의 개수와 몫환의 차원의 (4)를 $T = \mathbf{Z}(I)$에 쓰면 $\dim_{\mathbb{C}} P/\operatorname{rad} I = |\mathbf{Z}(I)|$이고, 같은 항목의 (5)에 의해 이 수는 $\dim_{\mathbb{C}} P/I$ 이하이다. 등호가 성립하는 것은 정확히 $I = \operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$일 때이다(같은 항목의 (6)). 이것은 $I$가 근기 아이디얼이라는 말이다.

**3의 증명.** $a \in \mathbb{R}^n$이고 $a_1^2 + \cdots + a_n^2 = 0$이라 하자. 모든 항이 $0$ 이상이므로 각 $a_k^2$은 합 이하, 곧 $0$ 이하이고, 따라서 $a_k = 0$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (2)와 (5)). [[algebraic-set|대수적 집합]]의 (2)에 의해 $\mathbf{Z}(I')$은 모든 성분이 $0$인 점 하나로 이루어진다.

$I'$의 $0$이 아닌 원소는 $q = (X_1^2 + \cdots + X_n^2)h$, $h \ne 0$ 꼴이고 $\deg_2 q = 2 + \deg_2 h \ge 2$이다(부정원 하나 떼어 내기의 (6)의 (i)). $P'_{\{1\}}$의 $0$이 아닌 원소는 $X_2$에 대한 차수가 $0$이므로 $I' \cap P'_{\{1\}} = \{0\}$이다. 표준 단항식이 유한 개일 조건의 (1)에 의해 $P'/I'$은 유한차원이 아니다.
:::

## 예시와 반례

:::example[두 포물선 $y = x^2$과 $x = y^2$]
$P = \mathbb{C}[X, Y]$, $I = (X^2 - Y)P + (Y^2 - X)P$라 합시다. 전체 차수를 먼저 비교하는 순서에서 두 생성원의 선두항은 $X^2$과 $Y^2$이므로 (d)가 성립하고 해는 유한 개입니다. $y = x^2$을 둘째 식에 넣으면 $x^4 = x$이므로 해는 $(0, 0)$과, $x^3 = 1$인 세 $x$에 대한 $(x, x^2)$의 네 개입니다. 실수 평면에서 보이는 교점은 $(0, 0)$과 $(1, 1)$의 두 개뿐입니다. 표준 단항식의 개수는 $2 \cdot 2 = 4$ 이하이므로 $\dim_{\mathbb{C}} P/I = 4$이고, (2)에 의해 $I$는 근기 아이디얼입니다.
:::

:::example[접하는 직선이 있을 때]
$P = \mathbb{C}[X, Y]$, $I = (Y - X^2)P + (Y - 2X + 1)P$는 포물선과 그 위의 점 $(1, 1)$에서의 접선을 함께 적은 것입니다. $y = 2x - 1$을 넣으면 $(x - 1)^2 = 0$이므로 해는 $(1, 1)$ 하나입니다. $P/I$는 $Y$를 $2X - 1$로 바꾸어 $X$의 다항식으로 나타내고 $(X - 1)^2$으로 나눈 나머지를 취한 것이므로 $2$차원입니다. $1 < 2$이므로 (2)에 의해 $I$는 근기 아이디얼이 아닙니다. $X - 1$의 제곱은 $I$에 들지만 $X - 1$은 들지 않습니다.
:::

:::counterexample[$\mathbb{R}$ 위의 원점 하나와 $X^2 + Y^2$]
$\mathbb{R}^2$에서 $x^2 + y^2 = 0$의 해는 하나뿐이지만 $\mathbb{R}[X, Y]/(X^2 + Y^2)\mathbb{R}[X, Y]$에서는 $1, X, X^2, \dots$의 잉여류가 처음 몇 개를 잡아도 일차독립입니다((3)). $\mathbb{C}^2$에서는 해가 두 직선 $x = iy$, $x = -iy$의 모든 점이므로 무한히 많고, 몫환이 무한차원인 것과 맞습니다.
:::

## 확인 질문

:::check[$\mathbf{Z}(I) = \emptyset$이면 (2)의 세 수는?]
모두 $0$입니다. 강한 꼴에 의해 $\operatorname{rad} I = \operatorname{Van}(\emptyset) = P$이고, $1 \in \operatorname{rad} I$이므로 $1 \in I$, 곧 $I = P$입니다.
:::

:::check[$n = 2$일 때 상수가 아닌 다항식 하나로 이루어진 연립방정식 $f = 0$의 복소수 해가 유한 개일 수 있는가?]
없습니다. $I = fP$의 $0$이 아닌 원소 $q = fh$에서 $\deg_k q = \deg_k f + \deg_k h$입니다. $f$가 상수가 아니므로 $\deg_1 f \ge 1$이거나 $\deg_2 f \ge 1$입니다. 앞의 경우에는 $I \cap P_{\{2\}} = \{0\}$이고 뒤의 경우에는 $I \cap P_{\{1\}} = \{0\}$이므로 (c)가 거짓입니다.
:::

:::check[$\dim_{\mathbb{C}} P/I = 5$이면 연립방정식의 해는 몇 개인가?]
많아야 $5$개입니다. $I \ne P$이므로 [[weak-nullstellensatz|힐베르트 영점정리의 약한 꼴]]에 의해 적어도 하나는 있습니다. $n = 1$이고 $I = X_1^5P$이면 $1$개, $I = (X_1^5 - 1)P$이면 $5$개입니다.
:::
