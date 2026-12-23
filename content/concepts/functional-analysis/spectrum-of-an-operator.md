---
title: 작용소의 스펙트럼
title_en: Spectrum of a Bounded Operator
aliases: [스펙트럼, 유계 작용소의 스펙트럼, spectrum of an operator, resolvent set]
kind: definition
field: functional-analysis
msc: ["47A10", "47A05"]
level: undergrad
summary: 유계 작용소 T에 대하여 λ배에서 T를 뺀 것이 가역이 아닌 스칼라 λ 전체를 T의 스펙트럼이라 한다. 유한차원에서는 고윳값 전체와 같다. 바나흐 공간에서 스펙트럼이 유계인 닫힌집합임을 보이고, 스칼라배와 역, 곱의 순서, 거듭제곱, 수반작용소를 취할 때 어떻게 바뀌는지 증명한다.
requires: [normed-space, banach-space, bounded-linear-operator, space-of-bounded-operators, invertible-operators-and-neumann-series, operators-bounded-below, eigenvalue-over-a-field, matrices-and-linear-maps-over-a-field, linear-maps-over-a-field, open-set-in-metric-space, hilbert-space, hilbert-space-adjoint, dense-subset, operators-on-sequence-spaces, finitely-supported-and-null-functions]
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.9.2 Spectrum and adjoint 의 스펙트럼을 나누는 정의와 Proposition 3.10 (p.87), Lemma 3.2 (p.86); 6.1.2 Invertibility, resolvent, and spectrum, 식 (6.1.4)와 Theorem 6.3, Corollary 6.1 (p.138); 6.1.5 The spectral radius, Theorem 6.7 (p.143); 6.2.2 Holomorphic calculus, Theorem 6.9 (p.148)"
    checked: original
    note: "스펙트럼의 정의는 식 (6.1.4)이고 바나흐 대수의 원소에 대한 것이다. (3)이 Theorem 6.3 의 (1)이고, (ii)의 어림은 Corollary 6.1 과 같은 말이다. Theorem 6.9 의 (iii)은 정칙함수에 대한 스펙트럼 사상 정리이고 (6)은 거듭제곱에서의 한쪽 포함이다. Theorem 6.7 은 거듭제곱의 노름의 k제곱근의 극한이 스펙트럼 반지름이라는 것이다. Lemma 3.2 가 (7)의 첫 문장이다. Proposition 3.10 은 수반작용소의 점 스펙트럼과 잉여 스펙트럼의 관계이고 (7)의 둘째 문장이 그 바탕이 되는 사실이다. Lemma 3.2 뒤의 문단은 ℓ²(ℕ) 의 밀기 작용소에 고윳값이 없다고 적는데, 스펙트럼에는 들지만 고윳값은 아닌 수가 있다는 예이다. 이 항목은 스펙트럼을 점, 연속, 잉여의 세 부분으로 나누지 않는다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/Normed/Algebra/Spectrum.lean, spectrum.isClosed :315, spectrum.norm_le_norm_of_mem :325, spectrum.isCompact :351"
    checked: original
    note: "셋이 (3)에 해당한다. 파일은 완비인 노름 대수의 원소에 대하여 적는다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 4, §1. Main definitions, 1.1소절 Eigenvalues, eigenvectors, spectrum. (p.100), 1.4소절 Complex vs real spaces. (p.102)"
    checked: original
    note: "출처는 유한차원 공간의 작용소만 다루고 고윳값 전체의 집합을 스펙트럼이라 한다. (1)의 둘째 문장에 의하면 유한차원에서 이 항목의 스펙트럼과 같다. 1.4소절은 실벡터공간 ℝ² 의 회전에 실고윳값이 없어 스펙트럼이 공집합이라고 적고, 예시 '같은 행렬, 다른 스칼라'와 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]]의 것이다. $\mathscr{L}(X, Y)$와 $\mathscr{L}(X)$, 거듭제곱 $T^k$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 가역은 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 아래에서 어림된다는 것은 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 것이다. $X$는 $\mathbb{K}$ 위의 노름공간이고 $T \in \mathscr{L}(X)$이다.

**스펙트럼.** 집합
$$
\begin{aligned}
&\operatorname{Sp}(T) \\
&\quad = \{\lambda \in \mathbb{K} : \\
&\qquad \lambda i_X - T \text{는 가역이 아니다}\}
\end{aligned}
$$
를 $T$의 **스펙트럼**(spectrum)이라 한다. 스칼라는 $\mathbb{K}$에서만 고른다. $\mathbb{K} = \mathbb{R}$이면 스펙트럼은 실수의 집합이다.

