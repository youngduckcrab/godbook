---
title: 체의 망각 함자는 왼쪽 수반 함자를 갖지 않는다
title_en: The Forgetful Functor on Fields Has No Left Adjoint
aliases: [체의 범주에는 시작 대상이 없다, 표수가 다른 체 사이의 사상, forgetful functor Field → Set, no free field, field has no initial object]
kind: theorem
field: category-theory
msc: ["18A40", "12E99"]
level: undergrad
summary: 체의 범주 Field_𝔘 의 사상은 곱셈의 항등원을 지키는 환 준동형이므로 모두 단사이고, 사상이 있는 두 체는 표수가 같다. 그래서 Field_𝔘 에 표수가 다른 두 체(예를 들어 ℤ₂ 와 ℤ₃)가 있으면 Field_𝔘 에는 시작 대상이 없고, 망각 함자 Field_𝔘 → Set_𝔘 는 왼쪽 수반 함자를 갖지 않는다. 왼쪽 수반 함자는 공집합을 시작 대상으로 보내야 하기 때문이다. 𝔘 = ∅ 이거나 𝔘 = ℤ₂ 이면 이 가정은 채워지지 않지만 왼쪽 수반 함자는 역시 없다.
requires: [set, subset, function, ring, ring-homomorphism, field, ring-examples, characteristic-of-a-ring, extension-field, finite-integral-domain-is-a-field, group-homomorphism, number-of-functions, number-of-elements-is-unique, category, categories-of-structures, functor, examples-of-functors, initial-and-terminal-objects, adjunction, adjoints-preserve-limits]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 0장 Introduction, Example 0.2, p.2 (bct.txt:189–191). 2.1절 Definition and examples, Example 2.1.3(e), p.46 (bct.txt:2189–2193). 4장 Representables 의 도입, p.83 (bct.txt:3817–3823). 6.3절 Interactions between adjoint functors and limits, Example 6.3.5, p.159 (bct.txt:7304–7311)
    checked: original
    note: "출처 Example 2.1.3(e)는 Field 를 체와 환 준동형의 범주로 두고 'The forgetful functor Field → Set does not have a left adjoint' 라 적은 뒤 증명을 Example 6.3.5 로 미룬다. Example 6.3.5 는 U 에 왼쪽 수반 F 가 있으면 F 가 시작 대상을 지켜 F(∅) 가 Field 의 시작 대상이 되는데 'Field has no initial object, since there are no maps between fields of different characteristic' 라고 증명한다. 이 항목의 (2)가 그 논법이다. 4장 도입은 'Any ring homomorphism between fields is injective' 와 표수가 다른 두 체 사이에는 준동형이 없다는 것을 적고 Field 를 표수별 부분범주 Field0, Field2, Field3, … 의 합으로 본다. 이 항목의 (1)이 그 두 사실이고, 출처의 환 준동형은 0장 Example 0.2 의 약속대로 1 을 1 로 보낸다. 출처의 Field 는 𝔘 를 정하지 않은 범주이므로 표수가 다른 두 체가 늘 있다. 이 사이트의 Field_𝔘 에서는 𝔘 에 따라 그런 체가 없을 수 있어서 (2)를 Field_𝔘 에 표수가 다른 두 체가 있다는 가정을 둔 꼴로 진술했다. (3)의 ℤ₂, ℤ₃ 과 (4)의 𝔘 = ∅ 은 이 사이트가 든 경우이다."
status: reviewed
added: 2026-12-20
updated: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
---

:::statement
환, 단위원, 환 준동형, 체, $\mathbb{Z}_n$은 [[ring|환]], [[ring-homomorphism|환 준동형]], [[field|체]], [[ring-examples|환의 예]]의 것이고, 표수 $\operatorname{char}$는 [[characteristic-of-a-ring|환의 표수]]의 것이다. 범주와 사상 집합은 [[category|범주]], 세쌍 $(S, T, f)$와 $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Field}_{\mathfrak{U}}$는 [[categories-of-structures|집합·군·위상공간의 범주]], 함자는 [[functor|함자]], 망각 함자는 [[examples-of-functors|함자의 예]]의 (2), 시작 대상은 [[initial-and-terminal-objects|시작 대상과 끝 대상]], 왼쪽 수반 함자는 [[adjunction|수반 함자]]의 것이다.

