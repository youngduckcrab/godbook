---
title: C*-대수
title_en: C*-Algebras
aliases: [C*-대수, 씨스타 대수, 대합, C*-대수의 정규원소, 가환 C*-대수의 겔판트 정리, C*-algebra, involution, normal element, commutative Gelfand–Naimark theorem, continuous functional calculus in a C*-algebra]
kind: definition
field: functional-analysis
msc: ["46L05", "46J10", "47A60"]
level: grad
summary: 수반작용소처럼 행동하는 대합이 있고 원소와 그 대합의 곱의 노름이 노름의 제곱인 바나흐 대수를 C*-대수라 한다. 정규원소의 노름이 스펙트럼 반지름이라는 것, 자기수반 원소의 스펙트럼이 실수라는 것, 대수를 줄여도 스펙트럼이 변하지 않는다는 것을 보인다. 가환이면 겔판트 변환이 연속함수의 대수와의 동형이고, 이것으로 정규원소에 스펙트럼 위의 연속함수를 대입한다.
requires: [banach-algebra, spectral-radius-in-a-banach-algebra, character-of-a-commutative-banach-algebra, gelfand-transform, holomorphic-functional-calculus, stone-weierstrass-theorem, tensor-algebra, field, normed-space, banach-space, separable-normed-space, well-orderably-separable-space, compact-space, continuous-map, homeomorphism, continuous-image-of-compact, hausdorff-space, distance-to-a-set, space-of-bounded-functions-is-banach, space-of-bounded-operators, hilbert-space, hilbert-space-adjoint, self-adjoint-operator, unitary-and-normal-operators, conjugate-transpose]
sources:
  - ref: thill-normed-star-algebras
    loc: "(2.8)–(2.10) (p.8), (2.11), (2.13) (p.9), (7.5) (pp.23–24), (7.6) (p.24), (8.4) (p.26), (11.3)–(11.5) (pp.34–35), (11.8), (11.9) (p.36), (11.12) (p.37), (14.19) (p.47), (15.8), (15.9) (p.50), (15.10) (p.51), (21.5) (p.74)"
    checked: original
    note: "(1)–(8)에 해당한다. 출처의 대수에는 단위원이 없을 수 있고, 이 항목은 바나흐 대수의 정의대로 단위원을 둔다. 자기수반 원소의 스펙트럼이 실수라는 것을 출처는 더 넓은 대합 대수의 판정에서 얻고, 이 항목은 스펙트럼을 순허수만큼 옮겨 (4)의 (i)처럼 바로 얻는다. 출처의 (15.8)은 곱셈적 범함수의 존재를 선택 공리에서 얻는다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2.3.1 (p.7), 2.3.3, 2.3.4 (p.8), 2.4.1 (p.10), 2.4.4 (p.10), 3.0.7 (pp.11–12), 3.1.1 (p.12), 6.1.2–6.1.4 (pp.27–28)"
    checked: original
    note: "2.3.3은 (3)의 (iii), 3.0.7은 (6)의 가분인 경우, 6.1.4는 (7)을 교환하는 정규원소 여러 개로 넓힌 것이다. 출처도 선택 공리를 쓰지 않으며, 6.1.2의 증명은 집합론의 절대성 정리를 지난다. 이 항목은 정규원소가 생성하는 대수가 가분이라는 것과 곱셈적 범함수의 (3)으로 바로 증명한다. 3.1.1은 선택 공리를 두지 않을 때 (6)의 가정을 그냥 지울 수는 없다는 것을 보여 주는 대수를 만든다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Mathlib/Analysis/CStarAlgebra/Spectrum.lean:137 IsStarNormal.spectralRadius_eq_nnNorm, :179 IsSelfAdjoint.mem_spectrum_eq_re, :257 spectrum_eq; Mathlib/Analysis/CStarAlgebra/GelfandDuality.lean:135 gelfandTransform_map_star, :142 gelfandTransform_isometry, :157 gelfandTransform_bijective; Mathlib/Analysis/CStarAlgebra/ContinuousFunctionalCalculus/Basic.lean:96 characterSpaceHomeo, :112 continuousFunctionalCalculus"
    checked: original
    note: "차례로 (3), (4), (5), (6), (7)에 해당한다."
  - ref: arcozzi-functional-analysis
    loc: "3.9.1절의 Theorem 3.20 (vi) (p.85), Corollary 3.7 (p.86)"
    checked: original
    note: "힐베르트 공간의 작용소에서 T*T 의 노름이 T 의 노름의 제곱이라는 것과 자기수반작용소의 스펙트럼 반지름이 노름이라는 것이다. (1)의 (ii)와 (3)의 (i)의 특수한 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
