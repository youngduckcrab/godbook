---
title: 아사노 축약
title_en: The Asano Contraction
aliases: [아사노 축약 보조정리, Asano contraction, Asano contraction lemma]
kind: lemma
field: statistical-mechanics
msc: ["82B20", "30C15"]
level: undergrad
summary: 변수마다 일차인 다항식이 두 변수의 절댓값이 모두 1보다 작을 때 0이 되지 않으면, 두 변수가 하나만 나오는 항을 지우고 둘이 함께 나오는 항을 한 변수로 바꾼 식도 그 변수의 절댓값이 1보다 작을 때 0이 되지 않는다. 변수가 여럿인 경우와 서로 다른 변수를 쓰는 다항식의 곱도 함께 다룬다.
requires: [set, function, finite-set, number-of-functions, order-properties-of-reals, sum-over-a-finite-set-in-an-abelian-group, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, product-over-a-finite-set-in-a-commutative-ring, product-of-finite-sums]
proof: full
sources:
  - ref: ruelle-lee-yang
    loc: "부록 A1. Lemma (p.12–13), A2. Proposition (p.13–14), A4. Remark (p.14)"
    checked: original
    note: "출처의 Lemma A1은 0을 갖지 않는 두 닫힌집합의 바깥에서 성립하는 일반적인 꼴이고, 뫼비우스 변환으로 증명한다. 두 집합이 모두 단위원판의 바깥(경계를 포함)인 경우가 이 항목의 (1)이며, A4는 이 경우를 이차방정식의 두 근의 곱으로 증명한다. 이 항목은 절댓값의 제곱을 더하는 다른 증명을 쓴다. (2)는 출처의 Proposition A2의 증명에서 축약을 한 번 하는 단계에 해당한다."
  - ref: borcea-branden-lee-yang-2
    loc: "8.3절, Lemma 8.8 (p.26)"
    checked: original
    note: "Lemma 8.8이 (2)에 해당한다. 출처는 축약하는 두 변수에 대해서만 일차이면 되는 다항식을 다루고, 축약이 안정성을 보존한다는 것을 안정 다항식을 보존하는 선형변환의 정리(Theorem 3.2)로 증명한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]], 유한집합 위의 곱은 [[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]의 것이다. $\mathbb{D} = \{z \in \mathbb{C} : |z| < 1\}$로 쓴다.

**변수마다 일차인 다항식.** $V$를 유한집합이라 하자. $V$의 부분집합 $A$마다 복소수 $a_A$가 정해져 있을 때, $z \in \mathbb{C}^V$에서의 값이
$$
P(z) = \sum_{A \subseteq V} a_A\,z^A, \qquad z^A = \prod_{x \in A} z_x
$$
인 식을 $V$의 원소를 번호로 하는 변수들의 **다중일차다항식**(multi-affine polynomial)이라 하고, $a_A$를 $z^A$의 계수라 한다. $z^{\emptyset} = 1$이다. 모든 $x \in V$에서 $z_x \in \mathbb{D}$이면 $P(z) \ne 0$일 때, $P$는 **$\mathbb{D}$에서 $0$이 되지 않는다**고 한다.

**축약.** $x$와 $y$가 $V$의 서로 다른 원소이고 $K = V - \{x, y\}$라 하자. $v \notin K$일 때 $K \cup \{v\}$의 원소를 번호로 하는 다중일차다항식 $P'$을 다음으로 정한다. $A \subseteq K$이면 $P'$의 $z^A$의 계수는 $a_A$이고 $z^{A \cup \{v\}}$의 계수는 $a_{A \cup \{x, y\}}$이다. 이것을 $P$에서 $z_x$와 $z_y$를 $z_v$로 **축약**(contraction)한 것이라 한다. $z_x$와 $z_y$ 가운데 하나만 나오는 항은 버린다.

다음이 성립한다.

1. (두 변수) $a, b, c, d \in \mathbb{C}$이고, 모든 $z, w \in \mathbb{D}$에서 $a + bz + cw + dzw \ne 0$이라 하자. 그러면 $a \ne 0$이고 $|d| \le |a|$이며, 모든 $z \in \mathbb{D}$에서 $a + dz \ne 0$이다.
2. (여러 변수) $P$가 $\mathbb{D}$에서 $0$이 되지 않는 다중일차다항식이면, $P$에서 서로 다른 두 변수를 축약한 $P'$도 $\mathbb{D}$에서 $0$이 되지 않는다.
3. (곱) $V$와 $W$가 서로소인 유한집합이고 $P$와 $Q$가 각각 $V$와 $W$의 원소를 번호로 하는 다중일차다항식이면, $P(z)Q(w)$는 $V \cup W$의 원소를 번호로 하는 다중일차다항식이고, $A \subseteq V$, $B \subseteq W$에 대한 $A \cup B$의 계수는 $P$의 $z^A$의 계수와 $Q$의 $w^B$의 계수의 곱이다. $P$와 $Q$가 $\mathbb{D}$에서 $0$이 되지 않으면 곱도 그러하다.
:::