$\mathfrak{U}$가 집합이고 $U : \mathbf{Field}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$가 망각 함자라 하자. 다음이 성립한다.

1. (체 사이의 사상) $(K, L, \varphi)$가 $\mathbf{Field}_{\mathfrak{U}}$의 사상이면 $\varphi$는 단사이고 $\operatorname{char} K = \operatorname{char} L$이다. 따라서 $\operatorname{char} K \ne \operatorname{char} L$이면 $\mathbf{Field}_{\mathfrak{U}}(K, L) = \emptyset$이다.
2. (표수가 다른 두 체) $\mathbf{Field}_{\mathfrak{U}}$에 $\operatorname{char} K \ne \operatorname{char} L$인 두 대상 $K$, $L$이 있으면, $\mathbf{Field}_{\mathfrak{U}}$에는 시작 대상이 없고 $U$는 왼쪽 수반 함자를 갖지 않는다.
3. (예) $\mathbb{Z}_2 \cup \mathbb{Z}_3 \subseteq \mathfrak{U}$이면 $\mathbb{Z}_2$와 $\mathbb{Z}_3$은 $\mathbf{Field}_{\mathfrak{U}}$의 대상이고 표수가 각각 $2$와 $3$이다. 따라서 이때 $U$는 왼쪽 수반 함자를 갖지 않는다.
4. ($\mathfrak{U} = \emptyset$) $\mathbf{Field}_{\emptyset}$은 빈 범주이고 $\mathbf{Set}_{\emptyset}$은 빈 범주가 아니다. 함자 $\mathbf{Set}_{\emptyset} \to \mathbf{Field}_{\emptyset}$이 없으므로 $U$는 왼쪽 수반 함자를 갖지 않는다. 이때 (2)의 가정은 채워지지 않는다.
:::

:::english
Let $\mathfrak{U}$ be a set and $U : \mathbf{Field}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$ the forgetful functor. (1) If $(K, L, \varphi)$ is a morphism of $\mathbf{Field}_{\mathfrak{U}}$, then $\varphi$ is injective and $\operatorname{char} K = \operatorname{char} L$; so there are no morphisms between fields of different characteristic. (2) If $\mathbf{Field}_{\mathfrak{U}}$ has two objects $K$, $L$ with $\operatorname{char} K \ne \operatorname{char} L$, then $\mathbf{Field}_{\mathfrak{U}}$ has no initial object and $U$ has no left adjoint. (3) If $\mathbb{Z}_2 \cup \mathbb{Z}_3 \subseteq \mathfrak{U}$, then $\mathbb{Z}_2$ and $\mathbb{Z}_3$ are objects of characteristics $2$ and $3$, so $U$ has no left adjoint. (4) $\mathbf{Field}_{\emptyset}$ is empty while $\mathbf{Set}_{\emptyset}$ is not; there is no functor $\mathbf{Set}_{\emptyset} \to \mathbf{Field}_{\emptyset}$, so $U$ has no left adjoint, although the hypothesis of (2) fails.
:::

## 직관

모노이드에는 집합마다 자유 모노이드가 있어서 망각 함자에 왼쪽 수반 함자가 있었습니다([[free-monoid|자유 모노이드]]). 체에서는 같은 일을 할 수 없습니다. 걸림돌은 공집합입니다. 왼쪽 수반 함자 $F$가 있다면 "원소가 하나도 없는 집합 위의 자유 체" $F(\emptyset)$은 모든 체로 사상을 하나씩 갖는 체, 곧 시작 대상이어야 합니다. 그런데 체 사이의 사상은 표수를 바꾸지 못하므로, 표수가 $2$인 체와 $3$인 체로 동시에 사상을 갖는 체는 없습니다.

(1)의 "사상은 단사"는 [[extension-field|확대체]]의 (3)에서 옵니다. 이 사이트의 환 준동형에는 영 준동형도 들지만, $\mathbf{Field}_{\mathfrak{U}}$의 사상은 곱셈의 항등원을 곱셈의 항등원으로 보내야 하므로 영 준동형이 빠지고, 남은 것은 모두 단사입니다.

