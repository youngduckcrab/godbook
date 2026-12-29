---
title: 소 아이디얼의 기호적 거듭제곱
title_en: Symbolic Powers of a Prime Ideal
aliases: [기호적 거듭제곱, symbolic power]
kind: definition
field: ring-theory
msc: ["13A15", "13B30"]
level: undergrad
summary: 소 아이디얼 P 의 n번째 기호적 거듭제곱은 P 밖의 원소를 곱하면 P 의 n제곱에 들어가는 원소 전체이다. P 에서의 분수환에서 n제곱을 만든 뒤 처음 환으로 되돌린 것과 같고, P 의 n제곱을 포함하는 P-준소 아이디얼 가운데 가장 작다.
requires: [ring, field, ideal, quotient-ring, maximal-and-prime-ideals, product-of-finitely-many-ideals, radical-of-an-ideal, properties-of-polynomial-rings-in-several-variables, uniqueness-when-irreducibles-are-prime, ring-of-fractions, ideals-of-a-ring-of-fractions, primary-ideal]
sources:
  - ref: stacks-project-algebra
    loc: "절 Symbolic powers, Definition 0313, algebra.tex:15555–15560; 정의 뒤의 글, algebra.tex:15562–15564; Lemma 0314, algebra.tex:15566–15582"
    checked: original
    note: "출처는 R 에서 R_𝔭/𝔭^nR_𝔭 로 가는 준동형의 핵으로 정의한다. 이 항목은 원소의 조건으로 정하고 (1)에서 두 뜻이 같음을 보인다. Lemma 0314 는 극대 조건 아래에서 연관 소 아이디얼이 𝔭 하나라는 것이다. (2)는 극대 조건 없이 준소 아이디얼이라는 말로 적었다. 정의 뒤의 글은 거듭제곱과 기호적 거듭제곱이 늘 같지는 않다고 적고, (4)는 그런 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $P$가 $R$의 [[maximal-and-prime-ideals|소 아이디얼]]이라 하자. 아이디얼의 거듭제곱 $P^n$($P^0 = R$)은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것, $P$-준소 아이디얼은 [[primary-ideal|준소 아이디얼]]의 것, $R_P$는 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것, $R$의 [[ideal|아이디얼]] $I$에 대한 $IR_P$는 [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 것이다.

**정의.** $n$이 $0$ 이상인 정수일 때
$$
\begin{aligned}
P^{(n)} = \{x \in R :{}& sx \in P^n \text{인} \\
& s \in R - P \text{가 있다}\}
\end{aligned}
$$
로 쓰고 $P$의 $n$번째 **기호적 거듭제곱**(symbolic power)이라 한다. 괄호가 없는 $P^n$은 보통의 거듭제곱이다.

다음이 성립한다. $n$은 $0$ 이상인 정수이다.

1. (분수환으로 본 것) $\lambda : R \to R_P$가 $\lambda(x) = \frac{x}{1}$인 준동형이면
   $$
   P^{(n)} = \lambda^{-1}(P^nR_P)
   $$
   이고 $P^nR_P = (PR_P)^n$이다. 따라서 $P^{(n)}$은 $R$의 아이디얼이다. 또 $P^{(0)} = R$, $P^{(1)} = P$, $P^n \subseteq P^{(n)}$, $P^{(n+1)} \subseteq P^{(n)}$이고 $P^{(n)}R_P = P^nR_P$이다.
2. (준소 아이디얼) $n \ge 1$이면 $P^{(n)}$은 $P$-준소 아이디얼이다. $Q$가 $P^n \subseteq Q$인 $P$-준소 아이디얼이면 $P^{(n)} \subseteq Q$이다. 따라서 $P^{(n)} = P^n$인 것은 정확히 $P^n$이 $P$-준소 아이디얼일 때이다.
3. (극대 아이디얼) $P$가 극대 아이디얼이면 $P^{(n)} = P^n$이다.
4. (거듭제곱과 다른 예) $k$가 [[field|체]]이고 $A = k[X, Y, Z]/(XY - Z^2)$이며 $x$, $y$, $z$가 $X$, $Y$, $Z$의 잉여류이고 $P = xA + zA$라 하자(준소 아이디얼의 (6)의 소 아이디얼이다). 그러면 $P^{(2)} = xA$이고 $P^{(2)} \ne P^2$이다.
:::

:::english
Let $R$ be a commutative ring with identity and let $P$ be a prime ideal of $R$. The powers $P^n$ ($P^0 = R$), $P$-primary ideals, $R_P$, and $IR_P$ for an ideal $I$ of $R$ are those of the corresponding items.

**Definition.** For an integer $n \ge 0$ we write
$$
\begin{aligned}
P^{(n)} = \{x \in R :{}& sx \in P^n \text{ for some} \\
& s \in R - P\}
\end{aligned}
$$
and call it the $n$-th **symbolic power** of $P$. Without the parentheses, $P^n$ is the ordinary power.

