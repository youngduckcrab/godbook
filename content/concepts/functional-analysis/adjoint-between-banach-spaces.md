---
title: 노름공간 사이의 쌍대작용소
title_en: The Adjoint of an Operator Between Normed Spaces
aliases: [쌍대작용소, 바나흐 공간 사이의 수반작용소, 전치 작용소, adjoint operator, dual operator, transpose operator, Banach space adjoint]
kind: definition
field: functional-analysis
msc: ["47A05", "46B10", "47A10"]
level: grad
summary: 유계 작용소 T 에 범함수를 T 뒤에 합성하는 작용소를 대응시킨 것이 쌍대작용소이다. 노름과 합성, 두 번 쌍대를 취한 것, 핵과 상의 폐포의 관계를 적고, 아래에서 어림되는 것과 전사인 것이 쌍대를 취하면 바뀐다는 것, 스펙트럼이 같다는 것, 힐베르트 공간의 수반작용소와의 관계를 증명한다.
requires: [norm-preserving-extension-theorem, annihilator-in-the-dual-space, bidual-and-reflexive-space, weakly-bounded-sets-are-bounded, quotient-of-a-normed-space, well-orderably-separable-space, normed-space, banach-space, space-of-bounded-operators, operators-bounded-below, invertible-operators-and-neumann-series, spectrum-of-an-operator, hilbert-space, hilbert-space-adjoint, riesz-representation-in-hilbert-space, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, dense-subset, duals-of-lp-spaces, operators-on-sequence-spaces]
sources:
  - ref: saito-bnb-theorem-and-minimum-modulus
    loc: "1.2절, 식 (6) (p.5); 3절, Lemma 20 과 증명 (p.10)"
    checked: original
    note: "쌍대작용소의 정의와, 핵의 두 등식, 상의 두 포함 관계의 근거이다. 상의 폐포가 소멸 부분공간과 같다는 것은 이 항목이 소멸 부분공간의 항목에서 얻는다. 출처의 작용소는 바나흐 공간에서 반사적인 바나흐 공간 W 의 쌍대공간으로 가고, 쌍대작용소의 정의역을 W 의 두 번 쌍대공간 대신 W 로 적는다. 이 항목은 반사성과 완비를 가정하지 않고 정의역을 공역의 쌍대공간으로 적으며, 범함수의 연장이 필요한 번호에만 정렬 가분을 적는다."
  - ref: arcozzi-functional-analysis
    loc: "3.3절, Exercise 3.11 앞의 정의 (p.64); 3.9절, 식 (3.9.1) (p.84)"
    checked: original
    note: "앞의 것은 바나흐 공간 사이의 쌍대작용소의 정의이고, 뒤의 것은 (8)에서 견주는 힐베르트 공간의 수반작용소이다. 출처의 내적은 둘째 자리에 대하여 선형이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 소멸 부분공간 $\operatorname{Ann}_{X'}$, $\operatorname{Ann}_X$는 [[annihilator-in-the-dual-space|쌍대공간의 소멸 부분공간]], $X''$과 $J_X$는 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. $\mathscr{L}(X, Y)$와 합성 $ST$는 [[space-of-bounded-operators|유계 작용소의 공간]], 핵과 상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 바나흐 공간은 [[banach-space|바나흐 공간]], 조밀하다는 것은 [[dense-subset|조밀한 부분집합]], 아래에서 어림된다는 것은 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]], 가역은 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]], 스펙트럼 $\operatorname{Sp}$는 [[spectrum-of-an-operator|작용소의 스펙트럼]]의 것이다. $X$, $Y$, $Z$는 $\mathbb{K}$ 위의 노름공간이고 $T \in \mathscr{L}(X, Y)$이다.

**쌍대작용소.** $\psi \in Y'$을 합성 $\psi \circ T \in X'$으로 보내는 사상
$$
T' : Y' \to X', \qquad T'\psi = \psi \circ T
$$
를 $T$의 **쌍대작용소**(adjoint)라 한다. 곧 모든 $\psi \in Y'$과 $x \in X$에서 $(T'\psi)(x) = \psi(Tx)$이다.