다음이 성립한다.

1. (고윳값과의 관계) $T$의 고윳값은 모두 $\operatorname{Sp}(T)$에 든다. $X$가 유한차원이면 $\operatorname{Sp}(T)$는 $T$의 고윳값 전체의 집합이다. $X = \{0_X\}$이면 $\operatorname{Sp}(T) = \emptyset$이다.
2. (판정) $X$가 바나흐 공간이면, $\lambda \notin \operatorname{Sp}(T)$인 것은 정확히 $\lambda i_X - T$가 아래에서 어림되고 그 상이 $X$에서 [[dense-subset|조밀]]할 때이다.
3. (유계이고 닫혀 있다) $X$가 바나흐 공간이라 하자.
   - (i) $\lambda \in \operatorname{Sp}(T)$이면 $|\lambda| \le \lVert T \rVert_{\mathrm{op}}$이다.
   - (ii) $\lambda \notin \operatorname{Sp}(T)$이고 $\mu \in \mathbb{K}$가 $|\mu - \lambda|\, \lVert (\lambda i_X - T)^{-1} \rVert_{\mathrm{op}} < 1$을 만족하면 $\mu \notin \operatorname{Sp}(T)$이다. 따라서 $\operatorname{Sp}(T)$는 $\mathbb{K}$의 [[open-set-in-metric-space|닫힌집합]]이다.
4. (간단한 변환)
   - (i) $\alpha, \beta \in \mathbb{K}$이고 $\alpha \ne 0$이면 $\operatorname{Sp}(\alpha T + \beta i_X) = \{\alpha\lambda + \beta : \lambda \in \operatorname{Sp}(T)\}$이다.
   - (ii) $T$가 가역이면 $0 \notin \operatorname{Sp}(T)$이고 $\operatorname{Sp}(T^{-1}) = \{\lambda^{-1} : \lambda \in \operatorname{Sp}(T)\}$이다.
   - (iii) $Y$가 $\mathbb{K}$ 위의 노름공간이고 $S \in \mathscr{L}(X, Y)$가 전단사이며 $S^{-1} \in \mathscr{L}(Y, X)$이면 $\operatorname{Sp}(STS^{-1}) = \operatorname{Sp}(T)$이다.
5. (곱의 순서) $Y$가 $\mathbb{K}$ 위의 노름공간이고 $A \in \mathscr{L}(X, Y)$, $B \in \mathscr{L}(Y, X)$이면 $\operatorname{Sp}(AB) \cup \{0\} = \operatorname{Sp}(BA) \cup \{0\}$이다.
6. (거듭제곱) $k$가 자연수이고 $\lambda \in \operatorname{Sp}(T)$이면 $\lambda^k \in \operatorname{Sp}(T^k)$이다. 따라서 $X$가 바나흐 공간이면 $|\lambda|^k \le \lVert T^k \rVert_{\mathrm{op}}$이다.
7. (수반작용소) $H$가 [[hilbert-space|힐베르트 공간]]이고 $T \in \mathscr{L}(H)$이며 $T^*$가 [[hilbert-space-adjoint|수반작용소]]이면 $\operatorname{Sp}(T^*) = \{\overline{\lambda} : \lambda \in \operatorname{Sp}(T)\}$이다. 또 $\lambda \in \mathbb{K}$에 대하여, $\lambda i_H - T$의 상이 $H$에서 조밀한 것은 정확히 $\overline{\lambda}$가 $T^*$의 고윳값이 아닐 때이다.
:::

:::english
$\mathbb{K}$ and normed spaces are as in the entry on normed spaces, and Banach spaces are as in the entry on Banach spaces. $\mathscr{L}(X, Y)$ and $\mathscr{L}(X)$ and the powers $T^k$ are as in the entry on the space of bounded operators, $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm, the identity function $i_X$ is as in the entry on matrices and linear maps over a field, invertibility is as in the entry on invertible operators and the Neumann series, eigenvalues are as in the entry on eigenvalues over a field, and being bounded below is as in the entry on operators bounded below. $X$ is a normed space over $\mathbb{K}$ and $T \in \mathscr{L}(X)$.

**Spectrum.** The set
$$
\begin{aligned}
&\operatorname{Sp}(T) \\
&\quad = \{\lambda \in \mathbb{K} : \\
&\qquad \lambda i_X - T \text{ is not invertible}\}
\end{aligned}
$$
is called the **spectrum** of $T$. Scalars are taken only from $\mathbb{K}$. If $\mathbb{K} = \mathbb{R}$, the spectrum is a set of real numbers.

The following hold.

