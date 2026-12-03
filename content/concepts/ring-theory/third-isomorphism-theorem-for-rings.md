---
title: 환의 제3 동형 정리
title_en: Third Isomorphism Theorem for Rings
aliases: [third isomorphism theorem for rings, (R/I)/(J/I) ≅ R/J]
kind: theorem
field: ring-theory
msc: ["16"]
level: undergrad
summary: I ⊆ J가 환 R의 아이디얼이면 J/I는 몫환 R/I의 아이디얼이고, (a + I) + (J/I)를 a + J로 보내는 함수는 환 동형사상이다. 따라서 (R/I)/(J/I) ≅ R/J이다.
requires: [set, subset, function, injective-surjective-bijective, left-coset, integers-modulo-n, division-theorem, ring, ring-examples, subring, ring-homomorphism, ideal, quotient-ring, first-isomorphism-theorem-for-rings, homomorphism-through-a-quotient-ring, second-isomorphism-theorem-for-rings]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "16.3절 Ring Homomorphisms and Ideals, Theorem 16.33 p.198; 16.7절 연습문제 21 p.206, 연습문제 5 p.204–205; 11.2절 The Isomorphism Theorems, Theorem 11.13 의 증명과 Theorem 11.14, Example 11.15 p.137"
    checked: original
    note: "출처 Theorem 16.33(p.198)은 'I 와 J 가 환 R 의 아이디얼이고 J ⊂ I 이면 R/I ≅ (R/J)/(I/J)' 이다. 출처는 작은 아이디얼을 J, 큰 아이디얼을 I 로 쓰고 이 항목은 거꾸로 I ⊆ J 로 쓴다. 출처는 증명을 연습문제 16.21(p.206)로 두고, I/J 가 R/J 의 아이디얼이라는 것을 진술에 따로 적지 않는다. 이 항목은 그것과 J/I = π_I(J) 를 (1)에 둔다. 증명은 출처의 군의 제3 동형 정리 Theorem 11.14 의 길과 같다. 출처는 Theorem 11.13 의 증명(p.137) 안에서 gN 을 gH 로 보내는 준동형 G/N → G/H 의 핵이 H/N 임을 보이고 Theorem 11.14 가 그 증명에서 나온다고 적는다. 이 항목은 몫환을 거치는 환 준동형 (5)의 θ 와 환의 제1 동형 정리 (3)을 쓴다. 예시 'ℤ/12ℤ를 4ℤ/12ℤ로 나눈 몫환'은 출처 Example 11.15(p.137, 덧셈군에서 Z/mZ ≅ (Z/mnZ)/(mZ/mnZ))의 m = 4, n = 3 인 경우를 환으로 본 것이다. 출처 연습문제 16.5(p.204–205)의 (b)는 Z12 를 아이디얼 {0, 3, 6, 9} 로 나눈 몫환의 덧셈표와 곱셈표를 묻는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 주장(환판 유도 준동형)을 검색으로, 진술과 직관의 경계 경우를 확인."
added: 2026-12-03
---

:::statement
$(R, +, \cdot)$가 [[ring|환]]이라 하자. 아이디얼은 [[ideal|아이디얼]]의 것이고, 몫환 $R/I$와 그 원소 $a + I$, 그 덧셈과 곱셈은 [[quotient-ring|몫환]]의 것이며, 환 동형사상과 $\cong$은 [[ring-homomorphism|환 준동형]]의 것이다. $I$와 $J$가 $R$의 아이디얼이고 $I \subseteq J$라 하자. $\pi_I : R \to R/I$, $\pi_I(a) = a + I$는 몫환의 (5)의 표준 준동형이고, $X \subseteq R$에 대하여 $\pi_I(X) = \{x + I : x \in X\}$이다.

