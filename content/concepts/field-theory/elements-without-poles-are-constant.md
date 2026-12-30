---
title: 극이 없는 원소는 상수이다
title_en: Elements Without Poles Are Constant
aliases: [제곱근을 붙인 체의 극이 없는 원소, 차수가 모두 0 인 원소, elements without poles in a quadratic function field]
kind: theorem
field: field-theory
msc: ["12H05", "14H05"]
level: undergrad
summary: 다항식의 제곱근을 붙인 체의 원소가 유한한 점과 무한대의 모든 국소 전개에서 극이 없으면 그 원소는 복소수이다. 0 이 아닌 원소는 모든 국소 전개에서의 차수로 상수배를 빼고 하나로 정해진다.
requires: [square-root-field-of-a-polynomial, expansions-of-a-square-root-field, order-at-an-irreducible-polynomial, partial-fractions-over-a-field, differential-constants, algebraically-closed-field]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.3.3.2절, Abel's Theorem 의 증명, p. 10"
    checked: original
    note: "출처는 켤레의 합과 곱이 밑체에 속한다는 것으로 대수적 확대의 식을 밑체로 내린다. 이 항목은 같은 합과 곱을 극이 없다는 성질에 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산과 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{C}(z)$, $P$와 $w$로 $P$의 제곱근을 붙인 체 $L$, 켤레 $\sigma$는 [[square-root-field-of-a-polynomial|다항식의 제곱근을 붙인 체]]의 것이다. 국소 전개 $\varphi$, 차수 $\operatorname{ord}_\varphi$, $\varphi$에서 극이 없다는 말은 [[expansions-of-a-square-root-field|제곱근을 붙인 체의 국소 전개]]의 것이다. 모든 국소 전개라고 하면 모든 복소수와 무한대에서의 국소 전개를 뜻한다. $x, u, v \in L$이고 $u, v \ne 0$이라 하자.

1. (**극이 없는 원소**) $x$가 모든 국소 전개에서 극이 없으면 $x \in \mathbb{C}$이다.
2. (차수로 정해진다)
   - (i) 모든 국소 전개 $\varphi$에서 $\operatorname{ord}_\varphi(u) = 0$이면 $u \in \mathbb{C}$이다.
   - (ii) 모든 국소 전개 $\varphi$에서 $\operatorname{ord}_\varphi(u) = \operatorname{ord}_\varphi(v)$이면 $u = cv$인 $c \in \mathbb{C}$, $c \ne 0$이 있다.
:::

:::english
Let $\mathbb{C}(z)$, $P$, the field $L$ obtained by adjoining the square root $w$ of $P$, and the conjugation $\sigma$ be as before, and let local expansions $\varphi$, the order $\operatorname{ord}_\varphi$ and the phrase "has no pole at $\varphi$" be those of the item on local expansions. "All local expansions" means the local expansions at all complex numbers and at infinity. Let $x, u, v \in L$ with $u, v \ne 0$.

1. (Elements without poles) If $x$ has no pole at any local expansion, then $x \in \mathbb{C}$.
2. (Determined by orders)
   - (i) If $\operatorname{ord}_\varphi(u) = 0$ for all local expansions $\varphi$, then $u \in \mathbb{C}$.
   - (ii) If $\operatorname{ord}_\varphi(u) = \operatorname{ord}_\varphi(v)$ for all local expansions $\varphi$, then $u = cv$ for some $c \in \mathbb{C}$, $c \ne 0$.
:::

## 직관

유리함수에서는 쉬운 사실입니다. 복소수 어디에서도 극이 없는 유리함수는 다항식이고, 상수가 아닌 다항식은 $z$가 커질 때 커지므로 무한대에 극이 있습니다. 그래서 무한대까지 극이 없으면 상수입니다.

제곱근이 든 식은 켤레와의 합과 곱을 보면 유리함수로 바뀝니다. $x$에 극이 없으면 $\sigma(x)$에도 극이 없습니다. $w$를 고르는 두 방법에서 $x$에 극이 없다는 것이 바로 그 말이기 때문입니다. 그러면 합과 곱도 극이 없는 유리함수이므로 상수이고, $x$는 상수를 계수로 하는 이차방정식의 근이 됩니다.

## 증명

:::idea
$x + \sigma(x)$와 $x\,\sigma(x)$는 극이 없는 유리함수이므로 복소수이다. $x$는 이 둘을 계수로 하는 이차 다항식의 근이다.
:::

