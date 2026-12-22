---
title: 아이디얼의 근기
title_en: The Radical of an Ideal
aliases: [아이디얼의 근기, 근기, 근기 아이디얼, radical, radical of an ideal, radical ideal]
kind: definition
field: ring-theory
msc: ["13"]
level: undergrad
summary: 가환환의 아이디얼 I 에 대하여 거듭제곱이 I 에 드는 원소 전체를 근기로 정의하고, 이것이 아이디얼이라는 것, 두 번 취해도 같다는 것, 교집합과 곱의 근기, 소 아이디얼과 점집합의 소멸 아이디얼이 근기 아이디얼이라는 것, 근기로 바꾸어도 공통 영점이 같다는 것을 다룬다.
requires: [set, subset, set-operations, function, mathematical-induction, prime-number, divisibility, ring, ring-basic-properties, ring-examples, field, integral-domain, ideal, maximal-and-prime-ideals, product-of-ideals, ideal-generated-by-finitely-many-elements, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, binomial-theorem, polynomial-ring, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, algebraic-set, vanishing-ideal]
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.1 Basic facts of algebraic geometry in affine space I, Definition 2.9 의 (2.76)과 그 앞의 문단 (p.24), (2.78) 뒤의 문장 (p.25), Exercise 2.2 의 1, 2 (p.48), 3 (p.49)"
    checked: original
    note: "출처는 다항식환의 아이디얼 I 에 대하여 √I 를 거듭제곱의 지수가 양의 정수인 꼴로 정의하고, √I = I 인 아이디얼을 'radical'이라 부른다. 이 항목은 단위원을 갖는 아무 가환환에서 정의하고 rad I 로 쓴다. 근기가 아이디얼이라는 것은 연습문제 2.2 의 1, (3)의 rad(I ∩ J) = rad(IJ) 는 연습문제 2.2 의 2 에 있다. 연습문제 2.2 의 3 은 두 아이디얼의 교집합과 곱의 근기의 생성원을 구하는 문제로, 예시 '단항식 하나로 생성한 아이디얼의 근기'와 같은 종류의 물음이다. Definition 2.9 앞의 문단은 (x − 1)² 으로 생성한 아이디얼에 x − 1 은 들지 않고 그 제곱은 든다는 예이고, 마지막 확인 질문이 같은 발상이다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.1 Notation and Preliminaries 의 (3) (p.3–4), 2.3 Affine K-algebraic sets (p.5), 2.5 (p.7)"
    checked: original
    note: "2.1 의 (3)은 근기의 정의와 함께 근기의 근기가 그대로라는 것, 소 아이디얼이 근기 아이디얼이라는 것, ℤ 의 아이디얼이 근기 아이디얼인 것은 {0} 이거나 제곱 인수가 없는 정수로 생성될 때라는 것을 적는다. 뒤의 것은 예시 '정수환에서 $12\\mathbb{Z}$의 근기'와 이어진다. 2.3 은 공통 영점이 생성한 아이디얼의 근기에만 의존한다고 적고, 2.5 는 I_K(W) 가 'Clearly' 근기 아이디얼이라고 적는다. 이 항목의 (5)가 그 두 문장이고, 증명을 적었다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.4 Polynomial System Solving, Definition 1.28 (p.18), Remark 1.30 의 둘째 점 (p.19)"
    checked: original
    note: "정의가 같고, Remark 1.30 은 Z(I) = Z(√I) 를 쓴다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "2.8 Ideals and kernels, Exercise 2.8.6, Exercise 2.8.7 (p.81)"
    checked: original
    note: "Exercise 2.8.6 의 (c)는 가환환의 멱영 원소 전체가 아이디얼이라는 것이고, 이 항목의 (1)에서 I = {0} 인 경우이다. 그 연습문제의 첫머리는 ℤ/8 에서 6 의 세제곱이 0 이라는 예를 든다. 첫 확인 질문의 답도 이런 환이다. ℤ/n 에서 그 아이디얼을 구하는 연습문제 2.8.7 은 예시 '정수환에서 $12\\mathbb{Z}$의 근기'와 같은 내용을 몫환에서 묻는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이라 하자. 거듭제곱 $x^m$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 아이디얼, 교집합, 합은 [[ideal|아이디얼]], 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이다. $I$가 $R$의 아이디얼일 때
