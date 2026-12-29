---
title: 가산인 뇌터 환은 극대 조건을 갖는다
title_en: Countable Noetherian Rings Have the Maximal Condition
aliases: [가산 뇌터 환의 극대 조건, countable Noetherian ring]
kind: theorem
field: ring-theory
msc: ["13E05", "03E10"]
level: undergrad
summary: "원소가 가산인 뇌터 환은 극대 조건을 갖는다. 따라서 가산인 환에서는 모든 아이디얼이 유한생성이라는 것과 극대 조건이 같다. 생성원의 유한 열에 번호를 붙이고, 더 큰 아이디얼 가운데 번호가 가장 작은 것을 차례로 잡아 증명한다."
requires: [set, function, injective-surjective-bijective, well-ordering-principle, proof-by-contradiction, recursion-theorem, countably-infinite-set, operations-on-countable-sets, string-of-symbols, strings-over-countable-alphabet-are-countable, ring, ideal, ideal-generated-by-finitely-many-elements, noetherian-ring, ascending-chains-in-noetherian-rings, non-noetherian-ring-example, maximal-condition-on-submodules]
proof: full
sources:
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Noetherian/Defs.lean:149–153 (set_has_maximal_iff_noetherian)"
    checked: original
    note: "출처의 정리는 가산이라는 가정 없이 모든 부분가군이 유한생성인 것과 극대 조건이 동치라고 한다. 이 항목은 환이 가산인 경우만, 아이디얼에 대해 증명한다. 출처의 증명은 정초성에 관한 일반 정리를 쓰고, 이 항목의 증명은 생성원의 유한 열에 붙인 번호를 쓴다."
  - ref: stacks-project-algebra
    loc: "Noetherian rings 절(태그 00FM), algebra.tex:5991–5992"
    checked: original
    note: "출처는 모든 아이디얼이 유한생성이라는 것과 아이디얼의 ascending chain condition 이 'clearly equivalent' 라고 적는다. 이 항목은 유한생성에서 주어진 오름차순 열이 멈춘다는 것까지는 앞 항목을 인용하고, 가산인 환에서 극대 원소가 없는 집합으로부터 멈추지 않는 열 하나를 만드는 방법을 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고, 집합으로서 [[countably-infinite-set|가산]](유한이거나 가산 무한)이라 하자. **뇌터 환**은 모든 아이디얼이 유한생성인 환이라는 [[noetherian-ring|뇌터 환]]의 뜻이고, **극대 조건**은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 뜻이다.

1. $R$이 뇌터 환이면 $R$은 극대 조건을 갖는다.
2. 따라서 가산인 $R$에 대하여, $R$이 뇌터 환인 것은 정확히 $R$이 극대 조건을 가질 때이다.
:::

:::english
Let $R$ be a commutative ring with identity which, as a set, is countable (finite or countably infinite). **Noetherian ring** means a ring all of whose ideals are finitely generated, as in the entry on Noetherian rings, and the **maximal condition** is that of the entry on modules and rings with the maximal condition.

1. If $R$ is a Noetherian ring, then $R$ has the maximal condition.
2. Hence, for countable $R$, the ring $R$ is Noetherian if and only if it has the maximal condition.
:::

## 직관

극대 원소가 없는 아이디얼의 모음이 있다면, 그 안의 아이디얼마다 그것을 포함하는 다른 아이디얼이 모음에 또 있습니다. 하나에서 출발해 더 큰 것으로 옮겨 가기를 되풀이하면 멈추지 않는 오름차순 열이 생기고, 이것은 뇌터 환에 관한 정리에 어긋납니다. 그런데 "더 큰 것으로 옮겨 간다"고 할 때 더 큰 것이 여럿이면 어느 것으로 옮길지 규칙이 있어야 [[recursion-theorem|재귀 정리]]로 열을 만들 수 있습니다.

$R$이 가산이면 규칙을 줄 수 있습니다. 도서관의 책마다 청구 번호가 있으면 "조건에 맞는 책 가운데 번호가 가장 작은 것"이라고 말해 책 한 권을 정할 수 있는 것과 같습니다. 책이 아이디얼, 청구 번호가 생성원의 유한 열에 붙인 자연수입니다. $R$이 가산이면 $R$의 원소로 이루어진 유한 열 전체에 서로 다른 자연수를 붙일 수 있고, 뇌터 환에서는 아이디얼마다 그것을 생성하는 유한 열이 있으므로 번호가 생깁니다. 한 아이디얼을 생성하는 열은 여럿이라 번호도 여럿이지만 그 가운데 가장 작은 것을 쓰면 됩니다.

뒤의 정리들은 처음부터 극대 조건을 가정하므로 이 정리를 쓰지 않습니다. 이 정리는 두 조건의 관계에 대해 이 강의가 증명하는 만큼을 적은 것이고, 가산이 아닌 환에 대해서는 아무 말도 하지 않습니다.

## 증명

:::idea
아이디얼마다 그것을 생성하는 유한 열의 번호 가운데 가장 작은 것을 붙인다. 극대 원소가 없는 집합에서는 "지금 것보다 큰 것 가운데 번호가 가장 작은 것"이 늘 정해지므로, 재귀 정리로 멈추지 않는 오름차순 열을 만든다.
:::

:::hint
같은 번호를 갖는 두 아이디얼은 같은 열로 생성된다.
:::

:::hint
재귀 정리에 쓸 함수는 $\mathcal{S}$의 원소 $I$에 $\mathcal{S}$의 원소 하나를 대응시켜야 한다. $I$를 포함하고 $I$와 다른 $\mathcal{S}$의 원소가 있다는 것이 어디서 나오는지 보라.
:::

