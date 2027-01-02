---
title: 곱셈적 범함수
title_en: Characters of a Commutative Banach Algebra
aliases: [곱셈적 범함수, 바나흐 대수의 지표, 몫 바나흐 대수, character, multiplicative linear functional, maximal ideal space, quotient Banach algebra]
kind: definition
field: functional-analysis
msc: ["46J05", "46J20"]
level: grad
summary: 가환 바나흐 대수에서 복소수체로 가는 대수 준동형을 곱셈적 범함수라 한다. 곱셈적 범함수는 저절로 연속이고 값은 스펙트럼에 든다. 정렬할 수 있는 조밀한 부분집합이 있는 대수에서는 모든 진아이디얼이 어떤 곱셈적 범함수의 핵에 포함되어, 값들이 스펙트럼을 채우고 극대 아이디얼과 일대일로 대응한다. 선택 공리를 쓰지 않는다.
requires: [banach-algebra, spectral-radius-in-a-banach-algebra, tensor-algebra, center-and-opposite-ring, quotient-ring, maximal-and-prime-ideals, field, normed-space, banach-space, bounded-linear-operator, norm-preserving-extension-theorem, quotient-of-a-normed-space, well-orderably-separable-space, well-ordered-set, transfinite-recursion-theorem, transfinite-induction, compact-space, extreme-value-theorem-for-compact-spaces, closed-subset-of-compact, norms-on-finite-dimensional-spaces, weak-and-weak-star-topology, banach-alaoglu-theorem, metrizability-of-the-dual-ball, closed-set, hausdorff-space, hausdorff-subspace-and-product]
sources:
  - ref: thill-normed-star-algebras
    loc: "§14의 (14.1)–(14.4) (p.43), (14.5)–(14.8) (pp.44–45), (14.9)–(14.11) (p.45), (14.12) (p.46), §15의 (15.1)–(15.4) (p.49)"
    checked: original
    note: "(1), (3)–(6)에 해당한다. 출처의 대수에는 단위원이 없을 수 있다. 출처는 극대 아이디얼의 존재를 선택 공리에서 얻고, 이 항목은 정렬된 조밀한 집합을 따라 값을 차례로 정해서 얻는다."
  - ref: arcozzi-functional-analysis
    loc: "6.4절의 Lemma 6.3, 6.4, Corollary 6.2, Lemma 6.5, Corollary 6.3 (p.154), 6.4.2절 (p.155), Theorem 6.11 (p.156), 6.12 (pp.156–157), Theorem 6.13, 6.14 (pp.157–158), Theorem 6.15 (p.158)"
    checked: original
    note: "Theorem 6.11은 (2)의 몫대수에 해당하고 완비성은 따로 말하지 않는다. Theorem 6.13–6.15가 (1), (4), (5), (6)에 해당한다. 6.4.2절은 연속함수의 대수에서 한 점의 값을 다루고 '점에서의 값'과 같은 대상이다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2.3.10 앞의 문단 (p.9), 3.1.1 (p.12)"
    checked: original
    note: "겔판트 표현 정리가 선택을 어느 만큼 쓴다는 것과, 선택 공리를 두지 않을 때 곱셈적 범함수가 하나도 없는 가환 C*-대수가 있을 수 있다는 것을 적은 곳이다. 이 항목이 (3)–(6)에서 정렬 가분을 가정하는 까닭의 배경이다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Mathlib/Analysis/CStarAlgebra/GelfandDuality.lean:83 Ideal.toCharacterSpace, :99 WeakDual.CharacterSpace.exists_apply_eq_zero, :107 WeakDual.CharacterSpace.mem_spectrum_iff_exists"
    checked: original
    note: "극대 아이디얼에서 곱셈적 범함수를 만드는 것과 (4)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
