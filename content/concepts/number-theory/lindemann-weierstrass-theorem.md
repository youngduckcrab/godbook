---
title: 린데만–바이어슈트라스 정리
title_en: Lindemann–Weierstrass Theorem
aliases: [린데만-바이어슈트라스 정리, 베이커 꼴의 린데만–바이어슈트라스 정리, Lindemann-Weierstrass theorem, Hermite–Lindemann–Weierstrass theorem]
kind: theorem
field: number-theory
msc: ["11J81", "11J85"]
level: undergrad
summary: 서로 다른 대수적 수를 지수로 하는 지수함수의 값들을 0 이 아닌 대수적 수를 계수로 하여 더하면 그 합은 0 이 아니다. 계수와 지수를 갈루아 군으로 함께 옮긴 합들을 곱해, 갈루아 군과 함께 움직이는 계수의 경우로 줄여 증명한다.
requires: [algebraic-number, field-of-algebraic-numbers, complex-field, complex-exponential-function, galois-field-for-algebraic-numbers, conjugate-product-of-exponential-sums, conjugation-invariant-exponential-sums, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, transcendence-of-e, transcendence-of-pi]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "3절 Lindemann-Weierstrass Theorem, Theorem 3.2 (p.14–16)"
    checked: original
    note: "출처는 서로 다른 대수적 수에서의 지수함수의 값이 대수적 수 전체의 체 위에서 일차독립이라고 진술한다. (2)는 이것을 유한집합의 꼴로 적은 것이고 (1)은 그 대우에 해당한다. 출처는 계수가 유리수인 Theorem 3.1 로 줄여 증명하고, 이 항목은 계수와 지수를 한꺼번에 갈루아 군으로 옮겨 증명한다."
  - ref: afp-transcendental-numbers
    loc: "lemma Hermite_Lindemann' (Hermite_Lindemann.thy:2109–2126), theorem Hermite_Lindemann (2132–2155)"
    checked: original
    note: "Hermite_Lindemann' 은 대수적 수의 유한집합 X 와 그 위의 대수적 수인 계수에 대하여 합이 0 이면 모든 계수가 0 이라는 것으로 (2)와 같은 꼴이다. Hermite_Lindemann 은 이것을 유한한 번호의 집합과 그 위에서 단사인 α 로 옮긴 꼴이다."
  - ref: mathlib4-transcendental-numbers
    loc: "theorem Complex.linearIndependent_exp (NumberTheory_Transcendental_Lindemann_Basic.lean:86–214), 파일의 설명 글 (23–30)"
    checked: original
    note: "서로 다른 대수적 수에서의 값이 대수적 수의 체 위에서 일차독립이라는 꼴이다. 설명 글은 이 꼴을 'Baker's formulation' 이라 부른다."
  - ref: klazar-transcendence-of-e
    loc: "2절 Specializing the proof of Beukers, Bézivin and Robba in [2] (p.4)"
    checked: original
    note: "출처는 린데만–바이어슈트라스 정리를 0 이 아닌 대수적 수 b_j 와 서로 다른 대수적 수 α_j 에서 Σb_je^{α_j} 가 0 이 아니라는 (1)의 꼴로 적고, 일반의 증명은 문헌을 가리킨다. 그 절에서 증명하는 것은 b_j 와 α_j 가 정수인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수는 [[algebraic-number|대수적 수와 초월수]], 대수적 수 전체의 체 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]], $\exp$는 [[complex-exponential-function|복소 지수함수]]의 것이다. 합의 기호 $\sum_{i=1}^{n}$은 환 $\mathbb{C}$에서의 [[finite-sums-in-a-ring|환의 유한 합]], $\sum_{x \in T}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

1. (서로 다른 지수) $n$이 자연수이고, $\alpha_1, \dots, \alpha_n$이 서로 다른 대수적 수이며, $a_1, \dots, a_n$이 $0$이 아닌 대수적 수이면
   $$
   \sum_{i=1}^{n} a_i \exp(\alpha_i) \ne 0
   $$
   이다.
2. (유한집합의 꼴) $T$가 $\mathbb{A}$의 유한 부분집합이고 $c : T \to \mathbb{A}$가 함수이며
   $$
   \sum_{x \in T} c(x) \exp(x) = 0
   $$
   이면, 모든 $x \in T$에서 $c(x) = 0$이다.
