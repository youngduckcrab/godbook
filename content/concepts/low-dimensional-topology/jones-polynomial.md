---
title: 존스 다항식
title_en: The Jones Polynomial
aliases: [존스 다항식의 정의, 꼬임수로 고친 괄호, Jones polynomial, normalized Kauffman bracket]
kind: theorem
field: low-dimensional-topology
msc: ["57K14"]
level: undergrad
summary: 카우프만 괄호에 꼬임수로 정한 단항식을 곱하면 첫 번째 움직임에서 생기는 인자가 지워져 불변량이 된다. 이것이 존스 다항식이다. 지수는 모두 짝수이고, 폭은 괄호의 폭과 같다.
requires: [set, function, finite-products-in-a-commutative-ring, laurent-polynomial-ring, prime-number, well-ordering-principle, even-and-odd, link-diagram, link-diagram-examples, reidemeister-moves, equivalence-of-link-diagrams, invariant-of-diagrams, writhe, linking-number, unoriented-diagram-and-smoothing, kauffman-bracket, bracket-under-moves]
proof: full
sources:
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Lemma V.3.5 (2)와 그 증명, pp. 43–44; Theorem V.3.6 과 증명, pp. 44–45; Corollary V.3.11 의 증명, p. 48"
    checked: original
    note: "출처의 f_D(A) = (−A³)^{−Tait(D)}⟨D⟩ 가 이 항목의 Jo_D 이고, 출처의 Tait(D) 가 이 사이트의 꼬임수이다. 출처는 V_L(t) = f_L(t^{−1/4}) 가 존스 다항식이라고 증명한다. 이 사이트는 t 의 분수 지수를 피하려고 A 로 적은 것을 존스 다항식이라 부르고, t 로 옮기는 법을 (2)에 적는다. 48쪽은 Theorem V.3.6 에서 4span V_L(t) = span⟨L⟩ 을 얻는다. (4)의 폭의 등식이 이것이다."
  - ref: kauffman-knot-diagrammatics
    loc: "7.3절, pp. 73–74; 9절, pp. 85, 87; 9.1–9.2절, pp. 90–93"
    checked: original
    note: "출처는 평면이 아닌 다이어그램까지 포함해 같은 식으로 존스 다항식을 정하고 불변임을 적는다. 87쪽의 세잎매듭의 값 A⁻⁴ + A⁻¹² − A⁻¹⁶ 은 '오른손 세잎매듭은 풀리지 않는다'의 값과 같다. 73–74쪽은 자명하지 않은 고전적인 매듭마다 존스 다항식이 1 인 자명하지 않은 가상 매듭을 만들고, 85쪽은 고전적인 매듭 가운데 그런 것이 있는지는 풀리지 않은 문제라고 적는다. 90–93쪽은 존스 다항식이 떨어진 두 원과 같은 연환을 다룬다. 반례 '존스 다항식이 같은데 동치가 아닌 두 다이어그램'은 연결수로 같은 종류의 일을 보인다."
  - ref: przytycki-trieste-look
    loc: "1.6절, Definition 1.14 (J), Exercise 1.15 (i), (ii), p. 17"
    checked: original
    note: "출처는 존스 다항식을 t 의 1/2제곱을 부정원으로 갖는 로랑 다항식으로 적는다. Exercise 1.15 (i)은 교차점 없는 원 n 개의 값으로 (3)과 같은 내용이고, (ii)는 성분의 수가 홀수이면 지수가 t 의 정수라고 말한다. (ii)는 '성분이 하나인데 분수 지수가 나오는 다이어그램'에서 보듯 이 사이트의 넓은 정의에서는 성립하지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램 $D = (C, \varepsilon, \nu, k)$와 $\bigcirc$는 [[link-diagram|연환 다이어그램]], 불변량은 [[invariant-of-diagrams|불변량과 판정 방법]], 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 꼬임수 $\operatorname{wr}(D)$는 [[writhe|꼬임수]], 카우프만 괄호 $\langle D \rangle_{\mathrm K}$와 $\delta = -A^2 - A^{-2}$는 [[kauffman-bracket|카우프만 괄호]]의 것이다. 환 $\mathbb{Z}[A^{\pm 1}]$과 $\operatorname{coef}_j$, $\operatorname{maxdeg}$, $\operatorname{mindeg}$, $\operatorname{width}$는 [[laurent-polynomial-ring|로랑 다항식환]]의 것이다. $-A^3$은 이 환의 가역원이므로 정수 지수의 거듭제곱이 있다.

