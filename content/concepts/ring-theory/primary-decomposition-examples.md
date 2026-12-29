---
title: 준소 분해의 예
title_en: Examples of Primary Decompositions
aliases: [묻힌 성분의 예, 준소 분해 계산, embedded component example]
kind: theorem
field: ring-theory
msc: ["13E05", "13A15"]
level: undergrad
summary: "준소 분해 네 가지를 계산한다. 두 변수 다항식환에서 성분이 하나로 정해지지 않는 예, 정수의 소인수분해, 두 직선, 그리고 ℤ[√−3] 에서 소 아이디얼의 거듭제곱이 아닌 준소 아이디얼이다."
requires: [set, set-operations, mathematical-induction, fundamental-theorem-of-arithmetic, prime-number, ring, integral-domain, field, ideal, maximal-and-prime-ideals, product-of-finitely-many-ideals, radical-of-an-ideal, comaximal-ideals, module, generated-submodule, restriction-of-scalars, polynomial-ring-in-several-variables, substitution-in-several-variables, subrings-z-sqrt-d-in-ring-of-integers, failure-in-z-sqrt-minus-3, maximal-condition-on-submodules, permanence-of-the-maximal-condition, hilbert-basis-theorem-for-the-maximal-condition, minimal-prime-ideals, associated-prime-ideal, primary-ideal, existence-of-primary-decomposition, uniqueness-of-primary-decomposition]
proof: full
sources:
  - ref: stevens-early-proofs-nullstellensatz
    loc: "6절 'Proofs using primary decomposition', 21쪽 둘째 문단; 2.6절 'Noether', 11쪽"
    checked: original
    note: "(1)의 아이디얼과 세 가지 분해 (x) ∩ (x², xy, y²), (x) ∩ (x², y), (x) ∩ (x², y + λx) 는 출처의 것이다. 출처는 분해를 적기만 하고 확인은 적지 않는다. 출처는 Noether 가 이 예를 K. Hentzelt 에게서 배웠다고 적으며, 11쪽에도 같은 말이 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 소 아이디얼을 피하는 논법과 준소 분해의 진술, 예와 반례의 계산을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
준소 아이디얼은 [[primary-ideal|준소 아이디얼]]의 것, 군더더기 없는 준소 분해는 [[existence-of-primary-decomposition|준소 분해의 존재]]의 것, $\operatorname{Ass}$는 [[associated-prime-ideal|연관 소 아이디얼]]의 것이다. (1)과 (3)에서 $k$는 [[field|체]]이고 $A = k[X_1, X_2]$, $X = X_1$, $Y = X_2$이다([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]). $A$와 $\mathbb{Z}$, 그리고 (4)의 $R$은 [[maximal-condition-on-submodules|극대 조건]]을 갖는다.

1. (성분이 하나로 정해지지 않는 예) $I = X^2A + XYA$라 하자. $\lambda \in k$에 대하여 $Q_\lambda = X^2A + (Y + \lambda X)A$로, 또 $Q' = X^2A + XYA + Y^2A$로 두자. 그러면
   $$
   I = XA \cap Q_\lambda = XA \cap Q'
   $$
   이고, 이것들은 모두 $I$의 군더더기 없는 준소 분해이다. $XA$는 $XA$-준소이고 $Q_\lambda$와 $Q'$은 극대 아이디얼 $XA + YA$에 대하여 $(XA + YA)$-준소이며, $\operatorname{Ass}_A(A/I) = \{XA,\ XA + YA\}$이다. $\lambda \ne \mu$이면 $Q_\lambda \ne Q_\mu$이고, 모든 $\lambda$에서 $Q_\lambda \ne Q'$이다.
2. (정수) $n \ge 2$가 정수이고 $n = p_1^{e_1} \cdots p_r^{e_r}$이며 $p_1, \dots, p_r$이 서로 다른 [[prime-number|소수]], $e_1, \dots, e_r$이 자연수라 하자. 그러면 $n\mathbb{Z} = p_1^{e_1}\mathbb{Z} \cap \cdots \cap p_r^{e_r}\mathbb{Z}$는 $n\mathbb{Z}$의 군더더기 없는 준소 분해이고, 순서를 빼면 하나뿐이다.
3. (두 직선) $XYA = XA \cap YA$는 $XYA$의 군더더기 없는 준소 분해이고, 순서를 빼면 하나뿐이다.
4. (거듭제곱이 아닌 준소 아이디얼) $R = \iota(\mathbb{Z})[\sqrt{-3}]$과 그 극대 아이디얼 $P = \iota(2)R + (1 + \sqrt{-3})R$이 [[failure-in-z-sqrt-minus-3|정수환보다 작은 환에서 깨지는 예]]의 것이라 하자. $\iota(2)R$은 $P$-준소 아이디얼이지만, $0$ 이상인 어떤 정수 $n$에서도 $P^n$과 같지 않다.
:::