:::proof
**1.** $R$이 뇌터 환이라 하자. $R^*$를 $R$의 원소로 이루어진 [[string-of-symbols|기호열]] 전체의 집합이라 하자. $R$이 가산이므로 [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열 전체는 가산]]의 (2)에 의해 $R^*$는 가산이고, 같은 (2)를 가산집합 $R^*$에 쓰면 단사 $\gamma : R^* \to \mathbb{N}$이 있다. 이것을 하나 정한다.

*아이디얼의 번호.* $R$의 아이디얼 $I$에 대하여, $I = a_1R + \cdots + a_rR$인 기호열 $\langle a_1, \dots, a_r \rangle$의 $\gamma$에서의 값 전체의 집합을 생각하자. $R$이 뇌터 환이므로 이 집합은 $\mathbb{N}$의 공집합이 아닌 부분집합이고, [[well-ordering-principle|정렬 원리]]에 의해 최소 원소를 갖는다. 이 최소 원소를 $c(I)$라 하자. $c(I) = c(I')$이면 이 수는 어떤 기호열의 $\gamma$에서의 값이고, $\gamma$가 단사이므로 그 기호열은 하나뿐이다. $I$와 $I'$은 모두 그 기호열의 항으로 생성한 아이디얼이므로 $I = I'$이다. 곧 $c$는 아이디얼마다 서로 다른 자연수를 붙인다.

*극대 원소.* $\mathcal{S}$가 $R$의 아이디얼로 이루어진 공집합이 아닌 집합이고 극대 원소를 갖지 않는다고 하자. $I \in \mathcal{S}$이면 $I$는 극대 원소가 아니므로 $\{L \in \mathcal{S} : I \subseteq L,\ L \ne I\}$는 공집합이 아니다. $c$가 단사이므로 이 집합에는 $c$의 값이 가장 작은 원소가 정확히 하나 있고, 그것을 $h(I)$라 하자. 이렇게 함수 $h : \mathcal{S} \to \mathcal{S}$가 정해진다. $\mathcal{S}$에서 $c$의 값이 가장 작은 하나뿐인 원소를 $I_1$이라 하면, [[recursion-theorem|재귀 정리]]에 의해 모든 자연수 $n$에서 $I_{n+1} = h(I_n)$인 함수 $\mathbb{N} \to \mathcal{S}$가 있다. 모든 자연수 $n$에서 $I_n \subseteq I_{n+1}$이고 $I_n \ne I_{n+1}$이므로, [[ascending-chains-in-noetherian-rings|뇌터 환의 아이디얼의 오름차순 열]]의 (4)에 의해 $R$은 뇌터 환이 아니다. 이것은 가정에 어긋난다. 따라서 $\mathcal{S}$는 극대 원소를 갖는다.

**2.** (1)과 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (1)이다.
:::

## 예시와 반례

:::example[정수의 환에서 한 아이디얼의 여러 번호]
$R = \mathbb{Z}$의 아이디얼 $6\mathbb{Z}$는 기호열 $\langle 6 \rangle$, $\langle -6 \rangle$, $\langle 6, 0 \rangle$, $\langle 12, 18 \rangle$ 등으로 생성됩니다. 마지막 것은 $18 - 12 = 6$이고 $12$와 $18$이 $6$의 배수이기 때문입니다. 단사 $\gamma$는 이 기호열들에 서로 다른 자연수를 붙이고, $c(6\mathbb{Z})$는 그 가운데 가장 작은 것입니다. 어느 기호열이 가장 작은 번호를 갖는지는 $\gamma$를 어떻게 정했느냐에 달려 있지만, 증명에는 가장 작은 것이 하나로 정해진다는 것만 쓰입니다.
:::

:::counterexample[뇌터 환이 아닌 가산환]
[[non-noetherian-ring-example|뇌터 환이 아닌 환]]의 $R = \{f \in \mathbb{Q}[X] : \operatorname{coef}_0(f) \in \mathbb{Z}\}$는 가산입니다. 정수 $a$와 자연수 $b$로 $a/b$를 적는 것으로 $\mathbb{Z} \times \mathbb{N}$에서 $\mathbb{Q}$로 가는 전사가 있으므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)와 (3)에 의해 $\mathbb{Q}$는 가산입니다. 다항식은 계수를 차례로 적은 기호열로 정해지므로 $\mathbb{Q}^*$에서 $\mathbb{Q}[X]$로 가는 전사가 있고, $\mathbb{Q}[X]$와 그 부분집합 $R$도 가산입니다. 그러나 $R$은 뇌터 환이 아니고, (2)에 의해 극대 조건도 갖지 않습니다. 가산이라는 것만으로는 극대 조건이 나오지 않습니다.
:::

## 확인 질문

:::check[가산이라는 가정은 증명의 어디에 쓰였는가?]
단사 $\gamma : R^* \to \mathbb{N}$을 얻는 데에만 쓰였습니다. 이 단사가 아이디얼마다 번호를 주고, 번호가 있어서 "더 큰 것 가운데 하나"를 규칙으로 정할 수 있습니다.
:::

:::check[실수체 위의 다항식환은 가산이 아닌데 극대 조건을 갖는가?]
갖습니다. $\mathbb{R}[X]$는 유클리드 정역이므로 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (3)의 (ii)에 의해 극대 조건을 갖습니다. 가산이 아닌 환에는 이 정리를 쓸 수 없을 뿐이고, 다른 까닭으로 극대 조건을 갖는 일은 얼마든지 있습니다.
:::