바나흐 대수, 스펙트럼 $\operatorname{Sp}_A(a)$, 대수 준동형은 [[banach-algebra|바나흐 대수]]의 것이고, 스펙트럼 반지름 $\operatorname{spr}(a)$는 [[spectral-radius-in-a-banach-algebra|바나흐 대수의 스펙트럼 반지름]]의 것이다. 아이디얼, 진아이디얼, 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]], 몫환 $A/I$와 표준 준동형 $\pi_I$는 [[quotient-ring|몫환]], 몫노름은 [[quotient-of-a-normed-space|노름공간의 몫]]의 것이다. 쌍대공간 $A'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 약\*위상은 [[weak-and-weak-star-topology|약위상과 약\*위상]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다.

$A$는 가환 바나흐 대수이다. 스칼라는 복소수이고 $1 \ne 0$이다.

**곱셈적 범함수.** $\mathbb{C}$-대수 준동형 $\chi : A \to \mathbb{C}$를 $A$의 **곱셈적 범함수**(character)라 한다. 곧 $\chi$는 선형이고 $\chi(1) = 1$이며 모든 $a, b \in A$에서 $\chi(ab) = \chi(a)\chi(b)$이다. 연속이라고 가정하지 않는다. $A$의 곱셈적 범함수 전체의 집합을 $\operatorname{Mult}(A)$로 쓴다.

다음이 성립한다.

1. (값과 핵) $\chi \in \operatorname{Mult}(A)$, $a \in A$라 하자.
   - (i) $\chi(a) \in \operatorname{Sp}_A(a)$이고 $|\chi(a)| \le \operatorname{spr}(a) \le \lVert a \rVert_A$이다. 따라서 $\chi \in A'$이고 $\lVert \chi \rVert_{\mathrm{op}} = 1$이다.
   - (ii) $\operatorname{Ker} \chi$는 닫힌집합인 극대 아이디얼이고 $a - \chi(a)1 \in \operatorname{Ker} \chi$이다. $\psi \in \operatorname{Mult}(A)$이고 $\operatorname{Ker} \psi = \operatorname{Ker} \chi$이면 $\psi = \chi$이다.
2. (몫대수) $I$가 $A$의 닫힌집합인 진아이디얼이라 하자. 모든 $\xi, \eta \in A/I$에서 몫노름은 $\lVert \xi\eta \rVert_{A/I} \le \lVert \xi \rVert_{A/I} \lVert \eta \rVert_{A/I}$를 만족하고 $\lVert 1 + I \rVert_{A/I} = 1$이다. $A$가 정렬 가분이면 $A/I$는 정렬 가분인 가환 바나흐 대수이다.

(3)–(6)에서는 $A$가 정렬 가분이라고 가정한다.

3. (**진아이디얼을 품는 곱셈적 범함수**) $I_0$이 $A$의 진아이디얼이면 $I_0 \subseteq \operatorname{Ker} \chi$인 $\chi \in \operatorname{Mult}(A)$가 있다. $I_0$은 닫힌집합이 아니어도 된다. $\chi$는 $I_0$과 $A$의 정렬된 조밀한 집합 하나로 정해진다.
4. (가역원과 스펙트럼) $\operatorname{Mult}(A) \ne \emptyset$이다. $a \in A$가 가역원인 것은 정확히 모든 $\chi \in \operatorname{Mult}(A)$에서 $\chi(a) \ne 0$일 때이다. 모든 $a \in A$에서
   $$
   \begin{aligned}
   &\operatorname{Sp}_A(a) \\
   &\quad = \{\chi(a) : \chi \in \operatorname{Mult}(A)\}
   \end{aligned}
   $$
   이다.
5. (극대 아이디얼) $\chi$를 $\operatorname{Ker} \chi$로 보내는 함수는 $\operatorname{Mult}(A)$에서 $A$의 극대 아이디얼 전체의 집합으로 가는 전단사이다. 따라서 $A$의 극대 아이디얼은 모두 닫힌집합이고, 모든 진아이디얼은 어떤 극대 아이디얼에 포함된다.
6. (위상) $\operatorname{Mult}(A)$에 $A'$의 약\*위상의 부분공간 위상을 준다. 정렬 가분을 가정하지 않아도 $\operatorname{Mult}(A)$는 $A'$의 유계인 약\*닫힌집합이고 하우스도르프 공간이다. $A$가 정렬 가분이면 $\operatorname{Mult}(A)$는 콤팩트이다.
7. (가분인 경우) $A$가 가분이면 (2)–(6)이 다른 가정 없이 성립하고, $\operatorname{Mult}(A)$의 위상은 거리 하나가 준다.
:::