**존스 다항식.** 다이어그램 $D$에 대하여
$$
\mathsf{Jo}_D = (-A^3)^{-\operatorname{wr}(D)}\, \langle D \rangle_{\mathrm K} \in \mathbb{Z}[A^{\pm 1}]
$$
을 $D$의 **존스 다항식**(Jones polynomial)이라 한다.

다음이 성립한다. $D$, $E$는 다이어그램이다.

1. (불변량) $D \sim E$이면 $\mathsf{Jo}_D = \mathsf{Jo}_E$이다. 따라서 $\mathsf{Jo}_D \ne \mathsf{Jo}_E$이면 $D$와 $E$는 동치가 아니다.
2. (지수는 짝수) $j$가 홀수이면 $\operatorname{coef}_j(\mathsf{Jo}_D) = 0$이다. 따라서 $\mathsf{Jo}_D = g(A^{-2})$인 로랑 다항식 $g \in \mathbb{Z}[q^{\pm 1}]$이 정확히 하나 있다. 문헌에서 $V_D(t)$로 쓰는 존스 다항식은 이 $g$이고, $q$를 $t^{1/2}$로, 그 짝수 거듭제곱 $q^{2m}$을 $t^m$으로 적는다. 곧 $A^{-4m}$을 $t^m$으로, $A^{-4m - 2}$를 $t^{m + 1/2}$로 적은 것이다.
3. (교차점 없는 원) $\mathsf{Jo}_{\bigcirc} = 1$이다. $D$가 교차점 없는 원 $k$개인 다이어그램과 동치이면 $\mathsf{Jo}_D = \delta^{k - 1}$이다. 특히 $D$가 자명한 매듭 다이어그램이면 $\mathsf{Jo}_D = 1$이다.
4. (괄호와 견주기) $\mathsf{Jo}_D \ne 0$이고
   $$
   \begin{aligned}
   &\operatorname{maxdeg} \mathsf{Jo}_D \\
   &\ = \operatorname{maxdeg} \langle D \rangle_{\mathrm K} - 3\operatorname{wr}(D), \\
   &\operatorname{mindeg} \mathsf{Jo}_D \\
   &\ = \operatorname{mindeg} \langle D \rangle_{\mathrm K} - 3\operatorname{wr}(D), \\
   &\operatorname{width} \mathsf{Jo}_D = \operatorname{width} \langle D \rangle_{\mathrm K}
   \end{aligned}
   $$
   이다. 따라서 $D \sim E$이면 $\langle D \rangle_{\mathrm K}$와 $\langle E \rangle_{\mathrm K}$의 폭은 같다.

증명에서 정수의 계산은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을, 짝수와 홀수, 정수끼리의 합이 정수라는 것은 [[even-and-odd]]를 쓴다.
:::

:::english
Let $\operatorname{wr}(D)$ be the writhe, $\langle D \rangle_{\mathrm K}$ the Kauffman bracket and $\delta = -A^2 - A^{-2}$. The element $-A^3$ is a unit of $\mathbb{Z}[A^{\pm 1}]$.

**The Jones polynomial** of a diagram $D$ is $\mathsf{Jo}_D = (-A^3)^{-\operatorname{wr}(D)} \langle D \rangle_{\mathrm K} \in \mathbb{Z}[A^{\pm 1}]$.

Let $D$, $E$ be diagrams.

1. (Invariance) If $D \sim E$, then $\mathsf{Jo}_D = \mathsf{Jo}_E$. Hence diagrams with different Jones polynomials are not equivalent.
2. (Even exponents) If $j$ is odd, then $\operatorname{coef}_j(\mathsf{Jo}_D) = 0$. So there is exactly one $g \in \mathbb{Z}[q^{\pm 1}]$ with $\mathsf{Jo}_D = g(A^{-2})$. The Jones polynomial written $V_D(t)$ in the literature is this $g$, with $q$ written as $t^{1/2}$ and $q^{2m}$ as $t^m$; that is, $A^{-4m}$ is written $t^m$ and $A^{-4m-2}$ is written $t^{m+1/2}$.
3. (Free circles) $\mathsf{Jo}_{\bigcirc} = 1$. If $D$ is equivalent to the diagram consisting of $k$ circles without crossings, then $\mathsf{Jo}_D = \delta^{k-1}$. In particular $\mathsf{Jo}_D = 1$ if $D$ is a diagram of the trivial knot.
4. (Comparison with the bracket) $\mathsf{Jo}_D \ne 0$, its top and lowest degrees are those of $\langle D \rangle_{\mathrm K}$ minus $3\operatorname{wr}(D)$, and $\operatorname{width} \mathsf{Jo}_D = \operatorname{width} \langle D \rangle_{\mathrm K}$. Hence equivalent diagrams have brackets of the same width.
:::

