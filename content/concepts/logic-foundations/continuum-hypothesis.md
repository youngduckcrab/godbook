---
title: 연속체 가설
title_en: "The Continuum Hypothesis"
aliases: [CH, 연속체 가설의 두 꼴, continuum hypothesis]
kind: definition
field: logic-foundations
msc: ["03E50"]
level: undergrad
proof: full
summary: "실수의 비가산 부분집합이 모두 실수 전체와 크기가 같다는 문장 (CH) 와, 가산 서수 전체 H(ℕ) 이 실수 전체와 크기가 같다는 문장 (CHω) 에 이름을 붙이고 둘을 견준다. 뒤의 것은 앞의 것에 ℝ 을 정렬할 수 있다는 것을 더한 것과 같다."
requires: [comparing-cardinalities, equal-cardinality, countably-infinite-set, hartogs-theorem, well-ordered-set, chain-and-initial-segment, countable-ordinals, countable-ordinals-and-the-reals, next-cardinal-after-a-well-orderable-set, injections-and-surjections-compared, properties-of-cardinality-comparison, comparability-of-well-orderable-sets, operations-on-countable-sets, reals-and-power-set-of-naturals]
sources:
  - ref: open-logic-project-text
    loc: "연속체 가설의 정의와 그 앞뒤의 설명, content/set-theory/card-arithmetic/ch.tex:105–123"
    checked: original
    note: "출처는 연속체 가설을 ℵ₁ = ℶ₁ 로 정하고, 자연수의 크기와 연속체의 크기 사이에 기수가 없다는 말로 풀이한다. 출처의 그 장은 선택 공리를 받아들이므로 두 말이 같다. 여기서는 선택 공리를 받아들이지 않으므로 (CH) 와 (CHω) 로 나누어 적었다. 역사와 맥락의 독립성 서술도 이 자리에 있다."
  - ref: brendle-et-al-no-well-ordering-of-reals
    loc: "1절, p.1"
    checked: original
    note: "출처는 'CH, in the strong form according to which R may be well-ordered in order type ω1' 이라고 적어 실수를 정렬하는 꼴을 강한 꼴로 구별한다. (CHω) 가 이 꼴이고, (4)가 그 말을 이 사이트의 기호로 옮긴 것이다."
  - ref: tornquist-weiss-ch-equivalents
    loc: "1절, p.1"
    checked: original
    note: "출처는 CH 에서 나오는 방향의 증명이 실수를 순서형 ω₁ 로 정렬하고 앞부분이 모두 가산이라는 것을 쓴다고 설명한다. (4)의 정렬이 이것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이고, 가산과 비가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다(유한집합도 가산이다). $H(\mathbb{N})$은 [[hartogs-theorem|하르톡스 정리]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], $\mathbb{R}_{\sqsubset x}$는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이다.

**두 문장의 이름.** 다음 두 문장에 이름을 붙인다.

- (CH) $A \subseteq \mathbb{R}$이고 $A$가 비가산이면 $|A| = |\mathbb{R}|$이다.
- (CHω) $|H(\mathbb{N})| = |\mathbb{R}|$이다.

(CH)를 **연속체 가설**(continuum hypothesis)이라 하고, (CHω)를 연속체 가설의 **서수 꼴**이라 부른다. 이 이름은 문장을 가리킬 뿐이다. 이 사이트는 두 문장도, 그 부정도 받아들이지 않으며, "(CH)이면", "(CHω)이면" 꼴의 가정으로만 쓴다.

다음이 성립한다.

1. (서수 꼴의 두 부분) (CHω)가 성립하는 것은 정확히 (CH)가 성립하고 $|H(\mathbb{N})| \le |\mathbb{R}|$일 때이다.
2. (정렬이 있으면 같다) $\mathbb{R}$을 정렬할 수 있으면 (CH)가 성립하는 것은 정확히 (CHω)가 성립할 때이다.
3. (서수 꼴은 정렬을 준다) (CHω)가 성립하면 $\mathbb{R}$을 정렬할 수 있다. 따라서 (CHω)가 성립하는 것은 정확히 (CH)가 성립하고 $\mathbb{R}$을 정렬할 수 있을 때이다.
4. (앞부분이 가산인 정렬) (CHω)가 성립하는 것은 정확히 $\mathbb{R}$ 위의 정렬 순서 $\sqsubseteq$로서 모든 $x \in \mathbb{R}$에서 $\mathbb{R}_{\sqsubset x} = \{t \in \mathbb{R} : t \sqsubset x\}$가 가산인 것이 있을 때이다.
:::

:::english
The notation for sizes, countable and uncountable sets (finite sets are countable), $H(\mathbb{N})$, well-orderability and $\mathbb{R}_{\sqsubset x}$ are as in the earlier entries.

**Names of two sentences.** We give names to the following two sentences.

- (CH) If $A \subseteq \mathbb{R}$ and $A$ is uncountable, then $|A| = |\mathbb{R}|$.
- (CHω) $|H(\mathbb{N})| = |\mathbb{R}|$.