$$
\begin{aligned}
&\operatorname{rad} I = \{x \in R : \\
&\quad x^m \in I \text{인 정수 } m \ge 1 \text{이 있다}\}
\end{aligned}
$$
로 쓰고 $I$의 **근기**(radical)라 한다. $I$가 **근기 아이디얼**(radical ideal)인 것은 정확히 $\operatorname{rad} I = I$일 때이다. 다음이 성립한다. 아래에서 $I$, $J$는 $R$의 아이디얼이다.

1. (아이디얼) $\operatorname{rad} I$는 $R$의 아이디얼이고 $I \subseteq \operatorname{rad} I$이다. 따라서 $I$가 근기 아이디얼인 것은 정확히, $x \in R$이고 $x^m \in I$인 정수 $m \ge 1$이 있을 때마다 $x \in I$일 때이다.
2. (포함과 거듭 취하기) $I \subseteq J$이면 $\operatorname{rad} I \subseteq \operatorname{rad} J$이다. $\operatorname{rad}(\operatorname{rad} I) = \operatorname{rad} I$이다. 따라서 $\operatorname{rad} I$는 $I$를 품는 근기 아이디얼이고, $I$를 품는 모든 근기 아이디얼에 포함된다. $\operatorname{rad} I = R$인 것은 정확히 $I = R$일 때이다.
3. (교집합과 곱) $\operatorname{rad}(IJ) = \operatorname{rad}(I \cap J) = \operatorname{rad} I \cap \operatorname{rad} J$이다. 따라서 두 근기 아이디얼의 교집합은 근기 아이디얼이다.
4. (소 아이디얼) $R$의 [[maximal-and-prime-ideals|소 아이디얼]]은 근기 아이디얼이다.
5. (공통 영점) $F$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $R = F[X_1, \dots, X_n]$이라 하자. 공통 영점 $\mathbf{Z}$는 [[algebraic-set|대수적 집합]], $\operatorname{Van}$은 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것이다.
   - (i) 모든 $W \subseteq F^n$에 대하여 $\operatorname{Van}(W)$는 근기 아이디얼이다.
   - (ii) $\mathbf{Z}(\operatorname{rad} I) = \mathbf{Z}(I)$이고 $\operatorname{rad} I \subseteq \operatorname{Van}(\mathbf{Z}(I))$이다.
:::

:::english
Let $R$ be a commutative ring with unity (in the sense of the item on rings). Powers $x^m$ are those of the item on finite products in a commutative ring; ideals, intersections and sums are those of the item on ideals, and the product $IJ$ is that of the item on products of ideals. For an ideal $I$ of $R$ we write
$$
\begin{aligned}
&\operatorname{rad} I = \{x \in R : \\
&\quad x^m \in I \text{ for some integer } m \ge 1\}
\end{aligned}
$$
and call it the **radical** of $I$. The ideal $I$ is a **radical ideal** if and only if $\operatorname{rad} I = I$. The following hold. Below, $I$ and $J$ are ideals of $R$.

