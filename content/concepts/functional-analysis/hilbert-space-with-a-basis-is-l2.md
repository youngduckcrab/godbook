---
title: 정규직교 기저가 있는 힐베르트 공간과 제곱합가능한 함수의 공간
title_en: Hilbert Spaces with an Orthonormal Basis and the Spaces ℓ²(E)
aliases: [힐베르트 공간의 좌표화, 전사인 유니터리 사상과 정규직교 기저, ℓ² 와의 동형, Hilbert space with an orthonormal basis is ℓ², coordinate map, unitary equivalence]
kind: theorem
field: functional-analysis
msc: ["46C05", "03E25"]
level: undergrad
summary: 정규직교 기저가 있는 힐베르트 공간에서 벡터를 계수함수로 보내는 사상이 제곱합가능한 함수의 공간으로 가는 전사인 유니터리 사상임을 증명한다. 거꾸로 그런 사상은 정규직교 기저에서 나오고, 두 정규직교 기저 사이의 전단사는 공간 사이의 전사인 유니터리 사상 하나를 정한다.
requires: [hilbert-space, orthonormal-family, orthonormal-basis-of-a-hilbert-space, orthogonal-decomposition-of-a-hilbert-space, lp-space-on-a-set, finitely-supported-and-null-functions, completeness-of-lp-spaces, orthogonal-map, unitary-map, bounded-linear-operator, operators-on-sequence-spaces, dense-subset, injective-surjective-bijective, inverse-function, equal-cardinality]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "3절 Orthonormal Bases and ℓ²-Spaces, 3.0.5 와 3.0.6 Proposition (p.8); 1절의 Brief Summary (p.3), 6.3.1 Example (p.28)"
    checked: original
    note: "3.0.5 는 ℓ²(X) 의 표준 정규직교 기저이고 (2)의 둘째 문장이다. 3.0.6 은 정규직교 기저가 있는 힐베르트 공간이 ℓ²(X) 와 같다는 것으로 (1)과 (2)의 첫 문장이다. 출처는 기저의 일차결합 전체에서 정한 등거리 사상을 연장해 증명하고, 이 항목은 계수함수로 증명한다. 6.3.1 과 Brief Summary 는 선택 공리를 쓰지 않으면 한 힐베르트 공간에 크기가 다른 정규직교 기저가 있을 수 있다는 것을 다룬다. 그래서 이 항목은 두 정규직교 기저의 크기가 같다고 진술하지 않는다."
  - ref: arcozzi-functional-analysis
    loc: "2.2.3.2 The classification of separable Hilbert spaces, Theorem 2.6 (p.48); 2.2.4.2 The dimension of a Hilbert space 와 Theorem 2.9 (pp.49–50); 5장 Intermezzo의 첫 문단 (p.117)"
    checked: original
    note: "2.2.4.2 첫머리의 사상 L_B 가 (1)의 계수 사상이다. 출처는 이어서 Theorem 2.9 로 두 정규직교 기저의 크기가 언제나 같다고 하고, 그 증명은 기저마다 가산집합을 붙여 합집합의 크기를 비교한다. p.117 은 두 힐베르트 공간 사이에 유계 선형인 전단사가 있는 것은 차원이 같을 때뿐이고 그때 전단사를 유니터리로 잡을 수 있다고 적는다. (4)는 기저 사이의 전단사가 주어졌을 때 뒤의 말에 해당한다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/l2Space.lean, HilbertBasis :369, repr_symm_single :400, repr_apply_apply :409, HilbertBasis.reindex :653"
    checked: original
    note: "출처는 힐베르트 기저를 ℓ²(ι) 로 가는 선형 등거리 전단사로 정의하고, 그 역사상이 한 점의 함수를 기저의 벡터로 보낸다는 것과 값이 내적이라는 것을 보인다. (1)과 (2)가 이 정의와 정규직교 집합으로 한 정의가 같은 것임을 말한다. reindex 는 번호 집합을 전단사로 바꾸는 것이다. 출처의 내적은 둘째 자리에 대하여 선형이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 5, §6. Isometries and unitary operators. Unitary and orthogonal matrices., 6.2소절 Examples (p.148)"
    checked: original
    note: "출처의 공간은 유한차원이고 내적은 이 항목처럼 첫째 자리에 대하여 선형이다. 두 공간의 정규직교 기저를 차례대로 대응시키는 작용소가 유니터리라는 예가 (4)의 유한차원인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라 $\mathbb{K}$와 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이다. 정규직교 집합, 순서 없는 합, $\mathsf{C}_E$와 $\mathsf{U}_E$, 유니터리 사상의 뜻은 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 것이고, 정규직교 기저는 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 것이다. $\ell^2(I)$와 $e_s$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 것이다. 이 항목에서 $H$, $H'$은 $\mathbb{K}$ 위의 힐베르트 공간이다.