(CH) is called the **continuum hypothesis**, and (CHω) the **ordinal form** of the continuum hypothesis. These names merely refer to the sentences. This site accepts neither the two sentences nor their negations, and uses them only as assumptions of the form "if (CH)" and "if (CHω)".

The following hold.

1. (The two parts of the ordinal form) (CHω) holds if and only if (CH) holds and $|H(\mathbb{N})| \le |\mathbb{R}|$.
2. (They agree if there is a well-order) If $\mathbb{R}$ is well-orderable, then (CH) holds if and only if (CHω) holds.
3. (The ordinal form gives a well-order) If (CHω) holds, then $\mathbb{R}$ is well-orderable. Hence (CHω) holds if and only if (CH) holds and $\mathbb{R}$ is well-orderable.
4. (Well-orders with countable initial parts) (CHω) holds if and only if there is a well-order $\sqsubseteq$ on $\mathbb{R}$ such that $\mathbb{R}_{\sqsubset x} = \{t \in \mathbb{R} : t \sqsubset x\}$ is countable for every $x \in \mathbb{R}$.
:::

## 직관

자연수 전체는 실수 전체보다 작습니다. 그 사이에 드는 크기가 있을까요? 실수의 부분집합을 떠올려 보면 유한집합, $\mathbb{Q}$처럼 가산인 집합, 구간처럼 실수 전체와 크기가 같은 집합이 먼저 나옵니다. (CH)는 이 셋 밖의 크기가 없다는 문장입니다.

(CHω)는 다른 쪽에서 묻습니다. 가산 서수 전체 $H(\mathbb{N})$은 자연수 바로 다음 크기를 갖도록 만든 집합입니다. 그것이 실수 전체와 크기가 같으냐는 것입니다. 이 문장은 실수를 $H(\mathbb{N})$처럼 한 줄로 세울 수 있다는 것까지 함께 말합니다. 실수를 정렬할 수 있다고 먼저 가정하면 이 차이가 사라집니다. 선택 공리를 받아들이는 책에서는 두 문장을 구별할 까닭이 없습니다.

(4)의 정렬은 상상하기 어렵습니다. 어느 실수에서 멈추어 뒤를 돌아보아도 지나온 실수는 가산 개뿐인데, 끝까지 가면 모든 실수를 지납니다. 실수의 보통 순서 $<$는 이런 순서가 아닙니다.

## 증명

:::idea
$H(\mathbb{N})$에는 "가산이거나 전체와 크기가 같다"가 이미 증명되어 있습니다. 실수 전체가 $H(\mathbb{N})$과 크기가 같으면 이 성질이 실수의 부분집합으로 옮겨 옵니다. 거꾸로 $H(\mathbb{N})$이 실수 안에 단사로 들어가면 그 상이 비가산 부분집합이므로 (CH)를 쓸 수 있습니다.
:::

:::hint
(1)에서 (CH)를 쓸 비가산 집합 $A \subseteq \mathbb{R}$은 무엇으로 잡으면 될까요?
:::

