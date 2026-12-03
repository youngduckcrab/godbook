---
title: 몫환의 극대 아이디얼과 소 아이디얼
title_en: Maximal and Prime Ideals of a Quotient Ring
aliases: [maximal ideals of a quotient ring, prime ideals of a quotient ring, 몫환의 극대 아이디얼, 몫환의 소 아이디얼]
kind: theorem
field: ring-theory
msc: ["13"]
level: undergrad
summary: R이 단위원을 갖는 가환환이고 I가 진아이디얼일 때, I를 포함하는 R의 아이디얼 J가 진아이디얼, 극대 아이디얼, 소 아이디얼인 것은 각각 정확히 R/I의 아이디얼 π_I(J)가 그런 아이디얼일 때이다. R/I의 극대 아이디얼과 소 아이디얼은 모두 이렇게 하나씩 얻어진다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, divisibility, prime-number, division-theorem, ring, ring-examples, ideal, quotient-ring, maximal-and-prime-ideals, correspondence-theorem-for-rings]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "16.4절 Maximal and Prime Ideals, Theorem 16.35, Example 16.37, Proposition 16.38 p.198–199; 16.7절 연습문제 4 p.204"
    checked: original
    note: "출처 16.4절은 극대 아이디얼 M 에 대하여 R/M 이 체인 것(Theorem 16.35, p.198)과 소 아이디얼 P 에 대하여 R/P 가 정역인 것(Proposition 16.38, p.199)을 증명하고, I 를 포함하는 아이디얼이 극대·소인지를 몫환 R/I 의 아이디얼로 옮기는 명제는 진술하지 않는다(검색어 'maximal ideals? (of|in) R/', 'prime ideals? (of|in) R/', 'maximal ideal|prime ideal' 36건을 모두 읽었고, 'correspond' 가운데 환의 아이디얼에 관한 것은 Theorem 16.34 와 연습문제 16.22 이다. 16.7절 연습문제 1–39 를 처음부터 읽었다). 출처 Example 16.37(p.199)은 Z12 의 아이디얼 {0, 2, 4, 6, 8, 10} 이 소 아이디얼이고 극대 아이디얼이라고 적고, 연습문제 16.4(p.204)는 Z18, Z25 등의 아이디얼을 모두 찾고 극대·소를 가리라고 한다. 예시 'ℤ/8ℤ의 극대 아이디얼'은 이것들과 같은 종류의 물음을 환 ℤ/8ℤ 에서 본 것이다. 확인 질문 'J = I일 때 (2)와 (3)은 무엇을 말하는가?'의 답이 적는 'I 가 극대이면 R/I 는 체, 소이면 R/I 는 정역'과 그 역은 Theorem 16.35 와 Proposition 16.38 과 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ₂₀ 의 아이디얼과 극대 아이디얼 셈을 다시 하고 역상·상의 진술 번호를 확인."
