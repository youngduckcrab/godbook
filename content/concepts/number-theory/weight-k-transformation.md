---
title: 무게 k 의 변환
title_en: The Weight-k Transformation
aliases: [무게 k 슬래시, slash operator, weight k slash operator, Petersson slash operator]
kind: definition
field: number-theory
msc: ["11"]
level: undergrad
summary: "상반평면 위의 복소함수 f 와 SL₂(ℤ) 의 원소 γ 에, z 에서의 값이 (cz + d) 의 −k 제곱과 f(γz) 의 곱인 함수를 대응시킨다. 두 원소의 곱에 대응하는 변환은 두 변환을 차례로 한 것과 같으므로, f 를 바꾸지 않는 원소 전체는 부분군을 이룬다. 따라서 두 행렬 S 와 T 에서 바뀌지 않으면 모든 원소에서 바뀌지 않는다."
requires: [upper-half-plane, two-generators-of-sl2z, moebius-action-on-upper-half-plane, modular-group-is-a-free-product, power-of-a-complex-number, complex-derivative, complex-derivative-rules, continuity-of-complex-operations, subgroup-criteria, subgroup-generated-by-a-subset]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.1절, Definition 3.3 뒤 'Notation' 문단, p.10–11; 3.2절, Proposition 3.8 의 뒤 문단, p.13"
    checked: original
    note: "기호와 이름의 근거이다. 출처는 행렬식이 양수인 실행렬 γ 에서 (ad − bc)^{k/2} 을 곱한 것을 'weight k slash operator' 라 하고 F|_k γ 로 쓴다. 행렬식이 1 이면 이 항목의 것과 같다. 출처는 모든 γ 에서 F|_k γ = F 인 것이 무게 k 로 변환하는 것과 같다고 적는다. p.13 은 S, T 가 생성하므로 F(τ + 1) = F(τ) 와 F(−1/τ) = τᵏF(τ) 만 확인하면 된다고 적으며, 이것은 (5)의 마지막 문장과 (6)이다."
  - ref: stein-modular-forms
    loc: "1.2절, (1.2.2) 의 앞 문단, p.3; 1.3절, 식 (1.3.1) 과 Proposition 1.10, p.5; 1.6절 Exercise 1.7, p.12"
    checked: original
    note: "출처는 식 (1.3.1)에서 행렬식의 k − 1 제곱까지 곱한 변환 f^{[γ]_k} 를 정하고, Proposition 1.10 에서 (1)의 첫 등식을 진술한 뒤 그 증명을 Exercise 1.7 로 둔다. S 와 T 에서만 확인하면 된다는 것은 p.3 에 있고, 두 행렬이 군을 생성한다는 것을 까닭으로 든다. (5)와 (6)이 그것이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/SlashActions.lean:99 (slash_mul), 153 (slash_neg), 195 (slash_action_eq'_iff), 233 (mul_slash_SL2), 249 (div_slash_SL2); Mathlib/NumberTheory/ModularForms/LevelOne/Basic.lean:60 (slash_action_generators_SL2Z)"
    checked: original
    note: "(1)은 99, (2)는 153, (3)의 (ii)와 (iii)은 233 과 249, (5)의 첫 문장은 195, (5)의 마지막 문장은 60 의 줄에 있다. 출처는 실수를 성분으로 하는 2차 가역행렬 전체에서 정의하고, 이 항목은 SL₂(ℤ) 에서만 정의한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane]], 군 $SL_2(\mathbb{Z})$와 그 항등원 $I_2$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 행렬 $S$, $T$와 아랫줄은 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]], 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 것이다. $0$이 아닌 복소수의 정수 거듭제곱은 [[power-of-a-complex-number]]의 것이고, 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 함수의 합, 곱, 상수배는 [[continuity-of-complex-operations]]의 뜻이다.

**무게 $k$의 변환.** $k$가 정수이고 $f : \mathfrak{H} \to \mathbb{C}$가 함수이며, $\gamma \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$라 하자. $z \in \mathfrak{H}$이면 $cz + d \ne 0$이므로
$$
(f|_k\gamma)(z) = (cz + d)^{-k} f(\gamma \cdot z)
$$
로 함수 $f|_k\gamma : \mathfrak{H} \to \mathbb{C}$를 정한다. 이것을 $f$를 $\gamma$로 **무게 $k$로 변환한 함수**(weight-$k$ transform)라 한다. 정수 $k$를 이 변환의 **무게**(weight)라 한다. 해밍 무게와는 다른 말이다. 아래첨자 정수와 행렬이 함께 붙은 $f|_k\gamma$는 함수의 제한 $f|_A$와 다른 기호이다.