:::english
In (1) and (3), $k$ is a field, $A = k[X_1, X_2]$, $X = X_1$ and $Y = X_2$. The rings $A$, $\mathbb{Z}$ and the ring $R$ of (4) have the maximal condition.

1. (Components that are not unique) Let $I = X^2A + XYA$. For $\lambda \in k$ put $Q_\lambda = X^2A + (Y + \lambda X)A$, and put $Q' = X^2A + XYA + Y^2A$. Then $I = XA \cap Q_\lambda = XA \cap Q'$, and all of these are irredundant primary decompositions of $I$. The ideal $XA$ is $XA$-primary, $Q_\lambda$ and $Q'$ are $(XA + YA)$-primary for the maximal ideal $XA + YA$, and $\operatorname{Ass}_A(A/I) = \{XA,\ XA + YA\}$. If $\lambda \ne \mu$ then $Q_\lambda \ne Q_\mu$, and $Q_\lambda \ne Q'$ for every $\lambda$.
2. (Integers) Let $n \ge 2$ be an integer with $n = p_1^{e_1} \cdots p_r^{e_r}$, where $p_1, \dots, p_r$ are distinct primes and $e_1, \dots, e_r$ positive integers. Then $n\mathbb{Z} = p_1^{e_1}\mathbb{Z} \cap \cdots \cap p_r^{e_r}\mathbb{Z}$ is an irredundant primary decomposition of $n\mathbb{Z}$, and it is the only one up to order.
3. (Two lines) $XYA = XA \cap YA$ is an irredundant primary decomposition of $XYA$, and it is the only one up to order.
4. (A primary ideal that is not a power) Let $R = \iota(\mathbb{Z})[\sqrt{-3}]$ and its maximal ideal $P = \iota(2)R + (1 + \sqrt{-3})R$ be those of the entry on the failure in $\mathbb{Z}[\sqrt{-3}]$. Then $\iota(2)R$ is a $P$-primary ideal, but it is not equal to $P^n$ for any integer $n \ge 0$.
:::

## 직관

(1)의 아이디얼 $I$에 해당하는 도형은 $X^2 = 0$, $XY = 0$의 공통 영점, 곧 직선 $X = 0$입니다. 그런데 $I$는 이 직선의 아이디얼 $XA$보다 작습니다. $X$ 자신은 $I$에 들지 않습니다. 원점에서 무언가가 더 붙어 있어서 $X$를 막는 것입니다. 원점이 아닌 점에서는 $Y$로 나눌 수 있으므로 $XY = 0$에서 $X = 0$이 나오고, 막는 것이 없습니다. 원점에 붙은 이 조건이 묻힌 성분입니다.

$X$를 막기만 하면 되므로 조건을 적는 방법은 여러 가지입니다. $Q_\lambda$는 원점에서 한 방향으로 한 걸음 나아간 것까지 보는 조건이고, $\lambda$는 그 방향을 정합니다. 직선 $X = 0$의 방향만 아니면 어느 방향이든 $X$를 막습니다. $Q'$은 모든 방향으로 한 걸음씩 본 것입니다. 직선 $X = 0$과 함께 보면 어느 것을 써도 결과가 같습니다.

(2)와 (3)에서는 소 아이디얼들이 서로 포함하지 않으므로 분해가 하나로 정해집니다. (4)는 정수환보다 작은 환에서는 준소 아이디얼이 소 아이디얼의 거듭제곱이 아닐 수 있음을 보여 줍니다. $2$는 $\mathbb{Z}[\sqrt{-3}]$에서 $P$ 하나에만 딸려 있지만, $P$는 너무 크고 $P^2$은 너무 작아서 그 사이에 끼어 있습니다.

## 증명