1. (계수 사상) $E$가 $H$의 정규직교 기저이면 $\mathsf{C}_E : H \to \ell^2(E)$는 전사인 유니터리 사상이고 그 역함수는 $\mathsf{U}_E$이다. $u \in E$이면 $\mathsf{C}_E u = e_u$이다. 거꾸로 $E$가 $H$의 정규직교 집합이고 $\mathsf{C}_E$가 단사이면 $E$는 $H$의 정규직교 기저이다.
2. (번호 붙이기) $I$가 집합이라 하자.
   - (i) $\{e_s : s \in I\}$는 $\ell^2(I)$의 정규직교 기저이고, $s$를 $e_s$로 보내는 함수는 $I$에서 이 집합으로 가는 전단사이다. 이것을 $\ell^2(I)$의 **표준 정규직교 기저**(standard orthonormal basis)라 한다. $x \in \ell^2(I)$의 $e_s$에 관한 계수는 $x(s)$이다.
   - (ii) $E$가 $H$의 정규직교 기저이고 $\varphi : I \to E$가 전단사이면, $x$를 $s$에서의 값이 $\langle x, \varphi(s) \rangle$인 함수로 보내는 사상은 $H$에서 $\ell^2(I)$로 가는 전사인 유니터리 사상이다.
   - (iii) $T : H \to \ell^2(I)$가 전사인 유니터리 사상이면 $\{T^{-1} e_s : s \in I\}$는 $H$의 정규직교 기저이고, $Tx$의 $s$에서의 값은 $\langle x, T^{-1} e_s \rangle$이다. 따라서 $H$에 정규직교 기저가 있는 것은 정확히, 어떤 집합 $I$에 대하여 $H$에서 $\ell^2(I)$로 가는 전사인 유니터리 사상이 있을 때이다.
3. (유니터리 사상과 정규직교 집합) $T : H \to H'$이 유니터리 사상이고 $E$가 $H$의 정규직교 집합이면 $T(E)$는 $H'$의 정규직교 집합이고 $u$를 $Tu$로 보내는 함수 $E \to T(E)$는 전단사이다. $E$가 $H$의 정규직교 기저일 때, $T(E)$가 $H'$의 정규직교 기저인 것은 정확히 $T$가 전사일 때이다.
4. (전단사에서 유니터리 사상으로) $E$, $E'$이 각각 $H$, $H'$의 정규직교 기저이고 $\varphi : E \to E'$이 전단사이면, 모든 $u \in E$에서 $Tu = \varphi(u)$인 $T \in \mathscr{L}(H, H')$이 정확히 하나 있다. 이 $T$는 전사인 유니터리 사상이고, 모든 $x \in H$에서
   $$
   Tx = \sum_{u \in E} \langle x, u \rangle\, \varphi(u)
   $$
   이다. 특히 두 집합 $I$, $J$ 사이에 전단사가 있으면 $\ell^2(I)$에서 $\ell^2(J)$로 가는 전사인 유니터리 사상이 있다.
:::

:::english
The scalars $\mathbb{K}$ and Hilbert spaces are as in the entry on Hilbert spaces. Orthonormal sets, unordered sums, $\mathsf{C}_E$ and $\mathsf{U}_E$, and the meaning of unitary maps are as in the entry on orthonormal sets and unordered sums, and orthonormal bases are as in the entry on orthonormal bases of a Hilbert space. The space $\ell^2(I)$ and $e_s$ are as in the entry on ℓᵖ spaces on a set. In this entry $H$ and $H'$ are Hilbert spaces over $\mathbb{K}$.