1. (몫환 $J/I$와 그 몫환) [[ideal|아이디얼]]의 (2)에 의해 $J$는 $R$의 부분환이고, $I$는 환 $J$의 아이디얼이다. 몫환 $J/I$는 $R/I$의 부분집합 $\pi_I(J) = \{x + I : x \in J\}$와 같은 집합이고, 그 덧셈과 곱셈은 $R/I$의 덧셈과 곱셈을 $\pi_I(J)$로 제한한 것이다. 또 $J/I$는 환 $R/I$의 아이디얼이다. 따라서 몫환 $(R/I)/(J/I)$가 있고, 그 원소는 $(a + I) + (J/I)$ ($a \in R$) 꼴이다.
2. (환의 제3 동형 정리) 함수 $\tau : (R/I)/(J/I) \to R/J$로서 모든 $a \in R$에서
   $$\tau\bigl((a + I) + (J/I)\bigr) = a + J$$
   인 것이 정확히 하나 있고, $\tau$는 환 $(R/I)/(J/I)$에서 환 $R/J$로의 환 동형사상이다. 따라서
   $$(R/I)/(J/I) \cong R/J$$
   이다.
:::

:::english
Let $(R, +, \cdot)$ be a ring. Ideals, the quotient ring $R/I$ with its elements $a + I$, its addition and multiplication, and ring isomorphisms and $\cong$ are as in the corresponding entries. Let $I$ and $J$ be ideals of $R$ with $I \subseteq J$. $\pi_I : R \to R/I$, $\pi_I(a) = a + I$, is the canonical homomorphism of item (5) of the entry on quotient rings, and for $X \subseteq R$ we write $\pi_I(X) = \{x + I : x \in X\}$.

1. (The quotient ring $J/I$ and its quotient) By item (2) of the entry on ideals, $J$ is a subring of $R$, and $I$ is an ideal of the ring $J$. The quotient ring $J/I$ is the same set as the subset $\pi_I(J) = \{x + I : x \in J\}$ of $R/I$, and its addition and multiplication are the restrictions to $\pi_I(J)$ of those of $R/I$. Moreover $J/I$ is an ideal of the ring $R/I$. Hence the quotient ring $(R/I)/(J/I)$ exists, and its elements are of the form $(a + I) + (J/I)$ with $a \in R$.
2. (Third isomorphism theorem for rings) There is exactly one function $\tau : (R/I)/(J/I) \to R/J$ such that
   $$\tau\bigl((a + I) + (J/I)\bigr) = a + J$$
   for every $a \in R$, and $\tau$ is a ring isomorphism from the ring $(R/I)/(J/I)$ to the ring $R/J$. Therefore
   $$(R/I)/(J/I) \cong R/J.$$
:::

## 직관

$I \subseteq J$이면 "$a - b \in I$"는 "$a - b \in J$"보다 강한 조건입니다. 그래서 $I$로 나눈 $R/I$에서 같은 원소는 $J$로 나눈 $R/J$에서도 같은 원소이고, $R/I$를 한 번 더 묶으면 $R/J$를 얻을 수 있습니다. 어떻게 더 묶는지가 이 정리의 내용입니다. $R/I$의 두 원소 $a + I$, $b + I$는 $R/J$에서 $a + J = b + J$일 때, 곧 $a - b \in J$일 때 같아져야 하고, 이것은 $R/I$에서 $(a + I) - (b + I) = (a - b) + I$가 $J/I$에 들어 있다는 것과 같습니다. 그래서 $R/I$를 그 아이디얼 $J/I$로 나눈 몫환이 $R/J$와 같은 모양이 됩니다.

비유로, 처음부터 흐른 시간을 시 단위로 센 수($R$)를 24시간제의 시각($R/I$)으로 적은 장부에서, 다시 12시간제의 시각($R/J$)만 남기는 것을 생각할 수 있습니다. 24시간제를 거쳐 12시간제로 옮기든 처음부터 12시간제로 적든 같은 결과이고, 12시간제로 옮겼을 때 0시와 같아지는 24시간제의 시각(0시와 12시)이 $J/I$에 해당합니다. 비유와 달리 수학에서는 두 번 묶은 것과 한 번에 묶은 것이 덧셈과 곱셈까지 맞추어 짝지어집니다.

군론 2의 [[third-isomorphism-theorem|제3 동형 정리]]를 덧셈군에서 읽은 것과 같은 꼴이고, 환에서는 $J/I$가 몫환 $R/I$의 아이디얼이라는 것과 곱셈이 보존된다는 것을 더 확인합니다. 증명은 [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (5)의 전사인 환 준동형 $\theta : R/I \to R/J$에 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]를 쓰는 것입니다.

## 증명

:::idea
$a + I$를 $a + J$로 보내는 전사인 환 준동형 $R/I \to R/J$의 핵이 $\pi_I(J) = J/I$이다. 제1 동형 정리에 넣는다.
:::