바나흐 대수, 스펙트럼 $\operatorname{Sp}_A(a)$, 닫힌 부분대수, 생성하는 닫힌 부분대수 $\operatorname{alg}(S)$는 [[banach-algebra|바나흐 대수]], 스펙트럼 반지름 $\operatorname{spr}(a)$는 [[spectral-radius-in-a-banach-algebra|바나흐 대수의 스펙트럼 반지름]]의 것이다. 곱셈적 범함수의 공간 $\operatorname{Mult}(A)$는 [[character-of-a-commutative-banach-algebra|곱셈적 범함수]], $\hat{a}$는 [[gelfand-transform|겔판트 변환]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. 스칼라는 모두 복소수이다.

**대합과 C\*-대수.** 바나흐 대수 $A$에서 $A$로 가는 함수가 $a$를 $a^*$로 보내고, 모든 $a, b \in A$와 $\lambda \in \mathbb{C}$에서 다음을 만족할 때 이 함수를 **대합**(involution)이라 하고, 대합을 갖춘 $A$를 **C\*-대수**(C\*-algebra)라 한다.

- (가) $(a + b)^* = a^* + b^*$이고 $(\lambda a)^* = \overline{\lambda}\,a^*$이다.
- (나) $(ab)^* = b^*a^*$이다.
- (다) $(a^*)^* = a$이다.
- (라) $\lVert a^*a \rVert_A = \lVert a \rVert_A^2$이다.

**원소의 이름.** $a^* = a$이면 $a$를 **자기수반**, $a^*a = aa^*$이면 **정규**, $a^*a = aa^* = 1$이면 **유니터리** 원소라 한다.

**부분대수와 준동형.** C\*-대수 $A$의 닫힌 부분대수 $B$가 모든 $b \in B$에서 $b^* \in B$를 만족하면 $B$를 **닫힌 \*-부분대수**라 한다. $B$는 $A$의 노름과 대합으로 C\*-대수이다. C\*-대수 사이의 대수 준동형 $\theta : A \to A'$이 모든 $a$에서 $\theta(a^*) = \theta(a)^*$를 만족하면 **\*-준동형**이라 한다. 연속이라고 가정하지 않는다.

아래에서 $A$는 C\*-대수이고 $a \in A$이다. 다음이 성립한다.

1. (예)
   - (i) $K$가 공집합이 아닌 콤팩트 공간이면 $C(K, \mathbb{C})$는 켤레 $f^* = \overline{f}$로 가환 C\*-대수이다. $K$가 한 점이면 이것은 $\mathbb{C}$이다.
   - (ii) $H \ne \{0_H\}$가 복소 [[hilbert-space|힐베르트 공간]]이면 $\mathscr{L}(H)$는 [[hilbert-space-adjoint|수반작용소]]를 대합으로 하여 C\*-대수이다. 자기수반 원소와 정규 원소는 [[self-adjoint-operator|자기수반작용소]]와 [[unitary-and-normal-operators|정규작용소]]이고, 유니터리 원소는 전사인 유니터리 사상이다.
2. (대합과 노름, 스펙트럼)
   - (i) $1^* = 1$이고 $\lVert a^* \rVert_A = \lVert a \rVert_A$이다. 따라서 대합은 연속이다.
   - (ii) $a$가 가역원이면 $a^*$도 가역원이고 $(a^*)^{-1} = (a^{-1})^*$이다. $\operatorname{Sp}_A(a^*) = \{\overline{\lambda} : \lambda \in \operatorname{Sp}_A(a)\}$이다.
   - (iii) $a = h + ik$인 자기수반 원소 $h$, $k$가 정확히 한 쌍 있다.
3. (노름은 스펙트럼이 정한다)
   - (i) $a$가 정규이면 $\lVert a^2 \rVert_A = \lVert a \rVert_A^2$이고 $\operatorname{spr}(a) = \lVert a \rVert_A$이다.
   - (ii) 모든 $a \in A$에서 $\lVert a \rVert_A = \sqrt{\operatorname{spr}(a^*a)}$이다. 따라서 대수의 연산과 대합이 같으면 C\*-대수의 노름은 하나뿐이다.
4. (스펙트럼의 자리)
   - (i) $a$가 자기수반이면 $\operatorname{Sp}_A(a) \subseteq \mathbb{R}$이다.
   - (ii) $a$가 유니터리이면 $\operatorname{Sp}_A(a)$의 모든 점의 절댓값은 $1$이다.
5. (**스펙트럼은 대수를 줄여도 변하지 않는다**) $B$가 $A$의 닫힌 \*-부분대수이고 $b \in B$이면 $\operatorname{Sp}_B(b) = \operatorname{Sp}_A(b)$이다. 특히 $b$가 $A$에서 가역이면 $b^{-1} \in B$이다.
6. (**가환 C\*-대수의 겔판트 정리**, commutative Gelfand–Naimark theorem) $A$가 가환이라 하자. 모든 $\chi \in \operatorname{Mult}(A)$에서 $\chi(a^*) = \overline{\chi(a)}$이다. $A$가 정렬 가분이면 겔판트 변환은 $A$에서 $C(\operatorname{Mult}(A), \mathbb{C})$로 가는 전단사 \*-준동형이고 노름을 보존한다. $A$가 가분이면 다른 가정이 없어도 그렇다. 더 일반적으로 $D$가 정렬 가분인 가환 바나흐 대수이고 $d \in D$마다 $\hat{c} = \overline{\hat{d}}$인 $c \in D$가 있으면, $D$의 겔판트 변환의 상은 $C(\operatorname{Mult}(D), \mathbb{C})$에서 조밀하다.
7. (**정규원소의 연속 함수 계산**) $b \in A$가 정규이고 $K = \operatorname{Sp}_A(b)$라 하자. $K$는 공집합이 아닌 콤팩트 집합이다.
   - (i) $\Phi(\mathrm{z}) = b$인 \*-준동형 $\Phi : C(K, \mathbb{C}) \to A$가 정확히 하나 있다. 여기서 $\mathrm{z}$는 $\lambda$를 $\lambda$로 보내는 함수이다. $\Phi(f)$를 $f(b)$로 쓴다. 모든 $f$에서 $\lVert f(b) \rVert_A = \lVert f \rVert_\infty$이고, $f(b)$ 전체의 집합은 $\operatorname{alg}(\{b, b^*\})$이다. 이것은 $b$를 원소로 갖는 가장 작은 닫힌 \*-부분대수이고 가환이며 가분이다.
   - (ii) $\operatorname{Sp}_A(f(b)) = f(K)$이다. $c \in A$가 $b$, $b^*$와 교환하면 $f(b)$와 교환한다.
   - (iii) $g \in C(f(K), \mathbb{C})$이면 $g(f(b)) = (g \circ f)(b)$이다.
   - (iv) $\theta : A \to A'$이 C\*-대수 사이의 \*-준동형이면 $\theta(b)$는 정규이고 $\operatorname{Sp}_{A'}(\theta(b)) \subseteq K$이며 $\theta(f(b)) = f(\theta(b))$이다. 오른쪽에는 $f$의 제한을 대입한다.
   - (v) $U$가 $K$를 포함하는 $\mathbb{C}$의 열린집합이고 $F : U \to \mathbb{C}$가 정칙이면, $F$의 $K$로의 제한을 대입한 것은 [[holomorphic-functional-calculus|정칙 함수 계산]]의 $F(b)$와 같다.