added: 2026-12-03
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|가환환]]이고 $I$가 $R$의 진아이디얼이라 하자. 아이디얼과 진아이디얼은 [[ideal|아이디얼]]의 것이고, 몫환 $R/I$와 그 원소 $a + I$는 [[quotient-ring|몫환]]의 것이며, 극대 아이디얼과 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다. $\pi_I : R \to R/I$, $\pi_I(a) = a + I$는 몫환의 (5)의 표준 준동형이고, 상 $\pi_I(J)$와 역상 $\pi_I^{-1}(T)$는 [[image-and-preimage|상과 역상]]의 것이다. [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (1)에 의해 $R/I$는 단위원 $1 + I$를 갖는 가환환이므로, $R/I$의 극대 아이디얼과 소 아이디얼이 뜻을 갖는다. 아래에서 $J$는 $I \subseteq J$인 $R$의 아이디얼이고, [[correspondence-theorem-for-rings|환의 대응 정리]]의 (3)에 의해 $\pi_I(J)$는 $R/I$의 아이디얼이다.

1. (진아이디얼) $J = R$인 것은 정확히 $\pi_I(J) = R/I$일 때이다. 따라서 $J$가 $R$의 진아이디얼인 것은 정확히 $\pi_I(J)$가 $R/I$의 진아이디얼일 때이다.
2. (극대 아이디얼) $J$가 $R$의 극대 아이디얼인 것은 정확히 $\pi_I(J)$가 $R/I$의 극대 아이디얼일 때이다.
3. (소 아이디얼) $J$가 $R$의 소 아이디얼인 것은 정확히 $\pi_I(J)$가 $R/I$의 소 아이디얼일 때이다.
4. (모두 이렇게 얻는다) $M'$이 $R/I$의 극대 아이디얼이면, $I \subseteq J$이고 $\pi_I(J) = M'$인 $R$의 아이디얼 $J$가 정확히 하나 있고, 그것은 $\pi_I^{-1}(M')$이며 $R$의 극대 아이디얼이다. 소 아이디얼에 대해서도 같다. $P'$이 $R/I$의 소 아이디얼이면, $I \subseteq J$이고 $\pi_I(J) = P'$인 $R$의 아이디얼 $J$는 $\pi_I^{-1}(P')$뿐이고 그것은 $R$의 소 아이디얼이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$ and let $I$ be a proper ideal of $R$. Ideals and proper ideals, the quotient ring $R/I$ with its elements $a + I$, and maximal and prime ideals are as in the corresponding entries. $\pi_I : R \to R/I$, $\pi_I(a) = a + I$, is the canonical homomorphism of item (5) of the entry on quotient rings, and images $\pi_I(J)$ and preimages $\pi_I^{-1}(T)$ are as in the entry on images and preimages. By item (1) of the entry on maximal and prime ideals, $R/I$ is a commutative ring with unity $1 + I$, so maximal and prime ideals of $R/I$ make sense. Below, $J$ is an ideal of $R$ with $I \subseteq J$, and by item (3) of the correspondence theorem for rings, $\pi_I(J)$ is an ideal of $R/I$.

1. (Proper ideals) $J = R$ exactly when $\pi_I(J) = R/I$. Hence $J$ is a proper ideal of $R$ exactly when $\pi_I(J)$ is a proper ideal of $R/I$.
2. (Maximal ideals) $J$ is a maximal ideal of $R$ exactly when $\pi_I(J)$ is a maximal ideal of $R/I$.
3. (Prime ideals) $J$ is a prime ideal of $R$ exactly when $\pi_I(J)$ is a prime ideal of $R/I$.
4. (All arise this way) If $M'$ is a maximal ideal of $R/I$, then there is exactly one ideal $J$ of $R$ with $I \subseteq J$ and $\pi_I(J) = M'$; it is $\pi_I^{-1}(M')$, and it is a maximal ideal of $R$. The same holds for prime ideals: if $P'$ is a prime ideal of $R/I$, then the only ideal $J$ of $R$ with $I \subseteq J$ and $\pi_I(J) = P'$ is $\pi_I^{-1}(P')$, and it is a prime ideal of $R$.
:::

## 직관

[[correspondence-theorem-for-rings|환의 대응 정리]]는 $I$를 포함하는 $R$의 아이디얼과 $R/I$의 아이디얼을 포함 관계까지 지키며 하나씩 짝짓습니다. 극대 아이디얼은 "자기와 $R$ 사이에 다른 아이디얼이 없는 진아이디얼"이라는, 포함 관계만으로 말하는 성질입니다. 그래서 극대라는 성질은 짝을 따라 그대로 옮겨 갑니다. 한 가지 주의할 점은, $R$의 아이디얼 가운데 $I$를 포함하지 않는 것은 짝이 없으므로, (2)는 $I$를 포함하는 $J$에 대해서만 말한다는 것입니다. 극대 아이디얼 $J$ 위에 있는 아이디얼은 모두 $J$를 포함하므로 $I$도 포함해서, 비교에 필요한 아이디얼은 모두 짝이 있습니다.

소 아이디얼은 원소로 정의합니다. $J$가 $I$를 포함하면 "$a + I$가 $\pi_I(J)$에 든다"와 "$a$가 $J$에 든다"가 같은 말이고, 몫환의 곱은 $(a + I)(b + I) = ab + I$이므로, 소 아이디얼의 조건 "곱이 들면 하나가 든다"도 그대로 옮겨 갑니다.

## 증명

:::idea
극대는 포함 관계로, 소는 원소로 정의되어 있다. 대응 정리는 포함 관계를 지키고, $I \subseteq J$이면 $a + I \in \pi_I(J)$와 $a \in J$가 같은 말이다.
:::

:::hint
$R/I$의 아이디얼 $K'$이 $\pi_I(J)$를 포함하면 $K'$은 어떤 아이디얼 $K \supseteq I$의 $\pi_I(K)$이다. 대응 정리의 포함 관계로 $J \subseteq K$이다.
:::

:::proof
아래에서 "대응 정리의 ($k$)"는 [[correspondence-theorem-for-rings|환의 대응 정리]]의 ($k$)이고, "극대·소의 ($k$)"는 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 ($k$)이다. 대응 정리의 (3)에 의해, $I$를 포함하는 $R$의 아이디얼 $K$를 $\pi_I(K)$로 보내는 함수는 $I$를 포함하는 $R$의 아이디얼 전체의 집합에서 $R/I$의 아이디얼 전체의 집합으로의 전단사이고, 그 역함수는 $K'$을 $\pi_I^{-1}(K')$으로 보낸다. 또 대응 정리의 (2)에 의해, $I$를 포함하는 두 아이디얼 $K$, $L$에 대하여 $K \subseteq L$인 것은 정확히 $\pi_I(K) \subseteq \pi_I(L)$일 때이다. 아래의 $J$, $K$, $L$은 모두 $I$를 포함하는 $R$의 아이디얼이다.