## 직관

체중계가 옷의 무게까지 함께 잰다고 합시다. 옷을 입고 벗을 때마다 눈금이 달라지지만, 옷의 무게를 따로 알면 빼서 몸무게를 얻습니다. 카우프만 괄호는 다이어그램에 붙은 고리까지 함께 재는 저울입니다. 부호가 $1$인 고리 하나는 $-A^3$을, $-1$인 고리 하나는 $-A^{-3}$을 곱해 놓습니다. 꼬임수는 고리를 하나 떼면 정확히 그 부호만큼 줄어드는 수이므로, $(-A^3)^{\operatorname{wr}(D)}$로 나누면 고리의 몫이 지워집니다.

괄호도 꼬임수도 불변량이 아닌데 둘을 합친 것은 불변량입니다. 두 값이 어긋나는 방식이 서로 맞물려 있기 때문입니다. 꼬임수에는 방향이 필요하므로 존스 다항식은 방향이 있는 다이어그램의 불변량입니다.

기호에 관해 한 가지 적어 둡니다. 많은 책은 존스 다항식을 $t$로 적고 지수에 $1/2$이 나옵니다. 여기서는 $A$로 적고, 견줄 때 (2)의 규칙으로 옮깁니다. 예를 들어 $A^{-4} + A^{-12} - A^{-16}$은 $t + t^3 - t^4$이고 $-A^{-2} - A^{-10}$은 $-t^{1/2} - t^{5/2}$입니다.

## 증명

:::idea
불변량인지는 네 가지에서만 확인하면 된다. R1에서는 괄호에 생기는 인자 $-A^{3\varepsilon_c}$과 꼬임수의 변화 $\varepsilon_c$가 상쇄되고, 나머지 셋에서는 괄호와 꼬임수가 둘 다 그대로이다.
:::

:::hint
$\varepsilon_c$가 $1$이든 $-1$이든 $-A^{3\varepsilon_c} = (-A^3)^{\varepsilon_c}$입니다.
:::