:::hint
$I \subseteq J$이고 $J$가 덧셈에 닫혀 있으므로 $J + I = J$이다. [[second-isomorphism-theorem-for-rings|환의 제2 동형 정리]]의 (2)를 부분환 $J$에 쓴다.
:::

:::proof
아래에서 "아이디얼의 ($k$)"는 [[ideal|아이디얼]]의 ($k$), "몫환의 ($k$)"는 [[quotient-ring|몫환]]의 ($k$), "제2 동형 정리의 ($k$)"는 [[second-isomorphism-theorem-for-rings|환의 제2 동형 정리]]의 ($k$)이다.

**(1)** 아이디얼의 (2)에 의해 $J$는 $R$의 [[subring|부분환]]이다. 제2 동형 정리를 부분환 $S = J$와 아이디얼 $I$에 쓰자. $J + I = \{s + a : s \in J,\ a \in I\}$이다. $s \in J$, $a \in I \subseteq J$이면 $J$가 덧셈에 닫혀 있으므로 $s + a \in J$이고, 제2 동형 정리의 (1)에 의해 $J \subseteq J + I$이므로 $J + I = J$이다. 그러면 제2 동형 정리의 (1)에 의해 $I$는 환 $J + I = J$의 아이디얼이고, 제2 동형 정리의 (2)에 의해 몫환 $J/I = (J + I)/I$는 $R/I$의 부분환 $\pi_I(J)$와 같은 환, 곧 집합 $\pi_I(J)$에 $R/I$의 두 연산을 제한한 환이다.

