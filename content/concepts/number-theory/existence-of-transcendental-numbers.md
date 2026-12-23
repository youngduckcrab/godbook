---
title: 초월수의 존재
title_en: Existence of Transcendental Numbers
aliases: [초월수는 비가산이다, 초월수의 조밀성, existence of transcendental numbers]
kind: corollary
field: number-theory
msc: ["11J81", "03E10"]
level: undergrad
summary: "실수 전체는 비가산이고 실수인 대수적 수 전체는 가산이므로 초월수인 실수가 있다. 그 전체는 비가산이고, 양 끝이 다른 모든 열린구간에 초월수가 있으며, 실수인 대수적 수 전체는 영집합이다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, finite-set, countably-infinite-set, operations-on-countable-sets, reals-and-power-set-of-naturals, rationals-are-dense, null-set-of-reals, complex-field, algebraic-number, field-of-algebraic-numbers, algebraic-numbers-are-countable]
proof: full
sources:
  - ref: mathlib4-transcendental-numbers
    loc: "Algebra_AlgebraicCard.lean:15–19 (파일의 설명 글)"
    checked: original
    note: "출처는 대수적 수의 개수로 초월수가 있다는 것을 보일 수 있다고 적고, 더 직접적인 증명으로 Liouville.transcendental 을 가리킨다. (1)이 앞의 길을 따른 것이다."
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields, Example 21.7 과 그 각주 (p.262)"
    checked: original
    note: "출처는 'Numbers in R that are algebraic over Q are in fact quite rare. Almost all real numbers are transcendental over Q.' 라고 적고, 각주(본문의 표시는 10, 쪽 아래의 번호는 11)에서 [0, 1] 에서 아무렇게나 고른 실수가 초월수일 확률이 1 이라고 말한다. (1)과 (3)은 이 말을 비가산과 영집합이라는 두 뜻으로 각각 진술한 것이다."
  - ref: hammack-book-of-proof
    loc: "14.2절 Countable and Uncountable Sets, 연습문제 4 (p.280)"
    checked: original
    note: "무리수 전체가 비가산임을 보이라는 문제이고, 가산집합 둘의 합집합이 가산이라는 것을 써서 귀류로 하라는 도움말이 있다. 예시 '유리수와 무리수에 쓴 같은 논법' 과 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, 비가산은 [[countably-infinite-set|가산 무한 집합]], 열린구간 $(a, b)$는 [[interval|구간]], 영집합은 [[null-set-of-reals|ℝ 의 영집합]]의 것이다.

1. (있고, 비가산이다) 초월수인 실수가 있다. 초월수인 실수 전체의 집합은 비가산이다. 따라서 초월수인 복소수도 있다.
2. (모든 열린구간에 있다) $a < b$인 실수 $a$, $b$에 대하여 $(a, b)$에 초월수가 있다.
3. (대수적 수는 영집합을 이룬다) 실수인 대수적 수 전체의 집합은 $\mathbb{R}$의 영집합이다.
:::

:::english
1. (Existence and uncountability) There is a transcendental real number. The set of all transcendental real numbers is uncountable. Hence there are transcendental complex numbers.
2. (In every open interval) For real numbers $a < b$, the interval $(a, b)$ contains a transcendental number.
3. (Algebraic numbers form a null set) The set of all real algebraic numbers is a null set in $\mathbb{R}$.
:::

## 직관

극장의 좌석은 모두 번호가 붙어 있어 한 줄로 셀 수 있는데, 관객은 아무리 번호를 붙여도 남는 사람이 있다고 해 봅시다. 앉은 사람이 누구인지 몰라도 서 있는 사람이 있다는 것은 압니다. 실수 전체가 관객이고 대수적 수가 좌석입니다.

이 논증은 어떤 수가 초월수인지를 하나씩 따지지 않습니다. 그래서 $e$나 $\pi$가 초월수인지에 대해서는 아무것도 말해 주지 않습니다. 대신 초월수가 드문 예외가 아니라는 것을 단번에 알려 줍니다. 드문 쪽은 오히려 대수적 수입니다.

(2)는 초월수 하나를 유리수만큼 옮겨도 초월수라는 데서 나옵니다. 유리수가 촘촘히 있으므로 원하는 구간 안으로 옮겨 놓을 수 있습니다.