:::english
Banach algebras, spectra $\operatorname{Sp}_A(a)$ and algebra homomorphisms are as in the entry on Banach algebras, and $\operatorname{spr}(a)$ is the spectral radius. Ideals, proper ideals, maximal ideals, quotient rings $A/I$ with the canonical map $\pi_I$, quotient norms, the dual space $A'$, the weak-star topology and well-orderably separable spaces are as in the entries cited.

Let $A$ be a commutative Banach algebra; the scalars are complex and $1 \ne 0$.

**Characters.** A homomorphism of $\mathbb{C}$-algebras $\chi : A \to \mathbb{C}$ is called a character of $A$: it is linear, $\chi(1) = 1$ and $\chi(ab) = \chi(a)\chi(b)$ for all $a, b \in A$. Continuity is not assumed. The set of all characters of $A$ is denoted by $\operatorname{Mult}(A)$.

1. (Values and kernels) Let $\chi \in \operatorname{Mult}(A)$ and $a \in A$. (i) $\chi(a) \in \operatorname{Sp}_A(a)$ and $|\chi(a)| \le \operatorname{spr}(a) \le \lVert a \rVert_A$; hence $\chi \in A'$ and $\lVert \chi \rVert_{\mathrm{op}} = 1$. (ii) $\operatorname{Ker} \chi$ is a closed maximal ideal and $a - \chi(a)1 \in \operatorname{Ker} \chi$. If $\psi \in \operatorname{Mult}(A)$ and $\operatorname{Ker} \psi = \operatorname{Ker} \chi$, then $\psi = \chi$.
2. (Quotient algebras) Let $I$ be a closed proper ideal of $A$. The quotient norm satisfies $\lVert \xi\eta \rVert_{A/I} \le \lVert \xi \rVert_{A/I} \lVert \eta \rVert_{A/I}$ for all $\xi, \eta \in A/I$, and $\lVert 1 + I \rVert_{A/I} = 1$. If $A$ is well-orderably separable, then $A/I$ is a well-orderably separable commutative Banach algebra.

In (3)–(6) assume that $A$ is well-orderably separable.

3. (Characters containing a proper ideal) If $I_0$ is a proper ideal of $A$, there is $\chi \in \operatorname{Mult}(A)$ with $I_0 \subseteq \operatorname{Ker} \chi$. The ideal $I_0$ need not be closed. The character $\chi$ is determined by $I_0$ and one well-ordered dense set of $A$.
4. (Invertible elements and spectra) $\operatorname{Mult}(A) \ne \emptyset$. An element $a \in A$ is invertible if and only if $\chi(a) \ne 0$ for all $\chi \in \operatorname{Mult}(A)$. For every $a \in A$, $\operatorname{Sp}_A(a) = \{\chi(a) : \chi \in \operatorname{Mult}(A)\}$.
5. (Maximal ideals) The map $\chi \to \operatorname{Ker} \chi$ is a bijection from $\operatorname{Mult}(A)$ onto the set of maximal ideals of $A$. Hence every maximal ideal of $A$ is closed, and every proper ideal is contained in a maximal ideal.
6. (Topology) Give $\operatorname{Mult}(A)$ the subspace topology of the weak-star topology of $A'$. Without assuming well-orderable separability, $\operatorname{Mult}(A)$ is a bounded weak-star closed subset of $A'$ and a Hausdorff space. If $A$ is well-orderably separable, $\operatorname{Mult}(A)$ is compact.
7. (The separable case) If $A$ is separable, (2)–(6) hold without further assumptions, and the topology of $\operatorname{Mult}(A)$ is given by a metric.
:::

## 직관