1. (Relation to eigenvalues) All eigenvalues of $T$ belong to $\operatorname{Sp}(T)$. If $X$ is finite-dimensional, $\operatorname{Sp}(T)$ is the set of all eigenvalues of $T$. If $X = \{0_X\}$, then $\operatorname{Sp}(T) = \emptyset$.
2. (Criterion) If $X$ is a Banach space, then $\lambda \notin \operatorname{Sp}(T)$ exactly when $\lambda i_X - T$ is bounded below and its range is dense in $X$.
3. (Bounded and closed) Let $X$ be a Banach space.
   - (i) If $\lambda \in \operatorname{Sp}(T)$, then $|\lambda| \le \lVert T \rVert_{\mathrm{op}}$.
   - (ii) If $\lambda \notin \operatorname{Sp}(T)$ and $\mu \in \mathbb{K}$ satisfies $|\mu - \lambda|\, \lVert (\lambda i_X - T)^{-1} \rVert_{\mathrm{op}} < 1$, then $\mu \notin \operatorname{Sp}(T)$. Hence $\operatorname{Sp}(T)$ is a closed set of $\mathbb{K}$.
4. (Simple transformations)
   - (i) If $\alpha, \beta \in \mathbb{K}$ and $\alpha \ne 0$, then $\operatorname{Sp}(\alpha T + \beta i_X) = \{\alpha\lambda + \beta : \lambda \in \operatorname{Sp}(T)\}$.
   - (ii) If $T$ is invertible, then $0 \notin \operatorname{Sp}(T)$ and $\operatorname{Sp}(T^{-1}) = \{\lambda^{-1} : \lambda \in \operatorname{Sp}(T)\}$.
   - (iii) If $Y$ is a normed space over $\mathbb{K}$, $S \in \mathscr{L}(X, Y)$ is a bijection and $S^{-1} \in \mathscr{L}(Y, X)$, then $\operatorname{Sp}(STS^{-1}) = \operatorname{Sp}(T)$.
5. (Order of a product) If $Y$ is a normed space over $\mathbb{K}$, $A \in \mathscr{L}(X, Y)$ and $B \in \mathscr{L}(Y, X)$, then $\operatorname{Sp}(AB) \cup \{0\} = \operatorname{Sp}(BA) \cup \{0\}$.
6. (Powers) If $k$ is a natural number and $\lambda \in \operatorname{Sp}(T)$, then $\lambda^k \in \operatorname{Sp}(T^k)$. Hence, if $X$ is a Banach space, $|\lambda|^k \le \lVert T^k \rVert_{\mathrm{op}}$.
7. (Adjoint) If $H$ is a Hilbert space, $T \in \mathscr{L}(H)$ and $T^*$ is its adjoint, then $\operatorname{Sp}(T^*) = \{\overline{\lambda} : \lambda \in \operatorname{Sp}(T)\}$. Moreover, for $\lambda \in \mathbb{K}$, the range of $\lambda i_H - T$ is dense in $H$ exactly when $\overline{\lambda}$ is not an eigenvalue of $T^*$.
:::

## 직관

행렬 $A$의 고윳값은 방정식 $\lambda x - Ax = y$가 말썽을 일으키는 $\lambda$입니다. 유한차원에서는 말썽이 한 가지뿐입니다. $0$이 아닌 $x$가 $0$으로 가면 전사도 깨지고, 전사가 깨지면 $0$으로 가는 $x$도 있습니다. 그래서 고윳값만 세면 됩니다.

무한차원에서는 말썽이 따로따로 일어납니다. 단사인데 전사가 아닐 수 있고, 단사이고 상이 조밀한데 전사가 아닐 수 있습니다. 그래서 "해가 늘 하나 있고 $y$에 연속으로 따라 변한다"가 깨지는 $\lambda$를 모두 모읍니다. 그것이 스펙트럼입니다. 고윳값이 하나도 없는 작용소에도 스펙트럼은 넓게 있을 수 있습니다.

(3)은 스펙트럼을 찾을 곳을 줄여 줍니다. 바나흐 공간에서 스펙트럼은 반지름이 $\lVert T \rVert_{\mathrm{op}}$인 원판 안에 있고, 닫혀 있습니다. 그래서 점을 많이 찾으면 그 점들의 폐포까지 한꺼번에 스펙트럼에 듭니다.

## 증명

:::idea
모든 것이 가역에 관한 사실을 $\lambda i_X - T$에 옮긴 것이다. 유계와 닫힘은 노이만 급수에서, 거듭제곱은 $\lambda^k i_X - T^k$가 $\lambda i_X - T$를 인수로 갖는다는 데서 나온다. 곱의 순서는 역의 식을 직접 써서 확인한다.
:::

