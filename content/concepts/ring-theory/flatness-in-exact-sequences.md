---
title: 완전열과 평탄성, 국소 판정
title_en: Flatness in Exact Sequences and the Local Criterion
aliases: [평탄 가군의 완전열, 평탄성의 국소 판정, 평탄성은 국소적 성질, 극대 아이디얼마다 평탄, flatness in short exact sequences, flatness is a local property, local criterion for flatness at maximal ideals]
kind: theorem
field: ring-theory
msc: ["13C11", "13D02", "13B30"]
level: undergrad
summary: "짧은 완전열의 오른쪽 끝이 평탄하면 어느 가군을 텐서곱해도 완전열이 지켜지고, 가운데가 평탄한 것과 왼쪽이 평탄한 것이 같다. 평탄성은 소 아이디얼마다의 분수가군으로 내려가며, 극대 조건을 갖는 환에서는 극대 아이디얼마다 확인하면 충분하다. 유한생성 가군이 사영인지도 극대 아이디얼마다 자유인지로 정해진다."
requires: [integers-modulo-n, prime-number, injective-surjective-bijective, field, ideal, maximal-and-prime-ideals, polynomial-ring-in-several-variables, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, quotient-module, free-module, free-module-on-a-set, monic-relation-of-an-endomorphism, maximal-condition-on-submodules, local-ring, ring-of-fractions, module-of-fractions, exactness-of-fractions, local-global-principle-for-modules, exact-sequence-of-modules, five-lemma, snake-lemma, finitely-generated-projective-module, projective-modules-over-special-rings, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, symmetry-and-associativity-of-tensor-product, right-exactness-of-tensor-product, tensor-product-and-fractions, flat-module, finitely-presented-flat-module]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Flat modules and flat ring maps 절(Section 00H9), Lemma 00HL, algebra.tex:9043–9074; Lemma 00HM, algebra.tex:9077–9101; Lemma 00HT 의 (3), (4), algebra.tex:9202–9269; Finite projective modules 절, Lemma 00NX 의 (2)와 (5), algebra.tex:19038–19179"
    checked: original
    note: "00HL 이 (1)의 완전열이고, 자유 가군에서 오는 전사와 그 핵으로 만든 그림에 뱀 보조정리를 쓰는 증명도 같다. 00HM 이 (2)이며 출처는 아이디얼 판정으로 증명한다. 00HT 의 (3), (4)가 국소 판정이고 환에 극대 조건을 두지 않는다. 이 항목은 이 사이트의 국소-대역 정리가 극대 조건 아래의 것이어서 (4)의 (ii)에 그 가정을 둔다. 00NX 의 (2)와 (5)가 같다는 것에서 유한 표시를 극대 조건과 유한생성으로 바꾸면 (5)의 (ii)이다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "8장 1절, Proposition 1.5, p.448; 1.8, p.449; Theorem 1.16, p.452–454"
    checked: original
    note: "Theorem 1.16 의 1 이 (1)의 (i), 2 와 3 이 (2)이고, 4 의 a ⇒ b 를 원소로 적으면 가운데 가군이 평탄하고 I 가 유한생성일 때의 (1)의 (ii)이다. 출처의 1 의 증명은 텐서곱하는 가군이 유한생성인 경우를 먼저 하고 일반의 경우를 거기로 줄인다. Proposition 1.5 는 양 끝이 평탄하면 가운데가 평탄하다는 (2)의 한 방향을 관계식으로 증명한다. 1.8 이 극대 아이디얼마다의 판정이다."
  - ref: mathlib4-modules
    loc: "Mathlib/RingTheory/Flat/Localization.lean:67–79"
    checked: original
    note: "정리 flat_of_localized_maximal 이 극대 아이디얼마다 평탄하면 평탄하다는 것이다. 단사 준동형을 텐서곱한 것이 단사인지를 극대 아이디얼마다 확인하는 증명이고, (4)의 (ii)도 이 길을 따른다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-준동형과 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, 완전하다는 말과 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 텐서곱과 준동형의 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]과 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이고, 평탄하다는 말은 [[flat-module|평탄 가군]]의 것이다. [[maximal-and-prime-ideals|소 아이디얼]] $\mathfrak{p}$에 대하여 $R_{\mathfrak{p}}$는 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것, $M_{\mathfrak{p}}$는 [[module-of-fractions|분수가군]]의 것이다. 사영 가군은 [[finitely-generated-projective-module|유한생성 사영 가군]]의 것이고 늘 유한생성이며, 자유 가군(길이가 유한한 기저가 있는 가군)은 [[free-module|자유 가군과 기저의 보편 성질]]의 것이다.