다음이 성립한다. 아래에서 $k$, $l$은 정수, $f$, $g : \mathfrak{H} \to \mathbb{C}$는 함수, $\gamma$, $\delta \in SL_2(\mathbb{Z})$이다.

1. (곱과 항등원) $(f|_k\gamma)|_k\delta = f|_k(\gamma\delta)$이고 $f|_kI_2 = f$이다.
2. (부호) $f|_k(-\gamma) = (-1)^k\,(f|_k\gamma)$이다. 특히 $f|_k(-I_2) = (-1)^k f$이다.
3. (함수의 연산)
   - (i) 복소수 $a$에 대하여 $(f + g)|_k\gamma = f|_k\gamma + g|_k\gamma$이고 $(af)|_k\gamma = a\,(f|_k\gamma)$이다.
   - (ii) $(fg)|_{k+l}\gamma = (f|_k\gamma)(g|_l\gamma)$이다.
   - (iii) $g$의 모든 값이 $0$이 아니면 $g|_l\gamma$의 모든 값도 $0$이 아니고 $(f/g)|_{k-l}\gamma = (f|_k\gamma)/(g|_l\gamma)$이다.
4. (정칙) $f$가 정칙함수이면 $f|_k\gamma$도 정칙함수이다.
5. (바꾸지 않는 원소) $f|_k\gamma = f$인 것은 정확히 모든 $z \in \mathfrak{H}$에서
   $$
   f(\gamma \cdot z) = (cz + d)^k f(z)
   $$
   일 때이다. 여기서 $(c, d)$는 $\gamma$의 아랫줄이다. $\{\gamma \in SL_2(\mathbb{Z}) : f|_k\gamma = f\}$는 $SL_2(\mathbb{Z})$의 부분군이다. 따라서 $f|_kS = f$이고 $f|_kT = f$이면 모든 $\gamma \in SL_2(\mathbb{Z})$에서 $f|_k\gamma = f$이다.
6. ($S$와 $T$의 경우) $f|_kT = f$인 것은 정확히 모든 $z \in \mathfrak{H}$에서 $f(z + 1) = f(z)$일 때이다. $f|_kS = f$인 것은 정확히 모든 $z \in \mathfrak{H}$에서 $f(-1/z) = z^k f(z)$일 때이다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$ with its identity $I_2$, the matrices $S$, $T$ and bottom rows, and the action $\gamma \cdot z$ are those of the entries on the upper half-plane, on the modular group as a free product, on the matrices $S$ and $T$ of $SL_2(\mathbb{Z})$, and on the action of $SL_2(\mathbb{Z})$ on the upper half-plane. Integer powers of nonzero complex numbers are those of the entry on powers of a complex number, and holomorphic functions are those of the entry on complex differentiation. Sums, products and scalar multiples of functions are meant as in the entry on the continuity of operations on complex numbers.

**Weight-$k$ transform.** Let $k$ be an integer, $f : \mathfrak{H} \to \mathbb{C}$ a function, and $(c, d)$ the bottom row of $\gamma \in SL_2(\mathbb{Z})$. For $z \in \mathfrak{H}$ we have $cz + d \ne 0$, so
$$
(f|_k\gamma)(z) = (cz + d)^{-k} f(\gamma \cdot z)
$$
defines a function $f|_k\gamma : \mathfrak{H} \to \mathbb{C}$. It is called the **weight-$k$ transform** of $f$ by $\gamma$. The integer $k$ is called the **weight** of this transformation. This is not the Hamming weight. The symbol $f|_k\gamma$, with an integer subscript together with a matrix, is different from the restriction $f|_A$ of a function.

The following hold. Below, $k$, $l$ are integers, $f$, $g : \mathfrak{H} \to \mathbb{C}$ are functions, and $\gamma$, $\delta \in SL_2(\mathbb{Z})$.

1. (Products and the identity) $(f|_k\gamma)|_k\delta = f|_k(\gamma\delta)$ and $f|_kI_2 = f$.
2. (Signs) $f|_k(-\gamma) = (-1)^k\,(f|_k\gamma)$. In particular $f|_k(-I_2) = (-1)^k f$.
3. (Operations on functions)
   - (i) For a complex number $a$, $(f + g)|_k\gamma = f|_k\gamma + g|_k\gamma$ and $(af)|_k\gamma = a\,(f|_k\gamma)$.
   - (ii) $(fg)|_{k+l}\gamma = (f|_k\gamma)(g|_l\gamma)$.
   - (iii) If no value of $g$ is $0$, then no value of $g|_l\gamma$ is $0$, and $(f/g)|_{k-l}\gamma = (f|_k\gamma)/(g|_l\gamma)$.
