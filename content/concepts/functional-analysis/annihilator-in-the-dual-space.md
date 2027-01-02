---
title: 쌍대공간의 소멸 부분공간
title_en: Annihilators in the Dual Space
aliases: [소멸 부분공간, 소멸자, 부분공간과 몫의 쌍대공간, annihilator, pre-annihilator, dual of a subspace, dual of a quotient space]
kind: definition
field: functional-analysis
msc: ["46B10", "46B20", "46B26"]
level: grad
summary: 노름공간의 부분집합에서 영인 범함수 전체와, 범함수의 집합이 모두 영이 되는 벡터 전체를 소멸 부분공간이라 한다. 몫의 쌍대공간은 소멸 부분공간과 같고, 정렬 가분이면 부분공간의 쌍대공간은 소멸 부분공간으로 나눈 몫과 같다. 거리는 반대편에서 최댓값과 최솟값으로 잰다.
requires: [quotient-of-a-normed-space, norm-preserving-extension-theorem, well-orderably-separable-space, normed-space, bounded-linear-operator, space-of-bounded-operators, distance-to-a-set, orthogonal-decomposition-of-a-hilbert-space, orthogonal-complement, complex-orthogonal-complement, riesz-representation-in-hilbert-space, hilbert-space, duals-of-lp-spaces]
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Corollary 3.3 (pp.61–62)"
    checked: original
    note: "부분공간에서 영이고 그 밖의 점까지의 거리를 재는 범함수를 얻는다. (4)의 (ii)에서 최댓값이 이루어진다는 부분이 이것에 해당한다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "StrongDual.polarSubmodule, Analysis/LocallyConvex/Polar.lean:259"
    checked: original
    note: "부분공간의 모든 점에서 영인 연속 범함수 전체로 된 부분가군의 정의이다."
  - ref: saito-bnb-theorem-and-minimum-modulus
    loc: "0절 Notation (pp.1–2); 2절 Lemma 14 와 증명 (p.8), Lemma 17 (p.9)"
    checked: original
    note: "부분집합에서 영인 유계 범함수 전체를 annihilator 라 부르고 쌍대공간의 닫힌 부분공간이라고 적는다. 기호는 이 항목의 것과 다르다. Lemma 14 는 범함수에서 소멸 부분공간까지의 거리가 제한의 노름과 같다는 것을 노름을 지키는 연장으로 증명한다((4)의 (i)). Lemma 17 은 부분공간에서 영이고 점까지의 거리를 재는 범함수이다((4)의 (ii))."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 몫노름과 몫사상 $\pi_M$은 [[quotient-of-a-normed-space|노름공간의 몫]], 거리 $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]], 생성 $\operatorname{span}_{\mathbb{K}} S$는 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이다. $X$는 $\mathbb{K}$ 위의 노름공간이다.

**소멸 부분공간.** $S \subseteq X$와 $N \subseteq X'$에 대하여
$$
\begin{aligned}
&\operatorname{Ann}_{X'}(S) = \{\varphi \in X' : \\
&\qquad \text{모든 } x \in S \text{에서 } \varphi(x) = 0\}, \\
&\operatorname{Ann}_{X}(N) = \{x \in X : \\
&\qquad \text{모든 } \varphi \in N \text{에서 } \varphi(x) = 0\}
\end{aligned}
$$
으로 정하고, 앞의 것을 $X'$ 안의 $S$의, 뒤의 것을 $X$ 안의 $N$의 **소멸 부분공간**(annihilator)이라 한다.

다음이 성립한다. $M$은 $X$의 부분공간이다.