(2)의 가정은 $\mathfrak{U}$에 체가 충분히 들어 있다는 뜻입니다. 가정이 채워지지 않는다고 해서 왼쪽 수반 함자가 있다는 뜻은 아닙니다. (4)와 아래 반례에서는 가정이 채워지지 않는데도 왼쪽 수반 함자가 없습니다.

## 증명

:::idea
(1)은 확대체 항목과 표수 항목의 두 사실을 그대로 쓰고, (2)는 왼쪽 수반 함자가 시작 대상을 지킨다는 것과 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상이 공집합이라는 것을 합칩니다.
:::

:::proof
**(1)** $(K, L, \varphi)$가 사상이면 $\mathbf{Field}_{\mathfrak{U}}$의 정의에 의해 $\varphi : K \to L$은 $\varphi(1) = 1$인 환 준동형이고 $K$, $L$은 체이다. [[extension-field|확대체]]의 (3)의 (ii)에 의해 $\varphi$는 단사이다. 체는 단위원을 갖는 환이므로 [[characteristic-of-a-ring|환의 표수]]의 (5)의 (ii)에 의해 $\operatorname{char} L = \operatorname{char} K$이다. 표수가 다르면 사상이 있을 수 없으므로 사상 집합은 공집합이다.

**(2)** $I$가 $\mathbf{Field}_{\mathfrak{U}}$의 시작 대상이라 하자. 시작 대상의 정의에 의해 $\mathbf{Field}_{\mathfrak{U}}(I, K)$와 $\mathbf{Field}_{\mathfrak{U}}(I, L)$은 원소를 하나씩 가지므로 공집합이 아니다. (1)에 의해 $\operatorname{char} I = \operatorname{char} K$이고 $\operatorname{char} I = \operatorname{char} L$이어서 $\operatorname{char} K = \operatorname{char} L$인데, 이것은 가정과 어긋난다. 따라서 시작 대상이 없다.