연속함수의 대수에서는 점 하나를 정하고 그 점에서의 값을 읽는 일이 곱셈적 범함수입니다. 합은 합으로, 곱은 곱으로 읽힙니다. 일반 가환 바나흐 대수의 원소는 함수가 아니지만, 곱셈적 범함수를 점이라고 부르고 $\chi(a)$를 점 $\chi$에서 $a$의 값이라고 부르면 함수처럼 보입니다.

(4)는 이 점들이 충분히 많다고 말합니다. $a$가 가역이 아니면 그 까닭이 반드시 어느 점에서 드러납니다. 값이 $0$인 점이 있는 것입니다. 그래서 스펙트럼을 구하는 일이 함수의 값을 모두 모으는 일로 바뀝니다.

점을 만드는 일은 미지수의 값을 하나씩 정하는 일과 비슷합니다. 조밀한 집합의 원소를 정렬 순서대로 지나가며, 앞에서 정한 값들과 어긋나지 않는 값을 하나씩 정합니다. 어긋나지 않는 값이 있다는 것은 몫대수에서 스펙트럼이 공집합이 아니라는 정리가 보장하고, 그 가운데 하나를 뽑는 규칙은 평면의 콤팩트 집합에서 가장 왼쪽의 가장 아래 점을 잡는 것입니다. 그래서 고르는 일이 남지 않습니다. 정렬 가분이라는 가정은 지나갈 순서를 주는 데에만 쓰입니다.

## 증명

:::idea
(3) 정렬된 조밀한 집합의 원소 $w$마다, 앞선 원소 $v$들에 $v - \lambda(v)1$을 넣은 아이디얼의 폐포로 나눈 몫대수에서 $w$의 스펙트럼의 한 점을 $\lambda(w)$로 정한다. $1$이 이 아이디얼들에 들어간다면 유한 개의 원소만으로 들어가고, 그 가운데 가장 뒤의 원소에서 모순이 나온다. 마지막 몫대수는 조밀한 부분이 $\mathbb{C}1$에 들어 있으므로 $\mathbb{C}1$ 자신이다.
:::

:::hint
(1)에서는 $\theta = \chi$, $A' = \mathbb{C}$로 바나흐 대수의 (5)의 (i)을 쓰라.
:::

:::hint
(3)에서 $1 = y + b(u - \lambda(u)1)$이고 $y$가 $u$보다 앞선 원소들이 주는 아이디얼에 들면, 그 아이디얼로 나눈 몫대수에서 $u - \lambda(u)1$은 어떤 원소인가?
:::

:::hint
(4)에서 $a$가 가역원이 아니면 $aA = \{ab : b \in A\}$는 진아이디얼이다.
:::

:::proof
**(1).** $\mathbb{C}$는 절댓값을 노름으로 하는 바나흐 대수이고 수 $c$의 스펙트럼은 $\{c\}$이다. 바나흐 대수의 (5)의 (i)에 의해 $\chi(a) \in \operatorname{Sp}_A(a)$이다. 스펙트럼 반지름의 정의와 바나흐 대수의 스펙트럼 반지름의 (2)의 (i)에서 부등식이 나온다. 따라서 $\lVert \chi \rVert_{\mathrm{op}} \le 1$이고, $\lVert 1 \rVert_A = 1$과 $\chi(1) = 1$에서 등호이다.

$\chi$는 연속이므로 $\operatorname{Ker} \chi$는 닫힌집합이고, $1$을 원소로 갖지 않는 아이디얼이다. $\chi(a - \chi(a)1) = 0$은 바로 나온다. $J$가 $\operatorname{Ker} \chi$를 포함하고 그것과 다른 아이디얼이면 $\chi(x) \ne 0$인 $x \in J$가 있다. $c = \chi(x)^{-1}$이라 하면 $1 - cx \in \operatorname{Ker} \chi \subseteq J$이므로 $1 = (1 - cx) + cx \in J$이고 $J = A$이다. 그래서 $\operatorname{Ker} \chi$는 극대 아이디얼이다. $\operatorname{Ker} \psi = \operatorname{Ker} \chi$이면 $a - \chi(a)1 \in \operatorname{Ker} \psi$이므로 $\psi(a) = \chi(a)$이다.