4. (Holomorphy) If $f$ is holomorphic, then so is $f|_k\gamma$.
5. (Elements that change nothing) $f|_k\gamma = f$ exactly when for every $z \in \mathfrak{H}$
   $$
   f(\gamma \cdot z) = (cz + d)^k f(z).
   $$
   Here $(c, d)$ is the bottom row of $\gamma$. The set $\{\gamma \in SL_2(\mathbb{Z}) : f|_k\gamma = f\}$ is a subgroup of $SL_2(\mathbb{Z})$. Hence if $f|_kS = f$ and $f|_kT = f$, then $f|_k\gamma = f$ for every $\gamma \in SL_2(\mathbb{Z})$.
6. (The cases of $S$ and $T$) $f|_kT = f$ exactly when $f(z + 1) = f(z)$ for every $z \in \mathfrak{H}$. $f|_kS = f$ exactly when $f(-1/z) = z^k f(z)$ for every $z \in \mathfrak{H}$.
:::

## 직관

$SL_2(\mathbb{Z})$의 모든 원소에서 $f(\gamma \cdot z) = f(z)$인 함수를 찾는 것은 자연스러운 물음입니다. 그런데 $\mathfrak{H}$에서 정칙이고 이런 등식을 만족하는 함수는 위쪽에서 유계이기를 함께 요구하면 상수뿐입니다. 이 단원의 끝에서 이것을 증명합니다. 그래서 값이 그대로인 대신 정해진 인수만큼 바뀌는 것을 허락합니다. 그 인수가 $(cz + d)^k$입니다.

아무 인수나 쓸 수 있는 것은 아닙니다. $\delta$로 옮긴 뒤 $\gamma$로 옮기는 것과 $\gamma\delta$로 한 번에 옮기는 것이 같은 인수를 주어야 합니다. $cz + d$는 정확히 이 성질을 가집니다. 이것이 1단원의 분모의 곱셈 규칙이고, (1)은 그 규칙을 함수의 말로 옮긴 것입니다.

(1) 덕분에 확인할 것이 크게 줄어듭니다. $f$를 바꾸지 않는 원소 전체가 부분군이므로, 생성원 $S$와 $T$에서만 확인하면 됩니다. $T$는 $f(z + 1) = f(z)$라는 주기이고, $S$는 $f(-1/z) = z^k f(z)$입니다.

## 증명

"작용 (n)"은 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 번호이다. $z \in \mathfrak{H}$이고, $\gamma$의 아랫줄을 $(c, d)$로 쓴다. $0$이 아닌 복소수의 정수 거듭제곱의 지수법칙은 [[power-of-a-complex-number]]의 (3)의 (ii)이다.

:::proof
**1의 증명.** $\delta$의 아랫줄을 $(c_1, d_1)$, $\gamma\delta$의 아랫줄을 $(c_2, d_2)$라 하자. 작용 (4)에 의해 $c_2z + d_2 = (c(\delta \cdot z) + d)(c_1z + d_1)$이고, 작용 (3)에 의해 $\gamma \cdot (\delta \cdot z) = (\gamma\delta) \cdot z$이다. 따라서
$$
\begin{aligned}
&\bigl((f|_k\gamma)|_k\delta\bigr)(z) \\
&\quad = (c_1z + d_1)^{-k}\,(f|_k\gamma)(\delta \cdot z) \\
&\quad = (c_1z + d_1)^{-k}\bigl(c(\delta \cdot z) + d\bigr)^{-k} \\
&\qquad \cdot f\bigl(\gamma \cdot (\delta \cdot z)\bigr) \\
&\quad = (c_2z + d_2)^{-k} f\bigl((\gamma\delta) \cdot z\bigr)
\end{aligned}
$$
이고, 이것은 $(f|_k(\gamma\delta))(z)$이다. $I_2$의 아랫줄은 $(0, 1)$이고 $I_2 \cdot z = z$이므로 $(f|_kI_2)(z) = 1^{-k}f(z) = f(z)$이다.

**2의 증명.** $-\gamma$의 아랫줄은 $(-c, -d)$이고 작용 (5)에 의해 $(-\gamma) \cdot z = \gamma \cdot z$이다. $(-cz - d)^{-k} = (-1)^{-k}(cz + d)^{-k}$이고, $(-1)^2 = 1$이므로 $(-1)^{-k} = (-1)^k$이다. $\gamma = I_2$로 두고 (1)을 쓰면 둘째 문장이 된다.

**3의 증명.** (i)은 정의에서 바로 나온다. (ii)는 $(cz + d)^{-(k+l)} = (cz + d)^{-k}(cz + d)^{-l}$에서 나온다. (iii) $(g|_l\gamma)(z)$는 $0$이 아닌 두 수의 곱이므로 $0$이 아니다. $f = (f/g)\,g$에 (ii)를 무게 $k - l$과 $l$로 쓰면 $f|_k\gamma = ((f/g)|_{k-l}\gamma)(g|_l\gamma)$이고, 양변을 $g|_l\gamma$로 나누면 된다.