:::proof
$|A| \le |\mathbb{N}|$인 것은 정확히 $A$가 가산일 때이다([[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (5)). 이 사실과 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (3), (7)을 밝히지 않고 쓴다.

**1의 증명.** (CHω)를 가정하자. $|H(\mathbb{N})| \le |\mathbb{R}|$이다. $A$를 $\mathbb{R}$의 비가산 부분집합이라 하면 $|A| \le |\mathbb{R}| = |H(\mathbb{N})|$이므로, [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 (2)를 $W = \mathbb{N}$, $B = A$에 써서 $|A| \le |\mathbb{N}|$이거나 $|A| = |H(\mathbb{N})|$이다. $A$가 비가산이므로 앞의 것은 성립하지 않고, $|A| = |H(\mathbb{N})| = |\mathbb{R}|$이다. 곧 (CH)이다.

거꾸로 (CH)가 성립하고 $g : H(\mathbb{N}) \to \mathbb{R}$이 단사라 하자. $A = g(H(\mathbb{N}))$이라 하면 $|A| = |H(\mathbb{N})|$이다. [[countable-ordinals|가산 서수 전체의 집합]]의 (1)에 의해 $H(\mathbb{N})$이 비가산이므로 $A$도 비가산이고, (CH)에 의해 $|A| = |\mathbb{R}|$이다. 따라서 $|H(\mathbb{N})| = |\mathbb{R}|$이다.

**2의 증명.** $\mathbb{R}$을 정렬할 수 있으면 [[countable-ordinals-and-the-reals|가산 서수와 실수]]의 (4)에 의해 $|H(\mathbb{N})| \le |\mathbb{R}|$이다. 따라서 (1)에 의해 두 문장은 서로 같다.

**3의 증명.** (CHω)가 성립하면 $H(\mathbb{N})$이 정렬집합이므로 [[well-ordered-set|정렬집합]]의 (5)의 (iv)에 의해 $\mathbb{R}$을 정렬할 수 있고, (1)에 의해 (CH)가 성립한다. 거꾸로 (CH)가 성립하고 $\mathbb{R}$을 정렬할 수 있으면 (2)에 의해 (CHω)가 성립한다.

**4의 증명.** (CHω)를 가정하고 $f : \mathbb{R} \to H(\mathbb{N})$을 전단사라 하자. [[well-ordered-set|정렬집합]]의 (5)의 (ii)에 의해 "$f(x) \preceq f(y)$"를 $x \sqsubseteq y$로 정하면 $\sqsubseteq$는 $\mathbb{R}$ 위의 정렬 순서이고, $t \sqsubset x$인 것은 정확히 $f(t) \prec f(x)$일 때이다. 따라서 $f$는 $\mathbb{R}_{\sqsubset x}$를 $H(\mathbb{N})_{\prec f(x)}$로 단사로 보낸다. [[countable-ordinals|가산 서수 전체의 집합]]의 (2)에 의해 $H(\mathbb{N})_{\prec f(x)}$는 가산이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (ii)에 의해 $\mathbb{R}_{\sqsubset x}$는 가산이다.

거꾸로 $\sqsubseteq$가 그런 정렬 순서라 하자. [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (4)에 의해 $\mathbb{R}$은 비가산이므로, [[countable-ordinals|가산 서수 전체의 집합]]의 (3)에 의해 $(\mathbb{R}, \sqsubseteq)$는 $H(\mathbb{N})$과 순서동형이다. [[comparability-of-well-orderable-sets|정렬할 수 있는 두 집합의 크기 비교]]의 (1)의 (i)에 의해 $|\mathbb{R}| = |H(\mathbb{N})|$이다.
:::

## 예시와 반례

:::example[구간을 포함하는 집합]
$A \subseteq \mathbb{R}$이 어떤 열린구간 $(a, b)$를 포함하면 (CH)를 가정하지 않아도 $|A| = |\mathbb{R}|$입니다. $t$에 $a + (b - a)t$를 대응시키는 함수가 $(0, 1)$에서 $(a, b)$로의 전단사이고, [[cantor-bernstein-examples|칸토어–베른슈타인 정리의 예]]의 (1)에 의해 $|(0, 1)| = |\mathbb{R}|$이므로 $|\mathbb{R}| \le |A| \le |\mathbb{R}|$입니다. 그러니 (CH)가 말하는 것은 구간을 하나도 포함하지 않는 비가산 집합에 관한 것입니다.
:::

:::example[두 문장을 부정하면]
(CH)의 부정은 "비가산이면서 실수 전체와 크기가 다른 $A \subseteq \mathbb{R}$이 있다"입니다. (CHω)의 부정은 (3)에 의해 "그런 $A$가 있거나 $\mathbb{R}$을 정렬할 수 없다"입니다. $\mathbb{R}$을 정렬할 수 있다고 가정하면 뒤의 조건이 빠져 두 부정이 같아집니다.
:::

:::counterexample[보통의 순서로는]
(4)의 정렬 순서로 실수의 보통 순서 $\le$를 쓸 수는 없습니다. $\le$는 정렬 순서가 아니고, 실수 $x$보다 작은 실수 전체도 구간 $(x - 1, x)$를 포함하므로 비가산입니다. 두 조건이 모두 어긋납니다.
:::

## 역사와 맥락

*The Open Logic Text*는 연속체 가설이라는 이름이 실수 직선을 "연속체"라고도 부르는 데서 왔다고 설명합니다. 같은 자리에는 두 결과가 적혀 있습니다. 괴델은 ZFC가 무모순이면 ZFC에 일반 연속체 가설을 더한 것도 무모순임을, 코언은 ZFC가 무모순이면 ZFC에 연속체 가설의 부정을 더한 것도 무모순임을 증명했습니다. 그 책은 여기서 연속체 가설이 ZFC와 독립이라고 적습니다. ZFC는 선택 공리를 넣은 보통의 집합론 공리계입니다. 이 문단은 문헌의 서술을 옮긴 것이고, 이 사이트에서 증명한 것이 아닙니다.

## 확인 질문

:::check[(CH)는 유한집합이나 가산 무한 집합인 $A \subseteq \mathbb{R}$에 대하여 무엇을 말하는가?]
아무것도 말하지 않습니다. (CH)의 가정은 $A$가 비가산이라는 것입니다. 이 사이트에서 가산은 유한이거나 가산 무한이라는 뜻이므로, (CH) 아래에서 $\mathbb{R}$의 부분집합은 유한집합, 가산 무한 집합, $\mathbb{R}$과 크기가 같은 집합 가운데 하나입니다.
:::

:::check[(1)의 "(CHω)이면 (CH)"의 증명은 $\mathbb{R}$의 정렬을 따로 가정하는가?]
가정하지 않습니다. 쓰는 것은 $H(\mathbb{N})$으로 단사로 들어가는 집합이 가산이거나 $H(\mathbb{N})$과 크기가 같다는 정리입니다. $\mathbb{R}$을 정렬할 수 있다는 것은 (3)에서 보듯 (CHω)의 결과로 따라옵니다.
:::