:::proof
**(1)** [[invariant-of-diagrams|불변량과 판정 방법]]의 1의 네 조건을 확인한다. 동형인 두 다이어그램은 괄호가 같고([[kauffman-bracket|카우프만 괄호]]의 6) 꼬임수가 같다([[writhe|꼬임수]]의 2의 (i)). R2와 R3에서도 괄호가 같고([[bracket-under-moves|카우프만 괄호와 움직임]]의 2와 3) 꼬임수가 같다(꼬임수의 2의 (iii)). $c$에 R1을 해서 $D'$을 얻으면 $\operatorname{wr}(D') = \operatorname{wr}(D) - \varepsilon_c$이고, $\varepsilon_c \in \{1, -1\}$이므로 $-A^{3\varepsilon_c} = (-A^3)^{\varepsilon_c}$이다. 카우프만 괄호와 움직임의 1에 의해
$$
\begin{aligned}
\mathsf{Jo}_D &= (-A^3)^{-\operatorname{wr}(D)} (-A^3)^{\varepsilon_c} \langle D' \rangle_{\mathrm K} \\
&= (-A^3)^{-\operatorname{wr}(D')} \langle D' \rangle_{\mathrm K} \\
&= \mathsf{Jo}_{D'}
\end{aligned}
$$
이다. 지수법칙은 가역원의 정수 거듭제곱의 것이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 8). 둘째 문장은 불변량과 판정 방법의 2이다.

**(2)** $w = \operatorname{wr}(D)$로 쓰면 $(-A^3)^{-w}$는 $A^{-3w}$이거나 $-A^{-3w}$이다. [[laurent-polynomial-ring|로랑 다항식환]]의 3에 의해 $\operatorname{coef}_j(\mathsf{Jo}_D)$는 $\operatorname{coef}_{j + 3w}(\langle D \rangle_{\mathrm K})$이거나 그 부호를 바꾼 것이다. $j$가 홀수이면 $w \equiv |C| \pmod 2$(꼬임수의 1)이므로 $j + 3w$와 $|C|$의 짝홀이 다르고, 카우프만 괄호의 4에 의해 이 계수는 $0$이다. 로랑 다항식환의 6의 (i)을 $m = -2$로 쓰면 이런 로랑 다항식은 $g(A^{-2})$ 꼴이고 $g$는 하나뿐이다.

**(3)** 교차점 없는 원 $k$개인 다이어그램의 꼬임수는 $0$이고 괄호는 $\delta^{k - 1}$이다(카우프만 괄호의 1). (1)을 쓴다.

**(4)** 카우프만 괄호의 5에 의해 $\langle D \rangle_{\mathrm K} \ne 0$이고, $\mathsf{Jo}_D$는 여기에 $A^{-3w}$ 또는 $-A^{-3w}$를 곱한 것이다. 로랑 다항식환의 7의 (ii)를 쓰고, $-1$을 곱해도 $0$이 아닌 계수의 자리가 변하지 않는다는 것을 쓴다. 마지막 문장은 (1)에서 나온다.
:::

## 예시와 반례

:::example[오른손 세잎매듭은 풀리지 않는다]
[[link-diagram-examples|오른손 세잎매듭]] $D$의 괄호는 $-A^5 - A^{-3} + A^{-7}$이고 꼬임수는 $3$입니다. $(-A^3)^{-3} = -A^{-9}$이므로
$$
\mathsf{Jo}_D = A^{-4} + A^{-12} - A^{-16}
$$
입니다. $1$이 아니므로 (3)에 의해 $D$는 자명한 매듭 다이어그램이 아닙니다. $t$로 적으면 $t + t^3 - t^4$입니다.
:::

:::example[호프 연환]
(O1+ U2+)(O2+ U1+)의 괄호는 $-A^4 - A^{-4}$이고 꼬임수는 $2$이므로 존스 다항식은 $A^{-6}(-A^4 - A^{-4}) = -A^{-2} - A^{-10}$입니다. 교차점 없는 원 둘의 값 $\delta = -A^2 - A^{-2}$와 다르므로 호프 연환은 두 원으로 떼어 놓을 수 없습니다.
:::

:::example[성분이 하나인데 분수 지수가 나오는 다이어그램]
가상 세잎매듭 O1+ O2+ U1+ U2+의 괄호는 $-A^{-4} + 1 + A^2$이고 꼬임수는 $2$입니다. 존스 다항식은 $A^{-4} + A^{-6} - A^{-10}$이고, $t$로 적으면 $t + t^{3/2} - t^{5/2}$입니다. 이 다이어그램도 자명한 매듭 다이어그램이 아닙니다.
:::

:::counterexample[존스 다항식이 같은데 동치가 아닌 두 다이어그램]
$D$를 (O1+ O2+)(U1+ U2+), $H$를 호프 연환 (O1+ U2+)(O2+ U1+)이라 합시다. 둘 다 원의 개수가 지수 $2, 0, 0, -2$에서 $2, 1, 1, 2$이고 꼬임수가 $2$이므로 존스 다항식은 $-A^{-2} - A^{-10}$으로 같습니다. 그런데 $D$의 두 연결수는 $2$와 $0$이고 $H$의 두 연결수는 $1$과 $1$이므로 [[linking-number|두 성분의 연결수]]의 3의 (ii)에 의해 동치가 아닙니다. (1)의 역은 거짓입니다.
:::

## 확인 질문

:::check[왼손 세잎매듭의 값 짐작하기]
괄호가 $f(A)$, 꼬임수가 $w$인 다이어그램이 있습니다. 괄호가 $f(A^{-1})$, 꼬임수가 $-w$인 다이어그램의 존스 다항식은 원래의 것과 어떤 관계인가요?

**답.** $(-A^3)^{w} f(A^{-1})$입니다. $\mathsf{Jo}_D = (-A^3)^{-w} f(A)$에서 $A$를 $A^{-1}$로 바꾸면 $(-A^{-3})^{-w} f(A^{-1}) = (-A^3)^{w} f(A^{-1})$이므로, 원래의 존스 다항식에서 $A$를 $A^{-1}$로 바꾼 것입니다. 교차점을 모두 바꾸면 이런 일이 생깁니다.
:::

:::check[꼬임수만큼의 차이]
두 다이어그램의 괄호가 $-A^{3}$과 $1$입니다. 두 다이어그램이 동치라면 꼬임수의 차는 얼마여야 하나요?

**답.** 존스 다항식이 같아야 하므로 꼬임수를 $w$, $w'$이라 하면 $(-A^3)^{1 - w} = (-A^3)^{-w'}$입니다. 양변의 최고차수를 견주면 $1 - w = -w'$이므로 $w - w' = 1$입니다.
:::