(1)과 (2)에서 $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$은 $R$-가군의 짧은 완전열이다.

1. (오른쪽 끝이 평탄할 때) $M''$이 평탄하다고 하자.
   - (i) 모든 $R$-가군 $L$에서
     $$
     \begin{aligned}
     0 &\to M' \otimes_R L \\
     &\xrightarrow{\varphi \otimes i_L} M \otimes_R L \\
     &\xrightarrow{\psi \otimes i_L} M'' \otimes_R L \to 0
     \end{aligned}
     $$
     은 짧은 완전열이다. $L$을 왼쪽 자리에 둔 열도 그렇다. $M'$, $M$, $L$은 평탄하지 않아도 된다.
   - (ii) $I$가 $R$의 [[ideal|아이디얼]]이고 $x \in M'$이 $\varphi(x) \in IM$을 만족하면 $x \in IM'$이다. $IM$은 [[monic-relation-of-an-endomorphism|아이디얼과 가군의 곱]]이다.
2. (가운데와 왼쪽) $M''$이 평탄하면, $M$이 평탄한 것은 정확히 $M'$이 평탄할 때이다.
3. (오른쪽 끝은 평탄하지 않을 수 있다) $n \ge 2$이면 $\varphi(x) = nx$, $\psi(x) = [x]$인 $\mathbb{Z}$-가군의 짧은 완전열 $0 \to \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z} \xrightarrow{\psi} \mathbb{Z}_n \to 0$에서 왼쪽과 가운데는 평탄하고 [[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_n$은 평탄하지 않다.
4. (평탄성의 국소 판정) $M$이 $R$-가군이라 하자.
   - (i) $M$이 평탄하면 $R$의 모든 소 아이디얼 $\mathfrak{p}$에서 $M_{\mathfrak{p}}$는 $R_{\mathfrak{p}}$ 위에서 평탄하다.
   - (ii) $R$가 [[maximal-condition-on-submodules|극대 조건]]을 갖고, $R$의 모든 극대 아이디얼 $\mathfrak{m}$에서 $M_{\mathfrak{m}}$이 $R_{\mathfrak{m}}$ 위에서 평탄하면, $M$은 $R$ 위에서 평탄하다.

   따라서 $R$가 극대 조건을 가지면, $M$이 평탄한 것, 모든 소 아이디얼 $\mathfrak{p}$에서 $M_{\mathfrak{p}}$가 평탄한 것, 모든 극대 아이디얼 $\mathfrak{m}$에서 $M_{\mathfrak{m}}$이 평탄한 것은 서로 같다.
5. (사영 가군의 국소 판정)
   - (i) $M$이 사영 $R$-가군이면 $R$의 모든 소 아이디얼 $\mathfrak{p}$에서 $M_{\mathfrak{p}}$는 자유 $R_{\mathfrak{p}}$-가군이다.
   - (ii) $R$가 극대 조건을 갖고 $M$이 [[generated-submodule|유한생성]] $R$-가군이며, $R$의 모든 극대 아이디얼 $\mathfrak{m}$에서 $M_{\mathfrak{m}}$이 자유 $R_{\mathfrak{m}}$-가군이면, $M$은 사영 가군이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules. $R$-homomorphisms and the identity function $i_M$ are those of module homomorphisms, and exactness and short exact sequences are those of exact sequences and short exact sequences of modules. Tensor products and tensor products of homomorphisms are those of the tensor product of modules and the tensor product of module homomorphisms, and flatness is that of flat modules. For a prime ideal $\mathfrak{p}$, $R_{\mathfrak{p}}$ is that of multiplicative subsets and rings of fractions, and $M_{\mathfrak{p}}$ is that of modules of fractions. Projective modules are those of finitely generated projective modules and are always finitely generated, and free modules (modules with a basis of finite length) are those of free modules and the universal property of a basis.

In (1) and (2), $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ is a short exact sequence of $R$-modules.

1. (When the right end is flat) Let $M''$ be flat.
   - (i) For every $R$-module $L$,
     $$
     \begin{aligned}
     0 &\to M' \otimes_R L \\
     &\xrightarrow{\varphi \otimes i_L} M \otimes_R L \\
     &\xrightarrow{\psi \otimes i_L} M'' \otimes_R L \to 0
     \end{aligned}
     $$
     is a short exact sequence. So is the sequence with $L$ on the left. $M'$, $M$ and $L$ need not be flat.
   - (ii) If $I$ is an ideal of $R$ and $x \in M'$ satisfies $\varphi(x) \in IM$, then $x \in IM'$. Here $IM$ is the product of an ideal and a module.
2. (Middle and left) If $M''$ is flat, then $M$ is flat if and only if $M'$ is flat.
3. (The right end need not be flat) If $n \ge 2$, then in the short exact sequence of $\mathbb{Z}$-modules $0 \to \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z} \xrightarrow{\psi} \mathbb{Z}_n \to 0$ with $\varphi(x) = nx$, $\psi(x) = [x]$, the left and the middle are flat and the integers modulo $n$, $\mathbb{Z}_n$, are not flat.
4. (Local criterion for flatness) Let $M$ be an $R$-module.
   - (i) If $M$ is flat, then for every prime ideal $\mathfrak{p}$ of $R$, $M_{\mathfrak{p}}$ is flat over $R_{\mathfrak{p}}$.
   - (ii) If $R$ satisfies the maximal condition and $M_{\mathfrak{m}}$ is flat over $R_{\mathfrak{m}}$ for every maximal ideal $\mathfrak{m}$ of $R$, then $M$ is flat over $R$.

   Hence, if $R$ satisfies the maximal condition, the following are equivalent: $M$ is flat; $M_{\mathfrak{p}}$ is flat for every prime ideal $\mathfrak{p}$; $M_{\mathfrak{m}}$ is flat for every maximal ideal $\mathfrak{m}$.
5. (Local criterion for projective modules)
   - (i) If $M$ is a projective $R$-module, then $M_{\mathfrak{p}}$ is a free $R_{\mathfrak{p}}$-module for every prime ideal $\mathfrak{p}$ of $R$.
   - (ii) If $R$ satisfies the maximal condition, $M$ is a finitely generated $R$-module, and $M_{\mathfrak{m}}$ is a free $R_{\mathfrak{m}}$-module for every maximal ideal $\mathfrak{m}$ of $R$, then $M$ is projective.
:::

## 직관

$L$이 평탄하면 어떤 짧은 완전열에 $L$을 텐서곱해도 완전열이 지켜집니다. 이것은 평탄 가군의 정의에서 나옵니다. (1)은 다른 자리를 봅니다. $L$은 아무 가군이고, 텐서곱하는 열의 오른쪽 끝 $M''$이 평탄합니다. 그래도 왼쪽의 단사가 깨지지 않습니다.

까닭은 $L$을 자유 가군의 몫으로 쓰면 보입니다. $L = G/K$이고 $G$가 자유 가군이면 $G$를 텐서곱할 때는 단사가 지켜집니다. $K$로 나누면서 새로 $0$이 되는 텐서가 문제인데, 그것을 재는 것이 $M'' \otimes_R K \to M'' \otimes_R G$의 핵입니다. $M''$이 평탄하면 이 핵이 $0$입니다. [[snake-lemma|뱀 보조정리]]가 이 말을 정확하게 만듭니다.

평탄성은 단사라는 말로 정했고, 극대 조건을 갖는 환에서는 단사인지를 극대 아이디얼마다 확인할 수 있습니다. 분수가군을 만드는 일과 텐서곱을 만드는 일은 순서를 바꾸어도 되므로, 평탄한지도 극대 아이디얼마다 확인할 수 있습니다. 이런 환에서 사영 가군은 극대 아이디얼마다 분수가군이 자유 가군인 유한생성 가군과 같습니다.

## 증명

:::idea
(1)은 자유 가군 $G$에서 $L$로 가는 전사와 그 핵 $K$를 잡고, $K$를 텐서곱한 행에서 $G$를 텐서곱한 행으로 가는 그림에 뱀 보조정리를 쓴다. 세로 사상의 여핵이 $L$을 텐서곱한 열이다.
:::

:::hint
뱀 보조정리의 완전열에서 $\operatorname{Ker}(i_{M''} \otimes j)$가 $0$이면 여핵 사이의 어느 사상이 단사인가?
:::

:::hint
(2)에서 단사 $\theta : N' \to N$을 텐서곱한 두 짧은 완전열을 비교하라.
:::

:::hint
(4)의 (ii)에서 $(\theta \otimes i_M)_{\mathfrak{m}}$을 $\theta_{\mathfrak{m}} \otimes i_{M_{\mathfrak{m}}}$과 견주어 보라.
:::

:::proof
**(1)** (i) $G = R^{(L)}$을 집합 $L$ 위의 자유 가군이라 하자. [[free-module-on-a-set|집합 위의 자유 가군]]의 (4)에 의해 모든 $l \in L$에서 $p(e_l) = l$인 $R$-준동형 $p : G \to L$이 정확히 하나 있고, $p$는 전사이다. $K = \operatorname{Ker} p$라 하고 $j : K \to G$를 포함 함수라 하면 $K \xrightarrow{j} G \xrightarrow{p} L \to 0$은 완전하다. 다음 그림을 보자.
$$
\begin{array}{ccccc}
M' {\otimes_R} K & \!\!\to\!\! & M {\otimes_R} K & \!\!\to\!\! & M'' {\otimes_R} K \\
\Big\downarrow{\scriptstyle \alpha} & & \Big\downarrow{\scriptstyle \beta} & & \Big\downarrow{\scriptstyle \gamma} \\
M' {\otimes_R} G & \!\!\to\!\! & M {\otimes_R} G & \!\!\to\!\! & M'' {\otimes_R} G
\end{array}
$$
세로 사상은 $\alpha = i_{M'} \otimes j$, $\beta = i_M \otimes j$, $\gamma = i_{M''} \otimes j$이고, 가로 사상은 $\varphi$와 $\psi$에 $i_K$나 $i_G$를 텐서곱한 것이다. 두 네모는 준동형의 텐서곱의 (2)에 의해 가환이다. 윗줄은 [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (1)에 의해 가운데에서 완전하고 오른쪽 사상이 전사이다. 아랫줄은 $G$가 집합 위의 자유 가군이므로 같은 항목의 (4)에 의해 짧은 완전열이 된다. 따라서 이것은 뱀 그림이고, 뱀 보조정리의 (4)의 (iii)에 의해
$$
\bar{h} : \operatorname{Coker} \alpha \to \operatorname{Coker} \beta
$$
의 핵은 뱀 준동형 $\delta : \operatorname{Ker} \gamma \to \operatorname{Coker} \alpha$의 상이다. 여기서 $\bar{h}(u + \operatorname{Ran} \alpha) = (\varphi \otimes i_G)(u) + \operatorname{Ran} \beta$이다. $j$는 단사이고 $M''$은 평탄하므로 $\gamma$는 단사이다. 따라서 $\operatorname{Ker} \gamma = \{0\}$이고 $\bar{h}$는 단사이다.

$K \to G \to L \to 0$에 왼쪽에서 $M'$과 $M$을 텐서곱한 열은 텐서곱의 오른쪽 완전성의 (1)에 의해 완전하다. 뱀 보조정리의 (1)의 (iii)에 의해
$$
\begin{aligned}
a' &: \operatorname{Coker} \alpha \to M' \otimes_R L, \\
a &: \operatorname{Coker} \beta \to M \otimes_R L
\end{aligned}
$$
로서 $a'(u + \operatorname{Ran} \alpha) = (i_{M'} \otimes p)(u)$이고 $a(v + \operatorname{Ran} \beta) = (i_M \otimes p)(v)$인 동형사상이 있다. $u \in M' \otimes_R G$이면
$$
\begin{aligned}
&a(\bar{h}(u + \operatorname{Ran} \alpha)) \\
&\quad = (i_M \otimes p)\bigl((\varphi \otimes i_G)(u)\bigr) \\
&\quad = (\varphi \otimes i_L)\bigl((i_{M'} \otimes p)(u)\bigr) \\
&\quad = (\varphi \otimes i_L)(a'(u + \operatorname{Ran} \alpha))
\end{aligned}
$$
이므로 $\varphi \otimes i_L = a \circ \bar{h} \circ (a')^{-1}$은 단사이다. 나머지 두 자리의 완전성은 텐서곱의 오른쪽 완전성의 (1)이다. $L$을 왼쪽 자리에 둔 열은 [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 (1)의 자리를 바꾸는 동형사상으로 옮긴다.

(ii) [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (2)에 의해 $M$의 원소 $y$가 $IM$에 속하는 것은 정확히 $R/I \otimes_R M$에서 $(1 + I) \otimes y = 0$일 때이고, $M'$에서도 같다. $\varphi(x) \in IM$이면
$$
\begin{aligned}
&(i_{R/I} \otimes \varphi)\bigl((1 + I) \otimes x\bigr) \\
&\quad = (1 + I) \otimes \varphi(x) = 0
\end{aligned}
$$
이고, (i)을 $L = R/I$에 쓰면 $i_{R/I} \otimes \varphi$는 단사이다. 따라서 $(1 + I) \otimes x = 0$이고 $x \in IM'$이다.

**(2)** $\theta : N' \to N$이 단사 $R$-준동형이라 하자. (1)의 (i)을 $L = N'$과 $L = N$에 써서 얻은 두 짧은 완전열을 왼쪽 자리에 $N'$, $N$을 두어 쓰면
$$
\begin{aligned}
0 &\to N' \otimes_R M' \to N' \otimes_R M \\
&\to N' \otimes_R M'' \to 0, \\
0 &\to N \otimes_R M' \to N \otimes_R M \\
&\to N \otimes_R M'' \to 0
\end{aligned}
$$
이고, $\theta \otimes i_{M'}$, $\theta \otimes i_M$, $\theta \otimes i_{M''}$은 이 두 열 사이의 가환인 세로 사상이다. $\theta \otimes i_{M''}$은 단사이다.

$M'$이 평탄하면 $\theta \otimes i_{M'}$도 단사이므로 [[five-lemma|다섯 보조정리]]의 (4)의 (i)에 의해 $\theta \otimes i_M$은 단사이다. 따라서 $M$은 평탄하다.

$M$이 평탄하다고 하자. 왼쪽 네모에서
$$
\begin{aligned}
&(i_N \otimes \varphi) \circ (\theta \otimes i_{M'}) \\
&\quad = (\theta \otimes i_M) \circ (i_{N'} \otimes \varphi)
\end{aligned}
$$
이다. 오른쪽은 두 단사의 합성이므로 단사이다. 따라서 $\theta \otimes i_{M'}$은 단사이고 $M'$은 평탄하다.

**(3)** $n \ne 0$이므로 $\varphi$는 단사이고, $\psi$는 전사이며 $\operatorname{Ker} \psi = n\mathbb{Z} = \operatorname{Ran} \varphi$이다. $\mathbb{Z}$는 평탄 가군의 (3)에 의해 평탄하고, $\mathbb{Z}_n$은 그 (9)에 의해 평탄하지 않다.

**(4)** (i) 평탄 가군의 (7)의 (iii)을 $U = R - \mathfrak{p}$에 쓴 것이다.

(ii) $\theta : N' \to N$이 단사 $R$-준동형이라 하자. $\mathfrak{m}$이 $R$의 극대 아이디얼이면 $\mathfrak{m}$은 소 아이디얼이고, [[exactness-of-fractions|분수가군과 부분가군·몫가군]]의 (1)에 의해 $\theta_{\mathfrak{m}} : N'_{\mathfrak{m}} \to N_{\mathfrak{m}}$은 단사이다. $M_{\mathfrak{m}}$이 $R_{\mathfrak{m}}$ 위에서 평탄하므로
$$
\begin{aligned}
&\theta_{\mathfrak{m}} \otimes i_{M_{\mathfrak{m}}} : \\
&\quad N'_{\mathfrak{m}} \otimes_{R_{\mathfrak{m}}} M_{\mathfrak{m}} \to N_{\mathfrak{m}} \otimes_{R_{\mathfrak{m}}} M_{\mathfrak{m}}
\end{aligned}
$$
은 단사이다. 분수가군의 (2)의 (i)에 의해 $i_{M_{\mathfrak{m}}} = (i_M)_{\mathfrak{m}}$이다. [[tensor-product-and-fractions|텐서곱과 분수가군]]의 (3)에 의해 이 준동형은 두 동형사상
$$
\begin{aligned}
N'_{\mathfrak{m}} \otimes_{R_{\mathfrak{m}}} M_{\mathfrak{m}} &\to (N' \otimes_R M)_{\mathfrak{m}}, \\
N_{\mathfrak{m}} \otimes_{R_{\mathfrak{m}}} M_{\mathfrak{m}} &\to (N \otimes_R M)_{\mathfrak{m}}
\end{aligned}
$$
으로 $(\theta \otimes i_M)_{\mathfrak{m}}$에 옮겨진다. 따라서 $(\theta \otimes i_M)_{\mathfrak{m}}$은 단사이다. 이것이 $R$의 모든 극대 아이디얼에서 성립하고 $R$가 극대 조건을 가지므로, [[local-global-principle-for-modules|극대 아이디얼마다 확인하기]]의 (4)에 의해 $\theta \otimes i_M$은 단사이다. 그러므로 $M$은 평탄하다.

극대 아이디얼은 소 아이디얼이므로 마지막 문장은 (i)과 (ii)에서 나온다.

**(5)** (i) $S = R - \mathfrak{p}$라 하자. $S^{-1}R = R_{\mathfrak{p}}$이고, 평탄 가군의 (6)의 (iv)에 의해 $R_{\mathfrak{p}} \otimes_R M$은 사영 $R_{\mathfrak{p}}$-가군이다. 텐서곱과 분수가군의 (1)에 의해 이것은 $M_{\mathfrak{p}}$와 동형이므로, 유한생성 사영 가군의 (2)에 의해 $M_{\mathfrak{p}}$는 사영 $R_{\mathfrak{p}}$-가군이다. [[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (4)에 의해 $R_{\mathfrak{p}}$는 국소환이다. [[projective-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 사영 가군]]의 (1)의 (i)에 의해 $M_{\mathfrak{p}}$는 자유 가군이다.

(ii) 자유 가군은 평탄하므로 (4)의 (ii)에 의해 $M$은 평탄하다. $R$가 극대 조건을 갖고 $M$이 유한생성이므로 [[finitely-presented-flat-module|유한 표시 평탄 가군은 사영]]의 (2)에 의해 $M$은 사영 가군이다.
:::

## 예시와 반례

:::example[법 $n$으로 줄여도 단사인 준동형]
$\varphi : \mathbb{Z} \to \mathbb{Z}^2$, $\varphi(x) = (2x, 3x)$를 봅시다. $(a, b)$를 $3a - 2b$로 보내는 $\psi : \mathbb{Z}^2 \to \mathbb{Z}$는 전사이고 그 핵은 $\varphi$의 상입니다. $3a = 2b$이면 $a = 2x$, $b = 3x$인 정수 $x$가 있기 때문입니다. 오른쪽 끝 $\mathbb{Z}$가 평탄하므로 (1)에 의해 모든 $n \ge 2$에서 $x$를 $(2x, 3x)$로 보내는 $\mathbb{Z}_n \to \mathbb{Z}_n^2$도 단사입니다. 실제로 $2x$와 $3x$가 모두 $0$이면 $x = 3x - 2x = 0$입니다.

$\varphi(x) = (2x, 4x)$로 바꾸면 $\mathbb{Z}_2 \to \mathbb{Z}_2^2$은 영 준동형이 됩니다. 이때 몫가군 $\mathbb{Z}^2/\operatorname{Ran} \varphi$에는 $(1, 2)$의 류라는 $0$이 아닌 원소가 있고 $2$를 곱하면 $0$입니다. 그래서 오른쪽 끝이 평탄하지 않습니다.
:::

:::example[극대 아이디얼마다 다른 자유 가군]
$R = \mathbb{Z}_6$이고 $M = \{[0], [3]\}$이라 합시다. $R$의 극대 아이디얼은 $[2]R$와 $[3]R$입니다. $\mathfrak{m} = [3]R$이면 $[2] \notin \mathfrak{m}$이고 $[2][3] = [0]$이므로 $M_{\mathfrak{m}}$은 영가군입니다. $\mathfrak{m} = [2]R$이면 $[3] \notin \mathfrak{m}$이고 $[3]$은 $R/M$의 원소를 모두 $0$으로 보내므로 $(R/M)_{\mathfrak{m}}$은 영가군이고, $M_{\mathfrak{m}} = R_{\mathfrak{m}}$입니다. 두 극대 아이디얼에서 모두 자유 가군이므로 (5)의 (ii)에 의해 $M$은 사영 가군입니다. 그러나 $M$은 자유 가군이 아닙니다. 원소의 개수 $2$가 $6^n$ 꼴이 아니기 때문입니다. 기저의 길이는 극대 아이디얼에 따라 $0$과 $1$로 다릅니다.
:::

:::counterexample[(5)의 (ii)에서 유한생성을 빼면]
$M$을, 기약분수로 썼을 때 분모가 어떤 소수의 제곱으로도 나누어떨어지지 않는 유리수 전체라 합시다. 그런 두 분모의 최소공배수도 같은 성질을 가지므로 $M$은 $\mathbb{Z}$-가군 $\mathbb{Q}$의 부분가군입니다. [[prime-number|소수]] $p$와 $\mathfrak{m} = p\mathbb{Z}$에서 $M_{\mathfrak{m}}$의 원소는 $\frac{1}{p}$에 분모가 $p$로 나누어떨어지지 않는 분수를 곱한 것으로 정확히 한 가지로 쓰입니다. 곧 $M_{\mathfrak{m}}$은 $\frac{1}{p}$을 기저로 갖는 자유 가군입니다. 그러나 $M$은 유한생성이 아닙니다. 원소 유한 개의 공통분모를 $b$라 하면, $b$를 나누지 않는 소수 $p$에 대하여 $\frac{1}{p}$은 그 원소들이 생성한 부분가군에 속하지 않기 때문입니다. 따라서 $M$은 사영 가군이 아닙니다. (4)의 (ii)는 쓸 수 있어서 $M$은 평탄합니다.
:::

## 확인 질문

:::check[가운데 $M$이 평탄하다는 것만으로 $M'$이 평탄한가?]
그렇지 않습니다. $F$가 [[field|체]]이고 $R = F[X, Y]$가 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며 $I$가 $X$와 $Y$가 생성한 아이디얼이면, $0 \to I \to R \to R/I \to 0$에서 $R$는 평탄하지만 $I$는 평탄 가군의 (9)에 의해 평탄하지 않습니다. 그러므로 (2)에 의해 $R/I$도 평탄하지 않습니다.
:::

:::check[(1)의 (i)의 증명에서 $L$이 자유 가군의 몫이라는 것을 얻을 때 고른 것이 있는가?]
없습니다. 생성하는 집합을 따로 고르지 않고 $L$의 원소 전체를 썼습니다. $G = R^{(L)}$의 $e_l$을 $l$로 보내면 전사가 됩니다. $L$이 영가군이면 $G = R^{(\{0\})}$은 $R$와 동형이고 $K = G$입니다. 이때 $\alpha$, $\beta$, $\gamma$는 항등함수이고 여핵은 모두 영가군입니다.
:::