:::hint
(5)에서 $\lambda \ne 0$이고 $W = (\lambda i_Y - AB)^{-1}$이 있으면 $\lambda i_X - BA$의 역은 $\lambda^{-1}(i_X + BWA)$이다. $|\lambda|$가 클 때 두 역을 급수로 펼쳐 비교하면 이 식을 짐작할 수 있다.
:::

:::hint
(6)에서는 $\lambda^k i_X - T^k$를 $\lambda i_X - T$와 그것과 교환하는 작용소의 곱으로 쓰라.
:::

:::proof
**(1).** $\lambda$가 고윳값이면 체 위의 고윳값과 대각화의 (1)에 의해 $\lambda i_X - T$는 단사가 아니므로 가역이 아니다. $X$가 유한차원이면 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (1)의 (iii)에 의해 가역인 것과 단사인 것이 같다. $X = \{0_X\}$이면 모든 $\lambda$에서 $\lambda i_X - T = i_X$는 가역이다.

**(2).** 가역인 작용소와 노이만 급수의 (1)의 (ii)이다.

**(3).** (i) $|\lambda| > \lVert T \rVert_{\mathrm{op}}$이면 $\lambda \ne 0$이고, 가역인 작용소와 노이만 급수의 (4)에 의해 $\lambda i_X - T$는 가역이다. (ii) $\mu i_X - T$와 $\lambda i_X - T$의 차는 $(\mu - \lambda)i_X$이고 그 노름은 $|\mu - \lambda|$ 이하이다. 같은 항목의 (5)에 의해 $\mu i_X - T$는 가역이다. 따라서 $\operatorname{Sp}(T)$의 여집합의 점마다 그 점을 중심으로 하는 열린 공이 여집합 안에 있다.

**(4).** (i) $\mu = \alpha\lambda + \beta$이면 $\mu i_X - (\alpha T + \beta i_X) = \alpha(\lambda i_X - T)$이고 $\alpha \ne 0$이므로 한쪽이 가역이면 다른 쪽도 가역이다. 모든 $\mu$는 이 꼴로 한 가지로 쓰인다. (ii) $T$가 가역이면 $0 \cdot i_X - T = -T$는 가역이고, 마찬가지로 $0 \notin \operatorname{Sp}(T^{-1})$이다. $\lambda \ne 0$이면
$$
\begin{aligned}
\lambda^{-1} i_X - T^{-1} &= -\lambda^{-1}T^{-1}(\lambda i_X - T)
\end{aligned}
$$
이다. $-\lambda^{-1}T^{-1}$이 가역이므로 $\lambda^{-1} \in \operatorname{Sp}(T^{-1})$인 것은 정확히 $\lambda \in \operatorname{Sp}(T)$일 때이다. (iii) $\lambda i_Y - STS^{-1} = S(\lambda i_X - T)S^{-1}$이다. $\lambda i_X - T$의 역이 $W$이면 $SWS^{-1}$이 왼쪽의 역이고, 거꾸로도 $S^{-1}$을 써서 같다.

**(5).** $\lambda \ne 0$이고 $\lambda \notin \operatorname{Sp}(AB)$라 하자. $W = (\lambda i_Y - AB)^{-1} \in \mathscr{L}(Y)$이다. $ABW = WAB = \lambda W - i_Y$이므로
$$
\begin{aligned}
&(\lambda i_X - BA)(i_X + BWA) \\
&\quad = \lambda i_X - BA \\
&\qquad + \lambda BWA - B(ABW)A \\
&\quad = \lambda i_X
\end{aligned}
$$
이고, $(i_X + BWA)(\lambda i_X - BA) = \lambda i_X - BA + \lambda BWA - B(WAB)A = \lambda i_X$이다. 따라서 $\lambda \notin \operatorname{Sp}(BA)$이다. $A$와 $B$의 자리를 바꾸면 거꾸로도 된다.

**(6).** $Q = \sum_{j=0}^{k-1} \lambda^{k-1-j}\, T^j$로 두면
$$
\begin{aligned}
\lambda^k i_X - T^k &= (\lambda i_X - T)Q \\
&= Q(\lambda i_X - T)
\end{aligned}
$$
이다. 왼쪽이 가역이면 가역인 작용소와 노이만 급수의 (2)의 (ii)에 의해 $\lambda i_X - T$도 가역이다. 따라서 $\lambda \in \operatorname{Sp}(T)$이면 $\lambda^k \in \operatorname{Sp}(T^k)$이다. 어림은 (3)을 $T^k$에 쓴 것이다.