다음이 성립한다.

1. (노름과 선형성)
   - (i) $T' \in \mathscr{L}(Y', X')$이고 $\lVert T' \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}}$이다. $Y$가 정렬 가분이면 $\lVert T' \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$이다.
   - (ii) $S \in \mathscr{L}(X, Y)$이고 $\alpha \in \mathbb{K}$이면 $(\alpha T + S)' = \alpha T' + S'$이다. $\mathbb{K} = \mathbb{C}$일 때도 켤레를 취하지 않는다.
2. (합성과 역)
   - (i) $S \in \mathscr{L}(Y, Z)$이면 $(ST)' = T'S'$이고, $(i_X)' = i_{X'}$이다.
   - (ii) $T$가 전단사이고 $T^{-1} \in \mathscr{L}(Y, X)$이면 $T'$도 전단사이고 $(T')^{-1} = (T^{-1})'$이다.
   - (iii) $M$이 $X$의 부분공간이고 $j : M \to X$가 포함이면 $j'\varphi = \varphi|_M$이다. $M$이 닫힌집합이면 $(\pi_M)'$은 $g \in (X/M)'$을 $g \circ \pi_M$으로 보낸다. 여기서 $\pi_M$은 [[quotient-of-a-normed-space|노름공간의 몫]]의 것이다.
3. (두 번 취하기) $T'' = (T')'$이라 하면 $T'' J_X = J_Y T$이다.
4. (핵과 상)
   - (i) $\operatorname{Ker} T' = \operatorname{Ann}_{Y'}(\operatorname{Ran} T)$이고 $\operatorname{Ran} T' \subseteq \operatorname{Ann}_{X'}(\operatorname{Ker} T)$이다.
   - (ii) $Y$가 정렬 가분이면 $\operatorname{Ker} T = \operatorname{Ann}_X(\operatorname{Ran} T')$이고 $\overline{\operatorname{Ran} T} = \operatorname{Ann}_Y(\operatorname{Ker} T')$이다. 따라서 이때 $T'$이 단사인 것은 정확히 $\operatorname{Ran} T$가 $Y$에서 조밀할 때이다.
5. (전사인 열린 사상의 쌍대) $c \ge 0$이 실수이고, 모든 $y \in Y$에 대하여 $Tx = y$이고 $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$인 $x \in X$가 있다고 하자. 그러면 모든 $\psi \in Y'$에서 $\lVert \psi \rVert_{\mathrm{op}} \le c\, \lVert T'\psi \rVert_{\mathrm{op}}$이다. 특히 $T'$은 아래에서 어림된다.
6. (아래에서 어림되는 작용소의 쌍대)
   - (i) $Y$가 정렬 가분이고 $T$가 상수 $c > 0$으로 아래에서 어림되면, 모든 $\varphi \in X'$에 대하여 $T'\psi = \varphi$이고 $\lVert \psi \rVert_{\mathrm{op}} \le c^{-1} \lVert \varphi \rVert_{\mathrm{op}}$인 $\psi \in Y'$이 있다. 특히 $T'$은 전사이다.
   - (ii) $X$가 정렬 가분이고 $T'$이 전사이면 $T$는 아래에서 어림된다.
7. (스펙트럼) $X$가 정렬 가분인 바나흐 공간이고 $T \in \mathscr{L}(X)$이면, $T$가 가역인 것은 정확히 $T'$이 가역일 때이다. 따라서 $\operatorname{Sp}(T') = \operatorname{Sp}(T)$이다.
8. (힐베르트 공간) $H_1$, $H_2$가 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이고 $T \in \mathscr{L}(H_1, H_2)$이며 $T^*$가 [[hilbert-space-adjoint|수반작용소]]라 하자. 벡터 $u$가 주는 범함수를 [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]에서처럼 $f_u(x) = \langle x, u \rangle$라 하면, 모든 $v \in H_2$에서 $T' f_v = f_{T^* v}$이다.
9. (가분인 경우) (1), (4), (6), (7)의 정렬 가분이라는 가정은 그 공간이 가분이면 성립한다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, the dual space $X'$, the annihilators $\operatorname{Ann}_{X'}$, $\operatorname{Ann}_X$, $X''$ and $J_X$, well-orderable separability, $\mathscr{L}(X, Y)$ and compositions $ST$, kernels and ranges, the identity $i_X$, Banach spaces, density, operators bounded below, invertibility and the spectrum $\operatorname{Sp}$ are as in the corresponding entries. $X$, $Y$, $Z$ are normed spaces over $\mathbb{K}$ and $T \in \mathscr{L}(X, Y)$.