**(2).** [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 (iv)에 의해 $I$는 부분공간이고 $A/I$는 $\mathbb{C}$-대수이며 $\pi_I$는 대수 준동형이다. 몫환의 (4)의 (i)에 의해 $A/I$는 가환이다. $x \in \xi$, $y \in \eta$이면 $xy \in \xi\eta$이므로 $\lVert \xi\eta \rVert_{A/I} \le \lVert x \rVert_A \lVert y \rVert_A$이다. $x$와 $y$에 대하여 하한을 취하면 첫 부등식을 얻는다. 잉여류 $1 + I$의 원소는 $x \in I$에 대한 $1 - x$이고, 바나흐 대수의 (7)에 의해 $\lVert 1 - x \rVert_A \ge 1$이다. $x = 0$에서 값이 $1$이므로 $\lVert 1 + I \rVert_{A/I} = 1$이다. $A$가 정렬 가분이면 노름공간의 몫의 (3)에 의해 $A/I$는 정렬 가분인 바나흐 공간이다.

**(3)의 준비.** $(D, \preceq)$를 $A$의 정렬된 조밀한 집합이라 하고 $\prec$를 엄격한 부분이라 하자. 공집합이 아닌 콤팩트 집합 $K \subseteq \mathbb{C}$에 대하여 점 $m(K)$를 다음과 같이 정한다. [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소]]의 (2)에 의해 $K$에서 실수부의 최솟값 $\alpha$가 있다. $\{z \in K : \operatorname{Re} z = \alpha\}$는 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이고 공집합이 아니므로, 거기서 허수부의 최솟값도 있다. 그 점을 $m(K)$라 한다.

$S$가 $D$의 시작 마디이고 $h : S \to \mathbb{C}$가 함수일 때, $I_0$과 $\{v - h(v)1 : v \in S\}$가 생성하는 아이디얼을 $J_h$라 하자. $A$는 가환이므로 $J_h$는
$$
x + \sum_{j=1}^{n} b_j\bigl(v_j - h(v_j)1\bigr)
$$
꼴의 원소 전체이다. 여기서 $n \ge 0$, $x \in I_0$, $b_j \in A$이고 $v_j \in S$는 서로 다르다. $S \ne D$이면 $w = \min(D - S)$로 두고, $J_h \ne A$일 때
$$
\begin{aligned}
&B = A/\overline{J_h}, \\
&G(h) = m\bigl(\operatorname{Sp}_B(w + \overline{J_h})\bigr)
\end{aligned}
$$
로 정한다. 바나흐 대수의 (7)에 의해 $\overline{J_h}$는 진아이디얼이므로 (2)에 의해 $B$는 바나흐 대수이고, 바나흐 대수의 (2)의 (v)와 바나흐 대수의 스펙트럼 반지름의 (1)에 의해 이 스펙트럼은 공집합이 아닌 콤팩트 집합이다. $S = D$이거나 $J_h = A$이면 $G(h) = 0$으로 정한다.

[[transfinite-recursion-theorem|초한 재귀 정리]]에 의해 모든 $w \in D$에서 $\lambda(w) = G(\lambda|_{D_{\prec w}})$인 함수 $\lambda : D \to \mathbb{C}$가 정확히 하나 있다. 시작 마디 $S$에 대하여 $J_S = J_{\lambda|_S}$로 쓴다. $D - D_{\prec w}$의 최소 원소는 $w$이다.