1. (An ideal) $\operatorname{rad} I$ is an ideal of $R$ and $I \subseteq \operatorname{rad} I$. Hence $I$ is a radical ideal if and only if $x \in I$ whenever $x \in R$ and $x^m \in I$ for some integer $m \ge 1$.
2. (Inclusions and iteration) If $I \subseteq J$, then $\operatorname{rad} I \subseteq \operatorname{rad} J$. We have $\operatorname{rad}(\operatorname{rad} I) = \operatorname{rad} I$. Hence $\operatorname{rad} I$ is a radical ideal containing $I$, and it is contained in every radical ideal containing $I$. We have $\operatorname{rad} I = R$ if and only if $I = R$.
3. (Intersections and products) $\operatorname{rad}(IJ) = \operatorname{rad}(I \cap J) = \operatorname{rad} I \cap \operatorname{rad} J$. Hence the intersection of two radical ideals is a radical ideal.
4. (Prime ideals) Every prime ideal of $R$ is a radical ideal.
5. (Common zeros) Let $F$ be a field, let $n$ be an integer with $n \ge 0$, and let $R = F[X_1, \dots, X_n]$. The sets of common zeros $\mathbf{Z}$ are those of the item on algebraic sets, and $\operatorname{Van}$ is that of the item on vanishing ideals.
   - (i) For every $W \subseteq F^n$, $\operatorname{Van}(W)$ is a radical ideal.
   - (ii) $\mathbf{Z}(\operatorname{rad} I) = \mathbf{Z}(I)$ and $\operatorname{rad} I \subseteq \operatorname{Van}(\mathbf{Z}(I))$.
:::

## 직관

$X^2 = 0$과 $X = 0$은 해가 같지만 생성하는 아이디얼은 다릅니다. $X^2P$는 $X$를 품지 않습니다. 해집합만 보는 사람에게 $X^2$의 지수 $2$는 보이지 않는 정보입니다. 근기는 이런 지수를 지우는 일입니다. 사진을 흑백으로 바꾸는 것처럼, 한 번 지우면 다시 지워도 그대로입니다.

합이 다시 근기에 드는 까닭은 지수를 넉넉히 잡는 데 있습니다. $x^2 \in I$이고 $y^3 \in I$라 해도 $(x + y)^3$은 $I$에 들지 않을 수 있습니다. 전개하면 $xy^2$의 항이 남기 때문입니다. $(x + y)^5$을 전개하면 모든 항에서 $x$의 지수가 $2$ 이상이거나 $y$의 지수가 $3$ 이상이어서 모두 $I$에 듭니다.

공통 영점과의 관계는 "체에서 $f(a)^m = 0$이면 $f(a) = 0$"이라는 한 줄입니다. 이것이 (5)의 두 문장을 모두 줍니다.

## 증명

:::idea
(1)의 뺄셈은 이항정리로 전개해 항마다 두 지수 가운데 하나가 충분히 크다는 것을 본다. 나머지는 지수법칙이다.
:::

:::hint
$x^m \in I$이고 $y^k \in I$이면 $(x - y)^{m+k}$의 각 항 $x^i(-y)^{m+k-i}$에서 $i \ge m$인 경우와 $i < m$인 경우를 나누어 보세요.
:::

:::proof
"지수법칙"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)이다.

**1의 증명.** $x \in I$이면 $x^1 \in I$이므로 $I \subseteq \operatorname{rad} I$이고, $0 \in \operatorname{rad} I$이다. $x, y \in \operatorname{rad} I$이고 $x^m \in I$, $y^k \in I$($m, k \ge 1$)라 하자. $N = m + k$라 하면 [[binomial-theorem|이항정리]]의 (1)에 의해
$$
\begin{aligned}
&(x - y)^N \\
&\quad = \sum_{i=0}^{N} C(N, i) \cdot \bigl(x^i (-y)^{N-i}\bigr)
\end{aligned}
$$
이다. $i \ge m$이면 $x^i = x^m x^{i-m} \in I$이다. $i < m$이면 $N - i > k$이고 $(-y)^{N-i} = (-1)^{N-i} y^k y^{N-i-k} \in I$이다. 어느 경우든 $x^i(-y)^{N-i} \in I$이고, 아이디얼은 덧셈군의 부분군이므로 그 정수배와 유한 합도 $I$에 속한다. 따라서 $x - y \in \operatorname{rad} I$이다. $r \in R$이면 $(rx)^m = r^m x^m \in I$이므로 $rx \in \operatorname{rad} I$이다. [[ideal|아이디얼]]의 (1)에 의해 $\operatorname{rad} I$는 아이디얼이다. 둘째 문장은 $I \subseteq \operatorname{rad} I$이므로 $\operatorname{rad} I = I$가 $\operatorname{rad} I \subseteq I$와 같은 말이라는 것이다.