**The adjoint.** The map
$$
T' : Y' \to X', \qquad T'\psi = \psi \circ T
$$
sending $\psi \in Y'$ to the composition $\psi \circ T \in X'$ is called the **adjoint** of $T$. That is, $(T'\psi)(x) = \psi(Tx)$ for all $\psi \in Y'$ and $x \in X$.

The following hold.

1. (Norm and linearity)
   - (i) $T' \in \mathscr{L}(Y', X')$ and $\lVert T' \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}}$. If $Y$ is well-orderably separable, then $\lVert T' \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$.
   - (ii) If $S \in \mathscr{L}(X, Y)$ and $\alpha \in \mathbb{K}$, then $(\alpha T + S)' = \alpha T' + S'$. No conjugate is taken, even when $\mathbb{K} = \mathbb{C}$.
2. (Compositions and inverses)
   - (i) If $S \in \mathscr{L}(Y, Z)$, then $(ST)' = T'S'$; moreover $(i_X)' = i_{X'}$.
   - (ii) If $T$ is bijective and $T^{-1} \in \mathscr{L}(Y, X)$, then $T'$ is bijective and $(T')^{-1} = (T^{-1})'$.
   - (iii) If $M$ is a subspace of $X$ and $j : M \to X$ is the inclusion, then $j'\varphi = \varphi|_M$. If $M$ is closed, then $(\pi_M)'$ sends $g \in (X/M)'$ to $g \circ \pi_M$, where $\pi_M$ is as in the entry on quotients.
3. (Taking it twice) With $T'' = (T')'$ we have $T'' J_X = J_Y T$.
4. (Kernels and ranges)
   - (i) $\operatorname{Ker} T' = \operatorname{Ann}_{Y'}(\operatorname{Ran} T)$ and $\operatorname{Ran} T' \subseteq \operatorname{Ann}_{X'}(\operatorname{Ker} T)$.
   - (ii) If $Y$ is well-orderably separable, then $\operatorname{Ker} T = \operatorname{Ann}_X(\operatorname{Ran} T')$ and $\overline{\operatorname{Ran} T} = \operatorname{Ann}_Y(\operatorname{Ker} T')$. Hence in this case $T'$ is injective if and only if $\operatorname{Ran} T$ is dense in $Y$.
5. (Adjoints of surjective open maps) Let $c \ge 0$ be real, and suppose that for every $y \in Y$ there is $x \in X$ with $Tx = y$ and $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$. Then $\lVert \psi \rVert_{\mathrm{op}} \le c\, \lVert T'\psi \rVert_{\mathrm{op}}$ for every $\psi \in Y'$. In particular $T'$ is bounded below.
6. (Adjoints of operators bounded below)
   - (i) If $Y$ is well-orderably separable and $T$ is bounded below with constant $c > 0$, then for every $\varphi \in X'$ there is $\psi \in Y'$ with $T'\psi = \varphi$ and $\lVert \psi \rVert_{\mathrm{op}} \le c^{-1} \lVert \varphi \rVert_{\mathrm{op}}$. In particular $T'$ is surjective.
   - (ii) If $X$ is well-orderably separable and $T'$ is surjective, then $T$ is bounded below.