1. (The coefficient map) If $E$ is an orthonormal basis of $H$, then $\mathsf{C}_E : H \to \ell^2(E)$ is a surjective unitary map with inverse $\mathsf{U}_E$. If $u \in E$, then $\mathsf{C}_E u = e_u$. Conversely, if $E$ is an orthonormal set in $H$ and $\mathsf{C}_E$ is injective, then $E$ is an orthonormal basis of $H$.
2. (Indexing) Let $I$ be a set.
   - (i) $\{e_s : s \in I\}$ is an orthonormal basis of $\ell^2(I)$, and the function sending $s$ to $e_s$ is a bijection from $I$ onto this set. It is called the **standard orthonormal basis** of $\ell^2(I)$. The coefficient of $x \in \ell^2(I)$ with respect to $e_s$ is $x(s)$.
   - (ii) If $E$ is an orthonormal basis of $H$ and $\varphi : I \to E$ is a bijection, then the map sending $x$ to the function with value $\langle x, \varphi(s) \rangle$ at $s$ is a surjective unitary map from $H$ to $\ell^2(I)$.
   - (iii) If $T : H \to \ell^2(I)$ is a surjective unitary map, then $\{T^{-1} e_s : s \in I\}$ is an orthonormal basis of $H$, and the value of $Tx$ at $s$ is $\langle x, T^{-1} e_s \rangle$. Hence $H$ has an orthonormal basis exactly when, for some set $I$, there is a surjective unitary map from $H$ to $\ell^2(I)$.
3. (Unitary maps and orthonormal sets) If $T : H \to H'$ is a unitary map and $E$ is an orthonormal set in $H$, then $T(E)$ is an orthonormal set in $H'$ and the function $E \to T(E)$ sending $u$ to $Tu$ is a bijection. If $E$ is an orthonormal basis of $H$, then $T(E)$ is an orthonormal basis of $H'$ exactly when $T$ is surjective.
4. (From bijections to unitary maps) If $E$, $E'$ are orthonormal bases of $H$, $H'$ respectively and $\varphi : E \to E'$ is a bijection, then there is exactly one $T \in \mathscr{L}(H, H')$ with $Tu = \varphi(u)$ for all $u \in E$. This $T$ is a surjective unitary map, and for all $x \in H$
   $$
   Tx = \sum_{u \in E} \langle x, u \rangle\, \varphi(u).
   $$
   In particular, if there is a bijection between two sets $I$ and $J$, then there is a surjective unitary map from $\ell^2(I)$ to $\ell^2(J)$.
:::

## 직관

평면에 직교좌표축을 세우면 점은 수 두 개가 되고, 거리와 각도는 좌표로 계산할 수 있습니다. 정규직교 기저는 힐베르트 공간에 세운 좌표축입니다. 벡터 $x$를 좌표 $\langle x, u \rangle$ 전체로 바꾸면 제곱합가능한 함수 하나가 되고, 이 바꿈에서 길이와 내적은 하나도 변하지 않습니다. 게다가 제곱합가능한 함수는 모두 어떤 벡터의 좌표입니다. 그래서 정규직교 기저가 있는 힐베르트 공간은 이름만 바꾼 $\ell^2(E)$입니다.

(4)는 두 공간의 좌표축을 하나씩 짝지으면 공간 전체가 포개진다고 말합니다. 축을 짝짓는 방법마다 포개는 방법이 하나씩 나옵니다.

한 공간의 두 정규직교 기저가 언제나 짝지어지는지는 여기서 말하지 않습니다. 유한차원에서는 개수가 차원으로 정해지지만, 일반적인 경우는 선택 공리와 얽힌 물음이고 출처의 해설 논문이 이것을 다룹니다.

## 증명

:::idea
$\mathsf{C}_E \mathsf{U}_E$는 언제나 항등함수이고, $E$가 정규직교 기저이면 $\mathsf{U}_E \mathsf{C}_E$도 항등함수이다. 나머지는 유니터리 사상을 잇거나 거꾸로 돌리는 일이다.
:::

:::hint
(1)의 거꾸로 방향에서는 $\mathsf{C}_E x = 0$이라는 것과 $x \in E^\perp$라는 것을 비교하라.
:::