**(7).** 수반작용소의 (2)에 의해 $(\lambda i_H - T)^* = \overline{\lambda}\, i_H - T^*$이고, 가역인 작용소와 노이만 급수의 (2)의 (iii)에 의해 한쪽이 가역이면 다른 쪽도 가역이다. 수반작용소의 (4)에 의해 $\lambda i_H - T$의 상이 조밀한 것은 정확히 $\overline{\lambda}\, i_H - T^*$의 핵이 $\{0_H\}$일 때이다.
:::

## 예시와 반례

:::example[같은 행렬, 다른 스칼라]
행렬 $\begin{pmatrix} 0 & -2 \\ 1 & 0 \end{pmatrix}$가 정하는 사상 $T(x_1, x_2) = (-2x_2,\ x_1)$을 봅시다. $Tx = \lambda x$이면 $x_1 = \lambda x_2$이고 $-2x_2 = \lambda x_1 = \lambda^2 x_2$입니다. $x \ne 0$이면 $x_2 \ne 0$이므로 $\lambda^2 = -2$입니다. $\mathbb{R}^2$에서는 스펙트럼이 공집합이고, $\mathbb{C}^2$에서는 $\{\sqrt{2}\,i,\ -\sqrt{2}\,i\}$입니다. 스펙트럼은 작용소만이 아니라 스칼라에도 달려 있습니다.
:::

:::example[스펙트럼이지만 고윳값이 아닌 수]
$\ell^2(\mathbb{N})$의 [[operators-on-sequence-spaces|곱셈 작용소와 밀기 작용소]]를 봅시다. 오른쪽 밀기 $\mathsf{S}_{+}$에는 고윳값이 없지만 전사가 아니므로 $0 \in \operatorname{Sp}(\mathsf{S}_{+})$입니다. $a(n) = \frac{1}{n}$이면 $\mathsf{M}_a$는 단사이고 상이 조밀하지만, $\lVert \mathsf{M}_a e_n \rVert = \frac{1}{n}$이어서 아래에서 어림되지 않습니다. 그래서 (2)에 의해 $0 \in \operatorname{Sp}(\mathsf{M}_a)$입니다.
:::

:::counterexample[곱의 순서와 0]
$\ell^2(\mathbb{N})$에서 $\mathsf{S}_{-}\mathsf{S}_{+} = i$이므로 $\operatorname{Sp}(\mathsf{S}_{-}\mathsf{S}_{+}) = \{1\}$입니다. $\mathsf{S}_{+}\mathsf{S}_{-}$는 $e_1$을 $0$으로 보내므로 $0 \in \operatorname{Sp}(\mathsf{S}_{+}\mathsf{S}_{-})$입니다. (5)에서 두 스펙트럼에 $0$을 더한 까닭입니다. (5)에 의해 $\operatorname{Sp}(\mathsf{S}_{+}\mathsf{S}_{-}) = \{0, 1\}$입니다.
:::

:::counterexample[완비가 아닌 공간의 스펙트럼]
$X = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2$의 노름을 주고 $\mathsf{S}_{+}$를 $X$로 제한합시다. $\lambda \ne 0$이고 $\lambda x - \mathsf{S}_{+}x = e_1$이면 $x(n) = \lambda^{-n}$인데, 이 함수는 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수]]가 아닙니다. $\lambda = 0$이면 $-\mathsf{S}_{+}$는 전사가 아닙니다. 따라서 이 작용소의 스펙트럼은 $\mathbb{K}$ 전체입니다. 노름이 $1$인데도 스펙트럼이 유계가 아니므로, (3)에서 바나흐 공간이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$T^k = o$인 자연수 $k$가 있고 $X \ne \{0_X\}$이면 $\operatorname{Sp}(T)$는 무엇인가?]
$\{0\}$입니다. $\lambda \in \operatorname{Sp}(T)$이면 (6)에 의해 $\lambda^k \in \operatorname{Sp}(o) = \{0\}$이므로 $\lambda = 0$입니다. $T$가 가역이면 $T^k = o$도 가역이어야 하는데 $X \ne \{0_X\}$이므로 그렇지 않습니다. 그래서 $0 \in \operatorname{Sp}(T)$입니다.
:::

:::check[$\lambda^k \in \operatorname{Sp}(T^k)$이면 $\lambda \in \operatorname{Sp}(T)$인가?]
아닐 수 있습니다. $X \ne \{0_X\}$이고 $T = i_X$, $k = 2$이면 $\operatorname{Sp}(T^2) = \{1\}$이고 $(-1)^2 = 1$이지만 $-1 \notin \operatorname{Sp}(i_X) = \{1\}$입니다.
:::