8. (\*-준동형의 노름) $\theta : A \to A'$이 C\*-대수 사이의 \*-준동형이면 $\lVert \theta(a) \rVert_{A'} \le \lVert a \rVert_A$이다. $\theta$가 단사이면 $\lVert \theta(a) \rVert_{A'} = \lVert a \rVert_A$이고, 상 $\theta(A)$는 $A'$의 닫힌 \*-부분대수이다.
:::

:::english
Banach algebras, spectra $\operatorname{Sp}_A(a)$, closed subalgebras, the closed subalgebra $\operatorname{alg}(S)$ generated by $S$, spectral radii, the space of characters $\operatorname{Mult}(A)$, Gelfand transforms $\hat{a}$ and well-orderably separable spaces are as in the entries cited. All scalars are complex.

**Involutions and C\*-algebras.** Let $A$ be a Banach algebra and $a \to a^*$ a map from $A$ to $A$ such that for all $a, b \in A$ and $\lambda \in \mathbb{C}$: (a) $(a + b)^* = a^* + b^*$ and $(\lambda a)^* = \overline{\lambda}\,a^*$; (b) $(ab)^* = b^*a^*$; (c) $(a^*)^* = a$; (d) $\lVert a^*a \rVert_A = \lVert a \rVert_A^2$. The map is called an involution, and $A$ with it is called a C\*-algebra.

**Names of elements.** An element $a$ is self-adjoint if $a^* = a$, normal if $a^*a = aa^*$, and unitary if $a^*a = aa^* = 1$.

**Subalgebras and homomorphisms.** A closed subalgebra $B$ of $A$ with $b^* \in B$ for all $b \in B$ is called a closed \*-subalgebra; it is a C\*-algebra with the norm and involution of $A$. An algebra homomorphism $\theta : A \to A'$ of C\*-algebras with $\theta(a^*) = \theta(a)^*$ for all $a$ is called a \*-homomorphism. Continuity is not assumed.

Let $A$ be a C\*-algebra and $a \in A$.

1. (Examples) (i) For a nonempty compact space $K$, $C(K, \mathbb{C})$ is a commutative C\*-algebra with $f^* = \overline{f}$; for a one-point space it is $\mathbb{C}$. (ii) For a complex Hilbert space $H \ne \{0_H\}$, $\mathscr{L}(H)$ is a C\*-algebra with the adjoint as involution. Its self-adjoint and normal elements are the self-adjoint and normal operators, and its unitary elements are the surjective unitary maps.
2. (Involution, norm and spectrum) (i) $1^* = 1$ and $\lVert a^* \rVert_A = \lVert a \rVert_A$; hence the involution is continuous. (ii) If $a$ is invertible, so is $a^*$, and $(a^*)^{-1} = (a^{-1})^*$. We have $\operatorname{Sp}_A(a^*) = \{\overline{\lambda} : \lambda \in \operatorname{Sp}_A(a)\}$. (iii) There is exactly one pair of self-adjoint $h$, $k$ with $a = h + ik$.
3. (The spectrum determines the norm) (i) If $a$ is normal, then $\lVert a^2 \rVert_A = \lVert a \rVert_A^2$ and $\operatorname{spr}(a) = \lVert a \rVert_A$. (ii) For every $a \in A$, $\lVert a \rVert_A = \sqrt{\operatorname{spr}(a^*a)}$. Hence an algebra with a given involution has at most one C\*-algebra norm.
4. (Location of the spectrum) (i) If $a$ is self-adjoint, then $\operatorname{Sp}_A(a) \subseteq \mathbb{R}$. (ii) If $a$ is unitary, every point of $\operatorname{Sp}_A(a)$ has absolute value $1$.
5. (Spectra do not change in smaller algebras) If $B$ is a closed \*-subalgebra of $A$ and $b \in B$, then $\operatorname{Sp}_B(b) = \operatorname{Sp}_A(b)$. In particular $b^{-1} \in B$ if $b$ is invertible in $A$.
6. (Commutative Gelfand–Naimark theorem) Let $A$ be commutative. Then $\chi(a^*) = \overline{\chi(a)}$ for all $\chi \in \operatorname{Mult}(A)$. If $A$ is well-orderably separable, the Gelfand transform is a norm-preserving bijective \*-homomorphism from $A$ onto $C(\operatorname{Mult}(A), \mathbb{C})$. If $A$ is separable this holds without further assumptions. More generally, if $D$ is a well-orderably separable commutative Banach algebra and for every $d \in D$ there is $c \in D$ with $\hat{c} = \overline{\hat{d}}$, then the range of the Gelfand transform of $D$ is dense in $C(\operatorname{Mult}(D), \mathbb{C})$.
7. (Continuous functional calculus for normal elements) Let $b \in A$ be normal and $K = \operatorname{Sp}_A(b)$, a nonempty compact set. (i) There is exactly one \*-homomorphism $\Phi : C(K, \mathbb{C}) \to A$ with $\Phi(\mathrm{z}) = b$, where $\mathrm{z}$ is the function $\lambda \to \lambda$. Write $f(b)$ for $\Phi(f)$. Then $\lVert f(b) \rVert_A = \lVert f \rVert_\infty$ for all $f$, and the set of all $f(b)$ is $\operatorname{alg}(\{b, b^*\})$, which is the smallest closed \*-subalgebra containing $b$ and is commutative and separable. (ii) $\operatorname{Sp}_A(f(b)) = f(K)$. If $c \in A$ commutes with $b$ and $b^*$, it commutes with $f(b)$. (iii) $g(f(b)) = (g \circ f)(b)$ for $g \in C(f(K), \mathbb{C})$. (iv) If $\theta : A \to A'$ is a \*-homomorphism of C\*-algebras, then $\theta(b)$ is normal, $\operatorname{Sp}_{A'}(\theta(b)) \subseteq K$ and $\theta(f(b)) = f(\theta(b))$, where the restriction of $f$ is used on the right. (v) If $U \supseteq K$ is open in $\mathbb{C}$ and $F : U \to \mathbb{C}$ is holomorphic, then the value at the restriction of $F$ to $K$ is $F(b)$ in the sense of the holomorphic functional calculus.
8. (Norms of \*-homomorphisms) If $\theta : A \to A'$ is a \*-homomorphism of C\*-algebras, then $\lVert \theta(a) \rVert_{A'} \le \lVert a \rVert_A$. If $\theta$ is injective, then $\lVert \theta(a) \rVert_{A'} = \lVert a \rVert_A$ and $\theta(A)$ is a closed \*-subalgebra of $A'$.
:::

## 직관

복소수에 켤레가 있듯이 힐베르트 공간의 작용소에는 수반작용소가 있습니다. C\*-대수는 작용소의 대수에서 더하기, 곱하기, 노름에 이 연산 하나를 더 남긴 구조입니다. 네 조건 가운데 셋은 계산 규칙이고, 힘이 있는 것은 노름의 조건 (라)입니다.

(라)는 대수와 노름을 단단히 묶습니다. 보통의 바나흐 대수에서는 노름을 조금 바꾸어도 대수는 그대로이지만, C\*-대수에서는 노름이 $a^*a$의 스펙트럼에서 읽힙니다. 스펙트럼은 가역인지만 묻는 것이므로, 노름에 관한 물음이 모두 대수의 물음으로 바뀝니다. \*-준동형이 저절로 연속이고 노름을 늘리지 않는 것이 이 때문입니다.

정규원소는 $b$와 $b^*$가 교환하는 원소입니다. 그러면 둘이 만드는 대수가 가환이고, 가환인 C\*-대수는 (6)에 의해 연속함수의 대수와 구별되지 않습니다. 그 함수들이 놓인 공간을 찾아 보면 $b$의 스펙트럼입니다. 그래서 $b$를 변수 $\lambda$로, $b^*$를 $\overline{\lambda}$로 읽으면서 연속함수를 마음대로 대입할 수 있습니다. 원소 하나가 만드는 대수는 늘 가분이므로 이 일에는 정렬 가분이라는 가정이 필요하지 않습니다.

## 증명

:::idea
(라)에서 정규원소의 제곱의 노름이 노름의 제곱임을 얻고, 스펙트럼 반지름의 공식으로 노름을 스펙트럼으로 바꾼다. 자기수반 원소의 스펙트럼이 실수라는 것은 $a + it1$의 노름을 모든 실수 $t$에서 재면 나온다. (5)는 $b^*b$가 자기수반이라는 것으로, (6)은 겔판트 변환의 (3)과 스톤–바이어슈트라스 정리로, (7)은 (6)을 $b$와 $b^*$가 생성하는 가분인 대수에 써서 얻는다.
:::

:::hint
(4)의 (i): $\alpha + i\beta \in \operatorname{Sp}_A(a)$이면 $\alpha + i(\beta + t) \in \operatorname{Sp}_A(a + it1)$이다. $\lVert a + it1 \rVert_A^2$을 (라)로 어림하라.
:::

:::hint
(5): $b$가 $A$에서 가역이면 $b^{-1} = (b^*b)^{-1}b^*$이다.
:::

:::hint
(8)의 단사인 경우: $\operatorname{Sp}(\theta(h))$가 $\operatorname{Sp}(h)$보다 작으면 앞의 것 위에서 $0$이고 $0$이 아닌 연속함수를 $h$에 대입하라.
:::

:::proof
노름의 아래 글자는 줄여 쓴다.

**(1).** (i) 바나흐 대수의 (4)의 (ii)에 의해 가환 바나흐 대수이고, (가)–(다)는 점마다 성립한다. $\lVert \overline{f}f \rVert_\infty$는 $|f|^2$의 최댓값이므로 $\lVert f \rVert_\infty^2$이다. (ii) 바나흐 대수의 (4)의 (i)에 의해 바나흐 대수이다. [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (2)가 (가)–(다)이고 (3)이 (라)이다. 유니터리 원소에 관한 말은 [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]]의 (1)과 (3)이다.

**(2).** (i) $1^* = 1^*1$이고, 양쪽에 대합을 쓰면 $1 = (1^*1)^* = 1^*1$이므로 $1^* = 1$이다. (라)와 바나흐 대수의 조건에서 $\lVert a \rVert^2 \le \lVert a^* \rVert \lVert a \rVert$이므로 $\lVert a \rVert \le \lVert a^* \rVert$이고, $a^*$에 쓰면 반대 부등식이다($a = 0$이면 $a^* = 0$이다). 대합은 (가)에 의해 차를 보존하므로 거리를 보존한다. (ii) $aa^{-1} = a^{-1}a = 1$에 대합을 쓴다. 이것과 (다)를 $\lambda 1 - a$에 쓰면 스펙트럼의 식이 나온다. (iii) $h = \frac{1}{2}(a + a^*)$와 $k = \frac{1}{2i}(a - a^*)$는 자기수반이고 $a = h + ik$이다. 거꾸로 $a = h + ik$이면 $a^* = h - ik$이므로 $h$와 $k$는 이 식으로 정해진다.

**(3).** (i) $a$가 정규이면 $(a^2)^*a^2 = a^*a^*aa = (a^*a)(a^*a) = (a^*a)^*(a^*a)$이다. (라)를 세 번 쓰면
$$
\begin{aligned}
\lVert a^2 \rVert^2 &= \lVert (a^2)^*a^2 \rVert \\
&= \lVert (a^*a)^*(a^*a) \rVert \\
&= \lVert a^*a \rVert^2 = \lVert a \rVert^4
\end{aligned}
$$
이다. $a^2$도 정규이므로 귀납법으로 $0$ 이상인 모든 정수 $k$에서 $m = 2^k$일 때 $\lVert a^m \rVert = \lVert a \rVert^m$이다. 바나흐 대수의 스펙트럼 반지름의 (2)의 (i)에서 $\sqrt[n]{\lVert a^n \rVert}$은 $\operatorname{spr}(a)$로 수렴하므로 $\operatorname{spr}(a) = \lVert a \rVert$이다. (ii) $a^*a$는 자기수반이고 따라서 정규이므로 (i)과 (라)에서 $\operatorname{spr}(a^*a) = \lVert a^*a \rVert = \lVert a \rVert^2$이다. 스펙트럼 반지름은 대수의 연산만으로 정해진다.

**(4).** (i) $\alpha$, $\beta$가 실수이고 $\alpha + i\beta \in \operatorname{Sp}_A(a)$라 하자. $t$가 실수이면 $\alpha + i(\beta + t) \in \operatorname{Sp}_A(a + it1)$이고 $(a + it1)^* = a - it1$이다. 스펙트럼의 점의 절댓값은 노름 이하이므로
$$
\begin{aligned}
&\alpha^2 + (\beta + t)^2 \le \lVert a + it1 \rVert^2 \\
&\quad = \lVert (a - it1)(a + it1) \rVert \\
&\quad = \lVert a^2 + t^2 1 \rVert \le \lVert a \rVert^2 + t^2
\end{aligned}
$$
이다. 따라서 모든 실수 $t$에서 $\alpha^2 + \beta^2 + 2\beta t \le \lVert a \rVert^2$이고, 이것은 $\beta = 0$일 때에만 가능하다.

(ii) (라)에서 $\lVert a \rVert^2 = \lVert 1 \rVert = 1$이고 (2)의 (i)에서 $\lVert a^{-1} \rVert = \lVert a^* \rVert = 1$이다. $\lambda \in \operatorname{Sp}_A(a)$이면 $|\lambda| \le 1$이고, $a$가 가역원이므로 $\lambda \ne 0$이다. $\lambda^{-1}1 - a^{-1} = -\lambda^{-1}a^{-1}(\lambda 1 - a)$는 가역원이 아니므로 $|\lambda^{-1}| \le 1$이다.

**(5).** $b$가 $A$에서 가역이면 $b^{-1} \in B$임을 보이면 된다. 이것을 $\lambda 1 - b$에 쓰면 $\operatorname{Sp}_B(b) \subseteq \operatorname{Sp}_A(b)$이고, 반대쪽은 바나흐 대수의 (5)의 (ii)이다. $h = b^*b \in B$는 자기수반이고 (2)의 (ii)에 의해 $A$에서 가역이다. (4)의 (i)에 의해 $\operatorname{Sp}_A(h)$의 원소는 모두 실수이므로 바나흐 대수의 (5)의 (iv)에 의해 $\operatorname{Sp}_B(h) = \operatorname{Sp}_A(h)$이고 $0$을 원소로 갖지 않는다. 따라서 $h^{-1} \in B$이고 $b^{-1} = h^{-1}b^* \in B$이다.

**(6).** $h$가 자기수반이면 곱셈적 범함수의 (1)의 (i)과 (4)의 (i)에서 $\chi(h) \in \operatorname{Sp}_A(h) \subseteq \mathbb{R}$이다. (2)의 (iii)으로 $a = h + ik$로 쓰면 $\chi(a^*) = \chi(h) - i\chi(k) = \overline{\chi(a)}$이다.

$D$를 진술의 것이라 하자. 겔판트 변환의 (1)에 의해 상은 $1$을 원소로 갖고 점을 가르는 부분대수이고, 가정에 의해 켤레에 닫혀 있다. [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (4)에 의해 상은 조밀하다.

$A$가 정렬 가분이라 하자. $\widehat{a^*} = \overline{\hat{a}}$이므로 겔판트 변환은 \*-준동형이고 상은 조밀하다. $A$의 원소는 모두 정규이므로 (3)의 (i)에 의해 겔판트 변환의 (3)의 조건이 성립하고, 겔판트 변환은 노름을 보존하며 상은 닫힌집합이다. 따라서 상은 전체이고, 노름을 보존하는 선형사상은 단사이다. 가분이면 [[well-orderably-separable-space|정렬 가분 공간]]의 (1)의 (i)에 의해 정렬 가분이다.

**(8)의 앞부분.** $\lambda 1 - a$가 가역이면 $\theta(\lambda 1 - a)$도 가역이므로 $\operatorname{Sp}_{A'}(\theta(a^*a)) \subseteq \operatorname{Sp}_A(a^*a)$이다. (3)의 (ii)에 의해
$$
\begin{aligned}
\lVert \theta(a) \rVert^2 &= \operatorname{spr}(\theta(a)^*\theta(a)) \\
&= \operatorname{spr}(\theta(a^*a)) \\
&\le \operatorname{spr}(a^*a) = \lVert a \rVert^2
\end{aligned}
$$
이다. 따라서 \*-준동형은 연속이다.

**(7)의 (i).** $B = \operatorname{alg}(\{b, b^*\})$라 하자. $b$와 $b^*$가 교환하므로 바나흐 대수의 (6)에 의해 $B$는 가환이고 가분이다. $b$와 $b^*$의 유한한 열의 곱에 대합을 쓰면 다시 그런 곱이고 대합은 연속이므로 $B$는 닫힌 \*-부분대수이다. $b$를 원소로 갖는 닫힌 \*-부분대수는 $b^*$도 원소로 가지므로 $B$를 포함한다. (5)에 의해 $\operatorname{Sp}_B(b) = K$이고, 바나흐 대수의 스펙트럼 반지름의 (1)과 바나흐 대수의 (2)의 (v)에 의해 $K$는 공집합이 아니고 콤팩트이다.

$M = \operatorname{Mult}(B)$라 하자. 겔판트 변환의 (1)과 (6)에 의해 $M$은 콤팩트이고 $\hat{b} : M \to K$는 연속인 전사이다. $\chi(b) = \psi(b)$이면 (6)에 의해 $\chi(b^*) = \psi(b^*)$이므로, $\chi$와 $\psi$는 $b$, $b^*$의 유한한 열의 곱의 일차결합에서 같고 연속이므로 $B$에서 같다. 그래서 $\hat{b}$는 전단사이고, [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (i)에 의해 위상동형사상이다.

$f$를 $f \circ \hat{b}$로 보내는 함수는 $C(K, \mathbb{C})$에서 $C(M, \mathbb{C})$로 가는, 노름을 보존하는 전단사 \*-준동형이다. 이것에 $B$의 겔판트 변환의 역함수를 이은 것을 $\Phi$라 하자. (6)에 의해 $\Phi$는 $B$ 위로 가는, 노름을 보존하는 \*-준동형이고 $\Phi(\mathrm{z}) = b$이다. 정의에서
$$
\chi(\Phi(f)) = f(\chi(b)) \qquad (\chi \in M)
$$
이다.

유일성을 보인다. $\Psi : C(K, \mathbb{C}) \to A$도 $\Psi(\mathrm{z}) = b$인 \*-준동형이면 $\Psi(\overline{\mathrm{z}}) = b^*$이고, $\Psi$와 $\Phi$는 $\mathrm{z}^k\,\overline{\mathrm{z}}^{\,l}$($k, l \ge 0$)의 일차결합에서 같다. 이들은 스톤–바이어슈트라스 정리의 (6)의 (ii)에 의해 조밀하고, (8)의 앞부분에 의해 $\Psi$와 $\Phi$는 연속이므로 $\Psi = \Phi$이다.

**(7)의 (ii)–(v).** (ii) $\Phi$는 대수 $C(K, \mathbb{C})$에서 $B$로 가는 전단사 준동형이므로 (5)와 바나흐 대수의 (4)의 (ii)에서 $\operatorname{Sp}_A(f(b)) = \operatorname{Sp}_B(f(b)) = f(K)$이다. 교환은 $f(b) \in B$와 바나흐 대수의 (6)의 (ii)이다. (iii) $f(b)$는 가환인 $B$의 원소이므로 정규이고 스펙트럼은 $f(K)$이다. $g$를 $(g \circ f)(b)$로 보내는 함수 $C(f(K), \mathbb{C}) \to A$는 \*-준동형이고 $\lambda$를 $\lambda$로 보내는 함수를 $f(b)$로 보낸다. 유일성에 의해 $g(f(b))$와 같다. (iv) $\theta(b)$가 정규인 것은 분명하고 스펙트럼의 포함은 (8)의 앞부분에서 보았다. $f$를 $\theta(f(b))$로 보내는 것과 $f$의 제한을 $\theta(b)$에 대입하는 것은 둘 다 $C(K, \mathbb{C})$에서 $A'$으로 가는 \*-준동형이고 $\mathrm{z}$를 $\theta(b)$로 보낸다. 둘은 $\mathrm{z}^k\,\overline{\mathrm{z}}^{\,l}$의 일차결합에서 같고 연속이므로 같다. (v) (5)에 의해 $\operatorname{Sp}_B(b) = K \subseteq U$이므로, 정칙 함수 계산의 (2)의 (iv)에 의해 $F(b)$는 $B$에서 계산한 것과 같다. $\chi \in M$은 바나흐 대수 $\mathbb{C}$로 가는 연속인 준동형이므로 정칙 함수 계산의 (6)의 (i)에 의해 $\chi(F(b))$는 수 $\chi(b)$를 $F$에 대입한 것이다. 대수 $\mathbb{C}$에서 수의 스펙트럼은 그 수 하나로 이루어지므로, 정칙 함수 계산의 (4)에 의해 이것은 수 $F(\chi(b))$이다. 제한을 대입한 원소도 $\chi$에서 같은 값을 갖고, (6)에 의해 $B$의 겔판트 변환은 단사이므로 둘은 같다.

**(8)의 뒷부분.** $\theta$가 단사라 하자. $h = a^*a$이고 $K = \operatorname{Sp}_A(h)$, $K' = \operatorname{Sp}_{A'}(\theta(h)) \subseteq K$라 하자. $K' \ne K$이면 $K$의 점 $\lambda$에서 $K'$까지의 거리를 값으로 하는 함수 $f$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)과 (5)에 의해 연속이고 $K'$에서만 $0$이다. (7)의 (i)에 의해 $f(h) \ne 0$이고, (7)의 (iv)에 의해 $\theta(f(h)) = f(\theta(h)) = 0$이다. $\theta$가 단사이므로 모순이다. 따라서 $K' = K$이고 앞의 계산에서 $\lVert \theta(a) \rVert = \lVert a \rVert$이다. $\theta(A)$는 부분대수이고 대합에 닫혀 있으며, [[banach-space|바나흐 공간]]의 (6)과 (3)의 (ii)에 의해 닫힌집합이다.
:::

## 예시와 반례

:::example[행렬]
$M_{n \times n}(\mathbb{C})$는 $\mathbb{C}^n$의 표준내적에서 나온 작용소 노름과 [[conjugate-transpose|켤레전치]] $Q^*$로 C\*-대수입니다. (3)의 (ii)에 의해 $\lVert Q \rVert$는 $Q^*Q$의 가장 큰 고윳값의 제곱근입니다. $(1,2)$ 성분만 $1$인 $2 \times 2$ 행렬 $q$는 고윳값이 $0$뿐이지만 $q^*q$의 고윳값은 $0$과 $1$이므로 $\lVert q \rVert = 1$입니다. $q$는 정규가 아니고, (3)의 (i)의 등식 $\operatorname{spr}(q) = \lVert q \rVert$도 성립하지 않습니다.
:::

:::example[대각행렬]
$D$가 대각성분이 $d_1, \dots, d_n$인 대각행렬이면 정규이고 스펙트럼은 $\{d_1, \dots, d_n\}$입니다. $f(D)$는 대각성분이 $f(d_1), \dots, f(d_n)$인 대각행렬입니다. 이 식이 \*-준동형을 정하고 $\mathrm{z}$를 $D$로 보내므로, 유일성에 의해 다른 것일 수 없습니다.
:::

:::counterexample[대합은 있지만 C\*-대수가 아닌 바나흐 대수]
합성곱을 준 $\ell^1(\mathbb{Z})$에서 $a^*(n) = \overline{a(-n)}$으로 정하면 (가), (나), (다)가 성립하고 $\lVert a^* \rVert_{\ell^1} = \lVert a \rVert_{\ell^1}$입니다. 그러나 $a = e_0 + e_1 - e_2$이면
$$
\begin{aligned}
a^* \ast a &= (e_0 + e_{-1} - e_{-2}) \\
&\quad \ast (e_0 + e_1 - e_2) \\
&= 3e_0 - e_2 - e_{-2}
\end{aligned}
$$
이므로 노름은 $5$이고 $\lVert a \rVert_{\ell^1}^2 = 9$입니다. (라)가 깨집니다.
:::

:::counterexample[대합에 닫혀 있지 않은 부분대수]
$\mathbb{T} = \{z : |z| = 1\}$이고 $A = C(\mathbb{T}, \mathbb{C})$라 합시다. $z$의 다항식 전체의 폐포 $B$는 닫힌 부분대수이지만 $\overline{\mathrm{z}}$를 원소로 갖지 않습니다. $B$의 모든 $f$에서 $f(z)z$의 단위원 위의 평균은 $0$이고 $\overline{z}z$의 평균은 $1$이기 때문입니다. $\mathrm{z}$는 $A$에서 가역이고 역은 $\overline{\mathrm{z}}$이므로, $0 \in \operatorname{Sp}_B(\mathrm{z})$이지만 $0 \notin \operatorname{Sp}_A(\mathrm{z})$입니다. (5)에서 대합에 닫혀 있다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[C\*-대수의 원소 $a$가 $a^*a = 0$이면 $a = 0$인가? 정규원소 $b$가 $b^2 = 0$이면 $b = 0$인가?]
둘 다 그렇습니다. 앞의 것은 (라)이고, 뒤의 것은 (3)의 (i)의 $\lVert b^2 \rVert = \lVert b \rVert^2$입니다. 정규가 아니면 뒤의 말은 성립하지 않습니다.
:::

:::check[정규원소 $b$의 스펙트럼이 실수로만 이루어지면 $b$는 자기수반인가?]
그렇습니다. 스펙트럼 $K$에서 $\overline{\mathrm{z}} = \mathrm{z}$이므로 (7)의 (i)에 의해 $b^* = \overline{\mathrm{z}}(b) = \mathrm{z}(b) = b$입니다.
:::