**2의 증명.** $x^m \in I \subseteq J$이면 $x \in \operatorname{rad} J$이다. $x \in \operatorname{rad}(\operatorname{rad} I)$이면 $x^m \in \operatorname{rad} I$이고 $(x^m)^k \in I$인 $m, k \ge 1$이 있다. $x^{mk} \in I$이고 $mk \ge 1$이므로 $x \in \operatorname{rad} I$이다. 반대쪽 포함은 (1)이다. $J$가 $I$를 품는 근기 아이디얼이면 $\operatorname{rad} I \subseteq \operatorname{rad} J = J$이다. $\operatorname{rad} I = R$이면 $1 \in \operatorname{rad} I$이고 $1 = 1^m \in I$이므로 $I = R$이다(아이디얼의 (4)). $I = R$이면 $\operatorname{rad} I = R$이다.

**3의 증명.** $IJ \subseteq I \cap J$이고([[product-of-ideals|아이디얼의 곱]]의 (1)) $I \cap J$는 $I$와 $J$에 포함되므로 (2)에 의해
$$
\begin{aligned}
&\operatorname{rad}(IJ) \subseteq \operatorname{rad}(I \cap J) \\
&\qquad \subseteq \operatorname{rad} I \cap \operatorname{rad} J
\end{aligned}
$$
이다. $x^m \in I$이고 $x^k \in J$이면 $x^{m+k} = x^m x^k \in IJ$이므로 세 아이디얼은 같다. $I$와 $J$가 근기 아이디얼이면 $\operatorname{rad}(I \cap J) = I \cap J$이다.

**4의 증명.** $Q$가 소 아이디얼이라 하자. 모든 $m \ge 1$에서 "$x^m \in Q$이면 $x \in Q$"임을 $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $m = 1$이면 그대로이다. $x^{m+1} = x^m x \in Q$이면 $x^m \in Q$이거나 $x \in Q$이고, 앞의 경우 귀납 가정에 의해 $x \in Q$이다. (1)의 둘째 문장에 의해 $Q$는 근기 아이디얼이다.