**4의 증명.** $z$에서의 값이 $\gamma \cdot z$인 함수는 작용 (6)에 의해 $\mathfrak{H}$에서 $\mathfrak{H}$로 가는 정칙함수이므로, $f$와의 합성은 정칙함수이다([[complex-derivative-rules]]의 (5)). $z$에서의 값이 $(cz + d)^{-k}$인 함수도 $\mathfrak{H}$에서 $0$이 아닌 일차함수와 거듭제곱의 합성이므로 정칙함수이다(같은 항목의 (4), (5)). 두 정칙함수의 곱은 정칙함수이다.

**5의 증명.** $f(\gamma \cdot z) = (cz + d)^k f(z)$의 양변에 $(cz + d)^{-k}$을 곱하면 $(f|_k\gamma)(z) = f(z)$이고, 거꾸로도 그렇다. 진술의 집합을 $H$라 하자. (1)에 의해 $I_2 \in H$이다. $\gamma$, $\delta \in H$이면 $f|_k(\gamma\delta) = (f|_k\gamma)|_k\delta = f|_k\delta = f$이므로 $\gamma\delta \in H$이다. $\gamma \in H$이면
$$
\begin{aligned}
f|_k\gamma^{-1} &= (f|_k\gamma)|_k\gamma^{-1} \\
&= f|_k(\gamma\gamma^{-1}) = f
\end{aligned}
$$
이므로 $\gamma^{-1} \in H$이다. [[subgroup-criteria]]의 (1)에 의해 $H$는 부분군이다. $S$, $T \in H$이면 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle \{S, T\} \rangle \subseteq H$이고, 왼쪽은 $SL_2(\mathbb{Z})$이다([[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (2)).

**6의 증명.** $T$의 아랫줄은 $(0, 1)$이고 $T \cdot z = z + 1$이다. $S$의 아랫줄은 $(1, 0)$이고 $S \cdot z = -1/z$이다(작용 (8)). (5)의 첫 문장에 넣으면 된다.
:::

## 예시와 반례

:::example[$f(z) = z$를 $S$와 $ST$로 무게 $2$로 변환하기]
$S$의 아랫줄은 $(1, 0)$이므로 $(f|_2S)(z) = z^{-2} \cdot (-1/z) = -z^{-3}$입니다. 여기에 다시 $T$를 쓰면 $\bigl((f|_2S)|_2T\bigr)(z) = -(z + 1)^{-3}$입니다.

한 번에 해도 같습니다. $ST = \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}$이므로 $(ST) \cdot z = \dfrac{-1}{z + 1}$이고, $(f|_2(ST))(z) = (z + 1)^{-2} \cdot \dfrac{-1}{z + 1} = -(z + 1)^{-3}$입니다.
:::

:::example[상수함수 $1$의 변환]
$(1|_k\gamma)(z) = (cz + d)^{-k}$입니다. $k = 0$이면 모든 $\gamma$에서 $1$ 자신입니다. $k \ne 0$이면 $T$로는 바뀌지 않지만 $S$로는 $z^{-k}$이 되어 바뀝니다. 바꾸지 않는 원소의 부분군은 $k$에 따라 다릅니다.
:::

:::counterexample[곱의 순서를 바꾼 $f|_2(TS)$]
앞의 예의 $f(z) = z$에서 $TS = \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$이므로 $(f|_2(TS))(z) = z^{-2} \cdot \dfrac{z - 1}{z} = (z - 1)z^{-3}$입니다. 이것은 $-(z + 1)^{-3}$과 다른 함수입니다. $S$로 먼저 바꾸고 $T$로 바꾼 것은 $ST$로 바꾼 것이지 $TS$로 바꾼 것이 아닙니다.
:::

## 확인 질문

:::check[$k$가 홀수이고 $f|_kS = f$이면 $f$는 어떤 함수인가?]
영함수입니다. $S^2 = -I_2$이므로 (1)과 (2)에 의해 $f = (f|_kS)|_kS = f|_k(-I_2) = -f$이고, 따라서 $2f = 0$입니다. $T$에 대한 조건은 쓰지 않았습니다.
:::

:::check[$f|_kS = f$이면 $f$의 $i$에서의 값에 대해 무엇을 알 수 있는가?]
$S \cdot i = i$이므로 $f(i) = i^k f(i)$입니다. $k$가 $4$의 배수이면 아무것도 말하지 않습니다. $4$의 배수가 아니면 $i^k \ne 1$이므로 $f(i) = 0$입니다.
:::