:::

:::english
Algebraic numbers are those of algebraic and transcendental numbers, $\mathbb{A}$ is the field of all algebraic numbers, and $\exp$ is the complex exponential function. The sum $\sum_{i=1}^{n}$ is the finite sum in the ring $\mathbb{C}$, and $\sum_{x \in T}$ is the sum over a finite set.

1. (Distinct exponents) If $n$ is a natural number, $\alpha_1, \dots, \alpha_n$ are distinct algebraic numbers, and $a_1, \dots, a_n$ are nonzero algebraic numbers, then
   $$
   \sum_{i=1}^{n} a_i \exp(\alpha_i) \ne 0 .
   $$
2. (Form for finite sets) If $T$ is a finite subset of $\mathbb{A}$, $c : T \to \mathbb{A}$ is a function, and
   $$
   \sum_{x \in T} c(x) \exp(x) = 0 ,
   $$
   then $c(x) = 0$ for every $x \in T$.
:::

## 직관

지수함수의 덧셈 법칙은 곱에 관한 관계를 줍니다. $\exp(1)\exp(\sqrt{2}) = \exp(1 + \sqrt{2})$가 그런 예입니다. 이 정리는 덧셈에 관한 말입니다. 지수가 서로 다른 대수적 수이고 계수가 $0$이 아닌 대수적 수이면, 항들을 더해서 $0$으로 지울 수 없습니다.

증명은 세 걸음입니다. 먼저 계수와 지수를 모두 담는 체 $E$를 잡습니다. 다음으로 주어진 합에, 계수와 지수를 갈루아 군의 원소로 함께 옮긴 합들을 모두 곱합니다. 처음 합이 $0$이면 곱도 $0$이고, 곱을 풀면 갈루아 군과 함께 움직이는 계수를 갖는 합이 됩니다. 끝으로 그런 합은 $0$이 아니라는 것을 씁니다. 큰 소수와 에르미트 합은 마지막 걸음 안에 있고, 여기서는 대수만 합니다.

가정은 저마다 쓰이는 곳이 있습니다. 지수가 서로 다르다는 것은 곱을 풀었을 때 모든 항이 지워지지는 않는다는 것에 쓰입니다. 계수와 지수가 대수적 수라는 것은 체 $E$를 잡는 데 쓰입니다.

## 증명

:::idea
(1)은 앞의 두 보조정리를 잇는 것이다. (2)는 $c(x) \ne 0$인 $x$만 남겨 (1)을 쓴다.
:::

:::hint
$\alpha_1, \dots, \alpha_n, a_1, \dots, a_n$ 모두를 원소로 갖는 체 $E$ 하나를 잡는다.
:::

:::hint
합이 $0$이라고 가정하면 갈루아 군과 함께 움직이는 계수를 갖는 합 가운데 $0$인 것이 생긴다.
:::

:::proof
**1의 증명.** $F = \iota(\mathbb{Q})$라 하자($\iota$는 [[complex-field|복소수체]]의 것). [[galois-field-for-algebraic-numbers|유한 개의 대수적 수를 품는 분해체]]의 (1)을 $2n$개의 대수적 수 $\alpha_1, \dots, \alpha_n, a_1, \dots, a_n$에 쓰면, 이것들을 모두 원소로 갖고 그 항목의 (2)–(5)의 꼴인 $\mathbb{C}$의 부분체 $E$가 있다. $G = \operatorname{Aut}(E/F)$로 두자.

$\sum_{i=1}^{n} a_i \exp(\alpha_i) = 0$이라고 가정하자. $n \ge 1$이고 $\alpha_i$는 서로 다르며 $a_i$는 $0$이 아니므로, [[conjugate-product-of-exponential-sums|지수함수의 값의 합의 켤레들의 곱]]의 (2)에 의해 $E$의 공집합이 아닌 유한 부분집합 $T$와, 값이 모두 $0$이 아니고 $G$와 함께 움직이는 $b : T \to E$가 있어 $\sum_{x \in T} b(x)\exp(x) = 0$이다. 이것은 [[conjugation-invariant-exponential-sums|갈루아 군과 함께 움직이는 계수의 지수합]]과 어긋난다.