1. (기본 성질)
   - (i) $\operatorname{Ann}_{X'}(S)$는 $X'$의 닫힌 부분공간이고 $\operatorname{Ann}_X(N)$은 $X$의 닫힌 부분공간이다. $S_1 \subseteq S_2$이면 $\operatorname{Ann}_{X'}(S_2) \subseteq \operatorname{Ann}_{X'}(S_1)$이고, $N_1 \subseteq N_2$이면 $\operatorname{Ann}_X(N_2) \subseteq \operatorname{Ann}_X(N_1)$이다.
   - (ii) $\operatorname{Ann}_{X'}(S)$는 $\operatorname{span}_{\mathbb{K}} S$의 폐포의 소멸 부분공간과 같다.
   - (iii) $S \subseteq \operatorname{Ann}_X(\operatorname{Ann}_{X'}(S))$이고 $N \subseteq \operatorname{Ann}_{X'}(\operatorname{Ann}_X(N))$이다.
   - (iv) $\operatorname{Ann}_{X'}(\{0_X\}) = X'$이고 $\operatorname{Ann}_{X'}(X) = \{o\}$이며 $\operatorname{Ann}_X(\{o\}) = X$이다.
2. (몫의 쌍대공간) $M$이 닫힌집합이면, $g$를 $g \circ \pi_M$으로 보내는 사상은 $(X/M)'$에서 $\operatorname{Ann}_{X'}(M)$으로의 노름을 보존하는 전단사 선형사상이다. 정렬 가분을 가정하지 않는다.
3. (부분공간의 쌍대공간) $X$가 정렬 가분이면 다음이 성립한다. $M$은 닫힌집합이 아니어도 된다.
   - (i) $\varphi + \operatorname{Ann}_{X'}(M)$을 제한 $\varphi|_M$으로 보내는 사상은 $X'/\operatorname{Ann}_{X'}(M)$에서 $M'$으로의 노름을 보존하는 전단사 선형사상이다.
   - (ii) $\operatorname{Ann}_X(\operatorname{Ann}_{X'}(M)) = \overline{M}$이다.
4. (거리) $X$가 정렬 가분이고 $\varphi \in X'$, $x \in X$라 하자.
   - (i) $\operatorname{dist}(\varphi, \operatorname{Ann}_{X'}(M)) = \lVert \varphi|_M \rVert_{\mathrm{op}}$이고, 이 거리를 이루는 $\operatorname{Ann}_{X'}(M)$의 원소가 있다.
   - (ii) 다음 등식이 성립하고 오른쪽의 최댓값이 있다.
     $$
     \begin{aligned}
     &\operatorname{dist}(x, M) \\
     &\quad = \max\{|\varphi(x)| : \\
     &\qquad \varphi \in \operatorname{Ann}_{X'}(M), \\
     &\qquad \lVert \varphi \rVert_{\mathrm{op}} \le 1\}
     \end{aligned}
     $$
5. (힐베르트 공간) $H$가 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이고 $S \subseteq H$이며 $u \in H$마다 $f_u(x) = \langle x, u \rangle$라 하자. 그러면 $\operatorname{Ann}_{H'}(S) = \{f_u : u \in S^\perp\}$이다. 정렬 가분을 가정하지 않는다.
6. (가분인 경우) $X$가 가분이면 (3)과 (4)가 아무 가정 없이 성립한다.
:::

:::english
$\mathbb{K}$, normed spaces, the dual space $X'$, well-orderable separability, the quotient norm and the quotient map $\pi_M$, the distance $\operatorname{dist}$ and the span $\operatorname{span}_{\mathbb{K}} S$ are as in their entries. $X$ is a normed space over $\mathbb{K}$.

**Annihilators.** For $S \subseteq X$ and $N \subseteq X'$ put
$$
\begin{aligned}
&\operatorname{Ann}_{X'}(S) = \{\varphi \in X' : \\
&\qquad \varphi(x) = 0 \text{ for all } x \in S\}, \\
&\operatorname{Ann}_{X}(N) = \{x \in X : \\
&\qquad \varphi(x) = 0 \text{ for all } \varphi \in N\}.
\end{aligned}
$$
The first is called the **annihilator** of $S$ in $X'$, the second the annihilator of $N$ in $X$.

The following hold. $M$ is a subspace of $X$.

1. (Basic properties)
   - (i) $\operatorname{Ann}_{X'}(S)$ is a closed subspace of $X'$ and $\operatorname{Ann}_X(N)$ is a closed subspace of $X$. If $S_1 \subseteq S_2$, then $\operatorname{Ann}_{X'}(S_2) \subseteq \operatorname{Ann}_{X'}(S_1)$; if $N_1 \subseteq N_2$, then $\operatorname{Ann}_X(N_2) \subseteq \operatorname{Ann}_X(N_1)$.
   - (ii) $\operatorname{Ann}_{X'}(S)$ equals the annihilator of the closure of $\operatorname{span}_{\mathbb{K}} S$.
   - (iii) $S \subseteq \operatorname{Ann}_X(\operatorname{Ann}_{X'}(S))$ and $N \subseteq \operatorname{Ann}_{X'}(\operatorname{Ann}_X(N))$.
   - (iv) $\operatorname{Ann}_{X'}(\{0_X\}) = X'$, $\operatorname{Ann}_{X'}(X) = \{o\}$ and $\operatorname{Ann}_X(\{o\}) = X$.
2. (The dual of a quotient) If $M$ is closed, then the map taking $g$ to $g \circ \pi_M$ is a norm-preserving linear bijection from $(X/M)'$ onto $\operatorname{Ann}_{X'}(M)$. Well-orderable separability is not assumed.
3. (The dual of a subspace) If $X$ is well-orderably separable, the following hold. $M$ need not be closed.
   - (i) The map taking $\varphi + \operatorname{Ann}_{X'}(M)$ to the restriction $\varphi|_M$ is a norm-preserving linear bijection from $X'/\operatorname{Ann}_{X'}(M)$ onto $M'$.
   - (ii) $\operatorname{Ann}_X(\operatorname{Ann}_{X'}(M)) = \overline{M}$.
4. (Distances) Let $X$ be well-orderably separable, $\varphi \in X'$ and $x \in X$.
   - (i) $\operatorname{dist}(\varphi, \operatorname{Ann}_{X'}(M)) = \lVert \varphi|_M \rVert_{\mathrm{op}}$, and some element of $\operatorname{Ann}_{X'}(M)$ attains this distance.
   - (ii) The following equality holds, and the maximum on the right exists.
     $$
     \begin{aligned}
     &\operatorname{dist}(x, M) \\
     &\quad = \max\{|\varphi(x)| : \\
     &\qquad \varphi \in \operatorname{Ann}_{X'}(M), \\
     &\qquad \lVert \varphi \rVert_{\mathrm{op}} \le 1\}
     \end{aligned}
     $$
5. (Hilbert spaces) Let $H$ be a Hilbert space over $\mathbb{K}$, $S \subseteq H$, and $f_u(x) = \langle x, u \rangle$ for $u \in H$. Then $\operatorname{Ann}_{H'}(S) = \{f_u : u \in S^\perp\}$. Well-orderable separability is not assumed.
6. (The separable case) If $X$ is separable, then (3) and (4) hold without any further assumption.
:::

## 직관

내적이 있는 공간에서는 부분공간 $M$을 그것에 수직인 벡터들로 나타낼 수 있었습니다. 내적이 없으면 "수직인 벡터"라는 말이 없습니다. 대신 $M$에서 값이 $0$인 범함수를 씁니다. 평면의 방정식 $ax + by + cz = 0$에서 왼쪽 식이 그런 범함수입니다. 소멸 부분공간은 $M$이 만족하는 일차방정식 전체입니다. (5)는 힐베르트 공간에서 두 말이 같은 것임을 확인합니다.

방정식을 모두 모으면 $M$을 되찾을 수 있을까요? (3)의 (ii)는 $M$의 폐포까지 되찾는다고 답합니다. 범함수가 연속이므로 폐포보다 작은 것은 구별하지 못합니다.

(2)와 (3)은 부분공간을 취하는 일과 몫을 취하는 일이 쌍대공간에서 서로 바뀐다는 말입니다. 몫 위의 범함수는 $M$에서 $0$인 범함수와 같은 것이므로 (2)에는 연장이 필요 없습니다. 부분공간 위의 범함수를 전체의 범함수로 보려면 연장해야 하므로 (3)에는 한–바나흐 정리가 쓰입니다.

(4)에서는 하한으로 정한 거리가 반대편 공간에서는 최댓값으로 나옵니다. 거리의 위쪽 어림은 부분공간의 점 하나로, 아래쪽 어림은 범함수 하나로 확인할 수 있습니다.

## 증명

:::idea
(2)는 몫으로 지나가는 범함수, (3)과 (4)는 노름을 지키는 연장을 옮겨 적은 것이다.
:::

:::hint
$\varphi|_M$을 노름을 지키며 연장한 $F$와 $\varphi$의 차이는 어디에 드는가?
:::

:::proof
**(1).** (i) $\operatorname{Ann}_X(N)$은 $\varphi \in N$의 핵들의 교집합이다($N = \emptyset$이면 $X$이다). 유계 범함수의 핵은 닫힌 부분공간이므로 이것도 그렇다. $x \in X$마다 $\varphi$를 $\varphi(x)$로 보내는 사상 $X' \to \mathbb{K}$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 (3)에 의해 유계 작용소이므로 $\operatorname{Ann}_{X'}(S)$도 같은 까닭으로 닫힌 부분공간이다. 포함 관계는 정의에서 나온다.

(ii) $\varphi$가 $S$에서 $0$이면 $\operatorname{Ker} \varphi$는 $S$를 포함하는 닫힌 부분공간이므로 $\operatorname{span}_{\mathbb{K}} S$의 폐포를 포함한다. 거꾸로는 (i)이다. (iii)과 (iv)는 정의에서 나온다.

**(2).** 노름공간의 몫의 (2)에서 $Y = \mathbb{K}$로 둔 것이다.

**(3).** (i) $N = \operatorname{Ann}_{X'}(M)$으로 쓴다. $\varphi$를 $\varphi|_M$으로 보내는 사상 $R : X' \to M'$은 선형이고 $\lVert R \rVert_{\mathrm{op}} \le 1$이며 핵이 $N$이다. 노름공간의 몫의 (2)에 의해 $R$는 $\lVert \widetilde{R} \rVert_{\mathrm{op}} \le 1$인 단사 $\widetilde{R} : X'/N \to M'$으로 지나간다. $f \in M'$이면 노름을 지키는 연장과 쌍대공간의 (2)에 의해 $F|_M = f$이고 $\lVert F \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$인 $F \in X'$이 있다. 그러면 $\widetilde{R}(F + N) = f$이고
$$
\begin{aligned}
\lVert F + N \rVert_{X'/N} &\le \lVert F \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}} \\
&\le \lVert F + N \rVert_{X'/N}
\end{aligned}
$$
이다. 따라서 $\widetilde{R}$는 전사이고 노름을 보존한다.

(ii) 노름을 지키는 연장과 쌍대공간의 (4)의 (ii)를 이 항목의 기호로 적은 것이다.

**(4).** (i) $\operatorname{dist}(\varphi, N) = \lVert \varphi + N \rVert_{X'/N}$이고 (3)의 (i)에 의해 이 수는 $\lVert \varphi|_M \rVert_{\mathrm{op}}$이다. $f = \varphi|_M$의 위와 같은 연장 $F$를 잡으면 $\psi = \varphi - F$는 $M$에서 $0$이므로 $N$에 들고 $\lVert \varphi - \psi \rVert_{\mathrm{op}} = \lVert F \rVert_{\mathrm{op}} = \lVert \varphi|_M \rVert_{\mathrm{op}}$이다.

(ii) $\varphi \in N$이고 $\lVert \varphi \rVert_{\mathrm{op}} \le 1$이면 모든 $m \in M$에서 $|\varphi(x)| = |\varphi(x - m)| \le \lVert x - m \rVert_X$이므로 $|\varphi(x)| \le \operatorname{dist}(x, M)$이다. $\operatorname{dist}(x, M) = 0$이면 영사상에서 등호가 성립하고, $\operatorname{dist}(x, M) > 0$이면 노름을 지키는 연장과 쌍대공간의 (4)의 (i)의 범함수에서 등호가 성립한다.

**(5).** [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)에 의해 $H'$의 원소는 모두 $f_u$의 꼴이다. $f_u$가 $S$에서 $0$인 것은 모든 $x \in S$에서 $\langle x, u \rangle = 0$일 때, 곧 $u \in S^\perp$일 때이다. 여기서 $S^\perp$는 $\mathbb{K} = \mathbb{R}$이면 [[orthogonal-complement|직교 여공간]], $\mathbb{K} = \mathbb{C}$이면 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]이다.

**(6).** 가분이면 정렬 가분 공간의 (1)의 (i)에 의해 정렬 가분이다.
:::

## 예시와 반례

:::example[세 좌표가 같은 벡터]
$\mathbb{R}^3$에 표준내적의 노름을 주고 $M = \{x : x_1 = x_2 = x_3\}$이라 합시다. $\varphi(x) = a_1 x_1 + a_2 x_2 + a_3 x_3$이 $M$에서 $0$인 것은 정확히 $a_1 + a_2 + a_3 = 0$일 때입니다. 소멸 부분공간은 2차원이고, 이 범함수들이 모두 $0$인 벡터를 모으면 다시 $M$입니다. $x = (1, 0, 0)$에서 $M$까지의 거리는 $\sqrt{2/3}$입니다. (4)의 (ii)의 최댓값은 $a = (2, -1, -1)/\sqrt{6}$에서 $2/\sqrt{6} = \sqrt{2/3}$으로 이루어집니다.
:::

:::example[$0$으로 가는 수열과 유한 개의 좌표]
$X = \mathrm{c}_0(\mathbb{N})$이고 $M = \{x \in X : x(1) = 0\}$이라 합시다. [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (4)로 $X'$을 $\ell^1(\mathbb{N})$으로 보면 $\operatorname{Ann}_{X'}(M)$은 첫 좌표 말고는 모두 $0$인 $y$ 전체입니다. $y \in \ell^1(\mathbb{N})$에서 이 부분공간까지의 거리는 $\sum_{s \ge 2} |y(s)|$이고, 이것은 $y$가 주는 범함수를 $M$으로 제한한 것의 노름입니다.
:::

:::counterexample[범함수 쪽에서는 폐포를 되찾지 못할 수 있다]
$X = \mathrm{c}_0(\mathbb{N})$이고 $X'$을 $\ell^1(\mathbb{N})$으로 봅시다. $N = \{y \in \ell^1(\mathbb{N}) : \sum_s y(s) = 0\}$은 유계 범함수의 핵이므로 $X'$의 닫힌 부분공간입니다. $s \ne t$이면 $e_s - e_t \in N$이므로 $x \in \operatorname{Ann}_X(N)$은 모든 좌표가 같고, $0$으로 가야 하므로 $x = 0$입니다. 따라서 $\operatorname{Ann}_{X'}(\operatorname{Ann}_X(N)) = X'$이고 이것은 $N$과 다릅니다. (1)의 (iii)의 둘째 포함 관계에는 (3)의 (ii) 같은 등식이 따라오지 않습니다.
:::

## 확인 질문

:::check[$X$가 정렬 가분이고 $M$이 닫힌 부분공간이며 $M \ne X$이면 $\operatorname{Ann}_{X'}(M) \ne \{o\}$인가?]
그렇습니다. $\operatorname{Ann}_{X'}(M) = \{o\}$이면 (3)의 (ii)에 의해 $M = \operatorname{Ann}_X(\{o\}) = X$입니다.
:::

:::check[$X/M$이 유한차원이면 $\operatorname{Ann}_{X'}(M)$의 차원은 얼마인가?]
$X/M$의 차원과 같습니다. (2)에 의해 $\operatorname{Ann}_{X'}(M)$은 $(X/M)'$과 동형이고, 유한차원 공간에서는 모든 선형범함수가 유계이므로 $(X/M)'$의 차원은 $X/M$의 차원입니다.
:::