$U$가 왼쪽 수반 함자 $F : \mathbf{Set}_{\mathfrak{U}} \to \mathbf{Field}_{\mathfrak{U}}$를 갖는다고 하자. [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (i)에 의해 $\emptyset$은 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상이고, [[adjoints-preserve-limits|오른쪽 수반 함자는 극한을 지킨다]]의 (4)에 의해 $F(\emptyset)$은 $\mathbf{Field}_{\mathfrak{U}}$의 시작 대상이다. 이것은 앞 문단과 어긋나므로 $U$는 왼쪽 수반 함자를 갖지 않는다.

**(3)** [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_2$와 $\mathbb{Z}_3$은 체이고, 가정에 의해 바탕 집합이 $\mathfrak{U}$의 부분집합이므로 $\mathbf{Field}_{\mathfrak{U}}$의 대상이다. [[characteristic-of-a-ring|환의 표수]]의 (4)에 의해 $\operatorname{char} \mathbb{Z}_2 = 2$이고 $\operatorname{char} \mathbb{Z}_3 = 3$이다. 나머지는 (2)이다.

**(4)** [[categories-of-structures|집합·군·위상공간의 범주]]의 (6)에 의해 $\mathbf{Set}_{\emptyset}$의 대상은 $\emptyset$ 하나이고 $\mathbf{Field}_{\emptyset}$은 빈 범주이다. 함자 $\mathbf{Set}_{\emptyset} \to \mathbf{Field}_{\emptyset}$의 대상 함수는 원소가 하나인 집합에서 공집합으로의 함수여야 하는데, [[number-of-functions|함수의 개수]]의 (1)에 의해 그런 함수는 없다. 따라서 그런 함자가 없고, 왼쪽 수반 함자도 없다. $\mathbf{Field}_{\emptyset}$에는 대상이 없으므로 (2)의 가정은 채워지지 않는다.
:::

## 예시

:::example[ℤ₂ 에서 ℤ₃ 으로 가는 사상은 없다]
(1)을 직접 확인해 봅시다. $\varphi : \mathbb{Z}_2 \to \mathbb{Z}_3$이 $\varphi([1]) = [1]$인 환 준동형이라 하면, $\mathbb{Z}_2$에서 $[1] + [1] = [0]$이므로
$$
\begin{aligned}
[0] &= \varphi([0]) \\
&= \varphi([1]) + \varphi([1]) = [2]
\end{aligned}
$$
이어야 합니다. 첫 등호는 환 준동형이 덧셈군의 준동형이어서 항등원을 항등원으로 보내기 때문이고([[group-homomorphism|군 준동형]]의 (1)), 둘째 등호는 덧셈을 지키기 때문입니다. 그런데 $\mathbb{Z}_3$에서 $[2] \ne [0]$이므로 그런 $\varphi$는 없습니다. 거꾸로 $\psi : \mathbb{Z}_3 \to \mathbb{Z}_2$가 $\psi([1]) = [1]$인 환 준동형이면 $[0] = \psi([1] + [1] + [1]) = [3] = [1]$이어야 해서 역시 없습니다.
:::

## 반례

:::counterexample[𝔘 = ℤ₂ 에서는 체의 표수가 모두 같지만 왼쪽 수반이 없다]
$\mathfrak{U} = \mathbb{Z}_2 = \{[0], [1]\}$이라 합시다. [[field|체]]의 끝 문단과 [[ring|환]]의 약속에 의해 체에서는 $0 \ne 1$이므로, $\mathbf{Field}_{\mathfrak{U}}$의 대상 $K$의 바탕 집합은 원소가 둘인 $\mathbb{Z}_2$이고, $K = \{0, 1\}$입니다. $1 + 1 = 1$이면 양쪽에서 $1$을 빼어 $1 = 0$이 되므로 $1 + 1 = 0$이고, 따라서 $\operatorname{char} K = 2$입니다. 곧 이 $\mathfrak{U}$에서는 모든 대상의 표수가 $2$여서 (2)의 가정이 채워지지 않습니다. 대상은 있습니다. 환 $\mathbb{Z}_2$가 그 하나입니다.

그래도 $U$는 왼쪽 수반 함자를 갖지 않습니다. 대상 $K$, $L$ 사이의 사상 $(K, L, \varphi)$에서 $\varphi$는 $0$을 $0$으로([[group-homomorphism|군 준동형]]의 (1)), $1$을 $1$로 보내므로 하나로 정해지고, $\mathbf{Field}_{\mathfrak{U}}(K, L)$의 원소는 많아야 하나입니다. $U$에 왼쪽 수반 함자 $F$와 수반 $\varphi$가 있다면 $\varphi_{\mathbb{Z}_2, \mathbb{Z}_2}$는 $\mathbf{Field}_{\mathfrak{U}}(F(\mathbb{Z}_2), \mathbb{Z}_2)$에서 $\mathbf{Set}_{\mathfrak{U}}(\mathbb{Z}_2, \mathbb{Z}_2)$로의 전단사입니다. 왼쪽 집합은 원소가 많아야 하나이고, 오른쪽 집합은 [[number-of-functions|함수의 개수]]의 (3)에 의해 원소가 $2^2 = 4$개이므로, [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (2)에 의해 둘 사이에 전단사가 없습니다. 따라서 (2)의 가정은 왼쪽 수반 함자가 없기 위해 꼭 필요한 것은 아닙니다.
:::

## 확인 질문

:::check[환 준동형을 모두 사상으로 허락하면 (1)은 어떻게 되는가?]
성립하지 않습니다. [[ring-homomorphism|환 준동형]]의 (7)의 (iii)에 의해 모든 원소를 $[0]$으로 보내는 함수 $\mathbb{Z}_2 \to \mathbb{Z}_3$은 환 준동형인데, $[0]$과 $[1]$을 같은 곳으로 보내므로 단사가 아니고, 표수가 다른 두 체 사이의 함수입니다. 그래서 위의 증명은 $\mathbf{Field}_{\mathfrak{U}}$의 사상이 곱셈의 항등원을 지킨다는 약속에 기대고 있습니다.
:::

:::check[𝔘 = ∅ 이면 Field_∅ 에는 시작 대상이 있는가?]
없습니다. [[categories-of-structures|집합·군·위상공간의 범주]]의 (6)에 의해 $\mathbf{Field}_{\emptyset}$은 빈 범주이고, [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (4)의 (i)에 의해 빈 범주에는 시작 대상이 없습니다. 이 경우 (2)의 가정은 채워지지 않지만 결론은 (4)에서처럼 같습니다.
:::