7. (Spectrum) If $X$ is a well-orderably separable Banach space and $T \in \mathscr{L}(X)$, then $T$ is invertible if and only if $T'$ is invertible. Hence $\operatorname{Sp}(T') = \operatorname{Sp}(T)$.
8. (Hilbert spaces) Let $H_1$, $H_2$ be Hilbert spaces over $\mathbb{K}$, $T \in \mathscr{L}(H_1, H_2)$, and let $T^*$ be the Hilbert space adjoint. Writing $f_u(x) = \langle x, u \rangle$ for the functional given by a vector $u$, as in the Riesz representation theorem, we have $T' f_v = f_{T^* v}$ for every $v \in H_2$.
9. (The separable case) The assumption of well-orderable separability in (1), (4), (6) and (7) holds if the space in question is separable.
:::

## 직관

$T$가 $X$의 벡터를 $Y$로 옮기면, $Y$에서 재는 도구를 $X$로 가져올 수 있습니다. $Y$의 범함수 $\psi$가 있을 때 $x \in X$를 먼저 $T$로 옮긴 다음 $\psi$로 재면 그것이 $X$의 범함수입니다. 이렇게 측정 도구를 거꾸로 옮기는 작용소가 $T'$입니다. 방향이 바뀌므로 합성의 차례도 바뀝니다. 유한차원에서 기저를 잡아 적으면 행렬을 전치하는 일입니다.

(4)는 $T$의 상을 $T'$의 핵으로 알아낸다는 말입니다. 방정식 $Tx = y$를 풀 수 있으려면, $T$의 상에서 $0$인 모든 범함수가 $y$에서도 $0$이어야 합니다. 이 조건은 $y$가 상의 **폐포**에 든다는 것과 같습니다. 상이 닫혀 있는지는 여기서 답하지 않습니다.

(5)와 (6)은 두 성질이 쌍대를 취하면 서로 바뀐다는 말입니다. $T$가 벡터를 너무 줄이지 않으면 $X$의 모든 범함수가 $Y$에서 오고, $T$가 전사이고 열린 사상이면 $T'$이 범함수를 너무 줄이지 않습니다. (6)의 (ii)는 아래에서 어림되지 않는 $T$가 줄여 놓은 벡터들을 범함수로 잡아낼 수 있다는 것이어서, [[weakly-bounded-sets-are-bounded|범함수마다 유계인 집합]]이 유계라는 정리가 필요합니다.

힐베르트 공간에서는 범함수를 벡터로 바꾸어 적을 수 있고, 그렇게 적은 $T'$이 수반작용소 $T^*$입니다. 범함수를 벡터로 바꾸는 사상이 켤레선형이어서 $(\alpha T)^* = \overline{\alpha} T^*$가 되지만 $(\alpha T)' = \alpha T'$입니다.

## 증명

:::idea
모두 $(T'\psi)(x) = \psi(Tx)$를 읽는 것이다. $Y$의 벡터를 범함수로 가려야 하는 곳에서 연장 정리를 쓴다.
:::

:::hint
(6)의 (i)에서 $\varphi$로 $\operatorname{Ran} T$ 위의 범함수를 만들려면 $Tx$에서의 값을 무엇으로 두는가?
:::

:::hint
(6)의 (ii)에서 $\lVert Tx \rVert_Y \le 1$인 $x$ 전체의 집합을 범함수마다 잰다.
:::

:::proof
**(1).** (i) $|(T'\psi)(x)| \le \lVert \psi \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}} \lVert x \rVert_X$이므로 $T'\psi \in X'$이고 $\lVert T'\psi \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}} \lVert \psi \rVert_{\mathrm{op}}$이다. $T'$이 선형인 것은 정의에서 나온다. $Y$가 정렬 가분이라 하자. $x \in X$에 대하여 노름을 지키는 연장과 쌍대공간의 (3)의 (ii)에 의해 $\lVert \psi \rVert_{\mathrm{op}} \le 1$이고 $|\psi(Tx)| = \lVert Tx \rVert_Y$인 $\psi \in Y'$이 있다. 그러면 $\lVert Tx \rVert_Y = |(T'\psi)(x)| \le \lVert T' \rVert_{\mathrm{op}} \lVert x \rVert_X$이다. 따라서 $\lVert T \rVert_{\mathrm{op}} \le \lVert T' \rVert_{\mathrm{op}}$이다.

(ii) $\psi(\alpha Tx + Sx) = \alpha \psi(Tx) + \psi(Sx)$이다.

**(2).** (i) $\psi \in Z'$이면 $(ST)'\psi = (\psi \circ S) \circ T = T'(S'\psi)$이다. (ii) $T^{-1}T = i_X$와 $TT^{-1} = i_Y$에 (i)을 쓰면 $T'(T^{-1})' = i_{X'}$이고 $(T^{-1})'T' = i_{Y'}$이다. (iii)은 정의이다.