## 증명

:::idea
실수 전체는 실수인 대수적 수 전체와 초월수인 실수 전체의 합집합입니다. 앞의 것이 가산이므로 뒤의 것까지 가산이면 실수 전체가 가산이 됩니다.
:::

:::hint
가산집합 둘의 합집합은 가산입니다. 초월수인 실수가 하나도 없다면 그 전체의 집합은 공집합이고, 공집합은 가산입니다.
:::

:::hint
(2)에서는 초월수 $t$를 하나 잡고 $a < t + r < b$인 유리수 $r$을 찾습니다. $t + r$이 대수적 수이면 $t$는 어떻게 되나요?
:::

:::proof
실수인 대수적 수 전체의 집합을 $S$, 초월수인 실수 전체의 집합을 $T$라 하자. $\mathbb{R} = S \cup T$이고 $S \cap T = \emptyset$이다.

**(1)** [[algebraic-numbers-are-countable|대수적 수의 가산성]]의 (3)에 의해 $S$는 가산이다. $T$가 가산이라 하면 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (5)에 의해 $\mathbb{R}$은 가산이다. 이것은 [[reals-and-power-set-of-naturals|실수 전체의 크기]]의 (4)에 어긋난다. 따라서 $T$는 가산이 아니다. 곧 $T$는 유한집합이 아니고 가산 무한도 아니므로 비가산이다. 공집합은 유한집합이므로 $T \ne \emptyset$이다. $t \in T$이면 정의에 의해 복소수 $\iota(t)$는 초월수이다.

**(2)** (1)에 의해 $t \in T$가 있다. $a - t < b - t$이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (2)의 (ii)) [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $a - t < r < b - t$인 유리수 $r$이 있고, $a < t + r < b$이다. $t + r$이 대수적 수이면, 유리수 $r$이 대수적 수이므로(대수적 수와 초월수의 (3)의 (i)) [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)에 의해 $t = (t + r) - r$도 대수적 수가 되어 $t \in T$에 어긋난다. 따라서 $t + r$은 $(a, b)$에 있는 초월수이다.

**(3)** $S$는 $\mathbb{R}$의 가산 부분집합이므로 ℝ 의 영집합의 (3)에 의해 영집합이다.
:::

## 예시와 반례

:::example[유리수와 무리수에 쓴 같은 논법]
유리수 전체가 가산이므로 같은 논법으로 무리수 전체도 비가산입니다. 그런데 무리수 가운데에는 $\sqrt{2}$처럼 대수적 수인 것이 있습니다. (1)은 그런 것을 모두 덜어 내도 여전히 비가산만큼 남는다고 말합니다. 덜어 낸 것이 가산 개뿐이기 때문입니다.
:::

:::counterexample[초월수인 실수 전체는 덧셈에 닫혀 있지 않다]
비가산인 집합 $T$가 좋은 대수적 구조를 갖는 것은 아닙니다. $t$가 초월수이면 $-t$도 초월수입니다. $-t$가 대수적 수이면 $t = 0 - (-t)$도 그럴 것이기 때문입니다. 그런데 $t + (-t) = 0$은 대수적 수입니다. $\mathbb{A}$는 체이지만 그 여집합은 덧셈에조차 닫혀 있지 않습니다.
:::

## 확인 질문

:::check[(2)를 (3)에서 바로 얻을 수 있는가?]
있습니다. $a < c < d < b$인 실수 $c$, $d$를 잡습니다. $(a, b)$에 초월수가 없다면 $[c, d]$의 모든 수가 대수적 수이므로 $[c, d) \subseteq S$입니다. ℝ 의 영집합의 (7)에 의해 $[c, d)$를 포함하는 집합은 영집합이 아니므로 (3)에 어긋납니다.
:::

:::check[두 초월수 사이에는 언제나 대수적 수가 있는가?]
있습니다. $s < t$인 실수 $s$, $t$ 사이에는 유리수의 조밀성의 (2)에 의해 유리수가 있고, 유리수는 대수적 수입니다. $s$, $t$가 초월수라는 것은 쓰이지 않습니다. (2)까지 합치면 양 끝이 다른 열린구간에는 언제나 대수적 수와 초월수가 함께 들어 있습니다.
:::