:::english
Write $\mathbb{D} = \{z \in \mathbb{C} : |z| < 1\}$.

Multi-affine polynomials. Let $V$ be a finite set, with a complex number $a_A$ given for each subset $A$ of $V$. The expression $P(z) = \sum_{A \subseteq V} a_A z^A$, $z^A = \prod_{x \in A} z_x$, for $z \in \mathbb{C}^V$ is called a **multi-affine polynomial** in variables indexed by $V$, and $a_A$ is the coefficient of $z^A$. We have $z^{\emptyset} = 1$. If $P(z) \ne 0$ whenever $z_x \in \mathbb{D}$ for all $x \in V$, we say that $P$ **does not vanish on $\mathbb{D}$**.

Contraction. Let $x \ne y$ be elements of $V$ and $K = V - \{x, y\}$. For $v \notin K$ define a multi-affine polynomial $P'$ in variables indexed by $K \cup \{v\}$ as follows: for $A \subseteq K$ the coefficient of $z^A$ in $P'$ is $a_A$ and that of $z^{A \cup \{v\}}$ is $a_{A \cup \{x, y\}}$. This is called the **contraction** of $z_x$ and $z_y$ into $z_v$. Terms containing exactly one of $z_x$ and $z_y$ are dropped.

The following hold.

1. (Two variables) Let $a, b, c, d \in \mathbb{C}$ with $a + bz + cw + dzw \ne 0$ for all $z, w \in \mathbb{D}$. Then $a \ne 0$, $|d| \le |a|$, and $a + dz \ne 0$ for all $z \in \mathbb{D}$.
2. (Several variables) If a multi-affine polynomial $P$ does not vanish on $\mathbb{D}$, then neither does the contraction $P'$ of two distinct variables of $P$.
3. (Products) Let $V$ and $W$ be disjoint finite sets and $P$, $Q$ multi-affine polynomials in variables indexed by $V$ and $W$. Then $P(z)Q(w)$ is a multi-affine polynomial in variables indexed by $V \cup W$, and for $A \subseteq V$, $B \subseteq W$ the coefficient belonging to $A \cup B$ is the product of the coefficient of $z^A$ in $P$ and that of $w^B$ in $Q$. If $P$ and $Q$ do not vanish on $\mathbb{D}$, neither does the product.
:::

## 직관

다항식 $a + bz + cw + dzw$에서 가운데 두 항을 지우고 $zw$를 한 변수로 바꾸는 것이 축약입니다. 스핀으로 말하면 두 자리에 있는 두 스핀이 서로 같은 경우만 남기고 하나로 붙이는 일입니다. $z$만 나오는 항과 $w$만 나오는 항은 두 스핀이 다른 경우이므로 버립니다. 이렇게 작은 조각의 다항식을 붙여 큰 그래프의 다항식을 만들 수 있습니다.

놀라운 것은 항을 지웠는데도 근의 위치에 대한 정보가 살아남는다는 점입니다. 다항식에서 항을 마음대로 지우면 근은 대체로 어디로든 움직입니다. 여기서는 $b$와 $c$를 지우므로, $b$와 $c$가 어떻든 $|d| \le |a|$라는 것을 알아야 합니다. (1)이 바로 그 말입니다. 정보를 얻는 길은 $w$와 $-w$에서의 두 부등식을 더해 엇갈리는 항을 없애는 것입니다.

## 증명

:::idea
$w$를 고정하면 $z$의 일차식 $(a + cw) + (b + dw)z$가 원판에서 $0$이 되지 않으므로 $|b + dw| \le |a + cw|$이다. $w$와 $-w$에서 제곱해 더하면 $b$, $c$, $d$, $a$의 절댓값만 남는다.
:::

:::hint
복소수 $p$, $q$에 대하여 $|p + q|^2 + |p - q|^2$은 얼마인가?
:::

:::hint
$|b|^2 + |d|^2 \le |a|^2 + |c|^2$을 얻었다면, $z$와 $w$의 역할을 바꾼 부등식은 무엇인가? 둘을 더해 보자.
:::

:::proof
**(1)의 증명.** $z = w = 0$으로 두면 $a \ne 0$이다. $w \in \mathbb{D}$라 하자. 모든 $z \in \mathbb{D}$에서
$$
(a + cw) + (b + dw)z \ne 0
$$
이다. $|b + dw| > |a + cw|$라면 $b + dw \ne 0$이고 $z = -(a + cw)/(b + dw)$는 $\mathbb{D}$의 원소이면서 왼쪽을 $0$으로 만드므로 모순이다. 따라서 $|b + dw| \le |a + cw|$이다. $-w$에서도 $|b - dw| \le |a - cw|$이다.

