---
title: 린데만–바이어슈트라스 정리의 다른 꼴
title_en: Other Forms of the Lindemann–Weierstrass Theorem
aliases: [지수함수의 값의 일차독립, 지수함수의 값의 합의 초월성, linear independence of exponentials over algebraic numbers]
kind: corollary
field: number-theory
msc: ["11J81", "11J72"]
level: undergrad
summary: 대수적 수의 열에서 지수함수의 값들이 대수적 수 전체의 체 위에서 일차독립인 것은 정확히 그 수들이 서로 다를 때이고, 유리수체 위에서도 같다. 0 이 아닌 서로 다른 대수적 수를 지수로 하고 0 이 아닌 대수적 수를 계수로 하는 지수함수의 값의 합은 초월수이다.
requires: [algebraic-number, field-of-algebraic-numbers, complex-field, complex-exponential-function, finite-sums-in-a-ring, extension-field, span-and-independence-over-a-field, lindemann-weierstrass-theorem, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "3절 Lindemann-Weierstrass Theorem, Theorem 3.1 (p.11), Theorem 3.2 (p.14), Corollary 3.2 (p.16)"
    checked: original
    note: "Theorem 3.2 는 (1)에서, Theorem 3.1 은 (2)에서 수들이 서로 다르면 일차독립이라는 방향이다. Corollary 3.2 의 증명은 0 을 지수로 하는 항을 더하는 (3)의 증명을 항이 하나인 경우에 한 것이다."
  - ref: mathlib4-transcendental-numbers
    loc: "theorem Complex.linearIndependent_exp (NumberTheory_Transcendental_Lindemann_Basic.lean:86–214), Complex.transcendental_exp (228–236)"
    checked: original
    note: "서로 다른 대수적 수에서의 값이 대수적 수의 체 위에서 일차독립이라는 진술로, 이 항목의 (1)의 한 방향이다. transcendental_exp 는 (3)에서 n = 1 이고 a_1 = 1 인 경우이다."
  - ref: afp-transcendental-numbers
    loc: "corollary sum_of_exp_transcendentalI (Hermite_Lindemann.thy:2329–2350)"
    checked: original
    note: "(3)에 해당한다. 출처는 계수가 0 인 항을 허락하고 계수 가운데 하나가 0 이 아니라고 가정한다. 0 을 지수로 하는 항을 더하는 증명도 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]], 대수적 수 전체의 체 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]], $\iota$는 [[complex-field|복소수체]], $\exp$는 [[complex-exponential-function|복소 지수함수]], 합의 기호는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. $\mathbb{A}$와 $\iota(\mathbb{Q})$는 $\mathbb{C}$의 부분체이므로 $\mathbb{C}$는 그 각각의 위의 벡터공간이다([[extension-field|확대체]]의 (1)의 (i)). 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다.

$n$이 $0$ 이상인 정수이고 $\alpha_1, \dots, \alpha_n$이 대수적 수의 열이라 하자.

1. ($\mathbb{A}$ 위의 일차독립) 열 $\exp(\alpha_1), \dots, \exp(\alpha_n)$이 $\mathbb{A}$ 위에서 일차독립인 것은 정확히 $\alpha_1, \dots, \alpha_n$이 서로 다를 때이다.
2. ($\iota(\mathbb{Q})$ 위의 일차독립) 열 $\exp(\alpha_1), \dots, \exp(\alpha_n)$이 $\iota(\mathbb{Q})$ 위에서 일차독립인 것은 정확히 $\alpha_1, \dots, \alpha_n$이 서로 다를 때이다.
3. (합의 초월성) $n \ge 1$이고 $\alpha_1, \dots, \alpha_n$이 서로 다르고 모두 $0$이 아니며, $a_1, \dots, a_n$이 $0$이 아닌 대수적 수이면
   $$
   \sum_{k=1}^{n} a_k \exp(\alpha_k)
   $$
   은 초월수이다.
:::

:::english
Algebraic and transcendental numbers are as usual, $\mathbb{A}$ is the field of all algebraic numbers, $\iota$ is that of the field of complex numbers, $\exp$ is the complex exponential function, and the summation sign is that of finite sums in a ring. Since $\mathbb{A}$ and $\iota(\mathbb{Q})$ are subfields of $\mathbb{C}$, $\mathbb{C}$ is a vector space over each of them. Linear independence is that over a field.

Let $n$ be an integer at least $0$ and let $\alpha_1, \dots, \alpha_n$ be a sequence of algebraic numbers.

1. (Linear independence over $\mathbb{A}$) The sequence $\exp(\alpha_1), \dots, \exp(\alpha_n)$ is linearly independent over $\mathbb{A}$ exactly when $\alpha_1, \dots, \alpha_n$ are distinct.
2. (Linear independence over $\iota(\mathbb{Q})$) The sequence $\exp(\alpha_1), \dots, \exp(\alpha_n)$ is linearly independent over $\iota(\mathbb{Q})$ exactly when $\alpha_1, \dots, \alpha_n$ are distinct.
3. (Transcendence of sums) If $n \ge 1$, $\alpha_1, \dots, \alpha_n$ are distinct and all nonzero, and $a_1, \dots, a_n$ are nonzero algebraic numbers, then
   $$
   \sum_{k=1}^{n} a_k \exp(\alpha_k)
   $$
   is a transcendental number.
:::

## 직관

(1)은 린데만–바이어슈트라스 정리를 선형대수의 말로 옮긴 것입니다. 복소수 전체를 대수적 수의 체 위의 벡터공간으로 보면, 서로 다른 대수적 수 $\alpha$에서의 값 $\exp(\alpha)$들은 유한 개를 어떻게 골라도 일차독립입니다.

(3)은 $\exp(0) = 1$이라는 것에서 나옵니다. 대수적 수 $\beta$는 $\beta \exp(0)$이므로, 합이 $\beta$와 같다는 등식은 지수 $0$을 하나 더 넣은 관계가 됩니다. 지수들이 $0$이 아니라고 가정한 것은 이 새 지수가 이미 있던 지수와 겹치지 않게 하기 위해서입니다.

## 증명

:::idea
(1)과 (2)는 일차독립의 정의를 풀어 쓴 것이다. (3)은 합이 대수적 수 $\beta$라고 가정하고 $-\beta\exp(0)$을 더한다.
:::

:::hint
(1)에서 스칼라 가운데 $0$이 아닌 것이 하나라도 있으면, $0$이 아닌 것만 모아 린데만–바이어슈트라스 정리를 쓴다.
:::

:::hint
(3)에서 $\beta = 0$이면 더할 항이 없다. 이 경우를 따로 본다.
:::

:::proof
**1의 증명.** $\alpha_1, \dots, \alpha_n$이 서로 다르다고 하자. $c_1, \dots, c_n \in \mathbb{A}$이고 $\sum_{k=1}^{n} c_k \exp(\alpha_k) = 0$이라 하자. $T = \{\alpha_1, \dots, \alpha_n\}$으로 두면, $\alpha_k$가 서로 다르므로 $k$에 $\alpha_k$를 대응시키는 함수 $\{1, \dots, n\} \to T$는 전단사이고, $c(\alpha_k) = c_k$로 함수 $c : T \to \mathbb{A}$가 정해진다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 정의에 의해 $\sum_{x \in T} c(x)\exp(x) = \sum_{k=1}^{n} c_k\exp(\alpha_k) = 0$이다. [[lindemann-weierstrass-theorem|린데만–바이어슈트라스 정리]]의 (2)에 의해 모든 $k$에서 $c_k = 0$이다. 따라서 열은 $\mathbb{A}$ 위에서 일차독립이다.

거꾸로 $\alpha_j = \alpha_k$인 $j \ne k$가 있으면 $\exp(\alpha_j) = \exp(\alpha_k)$이므로, 체 위의 생성과 일차독립의 (3)의 (ii)에 의해 열은 일차종속이다.

**2의 증명.** $\iota(\mathbb{Q}) \subseteq \mathbb{A}$이고 두 벡터공간의 합과 스칼라배는 모두 $\mathbb{C}$의 합과 곱이다. $\alpha_1, \dots, \alpha_n$이 서로 다르면, $\iota(\mathbb{Q})$의 원소를 계수로 하는 관계는 $\mathbb{A}$의 원소를 계수로 하는 관계이기도 하므로 (1)에 의해 계수가 모두 $0$이다. 거꾸로 방향은 (1)과 같은 (3)의 (ii)에서 나온다.

**3의 증명.** $\beta = \sum_{k=1}^{n} a_k \exp(\alpha_k)$가 대수적 수라고 가정하자. 린데만–바이어슈트라스 정리의 (1)에 의해 $\beta \ne 0$이다. $\exp(0) = 1$이므로([[complex-exponential-function|복소 지수함수]]의 (3))
$$
\sum_{k=1}^{n} a_k \exp(\alpha_k) + (-\beta)\exp(0) = 0
$$
이다. $\alpha_1, \dots, \alpha_n, 0$은 서로 다른 $n + 1$개의 대수적 수이고 $a_1, \dots, a_n, -\beta$는 $0$이 아닌 대수적 수이므로, 이것은 린데만–바이어슈트라스 정리의 (1)과 어긋난다.
:::

## 예시와 반례

:::example[두 항의 합]
$\sqrt{3}\exp(i) - \exp(1 + i)$는 초월수입니다. 지수 $i$와 $1 + i$는 서로 다르고 $0$이 아닌 대수적 수이고, 계수 $\sqrt{3}$과 $-1$은 $0$이 아닌 대수적 수이기 때문입니다. 이 수는 $(\sqrt{3} - \iota(e))\exp(i)$로 묶을 수 있지만, 두 인수가 초월수라는 것만으로는 곱이 초월수라고 할 수 없습니다. (3)은 묶지 않은 꼴에 바로 쓰입니다.
:::

:::counterexample[지수 0 을 허락하면 (3)의 합이 대수적 수가 되는 예]
$n = 1$, $\alpha_1 = 0$, $a_1 = \sqrt{2}$이면 합은 $\sqrt{2}\exp(0) = \sqrt{2}$로 대수적 수입니다. $0$이 아닌 지수가 하나라도 함께 있으면 사정이 다릅니다. 예를 들어 $\sqrt{2}\exp(0) + \exp(\sqrt{2})$에서 앞의 항은 대수적 수이고, 뒤의 항은 (3)에 의해 초월수입니다. 대수적 수와 초월수의 합이므로 이 수도 초월수입니다.
:::

## 확인 질문

:::check[(1)에서 $n = 0$이면 무엇을 말하는가?]
빈 열은 일차독립이고, 빈 열의 항들은 서로 다릅니다(견줄 두 항이 없습니다). 그래서 양쪽이 모두 성립합니다. (3)에서는 $n = 0$을 뺐습니다. 빈 합 $0$은 대수적 수입니다.
:::

:::check[$\exp(\sqrt{2})$와 $\exp(2\sqrt{2})$는 $\mathbb{A}$ 위에서 일차독립인가? 두 번째 수는 첫 번째 수의 제곱인데 괜찮은가?]
일차독립입니다. $\sqrt{2} \ne 2\sqrt{2}$이므로 (1)이 적용됩니다. $t = \exp(\sqrt{2})$로 쓰면 두 번째 수는 $t^2$이고, $t^2 = t \cdot t$라는 관계의 계수 $t$는 $\mathbb{A}$의 원소가 아닙니다. $t$는 (3)에 의해 초월수입니다. 일차독립은 $\mathbb{A}$의 원소를 계수로 하는 일차의 관계만 막습니다.
:::