**(1)** 몫환의 (5)에 의해 $\pi_I : R \to R/I$는 전사이므로 $\pi_I(R) = R/I$이다. 따라서 $J = R$이면 $\pi_I(J) = R/I$이다. 거꾸로 $\pi_I(J) = R/I = \pi_I(R)$이면, $J$와 $R$은 둘 다 $I$를 포함하는 아이디얼이고 위의 전단사는 단사이므로 $J = R$이다.

**(2)** $J$가 $R$의 극대 아이디얼이라 하자. $J$는 진아이디얼이므로 (1)에 의해 $\pi_I(J)$는 $R/I$의 진아이디얼이다. $K'$이 $\pi_I(J) \subseteq K'$인 $R/I$의 아이디얼이라 하자. 위의 전단사에 의해 $K' = \pi_I(K)$인 $K$가 있고, $\pi_I(J) \subseteq \pi_I(K)$이므로 $J \subseteq K$이다. $J$가 극대이므로 $K = J$이거나 $K = R$이고, 따라서 $K' = \pi_I(J)$이거나 $K' = \pi_I(R) = R/I$이다. 그러므로 $\pi_I(J)$는 $R/I$의 극대 아이디얼이다.

거꾸로 $\pi_I(J)$가 $R/I$의 극대 아이디얼이라 하자. $\pi_I(J)$는 진아이디얼이므로 (1)에 의해 $J$는 $R$의 진아이디얼이다. $K$가 $J \subseteq K$인 $R$의 아이디얼이면 $I \subseteq J \subseteq K$이고 $\pi_I(J) \subseteq \pi_I(K)$이다. $\pi_I(K)$는 $R/I$의 아이디얼이므로 $\pi_I(K) = \pi_I(J)$이거나 $\pi_I(K) = R/I$이다. 앞의 경우 위의 전단사가 단사이므로 $K = J$이고, 뒤의 경우 (1)에 의해 $K = R$이다. 그러므로 $J$는 $R$의 극대 아이디얼이다.

**(3)** 대응 정리의 (4)에 의해 모든 $a \in R$에서 $a + I \in \pi_I(J)$인 것은 정확히 $a \in J$일 때이다. $R/I$의 원소는 $a + I$ ($a \in R$) 꼴이고 몫환의 (2)에 의해 $(a + I)(b + I) = ab + I$이다. 따라서 $a, b \in R$에 대하여

- "$(a + I)(b + I) \in \pi_I(J)$"는 "$ab \in J$"와 같고,
- "$a + I \in \pi_I(J)$이거나 $b + I \in \pi_I(J)$"는 "$a \in J$이거나 $b \in J$"와 같다.

그러므로 "모든 $a, b \in R$에 대하여 $ab \in J$이면 $a \in J$이거나 $b \in J$"인 것은 정확히 "$R/I$의 모든 두 원소에 대하여 그 곱이 $\pi_I(J)$에 들면 둘 가운데 하나가 $\pi_I(J)$에 든다"일 때이다. (1)에 의해 진아이디얼이라는 조건도 서로 같으므로, 극대·소의 정의에 의해 $J$가 소 아이디얼인 것은 정확히 $\pi_I(J)$가 소 아이디얼일 때이다.