:::hint
$\varphi$가 국소 전개이면 $\varphi \circ \sigma$도 국소 전개입니다. $x$가 $\varphi \circ \sigma$에서 극이 없다는 것은 $\sigma(x)$에 대한 어떤 말입니까?
:::

:::proof
**1.** $\varphi$가 국소 전개이면 국소 전개의 (1)의 (ii)에 의해 $\varphi \circ \sigma$도 국소 전개이고, $x$가 $\varphi \circ \sigma$에서 극이 없으므로 $\sigma(x)$는 $\varphi$에서 극이 없다. 따라서 $a = x + \sigma(x)$와 $b = x\,\sigma(x)$는 모든 국소 전개에서 극이 없다(그 항목의 (2)의 (i)). 다항식의 제곱근을 붙인 체의 (4)에 의해 $a, b \in \mathbb{C}(z)$이다.

$a \in \mathbb{C}$임을 보인다. $a \ne 0$이라 하자. 복소수 $\alpha$마다 $\alpha$에서의 국소 전개 $\varphi$가 있고 $0 \le \operatorname{ord}_\varphi(a) = e \operatorname{ord}_\alpha(a)$이므로 $a$는 $\alpha$에서 극이 없다. $\mathbb{C}$는 [[algebraically-closed-field|대수적으로 닫힌 체]]이므로 $\mathbb{C}[z]$의 모닉 기약인 원소는 $z - \alpha$의 꼴뿐이고, [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수]]의 (2)의 (i)에 의해 $a \in \mathbb{C}[z]$이다. $\varphi$가 무한대에서의 국소 전개이면 $0 \le \operatorname{ord}_\varphi(a) = -e \deg a$이므로 $\deg a = 0$이고 $a \in \mathbb{C}$이다. $b$에도 같은 논증을 쓴다.

$x$는 다항식 $X^2 - aX + b$의 근이므로 $\mathbb{C} = \operatorname{Const}(L)$ 위에서 대수적이다. [[differential-constants|미분 상수]]의 (2)에 의해 $x \in \operatorname{Const}(L) = \mathbb{C}$이다.

**2.** (i)은 (1)에서 나온다. (ii)에서 $uv^{-1}$은 모든 국소 전개에서 차수가 $0$이므로 (i)에 의해 $uv^{-1} = c \in \mathbb{C}$이고, $u \ne 0$이므로 $c \ne 0$이다.
:::

## 예시와 반례

:::example[P = z³ + 1 에서 w 의 차수]
$z^3 + 1$의 근은 셋입니다. $w$는 세 근에서의 국소 전개에서 차수가 $1$이고, 다른 복소수에서는 $0$이며, 무한대에서는 $-3$입니다. 유한한 점에서 극이 없지만 무한대에 극이 있으므로 $w$는 상수가 아니어도 됩니다.
:::

:::counterexample[무한대를 빼면 거짓이다]
$P = z^2 + 1$이고 $u = z + w$라 합시다. $u\,\sigma(u) = -1$이므로 모든 국소 전개에서 $\operatorname{ord}_\varphi(u) + \operatorname{ord}_\varphi(\sigma(u)) = 0$입니다. 유한한 점에서는 $z$와 $w$에 극이 없어 $u$와 $\sigma(u)$의 차수가 모두 $0$ 이상이고, 따라서 둘 다 $0$입니다. 그런데 $u$는 상수가 아닙니다. 무한대의 두 국소 전개에서 차수는 $-1$과 $1$입니다.
:::

:::counterexample[한쪽 전개만 보면 거짓이다]
같은 $u = z + w$에서, 무한대의 국소 전개 가운데 $\varphi(u) = \dfrac{1 + g}{s}$, $g(0) = -1$인 것에서는 $\operatorname{ord}_\varphi(u) = 1$이라 극이 없습니다. 점마다 국소 전개를 하나씩만 골라 극이 없다는 것을 확인하면 상수라고 결론지을 수 없습니다. 켤레 쪽의 전개도 보아야 합니다.
:::

## 확인 질문

:::check[증명에서 x 가 상수라는 결론에 켤레가 왜 필요한가?]
$x$ 자신은 유리함수가 아닐 수 있어서 "극이 없으면 다항식"이라는 말을 바로 쓸 수 없습니다. 켤레와의 합과 곱은 $\mathbb{C}(z)$에 속하므로 그 말을 쓸 수 있습니다.
:::

:::check[x = a + bw 가 모든 국소 전개에서 극이 없으면 b 는 무엇인가?]
$x \in \mathbb{C}$이고 $a + bw$의 꼴은 하나뿐이므로 $a = x$, $b = 0$입니다.
:::