The following hold, where $n \ge 0$ is an integer.

1. (Through the ring of fractions) If $\lambda : R \to R_P$ is the homomorphism $\lambda(x) = \frac{x}{1}$, then
   $$
   P^{(n)} = \lambda^{-1}(P^nR_P)
   $$
   and $P^nR_P = (PR_P)^n$. Hence $P^{(n)}$ is an ideal of $R$. Moreover $P^{(0)} = R$, $P^{(1)} = P$, $P^n \subseteq P^{(n)}$, $P^{(n+1)} \subseteq P^{(n)}$, and $P^{(n)}R_P = P^nR_P$.
2. (Primary ideals) If $n \ge 1$, then $P^{(n)}$ is a $P$-primary ideal. If $Q$ is a $P$-primary ideal with $P^n \subseteq Q$, then $P^{(n)} \subseteq Q$. Hence $P^{(n)} = P^n$ exactly when $P^n$ is a $P$-primary ideal.
3. (Maximal ideals) If $P$ is a maximal ideal, then $P^{(n)} = P^n$.
4. (An example where they differ) Let $k$ be a field, $A = k[X, Y, Z]/(XY - Z^2)$, let $x$, $y$, $z$ be the classes of $X$, $Y$, $Z$, and let $P = xA + zA$ (the prime ideal of (6) of primary ideals). Then $P^{(2)} = xA$ and $P^{(2)} \ne P^2$.
:::

## 직관

$P$에서의 분수환은 $P$ 밖의 원소를 모두 가역원으로 만든 환입니다. 거기에서 $P$의 $n$제곱을 만들고 처음 환으로 되돌아오면, 가역원이 된 것만큼을 약분한 원소까지 함께 들어옵니다. 그것이 $P^{(n)}$입니다.

도형으로 읽으면 $P^n$은 $P$의 원소 $n$개의 곱으로 만든 함수이고, $P^{(n)}$은 $P$가 정하는 도형의 대부분의 자리에서 $n$번 이상 사라지는 함수입니다. (4)의 원뿔에서 $x$는 모선 $x = z = 0$을 따라 두 번 사라지지만 꼭짓점에서는 $P$의 원소 둘의 곱으로 쓸 수 없습니다.

$P^n$은 $P$-준소가 아닐 수 있습니다. (2)는 $P^{(n)}$이 그것을 가장 조금 키워 $P$-준소로 만든 것이라고 말합니다. 그래서 $sx \in P^{(n)}$이고 $s \notin P$이면 $s$를 약분하여 $x \in P^{(n)}$이라고 해도 됩니다($n \ge 1$일 때).

:::remark[(1)–(4)의 증명]
**1.** 분수환의 아이디얼과 소 아이디얼의 (1)의 (iii)에 의해 $\lambda^{-1}(P^nR_P)$는 $sx \in P^n$인 $s \in R - P$가 있는 $x$ 전체이고, 이것이 $P^{(n)}$의 정의이다. 같은 항목의 (5)에 의해 $P^nR_P = (PR_P)^n$이고, 같은 항목의 (1)의 (ii)에 의해 $P^{(n)}$은 아이디얼이며 $P^{(n)}R_P = P^nR_P$이다. $P^0 = R$이므로 $P^{(0)} = R$이다. $n = 1$이면 $sx \in P$, $s \notin P$에서 $x \in P$이므로 $P^{(1)} = P$이다. $s = 1$로 두면 $P^n \subseteq P^{(n)}$이고, $P^{n+1} \subseteq P^n$이므로 $P^{(n+1)} \subseteq P^{(n)}$이다.

**2.** $n \ge 1$이라 하자. (1)에 의해 $P^n \subseteq P^{(n)} \subseteq P$이다. [[radical-of-an-ideal|아이디얼의 근기]]의 (2)와 (4)에 의해 $\operatorname{rad} P^{(n)} \subseteq \operatorname{rad} P = P$이고, $a \in P$이면 $a^n \in P^n \subseteq P^{(n)}$이므로 $\operatorname{rad} P^{(n)} = P$이다. 특히 $P^{(n)}$은 진아이디얼이다. $ab \in P^{(n)}$이고 $b \notin P$라 하자. $sab \in P^n$인 $s \notin P$가 있고, $sb \notin P$이므로 $a \in P^{(n)}$이다. 따라서 $ab \in P^{(n)}$이고 $a \notin P^{(n)}$이면 $b \in P = \operatorname{rad} P^{(n)}$이다. 곧 $P^{(n)}$은 $P$-준소이다.

$Q$가 $P^n \subseteq Q$인 $P$-준소 아이디얼이고 $x \in P^{(n)}$이라 하자. $sx \in P^n \subseteq Q$이고 $s \notin P = \operatorname{rad} Q$인 $s$가 있으므로, $Q$가 준소라는 데서 $x \in Q$이다. 마지막 문장은 $P^n$이 $P$-준소이면 $Q = P^n$으로 두고, 거꾸로는 앞의 결과를 쓰면 된다.