:::idea
(1)은 $X$의 배수를 상수 $c$에 대한 $cX$와 $I$의 원소의 합으로 쓰고, $X$가 $Q_\lambda$와 $Q'$에 들지 않음을 보인다. (2)는 서로소인 아이디얼의 교집합이 곱이라는 것, (4)는 $P^2 = \iota(2)P$를 쓴다.
:::

:::hint
$X = aX^2 + b(Y + \lambda X)$라면 $Y$에 $-\lambda X$를 대입해 보라.
:::

:::hint
(4)에서 $n \ge 2$이면 $P^n \subseteq P^2 = \iota(2)P$이다. $\iota(2)R \subseteq \iota(2)P$일 수 있는가?
:::

:::proof
*극대 조건.* [[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]의 (3)에 의해 $A$가, [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (3)의 (ii)에 의해 $\mathbb{Z}$가 극대 조건을 갖는다. [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 (1)에 의해 (4)의 $R$은 정역이고 그 원소는 $m + n\sqrt{-3}$($m, n \in \mathbb{Z}$)이다. 따라서 정수 $m$을 $\iota(m)$으로 보내는 환 준동형 $\mathbb{Z} \to R$을 따라 본 $\mathbb{Z}$-가군 $R$은 $1$과 $\sqrt{-3}$으로 생성되고, [[permanence-of-the-maximal-condition|극대 조건의 유전]]의 (5)에 의해 환 $R$은 극대 조건을 갖는다.

**1.** $\mathfrak{n} = XA + YA$라 하자. [[substitution-in-several-variables|여러 변수의 다항식에 값 대입하기]]의 (2)에 의해 $X$, $Y$에 $0$을 대입하는 함수 $A \to k$는 환 준동형이고, 상수 $c$를 $c$로 보내므로 전사이며, 값은 상수항이다. 상수항이 $0$인 다항식은 $X$나 $Y$로 나누어떨어지는 항의 합이므로 핵은 $\mathfrak{n}$이다. $f \notin \mathfrak{n}$이고 $f$의 상수항이 $c$이면 $c \ne 0$이고 $1 - c^{-1}f \in \mathfrak{n}$이므로 $\mathfrak{n} + fA = A$이다. 따라서 $\mathfrak{n}$은 극대 아이디얼이다.

$Q$가 $Q_\lambda$나 $Q'$이라 하자. $Q \subseteq \mathfrak{n}$이다. $X^2 \in Q$이므로 $X \in \operatorname{rad} Q$이다. $Q_\lambda$에서는 $Y = (Y + \lambda X) - \lambda X \in \operatorname{rad} Q_\lambda$이고, $Q'$에서는 $Y^2 \in Q'$이므로 $Y \in \operatorname{rad} Q'$이다. 따라서 $\mathfrak{n} \subseteq \operatorname{rad} Q$이고, [[radical-of-an-ideal|아이디얼의 근기]]의 (2)와 (4)에 의해 $\operatorname{rad} Q \subseteq \mathfrak{n}$이다. [[primary-ideal|준소 아이디얼]]의 (2)에 의해 $Q$는 $\mathfrak{n}$-준소이다. [[minimal-prime-ideals|극소 소 아이디얼]]의 (4)의 (iii)에 의해 $XA$는 소 아이디얼이고, 준소 아이디얼의 (1)의 (i)에 의해 $XA$-준소이다.

$X \notin Q$임을 보인다. $X = aX^2 + b(Y + \lambda X)$인 $a, b \in A$가 있다면, $X$를 $X$로, $Y$를 $-\lambda X$로 보내는 환 준동형 $A \to A$(여러 변수의 다항식에 값 대입하기의 (8)의 (i))을 양변에 적용하여 $X = a'X^2$인 $a' \in A$를 얻는데, 오른쪽의 $X$의 계수는 $0$이므로 어긋난다. 따라서 $X \notin Q_\lambda$이다. $Q'$의 원소는 $X^2$, $XY$, $Y^2$의 배수의 합이므로 $X$의 계수가 $0$이고 $X \notin Q'$이다.

$I = XA \cap Q$임을 보인다. $X^2 \in Q$이고, $Q_\lambda$에서 $XY = X(Y + \lambda X) - \lambda X^2 \in Q_\lambda$, $Q'$에서 $XY \in Q'$이므로 $I \subseteq XA \cap Q$이다. 거꾸로 $Xf \in Q$라 하자. $f$의 상수항을 $c$라 하면 $f = c + Xg + Yh$인 $g, h \in A$가 있고 $Xf = cX + X^2g + XYh$이다. $X^2g + XYh \in I \subseteq Q$이므로 $cX \in Q$이다. $c \ne 0$이면 $X = c^{-1}(cX) \in Q$가 되어 어긋나므로 $c = 0$이고 $Xf \in I$이다.

두 근기 $XA$와 $\mathfrak{n}$은 $Y \notin XA$이므로 서로 다르다. $X \in XA$이고 $X \notin Q$이므로 $XA \subseteq Q$가 아니다. $Y + \lambda X \notin XA$이고 $Y^2 \notin XA$이므로 $Q \subseteq XA$가 아니다. 따라서 분해에 군더더기가 없고, [[uniqueness-of-primary-decomposition|준소 분해의 유일성]]의 (1)에 의해 $\operatorname{Ass}_A(A/I) = \{XA, \mathfrak{n}\}$이다.

$\lambda \ne \mu$이고 $Q_\lambda = Q_\mu$이면 $(\lambda - \mu)X = (Y + \lambda X) - (Y + \mu X) \in Q_\lambda$이므로 $X \in Q_\lambda$가 되어 어긋난다. $Q'$의 원소는 $Y$의 계수가 $0$이므로 $Y + \lambda X \notin Q'$이고 $Q_\lambda \ne Q'$이다.

**2.** 준소 아이디얼의 (5)에 의해 $p_i^{e_i}\mathbb{Z}$는 준소이고, $p_i^{e_i}\mathbb{Z} = (p_i\mathbb{Z})^{e_i}$이므로 그 (2)에 의해 근기는 $p_i\mathbb{Z}$이다. 이 근기들은 서로 다르다. $i \ne j$이면 서로 다른 극대 아이디얼 $p_i\mathbb{Z}$, $p_j\mathbb{Z}$는 [[comaximal-ideals|서로소인 아이디얼]]의 (7)에 의해 서로소이고, 그 (3)을 되풀이하면 $p_i^{e_i}\mathbb{Z}$와 $p_j^{e_j}\mathbb{Z}$도 서로소이다. 그 (4)의 (ii)와 (2)를 $r$에 관한 [[mathematical-induction|귀납법]]으로 쓰면
$$
\begin{aligned}
&p_1^{e_1}\mathbb{Z} \cap \cdots \cap p_r^{e_r}\mathbb{Z} \\
&\quad = (p_1^{e_1}\mathbb{Z}) \cdots (p_r^{e_r}\mathbb{Z}) \\
&\quad = n\mathbb{Z}
\end{aligned}
$$
이다. $r \ge 2$일 때 $i$번째를 뺀 나머지의 교집합은 같은 까닭으로 $n' = n/p_i^{e_i}$에 대한 $n'\mathbb{Z}$이다. $p_i$는 다른 소수 $p_j$를 나누지 않으므로 $n'$도 나누지 않는다. 따라서 $n' \notin p_i^{e_i}\mathbb{Z}$이고 군더더기가 없다. $p_1\mathbb{Z}, \dots, p_r\mathbb{Z}$는 서로 다른 극대 아이디얼이어서 모두 극소 원소이므로, 준소 분해의 유일성의 (1)과 (3)에 의해 분해는 순서를 빼면 하나뿐이다.

**3.** $XYA \subseteq XA \cap YA$이다. $Xg \in YA$이면 극소 소 아이디얼의 (4)의 (iii)에 의해 $YA$는 소 아이디얼이고 $X \notin YA$이므로 $g \in YA$이고 $Xg \in XYA$이다. 따라서 $XYA = XA \cap YA$이다. $XA$와 $YA$는 소 아이디얼이므로 준소이고 자신이 근기이며, 서로 포함하지 않으므로 군더더기가 없고 둘 다 극소 원소이다. 준소 분해의 유일성의 (1)과 (3)에 의해 분해는 순서를 빼면 하나뿐이다.

**4.** 정수환보다 작은 환에서 깨지는 예의 (1)의 (ii)에 의해 $P$는 극대 아이디얼이고, 그 (2)에 의해 $P^2 = \iota(2)P$이다. $x \in P$이면 $x^2 \in P^2 = \iota(2)P \subseteq \iota(2)R$이므로 $P \subseteq \operatorname{rad}(\iota(2)R)$이다. $\iota(2)R \subseteq P$이므로 아이디얼의 근기의 (2)와 (4)에 의해 $\operatorname{rad}(\iota(2)R) \subseteq P$이다. 따라서 $\operatorname{rad}(\iota(2)R) = P$이고 준소 아이디얼의 (2)에 의해 $\iota(2)R$은 $P$-준소이다.

$P^0 = R$이고 $\iota(2)R \subseteq P \ne R$이므로 $\iota(2)R \ne P^0$이다. 같은 예의 (3)에 의해 $\iota(2)R \ne P = P^1$이다. $n \ge 2$이고 $\iota(2)R = P^n$이라 하자. [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (8)의 (v)에 의해 $P^n \subseteq P^2 = \iota(2)P$이므로 $\iota(2) = \iota(2)x$인 $x \in P$가 있다. $R$은 정역이고 $\iota(2) \ne 0$이므로 $x = 1$이 되어 $P \ne R$에 어긋난다.
:::

## 예시와 반례

:::example[360 의 배수]
$360 = 2^3 \cdot 3^2 \cdot 5$이므로 $360\mathbb{Z} = 8\mathbb{Z} \cap 9\mathbb{Z} \cap 5\mathbb{Z}$입니다. $\mathbb{Z}/360\mathbb{Z}$의 연관 소 아이디얼은 $2\mathbb{Z}$, $3\mathbb{Z}$, $5\mathbb{Z}$이고, 각각 $180$, $120$, $72$의 잉여류의 소멸 아이디얼입니다.
:::

:::example[(1)의 두 연관 소 아이디얼을 만드는 원소]
(1)의 $I$에서 $(I : X)$는 $Xf \in I$인 $f$ 전체이고, 증명에서 본 것처럼 $f$의 상수항이 $0$일 때이므로 $XA + YA$입니다. $(I : Y)$는 $Yf \in I$인 $f$ 전체입니다. $Yf \in XA$이고 $XA$가 소 아이디얼이므로 $f \in XA$이고, 거꾸로 $f \in XA$이면 $Yf \in XYA \subseteq I$이므로 $(I : Y) = XA$입니다. [[uniqueness-of-primary-decomposition|준소 분해의 유일성]]의 (1)이 말하는 소 아이디얼 둘이 $X$와 $Y$에서 나옵니다.
:::

:::counterexample[직선의 방향을 쓰면 안 된다]
$Q_\lambda$ 대신 $XA + Y^2A$를 써 봅시다. 이것도 $(XA + YA)$-준소이지만 $X$를 품으므로 $XA \cap (XA + Y^2A) = XA$이고, 이것은 $I$가 아닙니다. 원점에 붙이는 성분은 $X$를 품지 않아야 합니다.
:::

## 역사와 맥락

Stevens 의 글에 따르면 (1)의 예는 Emmy Noether 가 K. Hentzelt 에게서 배운 것이고, Noether 는 1921년 논문의 각주에 그렇게 적었습니다.

## 확인 질문

:::check[(1)에서 XA 는 왜 모든 분해에 그대로 나와야 하는가?]
$XA \subseteq XA + YA$이므로 $XA$가 연관 소 아이디얼 가운데 극소이고, [[uniqueness-of-primary-decomposition|준소 분해의 유일성]]의 (3)에 의해 $XA$에 딸린 성분은 하나로 정해지기 때문입니다. 그 식으로 계산하면 $XA$ 밖의 원소 $s = Y$에 대하여 $YX \in I$이므로 $X$가 성분에 듭니다.
:::

:::check[(4)에서 ι(2)R 과 P 와 P² 은 어떤 순서로 포함되는가?]
$P^2 = \iota(2)P \subseteq \iota(2)R \subseteq P$이고 셋은 서로 다릅니다. $P$의 원소는 $m - n$이 짝수인 $m + n\sqrt{-3}$이고, $\iota(2)R$의 원소는 $m$과 $n$이 모두 짝수인 것입니다. $1 + \sqrt{-3}$은 앞에만 들고, $2$는 $\iota(2)R$에 들지만 $\iota(2)P$에는 들지 않습니다.
:::