**(3)의 아이디얼은 모두 진아이디얼이다.** $S$가 시작 마디이고 모든 $u \in S$에서 $J_{D_{\prec u}} \ne A$이면 $J_S \ne A$임을 보인다. $1 \in J_S$라 가정하고 위의 꼴로 적는다. $n = 0$이면 $1 \in I_0$이므로 $I_0 \ne A$에 어긋난다. $n \ge 1$이면 유한 개의 $v_j$ 가운데 가장 뒤의 것을 $u$라 하자. 나머지 $v_j$는 $D_{\prec u}$에 들므로
$$
1 = y + b\,(u - \lambda(u)1)
$$
인 $y \in J_{D_{\prec u}}$와 $b \in A$가 있다. 몫대수 $B = A/\overline{J_{D_{\prec u}}}$에서 이 식을 읽으면 $u - \lambda(u)1$의 잉여류는 가역원이다. 그러나 $\lambda(u)$는 $B$에서 $u$의 잉여류의 스펙트럼에 들도록 정했다. 모순이므로 $J_S \ne A$이다.

$S = D_{\prec w}$에 이것을 쓰면 [[transfinite-induction|초한 귀납법]]의 (1)에 의해 모든 $w \in D$에서 $J_{D_{\prec w}} \ne A$이다. 다시 $S = D$에 쓰면 $J_D \ne A$이다.

**(3)의 결론.** $J = \overline{J_D}$는 진아이디얼이고 $B = A/J$라 하자. $v \in D$이면 $v - \lambda(v)1 \in J$이므로 $\pi_J(v) \in \mathbb{C}1_B$이다. $\pi_J$는 연속인 전사이고 $D$는 조밀하므로 $\pi_J(D)$는 $B$에서 조밀하다. [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)에 의해 $\mathbb{C}1_B$는 닫힌집합이다. 따라서 $B = \mathbb{C}1_B$이다. $1_B \ne 0$이므로 $a \in A$마다 $\pi_J(a) = \chi(a)1_B$인 수 $\chi(a)$가 하나뿐이고, $\pi_J$가 대수 준동형이므로 $\chi \in \operatorname{Mult}(A)$이다. $\operatorname{Ker} \chi = J$는 $I_0$을 포함한다. 이 구성에서 $\chi$는 $I_0$과 $(D, \preceq)$로 정해졌다.

**(4).** (3)을 $I_0 = \{0\}$에 쓰면 $\operatorname{Mult}(A) \ne \emptyset$이다. $a$가 가역원이면 $\chi(a)\chi(a^{-1}) = 1$이므로 $\chi(a) \ne 0$이다. $a$가 가역원이 아니면 $aA$는 $1$을 원소로 갖지 않는 아이디얼이고, (3)에 의해 $\chi(a) = 0$인 $\chi$가 있다. $\lambda \in \operatorname{Sp}_A(a)$인 것은 $\lambda 1 - a$가 가역원이 아니라는 것이고, 이것은 $\chi(\lambda 1 - a) = 0$, 곧 $\chi(a) = \lambda$인 $\chi$가 있다는 것이다.

**(5).** (1)의 (ii)에 의해 이 함수는 극대 아이디얼로 가고 단사이다. $M$이 극대 아이디얼이면 (3)에 의해 $M \subseteq \operatorname{Ker} \chi$인 $\chi$가 있고, $\operatorname{Ker} \chi \ne A$이므로 $M = \operatorname{Ker} \chi$이다. 나머지는 (1)의 (ii)와 (3)이다.