**3.** $n = 0$이면 (1)이다. $n \ge 1$이면 준소 아이디얼의 (2)에 의해 $P^n$이 $P$-준소이므로 (2)에 의한 것이다.

**4.** $xy = z^2 \in P^2$이다. $y \in P$라면 $y^2 \in P^2$인데, 준소 아이디얼의 (6)에 의해 $y^2 \notin P^2$이므로 $y \notin P$이다. 따라서 $x \in P^{(2)}$이고 $xA \subseteq P^{(2)}$이다. 같은 (6)에 의해 $x \notin P^2$이므로 $P^{(2)} \ne P^2$이다.

$P^{(2)} \subseteq xA$를 보이자. $P^2 = x^2A + xzA + z^2A$이고 $z^2 = xy$이므로 $P^2 \subseteq xA$이다. (2)에 의해 $xA$가 $P$-준소임을 보이면 된다. $z^2 \in xA$이므로 $P \subseteq \operatorname{rad} xA$이고, $xA \subseteq P$이므로 $\operatorname{rad} xA = P$이다. $A/xA$는 $X = 0$을 대입하여 [[quotient-ring|몫환]] $C/Z^2C$와 동형이다. 여기서 $C = k[Y, Z]$이고, 이 동형에서 $P$는 $Z$의 배수의 잉여류 전체에 대응한다. $f, g \in C$이고 $fg \in Z^2C$이며 $Z \nmid g$라 하자. $Z$는 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환의 성질]]의 (5)에 의해 유일 인수분해 정역인 $C$의 기약원이므로 [[uniqueness-when-irreducibles-are-prime|소원]]이다((2)). 따라서 $f = Zf_1$이고, 정역에서 $Z$를 소거하면 $f_1g \in ZC$이므로 다시 $f_1 \in ZC$이다. 곧 $f \in Z^2C$이다. 그러므로 $ab \in xA$이고 $b \notin P$이면 $a \in xA$이고, $xA$는 $P$-준소이다.
:::

## 예시와 반례

:::example[ℤ 와 k[X, Y] 의 (X)]
$p$가 소수이면 $p\mathbb{Z}$는 극대 아이디얼이므로 $(p\mathbb{Z})^{(n)} = p^n\mathbb{Z}$입니다. $k$가 체일 때 $k[X, Y]$의 소 아이디얼 $P = (X)$는 극대가 아니지만 역시 $P^{(n)} = (X^n)$입니다. $X \nmid s$이고 $X^n \mid sf$이면 $X^n \mid f$이기 때문입니다.
:::

:::example[(4)의 원뿔에서 y 를 분모로 쓰기]
$P$에서의 분수환에서 $y$는 가역원이므로 $x = \frac{z^2}{y}$입니다. 그래서 $PA_P$는 $z$ 하나로 생성되고, $(PA_P)^2$은 $z^2$으로, 곧 $x$로 생성됩니다. 이것을 $A$로 되돌리면 $xA$를 얻습니다. $A$ 안에서 $P$는 $x$와 $z$로 생성한 아이디얼이었습니다.
:::

:::counterexample[기호적 거듭제곱의 곱]
$P^{(m)}P^{(n)} \subseteq P^{(m+n)}$은 늘 성립합니다. $sx \in P^m$이고 $ty \in P^n$이면 $st \cdot xy \in P^{m+n}$이고 $st \notin P$이기 때문입니다. 그러나 등호는 깨질 수 있습니다. (4)에서 $P^{(1)}P^{(1)} = P^2$이고 $P^{(2)} = xA$는 이것과 다릅니다.
:::

:::counterexample[P 를 진아이디얼로만 바꾸면]
$R = \mathbb{Z}$이고 소 아이디얼이 아닌 $I = 6\mathbb{Z}$에 정의의 식을 그대로 쓰면, $n = 1$일 때 $2 \cdot 3 \in I$, $2 \notin I$에서 $3$이 들어오고 마찬가지로 $2$도 들어옵니다. 그런데 $5 = 2 + 3$은 $s \notin I$를 어떻게 잡아도 $5s \in I$가 아니므로 들어오지 않습니다. 이 집합은 아이디얼도 아닙니다. $R - P$가 곱셈에 닫혀 있다는 것이 정의를 받칩니다.
:::

## 확인 질문

:::check[정역의 소 아이디얼 {0} 의 기호적 거듭제곱은 무엇인가?]
$n \ge 1$이면 $\{0\}$입니다. $sx = 0$이고 $s \ne 0$이면 $x = 0$이기 때문입니다. $n = 0$이면 $R$입니다.
:::

:::check[P^n 의 원소와 P^(n) 의 원소의 차이는 P 에서의 분수환에서 보이는가?]
보이지 않습니다. (1)에 의해 두 아이디얼이 분수환에서 생성하는 아이디얼은 같습니다. 차이는 $P$ 밖의 원소를 가역원으로 만들기 전에만 있습니다.
:::