**5의 증명.** $a \in F^n$, $f \in R$, $m \ge 1$이면 $(f^m)(a) = f(a)^m$이고([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)), 체는 [[integral-domain|정역]]이므로 이 값이 $0$이면 $f(a) = 0$이다(유한 곱과 거듭제곱의 (7)). (i) $f^m \in \operatorname{Van}(W)$이면 모든 $a \in W$에서 $f(a)^m = 0$이고 $f(a) = 0$이므로 $f \in \operatorname{Van}(W)$이다. (ii) $I \subseteq \operatorname{Van}(\mathbf{Z}(I))$이므로([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (2)) (2)와 (i)에 의해 $\operatorname{rad} I \subseteq \operatorname{Van}(\mathbf{Z}(I))$이다. 같은 항목의 (2)에 의해 이것은 $\mathbf{Z}(I) \subseteq \mathbf{Z}(\operatorname{rad} I)$와 같은 말이다. 반대쪽 포함은 $I \subseteq \operatorname{rad} I$에서 나온다(대수적 집합의 (1)).
:::

## 예시와 반례

:::example[정수환에서 $12\mathbb{Z}$의 근기]
$12 = 2^2 \cdot 3$이고 $\operatorname{rad}(12\mathbb{Z}) = 6\mathbb{Z}$입니다. $6^2 = 36 = 12 \cdot 3$이므로 $6 \in \operatorname{rad}(12\mathbb{Z})$입니다. 거꾸로 $x^m \in 12\mathbb{Z}$이면 $x^m$은 $2$와 $3$의 배수이고, $2\mathbb{Z}$와 $3\mathbb{Z}$는 소 아이디얼이므로([[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (7)) (4)에 의해 $x$는 $2$와 $3$의 배수, 곧 $6$의 배수입니다.
:::

:::example[단항식 하나로 생성한 아이디얼의 근기]
체 $F$ 위의 $P = F[X, Y]$에서 $I = X^2Y^3P$이면 $\operatorname{rad} I = XYP$입니다. $(XY)^3 = X \cdot X^2Y^3 \in I$이므로 오른쪽이 왼쪽에 포함됩니다. 거꾸로 $f^m \in I$라 합시다. $X$ 자리에 $0$을 넣는 대입은 $f^m$을 $0$으로 보내고 $F[X, Y]$는 정역이므로 $f(0, Y) = 0$입니다. 곧 $f$의 모든 항에 $X$가 나타납니다. $Y$ 자리에 $0$을 넣으면 모든 항에 $Y$가 나타납니다. 그러므로 $XY \mid f$입니다.
:::

:::counterexample[두 근기 아이디얼의 합이 근기 아이디얼이 아닌 예]
$P = \mathbb{R}[X, Y]$에서 $I = (Y - X^2)P$와 $J = YP$를 봅시다. $I$는 포물선의 소멸 아이디얼이므로([[vanishing-ideal|점집합의 소멸 아이디얼]]의 예시) 근기 아이디얼입니다. $J$도 $f(X, 0)^m = 0$이면 $f(X, 0) = 0$이므로 근기 아이디얼입니다. 그런데 $I + J = X^2P + YP$이고, 이 아이디얼의 원소는 $X$의 계수가 $0$이므로 $X \notin I + J$이지만 $X^2 \in I + J$입니다. 포물선과 $x$축이 원점에서 접한다는 사실이 지수 $2$로 남아 있습니다. (3)은 교집합에 대한 것이고 합에는 성립하지 않습니다.
:::

:::counterexample[두 지수 가운데 큰 것으로는 모자란 합]
$P = \mathbb{R}[X, Y]$, $I = X^2P + Y^2P$이면 $X^2, Y^2 \in I$입니다. $(X + Y)^2 = X^2 + 2XY + Y^2$이고 $I$의 원소는 $XY$의 계수가 $0$이므로 $(X + Y)^2 \notin I$입니다. $(X + Y)^3$의 항 $X^3$, $3X^2Y$, $3XY^2$, $Y^3$은 모두 $I$에 속합니다. 그래서 $X + Y \in \operatorname{rad} I$이지만 지수 $2$로는 보일 수 없습니다.
:::

## 확인 질문

:::check[$\operatorname{rad}\{0\} = \{0\}$이 아닌 환의 예는? 정역에서는 어떤가?]
환 $\mathbb{Z}_4$에서 $[2]^2 = [0]$이므로 $[2] \in \operatorname{rad}\{[0]\}$입니다. 정역에서는 $x^m = 0$이면 $x = 0$이므로 $\operatorname{rad}\{0\} = \{0\}$입니다.
:::

:::check[$\mathbb{R}[X]$에서 $(X - 1)^3(X + 2)$로 생성한 아이디얼의 근기는?]
$(X - 1)(X + 2)$로 생성한 아이디얼입니다. $\bigl((X - 1)(X + 2)\bigr)^3$은 $(X - 1)^3(X + 2)$의 배수입니다. 거꾸로 $f^m$이 $(X - 1)^3(X + 2)$의 배수이면 $f(1)^m = 0$, $f(-2)^m = 0$이므로 $f(1) = f(-2) = 0$이고 $f$는 $(X - 1)(X + 2)$의 배수입니다.
:::