**2의 증명.** $T_1 = \{x \in T : c(x) \ne 0\}$으로 두자. $T - T_1$에서는 $c(x)\exp(x) = 0$이므로 아벨군 값의 유한집합 위의 합의 (7)의 (iii)에 의해 $\sum_{x \in T_1} c(x)\exp(x) = 0$이다. $T_1 \ne \emptyset$이라고 가정하고 $n = |T_1|$로 두면 $n \ge 1$이다. 전단사 $h : \{1, \dots, n\} \to T_1$을 잡고 $\alpha_i = h(i)$, $a_i = c(h(i))$로 두면, $\alpha_i$는 서로 다른 대수적 수이고 $a_i$는 $0$이 아닌 대수적 수이며 $\sum_{i=1}^{n} a_i \exp(\alpha_i) = 0$이다. 이것은 (1)과 어긋난다. 따라서 $T_1 = \emptyset$이다.
:::

## 예시와 반례

:::example[대칭이 없는 계수와 지수]
$n = 2$, $\alpha_1 = i$, $\alpha_2 = \sqrt[3]{2}$, $a_1 = \sqrt{5}$, $a_2 = -1$로 둡니다. 네 수는 모두 대수적 수이고 $\alpha_1 \ne \alpha_2$이며 계수는 $0$이 아니므로 $\sqrt{5}\exp(i) \ne \exp(\sqrt[3]{2})$입니다. 이 경우는 $\exp(i)$의 허수부가 $0$이 아니라는 것으로도 알 수 있습니다. 하지만 $\alpha_1$을 $\sqrt{3}$으로 바꾸면 두 쪽이 모두 실수이고, 그때에도 정리는 $\sqrt{5}\exp(\sqrt{3}) \ne \exp(\sqrt[3]{2})$라고 말합니다. 계수를 $\sqrt{5}$ 대신 어떤 대수적 수로 바꾸어도 두 쪽은 같아지지 않습니다.
:::

:::counterexample[가정을 하나씩 빼면 합이 0 이 되는 예]
- 지수가 서로 다르지 않을 때: $\exp(1) - \exp(1) = 0$입니다.
- 지수가 대수적 수가 아닐 때: $\exp(i\pi) + \exp(0) = 0$입니다. $i\pi$는 초월수입니다([[transcendence-of-pi|π 는 초월수이다]]의 (1)).
- 계수가 대수적 수가 아닐 때: $1 \cdot \exp(1) - \iota(e) \cdot \exp(0) = 0$입니다. $e$는 초월수입니다([[transcendence-of-e|e 는 초월수이다]]의 (2)).
- 계수가 모두 $0$일 때: 합은 $0$입니다. (1)은 모든 계수가 $0$이 아닌 경우이고, 일부가 $0$인 합은 (2)로 다룹니다.
:::

## 확인 질문

:::check[(1)에서 $n = 1$이면, 그리고 (2)에서 $T = \emptyset$이면 무엇을 말하는가?]
$n = 1$이면 $a_1 \exp(\alpha_1) \ne 0$이고, 지수함수의 값이 $0$이 아니라는 것에서 바로 나옵니다. $T = \emptyset$이면 합은 $0$이고, 결론은 $T$의 모든 원소에 대한 말이므로 성립합니다. (1)에서 $n = 0$을 허락하면 빈 합이 $0$이라서 거짓이 됩니다.
:::

:::check[$\exp(\sqrt{2})\exp(\sqrt{3}) - \exp(\sqrt{2} + \sqrt{3}) = 0$은 왜 이 정리와 어긋나지 않는가?]
앞의 항이 대수적 수와 지수함수의 값의 곱이 아니기 때문입니다. $\exp(\sqrt{2})$를 계수로 보고 지수를 $\sqrt{3}$과 $\sqrt{2} + \sqrt{3}$으로 보면, 지수는 서로 다른 대수적 수이고 합은 $0$입니다. 그러니 정리에 의해 계수 $\exp(\sqrt{2})$는 대수적 수일 수 없습니다. 거꾸로 앞의 항을 $\exp(\sqrt{2} + \sqrt{3})$으로 보면 지수가 서로 같습니다.
:::