**(3).** $x \in X$이고 $\psi \in Y'$이면
$$
\begin{aligned}
(T''J_X x)(\psi) &= (J_X x)(T'\psi) \\
&= \psi(Tx) \\
&= (J_Y Tx)(\psi)
\end{aligned}
$$
이다.

**(4).** (i) $T'\psi$가 영사상인 것은 모든 $x$에서 $\psi(Tx) = 0$일 때이다. $Tx = 0_Y$이면 $(T'\psi)(x) = 0$이다.

(ii) $x$가 $\operatorname{Ann}_X(\operatorname{Ran} T')$에 드는 것은 모든 $\psi \in Y'$에서 $\psi(Tx) = 0$일 때이고, 노름을 지키는 연장과 쌍대공간의 (3)의 (iii)에 의해 $Tx = 0_Y$일 때이다. (i)과 쌍대공간의 소멸 부분공간의 (3)의 (ii)에 의해 $\operatorname{Ann}_Y(\operatorname{Ker} T') = \overline{\operatorname{Ran} T}$이다. $\operatorname{Ker} T' = \operatorname{Ann}_{Y'}(\operatorname{Ran} T)$가 영사상뿐인 것은 노름을 지키는 연장과 쌍대공간의 (4)의 (iii)에 의해 $\operatorname{Ran} T$가 조밀할 때이다.

**(5).** $y \in Y$에 대하여 가정의 $x$를 잡으면
$$
\begin{aligned}
|\psi(y)| &= |(T'\psi)(x)| \\
&\le \lVert T'\psi \rVert_{\mathrm{op}}\, c\, \lVert y \rVert_Y
\end{aligned}
$$
이다. $T'$은 상수 $(c + 1)^{-1}$로 아래에서 어림된다.

**(6).** (i) $T$는 단사이므로 $f(Tx) = \varphi(x)$로 $\operatorname{Ran} T$ 위의 선형범함수 $f$가 정해진다. $|f(Tx)| \le \lVert \varphi \rVert_{\mathrm{op}} \lVert x \rVert_X \le c^{-1} \lVert \varphi \rVert_{\mathrm{op}} \lVert Tx \rVert_Y$이다. 노름을 지키는 연장과 쌍대공간의 (2)에 의해 $f$를 노름을 지키며 연장한 $\psi \in Y'$이 있고, $T'\psi = \varphi$이다.

(ii) $S = \{x \in X : \lVert Tx \rVert_Y \le 1\}$이라 하자. $\varphi \in X'$이면 $\varphi = T'\psi$인 $\psi$가 있으므로 $S$에서 $|\varphi(x)| = |\psi(Tx)| \le \lVert \psi \rVert_{\mathrm{op}}$이다. [[weakly-bounded-sets-are-bounded|범함수마다 유계인 집합]]의 (1)에 의해, 실수 $C > 0$이 있어 모든 $x \in S$에서 $\lVert x \rVert_X \le C$이다. $x \in X$라 하자. $Tx \ne 0_Y$이면 $\lVert Tx \rVert_Y^{-1} x \in S$이므로 $\lVert x \rVert_X \le C \lVert Tx \rVert_Y$이다. $Tx = 0_Y$이면 모든 자연수 $n$에서 $nx \in S$이므로 $n \lVert x \rVert_X \le C$이고, 따라서 $x = 0_X$이다. 어느 경우에나 $C^{-1} \lVert x \rVert_X \le \lVert Tx \rVert_Y$이다.

**(7).** $T$가 가역이면 (2)의 (ii)에 의해 $T'$은 가역이다. $T'$이 가역이라 하자. $T'$은 전사이므로 (6)의 (ii)에 의해 $T$는 아래에서 어림된다. $T'$은 단사이므로 (4)의 (ii)에 의해 $\operatorname{Ran} T$는 조밀하다. 가역인 작용소와 노이만 급수의 (1)의 (ii)에 의해 $T$는 가역이다. $(\lambda i_X - T)' = \lambda i_{X'} - T'$이므로 스펙트럼이 같다.

**(8).** $x \in H_1$이면 $(T'f_v)(x) = \langle Tx, v \rangle = \langle x, T^*v \rangle = f_{T^*v}(x)$이다.

**(9).** 정렬 가분 공간의 (1)의 (i)이다.
:::

## 예시와 반례

:::example[밀기 작용소]
$1 \le p < \infty$이고 $q$가 켤레 지수라 합시다. [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (3)으로 $\ell^p(\mathbb{N})'$을 $\ell^q(\mathbb{N})$으로 보면, $y$가 주는 범함수는 $x$를 $\sum_n x(n)y(n)$으로 보냅니다. [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 오른쪽 밀기 $\mathsf{S}_{+}$에서 $\sum_n (\mathsf{S}_{+}x)(n) y(n) = \sum_n x(n) y(n + 1)$이므로 $(\mathsf{S}_{+})'$은 $\ell^q(\mathbb{N})$의 왼쪽 밀기입니다. $\mathsf{S}_{+}$는 아래에서 어림되지만 전사가 아니고, 왼쪽 밀기는 전사이지만 단사가 아닙니다. (4)와 (6)이 말하는 대로입니다.
:::

:::example[복소 스칼라에서 두 수반의 차이]
$X = \mathbb{C}$이고 $T$가 $i$를 곱하는 작용소라 합시다. $X$의 범함수는 수 $w$를 곱하는 것이고 $T'$은 $w$를 $iw$로 보냅니다. 수반작용소 $T^*$는 $-i$를 곱하는 것입니다. $\operatorname{Sp}(T') = \{i\} = \operatorname{Sp}(T)$이지만 $\operatorname{Sp}(T^*) = \{-i\}$입니다. 범함수 $f_u$가 $u$의 켤레를 곱하는 것이어서 이 차이가 생깁니다.
:::

:::counterexample[$T'$이 단사이지만 $T$가 전사가 아닌 경우]
$\ell^2(\mathbb{N})$에서 $n$번째 좌표에 $1/n$을 곱하는 작용소를 $A$라 합시다. 상은 유한 개의 좌표만 $0$이 아닌 벡터를 모두 포함하므로 조밀하고, (4)에 의해 $A'$은 단사입니다. 그러나 $n$번째 좌표가 $1/n$인 벡터는 상에 들지 않습니다. 단사라는 것보다 강한 조건, 곧 $A'$이 아래에서 어림된다는 것이 깨져 있습니다.
:::

## 확인 질문

:::check[$X = \{0_X\}$이거나 $Y = \{0_Y\}$일 때 (5)와 (6)은 무엇을 말하는가?]
$X = \{0_X\}$이면 $T$는 아래에서 어림되고 $X' = \{o\}$이므로 $T'$은 전사입니다. $Y = \{0_Y\}$이면 $T$는 $c = 0$으로 (5)의 가정을 만족하고, $Y' = \{o\}$이므로 결론이 성립합니다.
:::

:::check[$T$가 유한차원 공간 사이의 작용소이면 (4)의 (i)과 (ii)에서 $T'$의 계수는 얼마인가?]
$T$의 계수와 같습니다. $\operatorname{Ker} T'$은 $\operatorname{Ran} T$에서 $0$인 범함수 전체이므로 차원이 $\dim Y - \dim \operatorname{Ran} T$이고, 차원 정리에 의해 $\dim \operatorname{Ran} T' = \dim Y' - \dim \operatorname{Ker} T' = \dim \operatorname{Ran} T$입니다. 전치행렬의 계수가 같다는 사실입니다.
:::