:::hint
(3)에서 $T(E)$의 생성은 $E$의 생성의 상이다. $T$의 상이 닫힌집합이라는 것을 쓰라.
:::

:::hint
(4)의 $T$를 세 사상 $\mathsf{C}_E$, 번호 옮기기, $\mathsf{U}_{E'}$의 합성으로 만들라.
:::

:::proof
정규직교 집합과 순서 없는 합을 앞의 항목, 힐베르트 공간의 정규직교 기저를 기저 항목이라 부른다.

**(1).** 앞의 항목의 (4)의 (i), (ii)에 의해 $\mathsf{U}_E$는 유니터리 사상이고 $\mathsf{C}_E \mathsf{U}_E$는 항등함수이다. $E$가 정규직교 기저이면 기저 항목의 (1)의 (d)에 의해 $\mathsf{U}_E \mathsf{C}_E$도 항등함수이다. 그러므로 두 사상은 서로 역함수이고, $\mathsf{C}_E$는 전사이며, 기저 항목의 (2)에 의해 내적을 보존한다. $v \in E$에서 $(\mathsf{C}_E u)(v) = \langle u, v \rangle$이므로 $\mathsf{C}_E u = e_u$이다. 거꾸로 $\mathsf{C}_E$가 단사라 하자. $x \in E^\perp$이면 $\mathsf{C}_E x = 0$이므로 $x = 0_H$이다. 기저 항목의 (1)의 (b)에 의해 $E$는 정규직교 기저이다.

**(2).** (i) 집합 위의 ℓᵖ 공간의 (6)에 의해 $\langle x, e_s \rangle = x(s)$이다. $x = e_t$로 두면 $\{e_s : s \in I\}$가 정규직교 집합이고 $s \ne t$이면 $e_s \ne e_t$임을 안다. 모든 $s$에서 $\langle x, e_s \rangle = 0$이면 $x = 0$이므로 기저 항목의 (1)의 (b)에 의해 정규직교 기저이다.

(ii) $y$를 $y \circ \varphi$로 보내는 사상 $\ell^2(E) \to \ell^2(I)$는 내적을 보존하는 선형 전단사이다(집합 위의 ℓᵖ 공간의 (8)). 구하는 사상은 이것과 $\mathsf{C}_E$의 합성이고, 전사인 유니터리 사상의 합성은 전사인 유니터리 사상이다.

(iii) $T$는 내적을 보존하므로 단사이고, 역함수 $T^{-1}$도 내적을 보존하는 선형사상이다. 그래서 $\langle x, T^{-1} e_s \rangle = \langle Tx, e_s \rangle = (Tx)(s)$이다. $\{T^{-1} e_s\}$는 정규직교 집합이고, 그 모두와 직교하는 $x$는 $Tx = 0$이므로 $x = 0_H$이다. 마지막 문장은 (1)과 여기서 보인 것을 합친 것이다.

**(3).** $\langle Tu, Tv \rangle = \langle u, v \rangle$이므로 $T(E)$는 정규직교 집합이고, $T$는 단사이므로 $E \to T(E)$는 전단사이다. $E$가 $H$의 정규직교 기저라 하자. $R = T(H)$는 전사인 유니터리 사상 $H \to R$의 상이므로 힐베르트 공간의 (8)에 의해 힐베르트 공간이고, 그 (2)의 (ii)에 의해 $H'$의 닫힌집합이다. $T$는 연속이고 $\operatorname{span}_{\mathbb{K}} E$는 $H$에서 조밀하므로 $\operatorname{span}_{\mathbb{K}} T(E) = T(\operatorname{span}_{\mathbb{K}} E)$는 $R$에서 조밀하다. 따라서 $\operatorname{span}_{\mathbb{K}} T(E)$의 폐포는 $R$이고, 이것이 $H'$인 것은 정확히 $T$가 전사일 때이다.

**(4).** $\varphi$의 역함수 $\varphi^{-1} : E' \to E$에 대하여 $y$를 $y \circ \varphi^{-1}$로 보내는 사상을 $S : \ell^2(E) \to \ell^2(E')$이라 하자. (2)의 (ii)의 증명과 같은 까닭으로 $S$는 전사인 유니터리 사상이고 $S e_u = e_{\varphi(u)}$이다. $T = \mathsf{U}_{E'}\, S\, \mathsf{C}_E$로 두면 (1)에 의해 $T$는 전사인 유니터리 사상이고 $Tu = \mathsf{U}_{E'} e_{\varphi(u)} = \varphi(u)$이다. 합의 식과 $T$가 하나뿐이라는 것은 기저 항목의 (6)이다. 마지막 문장은 (2)의 (i)의 정규직교 기저 사이에 $e_s$를 $e_{\varphi(s)}$로 보내는 전단사를 쓴 것이다.
:::