**(6).** $a \in A$이면 $\varphi$를 $\varphi(a)$로 보내는 함수 $A' \to \mathbb{C}$는 약\*위상에 대하여 연속이다. $a, b \in A$마다 $\{\varphi \in A' : \varphi(ab) - \varphi(a)\varphi(b) = 0\}$은 약\*닫힌집합이고 $\{\varphi \in A' : \varphi(1) = 1\}$도 그렇다. $\operatorname{Mult}(A)$는 (1)의 (i)에 의해 이들 모두의 교집합이므로 약\*닫힌집합이고, 노름이 $1$인 원소로 이루어져 유계이다. 약위상과 약\*위상의 (2)와 [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간]]에 의해 하우스도르프이다. $A$가 정렬 가분이면 [[banach-alaoglu-theorem|바나흐–알라오글루 정리]]의 (3)의 (i)에 의해 콤팩트이다.

**(7).** 정렬 가분 공간의 (1)의 (i)에 의해 가분이면 정렬 가분이다. 거리는 [[metrizability-of-the-dual-ball|쌍대 단위 공의 거리와 부분수열]]의 (1)이 준다.
:::

## 예시와 반례

:::example[점에서의 값]
$A = C([0, 1], \mathbb{C})$이고 $t \in [0, 1]$이면 $f$를 $f(t)$로 보내는 함수 $\chi_t$는 곱셈적 범함수입니다. 핵은 $t$에서 $0$인 연속함수 전체이고 극대 아이디얼입니다. 한 점 $t$ 가까이에서(가까운 정도는 함수마다 달라도 됩니다) $0$인 함수 전체도 진아이디얼이지만 닫힌집합이 아니고, 이것을 품는 극대 아이디얼은 $\operatorname{Ker} \chi_t$입니다.
:::

:::example[곱셈적 범함수가 하나뿐인 대수]
$M_{2 \times 2}(\mathbb{C})$에서 대각성분이 둘 다 $s$이고 $(1,2)$ 성분이 $r$, $(2,1)$ 성분이 $0$인 행렬 전체 $A$는 가환인 닫힌 부분대수입니다. $s = 0$, $r = 1$인 행렬을 $q$라 하면 $q^2 = 0$이므로 모든 곱셈적 범함수에서 $\chi(q)^2 = 0$이고 $\chi(q) = 0$입니다. 그래서 곱셈적 범함수는 행렬을 $s$로 보내는 것 하나뿐입니다. $q \ne 0$이지만 $q$의 값은 모든 점에서 $0$입니다.
:::

:::counterexample[가환이 아닌 대수]
$M_{2 \times 2}(\mathbb{C})$에는 곱과 단위원을 보존하는 선형범함수 $\chi$가 없습니다. $(1,2)$ 성분만 $1$인 행렬을 $a$, $(2,1)$ 성분만 $1$인 행렬을 $b$라 하면 $a^2 = b^2 = 0$이므로 $\chi(a) = \chi(b) = 0$입니다. 그런데 $ab + ba = 1$이므로 $1 = \chi(ab + ba) = 0$이 됩니다.
:::

:::counterexample[실수 스칼라와 단위원 없는 대수]
$\mathbb{C}$를 실수를 스칼라로 하는 대수로 보면 $\mathbb{R}$로 가는 대수 준동형이 없습니다. $\chi(i)^2 = \chi(-1) = -1$이어야 하기 때문입니다. 스펙트럼이 공집합이 아니라는 정리가 복소수에서만 성립하는 것이 여기서 드러납니다.

단위원이 있다는 것도 씁니다. 벡터공간 $\mathbb{C}$에 모든 곱이 $0$인 곱셈을 주면, 곱을 보존하는 선형범함수 $\varphi$는 $\varphi(x)^2 = \varphi(x^2) = 0$이므로 영함수뿐입니다.
:::

## 확인 질문

:::check[$a$가 가환 바나흐 대수의 원소이고 $a^2 = a$이면 $\chi(a)$로 가능한 값은 무엇인가?]
$\chi(a)^2 = \chi(a)$이므로 $0$이나 $1$입니다. $A$가 정렬 가분이고 모든 $\chi$에서 값이 $1$이면 (4)에 의해 $a$는 가역원이고, $a^2 = a$에서 $a = 1$입니다.
:::

:::check[(3)의 증명에서 $\lambda(w)$를 정할 때 앞선 값들이 주는 아이디얼의 폐포로 나누는 까닭은 무엇인가?]
닫힌집합이 아닌 아이디얼로 나누면 몫노름이 노름이 되지 않습니다. 폐포로 나누어야 몫이 바나흐 대수가 되고, 그래야 스펙트럼이 공집합이 아니라는 것을 쓸 수 있습니다. 진아이디얼의 폐포가 다시 진아이디얼이라는 바나흐 대수의 (7)이 이것을 허락합니다.
:::