**(4)** $M'$이 $R/I$의 극대 아이디얼이라 하자. 위의 전단사에 의해 $\pi_I(J) = M'$인 $J$는 정확히 하나이고 그것은 $\pi_I^{-1}(M')$이다. (2)에 의해 이 $J$는 $R$의 극대 아이디얼이다. 소 아이디얼 $P'$에 대해서도 같은 논법에 (3)을 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ/8ℤ의 극대 아이디얼]
[[ring-examples|환의 예]]의 환 $\mathbb{Z}$와 진아이디얼 $I = 8\mathbb{Z}$를 봅시다. [[ideal|아이디얼]]의 (7)에 의해 $\mathbb{Z}$의 아이디얼은 $0$ 이상인 정수 $d$에 대한 $d\mathbb{Z}$이고, $8\mathbb{Z} \subseteq d\mathbb{Z}$인 것은 정확히 $8 \in d\mathbb{Z}$, 곧 $d \mid 8$일 때입니다. $d \ge 1$인 약수는 $1, 2, 4, 8$이므로, 대응 정리에 의해 $\mathbb{Z}/8\mathbb{Z}$의 아이디얼은 $\pi_I(1\mathbb{Z})$, $\pi_I(2\mathbb{Z})$, $\pi_I(4\mathbb{Z})$, $\pi_I(8\mathbb{Z})$의 넷입니다.

[[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (7)의 (i), (iii)에 의해 이 가운데 $\mathbb{Z}$의 극대 아이디얼은 $2\mathbb{Z}$뿐이고 소 아이디얼도 $2\mathbb{Z}$뿐입니다($1\mathbb{Z} = \mathbb{Z}$는 진아이디얼이 아니고, $4$와 $8$은 [[prime-number|소수]]가 아닙니다). (2), (3)에 의해 $\mathbb{Z}/8\mathbb{Z}$의 극대 아이디얼과 소 아이디얼은 모두 $\pi_I(2\mathbb{Z}) = \{0 + I, 2 + I, 4 + I, 6 + I\}$ 하나뿐입니다. 특히 영 아이디얼 $\pi_I(8\mathbb{Z}) = \{0 + I\}$는 소 아이디얼이 아닙니다. 실제로 $(2 + I)(4 + I) = 8 + I = 0 + I$인데 $2 + I$도 $4 + I$도 $0 + I$가 아닙니다.
:::

:::counterexample[8ℤ를 포함하지 않는 극대 아이디얼 3ℤ]
환 $\mathbb{Z}$에서 $I = 8\mathbb{Z}$이고 $J = 3\mathbb{Z}$라 합시다. [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (7)의 (i)에 의해 $3\mathbb{Z}$는 $\mathbb{Z}$의 극대 아이디얼이지만, $8 \notin 3\mathbb{Z}$이므로 $I \subseteq J$가 아닙니다. 이때 $\pi_I(3\mathbb{Z})$는 [[correspondence-theorem-for-rings|환의 대응 정리]]의 (1)의 (iii)에 의해 $\mathbb{Z}/8\mathbb{Z}$의 아이디얼이고, $9 \in 3\mathbb{Z}$이므로 $9 + I = 1 + I$를 원소로 가집니다. [[ideal|아이디얼]]의 (4)에 의해 $\pi_I(3\mathbb{Z}) = \mathbb{Z}/8\mathbb{Z}$이고, 이것은 진아이디얼이 아니므로 극대 아이디얼이 아닙니다. 그래서 (2)에서 "$I \subseteq J$"를 뺄 수 없습니다.
:::

## 확인 질문

:::check[J = I일 때 (2)와 (3)은 무엇을 말하는가?]
$\pi_I(I) = \{0 + I\}$이므로([[quotient-ring|몫환]]의 (3)), (2)는 "$I$가 극대 아이디얼인 것은 정확히 $\{0 + I\}$가 $R/I$의 극대 아이디얼일 때"이고 (3)은 소 아이디얼에 대해 같은 것을 말합니다. [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (2), (5)에 의해 앞의 것은 "$R/I$가 체이다"와도 같고, 같은 항목의 (3), (6)에 의해 뒤의 것은 "$R/I$가 정역이다"와도 같습니다.
:::

:::check[I = {0}이면 이 정리는 무엇을 말하는가?]
모든 아이디얼이 $\{0\}$을 포함하므로 $J$는 $R$의 아무 아이디얼이나 됩니다. $\pi_{\{0\}}(J) = \{\{a\} : a \in J\}$이므로, 이 정리는 $J$가 극대·소인 것과 $J$의 원소를 $\{a\}$로 바꿔 적은 $R/\{0\}$의 아이디얼이 극대·소인 것이 같다는 것을 말합니다.
:::