[[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (5)에 의해, 모든 $a \in R$에서 $\theta(a + I) = a + J$인 함수 $\theta : R/I \to R/J$가 정확히 하나 있고, $\theta$는 전사인 환 준동형이며 $\operatorname{Ker} \theta = \pi_I(J) = J/I$이다. 아이디얼의 (5)에 의해 $J/I$는 환 $R/I$의 아이디얼이므로 몫환 $(R/I)/(J/I)$가 있다. 그 원소는 $R/I$의 원소 $x$로 만든 $x + (J/I)$이고, $R/I$의 원소는 $a + I$ ($a \in R$) 꼴이므로 $(a + I) + (J/I)$ 꼴이다.

**(2)** (1)의 $\theta$는 전사이므로 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (1), (3)을 $\theta$에 쓰면, 함수 $\eta : (R/I)/\operatorname{Ker} \theta \to R/J$로서 모든 $x \in R/I$에서 $\eta\bigl(x + \operatorname{Ker} \theta\bigr) = \theta(x)$인 것이 정확히 하나 있고, $\eta$는 환 $(R/I)/(J/I)$에서 환 $R/J$로의 환 동형사상이다. $x = a + I$이면 $\eta\bigl((a + I) + (J/I)\bigr) = \theta(a + I) = a + J$이므로 $\tau = \eta$가 (2)의 함수이다.

이런 함수가 하나뿐이라는 것은 다음과 같다. $\tau'$이 모든 $a \in R$에서 $\tau'\bigl((a + I) + (J/I)\bigr) = a + J$인 함수 $(R/I)/(J/I) \to R/J$이면, 모든 $x \in R/I$에서 $x = a + I$인 $a \in R$을 잡아 $\tau'\bigl(x + (J/I)\bigr) = a + J = \theta(x)$이다. 따라서 $\tau'$도 제1 동형 정리의 (1)의 조건을 만족하고, 그런 함수는 정확히 하나이므로 $\tau' = \eta$이다. 환 준동형의 정의에 의해 $(R/I)/(J/I) \cong R/J$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ/12ℤ를 4ℤ/12ℤ로 나눈 몫환]
[[ring-examples|환의 예]]의 환 $\mathbb{Z}$에서 $I = 12\mathbb{Z}$와 $J = 4\mathbb{Z}$는 아이디얼이고([[ideal|아이디얼]]의 (7)), $12k = 4(3k)$이므로 $I \subseteq J$입니다.

$J/I = \pi_I(4\mathbb{Z}) = \{0 + 12\mathbb{Z}, 4 + 12\mathbb{Z}, 8 + 12\mathbb{Z}\}$입니다. [[division-theorem|나눗셈 정리]]로 $k = 3q + r$ ($0 \le r \le 2$)로 쓰면 $4k - 4r = 12q$이므로 $4k + 12\mathbb{Z} = 4r + 12\mathbb{Z}$이기 때문입니다. $a$가 정수이면 몫환 $(R/I)/(J/I)$의 원소 $(a + 12\mathbb{Z}) + (J/I)$는 $R/I$의 세 원소 $a + 12\mathbb{Z}$, $(a + 4) + 12\mathbb{Z}$, $(a + 8) + 12\mathbb{Z}$로 이루어진 집합입니다. 나눗셈 정리로 $a = 4q + r$ ($0 \le r \le 3$)로 쓰면 $a - r \in 4\mathbb{Z}$이므로 $(a + 12\mathbb{Z}) + (J/I) = (r + 12\mathbb{Z}) + (J/I)$이고, 따라서 $(R/I)/(J/I)$의 원소는 $r = 0, 1, 2, 3$에서의 $(r + 12\mathbb{Z}) + (J/I)$ 넷뿐입니다. (2)의 $\tau$는 이 넷을 차례로 $0 + 4\mathbb{Z}$, $1 + 4\mathbb{Z}$, $2 + 4\mathbb{Z}$, $3 + 4\mathbb{Z}$로 보내고, 이 넷은 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $\mathbb{Z}/4\mathbb{Z}$의 서로 다른 원소 전부입니다([[quotient-ring|몫환]]의 (6)).

곱셈을 하나 봅시다. $R/I$에서 $(2 + 12\mathbb{Z})(2 + 12\mathbb{Z}) = 4 + 12\mathbb{Z} \in J/I$이므로, $(R/I)/(J/I)$에서 $(2 + 12\mathbb{Z}) + (J/I)$의 제곱은 $0$입니다. $\tau$로 옮긴 쪽에서도 $(2 + 4\mathbb{Z})(2 + 4\mathbb{Z}) = 4 + 4\mathbb{Z} = 0 + 4\mathbb{Z}$입니다.
:::

:::counterexample[I ⊆ J가 아닌 4ℤ와 6ℤ]
환 $\mathbb{Z}$에서 $I = 4\mathbb{Z}$, $J = 6\mathbb{Z}$라 합시다. $4 \notin 6\mathbb{Z}$이므로 $I \subseteq J$가 아닙니다. 이때 (2)의 식처럼 $\mathbb{Z}/4\mathbb{Z}$의 원소 $a + 4\mathbb{Z}$에서 출발해 $a + 6\mathbb{Z}$를 내놓는 규칙은 함수를 정하지 않습니다. $0 + 4\mathbb{Z} = 4 + 4\mathbb{Z}$는 같은 원소인데([[quotient-ring|몫환]]의 (3)), $4 \notin 6\mathbb{Z}$이므로 $0 + 6\mathbb{Z} \ne 4 + 6\mathbb{Z}$이기 때문입니다. 그래서 이 정리에서 $I \subseteq J$라는 가정을 뺄 수 없습니다. [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (3)이 같은 것을 일반적으로 말합니다. 그 정리를 표준 준동형 $\pi_J$에 쓰면, $\chi(a + I) = a + J$인 함수 $\chi$가 있을 때 $I \subseteq \operatorname{Ker} \pi_J = J$입니다.
:::

## 확인 질문

:::check[I = J이면 (2)는 무엇을 말하는가?]
$J/I = \pi_I(I) = \{0 + I\}$이고([[quotient-ring|몫환]]의 (3)), 이것은 $R/I$의 아이디얼 $\{0\}$입니다. (2)는 $(R/I)/\{0 + I\} \cong R/I$이고, $\tau$는 $(a + I) + \{0 + I\} = \{a + I\}$를 $a + I$로 보냅니다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (4)의 (i)을 환 $R/I$에 쓴 것과 같습니다.
:::

:::check[J = R이면 두 몫환은 무엇인가?]
$J/I = \pi_I(R) = R/I$이므로 $(R/I)/(R/I)$와 $R/R$을 비교하는 것입니다. [[quotient-ring|몫환]]의 (4)의 (iii)에 의해 둘 다 원소가 하나인 영환이고, $\tau$는 $(R/I)/(R/I)$의 하나뿐인 원소를 $R/R$의 하나뿐인 원소 $R$로 보냅니다.
:::