복소수 $p$, $q$에서 $|p + q|^2 + |p - q|^2 = 2|p|^2 + 2|q|^2$이다([[complex-conjugate|켤레복소수]]의 (2)와 복소수의 절댓값의 (2)로 전개한다). 두 부등식을 제곱해 더하면
$$
|b|^2 + |d|^2|w|^2 \le |a|^2 + |c|^2|w|^2
$$
이다. 이것이 $0 \le |w| < 1$인 모든 $w$에서 성립하므로 $|w|$를 $1$로 보내면 $|b|^2 + |d|^2 \le |a|^2 + |c|^2$이다. $z$와 $w$의 역할을 바꾸면 $b$와 $c$가 바뀌므로 $|c|^2 + |d|^2 \le |a|^2 + |b|^2$이다. 두 식을 더하면 $2|d|^2 \le 2|a|^2$이고 $|d| \le |a|$이다. $z \in \mathbb{D}$이면 $|dz| = |d||z| < |a|$이거나 $dz = 0$이고, 어느 쪽이든 $dz \ne -a$이다.

**(2)의 증명.** $s \in K$마다 $z_s \in \mathbb{D}$를 고정하고
$$
\begin{aligned}
a &= \sum_{A \subseteq K} a_A z^A, \\
b &= \sum_{A \subseteq K} a_{A \cup \{x\}} z^A, \\
c &= \sum_{A \subseteq K} a_{A \cup \{y\}} z^A, \\
d &= \sum_{A \subseteq K} a_{A \cup \{x, y\}} z^A
\end{aligned}
$$
로 두자. $V$의 부분집합을 $x$와 $y$가 드는지에 따라 네 종류로 나누면 $P(z) = a + bz_x + cz_y + dz_xz_y$이다. 가정에 의해 이것은 $z_x, z_y \in \mathbb{D}$에서 $0$이 아니다. $P'$의 값은 $a + dz_v$이므로 (1)에 의해 $z_v \in \mathbb{D}$에서 $0$이 아니다. $K$의 변수는 $\mathbb{D}$에서 마음대로 고른 것이다.

**(3)의 증명.** $V \cup W$의 부분집합은 $A \subseteq V$와 $B \subseteq W$의 합집합 $A \cup B$로 한 가지로 쓰이고 $z^Aw^B$는 그 변수들의 곱이다. 두 합의 곱을 전개하면 계수에 대한 주장이 나온다. $0$이 아닌 두 복소수의 곱은 $0$이 아니다.
:::

## 예시와 반례

:::example[축약해도 근이 원 위에 남는 예]
$1 + \tfrac{1}{2}(z + w) + zw$는 $z, w \in \mathbb{D}$에서 $0$이 되지 않습니다. $w \in \mathbb{D}$이면 $|1 + \tfrac{w}{2}|^2 - |\tfrac{1}{2} + w|^2 = \tfrac{3}{4}(1 - |w|^2) > 0$이기 때문입니다. 축약한 식은 $1 + z$이고 근은 $-1$입니다. (1)의 부등식 $|d| \le |a|$에서 등호가 성립하는 경우입니다.
:::

:::example[같은 변수로 두는 것과의 차이]
$(1 + z)(1 + w)$에서 $w = z$로 두면 $(1 + z)^2$이지만, $z$와 $w$를 축약하면 $1 + z$입니다. 앞의 것은 가운데 항을 $2z$로 남기고, 축약은 그 항을 버립니다.
:::

:::counterexample[한 변수를 고정해 살피는 것으로는 모자라다]
$1 + 3zw$는 $w = 0$이면 $z$가 무엇이든 $1$이고, $|w| \le \tfrac{1}{3}$이면 모든 $z \in \mathbb{D}$에서 $0$이 되지 않습니다. 그러나 축약한 $1 + 3z$는 $z = -\tfrac{1}{3}$에서 $0$입니다. $z$와 $w$가 모두 $\mathbb{D}$ 전체를 움직일 때 $0$이 되지 않아야 (1)을 쓸 수 있습니다. 실제로 $z = -w = \tfrac{1}{\sqrt{3}}$이면 $1 + 3zw = 0$입니다.
:::

## 확인 질문

:::check[$a + bz + cw + dzw$가 $\mathbb{D}$에서 $0$이 되지 않으면 $|b| \le |a|$인가?]
그렇습니다. 증명에서 $w = 0$으로 두면 $|b| \le |a|$이고, 같은 방법으로 $|c| \le |a|$입니다. 네 계수 가운데 $a$의 절댓값이 가장 큽니다.
:::

:::check[거꾸로 네 계수의 절댓값이 모두 $|a|$ 이하이면 $\mathbb{D}$에서 $0$이 되지 않는가?]
아닙니다. $1 + z + w - zw$는 계수의 절댓값이 모두 $1$이지만 $z = w = t$이면 $1 + 2t - t^2$이고, $t = 1 - \sqrt{2}$에서 $0$입니다. $|1 - \sqrt{2}| < 1$입니다.
:::