## 예시와 반례

:::example[정수 위의 ℓ² 와 자연수 위의 ℓ²]
$\varphi : \mathbb{N} \to \mathbb{Z}$를 $\varphi(2k) = k$, $\varphi(2k - 1) = 1 - k$($k$는 자연수)로 정하면 전단사이고, 차례로 $0, 1, -1, 2, -2, \dots$를 값으로 갖습니다. $x \in \ell^2(\mathbb{Z})$를 $x \circ \varphi$로 보내면 $\ell^2(\mathbb{Z})$에서 $\ell^2(\mathbb{N})$으로 가는 전사인 유니터리 사상입니다. 두 공간의 벡터는 좌표를 적는 차례만 다릅니다.
:::

:::example[이웃한 두 좌표를 섞는 유니터리 사상]
$\ell^2(\mathbb{N})$의 정규직교 기저를 $u_n = \frac{1}{\sqrt{2}}(e_{2n-1} + e_{2n})$과 $v_n = \frac{1}{\sqrt{2}}(e_{2n-1} - e_{2n})$으로 잡읍시다. $\varphi(e_{2n-1}) = u_n$, $\varphi(e_{2n}) = v_n$으로 정한 전단사가 주는 사상 $T$는
$$
\begin{aligned}
&(Tx)(2n-1) \\
&\quad = \frac{1}{\sqrt{2}}\bigl(x(2n-1) + x(2n)\bigr), \\
&(Tx)(2n) \\
&\quad = \frac{1}{\sqrt{2}}\bigl(x(2n-1) - x(2n)\bigr)
\end{aligned}
$$
입니다. $T$를 두 번 하면 처음으로 돌아오므로 $T$는 자기 자신의 역함수입니다.
:::

:::counterexample[전사가 아닌 유니터리 사상]
$\ell^2(\mathbb{N})$에서 좌표를 오른쪽으로 한 칸 미는 사상 $\mathsf{S}_{+}$는 [[operators-on-sequence-spaces|수열공간 위의 작용소]]의 것이고 내적을 보존합니다. 표준 정규직교 기저의 상은 $\{e_n : n \ge 2\}$이고, $e_1$이 이 모두와 직교하므로 정규직교 기저가 아닙니다. (3)에서 전사라는 조건을 뺄 수 없습니다.
:::

:::counterexample[노름을 바꾸는 전단사 작용소]
$\ell^2(\mathbb{N})$에서 $Tx = 2x$는 선형 전단사이고 연속이지만 표준 정규직교 기저를 $\{2e_n : n \in \mathbb{N}\}$으로 보냅니다. $\lVert 2e_n \rVert = 2$이므로 정규직교 집합이 아닙니다. 좌표계를 좌표계로 옮기려면 내적을 보존해야 합니다.
:::

## 확인 질문

:::check[$E$가 정규직교 기저가 아닌 정규직교 집합이면 $\mathsf{C}_E$는 전사인가, 단사인가?]
전사이지만 단사가 아닙니다. $\mathsf{C}_E \mathsf{U}_E$가 항등함수이므로 언제나 전사이고, (1)의 거꾸로 방향에 의해 단사이면 정규직교 기저가 됩니다. $E^\perp$의 벡터가 모두 $0$으로 갑니다.
:::

:::check[$\mathbb{K}^2$와 $\mathbb{K}^3$ 사이에 전사인 유니터리 사상이 있는가?]
없습니다. (3)에 의해 그런 사상은 $\mathbb{K}^2$의 정규직교 기저를 $\mathbb{K}^3$의 정규직교 기저로 전단사로 보냅니다. 앞의 것은 원소가 $2$개이고 뒤의 것은 $3$개이므로 그럴 수 없습니다.
:::
