---
title: 자기수반작용소의 스펙트럼
title_en: Spectrum of a Self-Adjoint Operator
aliases: [정규작용소의 근사 고유벡터, 스펙트럼의 끝값, 근사 점 스펙트럼, approximate eigenvector, spectrum of a self-adjoint operator]
kind: theorem
field: functional-analysis
msc: ["47B15", "47A10", "47A12"]
level: undergrad
summary: 정규작용소의 스펙트럼은 거의 고유벡터인 단위벡터가 얼마든지 가까이 있는 수들임을 보인다. 자기수반작용소의 스펙트럼은 단위벡터에서의 이차식의 하한과 상한 사이에 있고 두 끝값을 모두 품으며, 노름이나 그 부호를 바꾼 수가 스펙트럼에 든다는 것을 증명한다.
requires: [normed-space, hilbert-space, bounded-linear-operator, space-of-bounded-operators, operators-bounded-below, invertible-operators-and-neumann-series, spectrum-of-an-operator, self-adjoint-operator, unitary-and-normal-operators, eigenvalue-over-a-field, matrices-and-linear-maps-over-a-field, upper-bound-and-supremum, infimum-exists, rayleigh-quotient, symmetric-matrix-has-eigenvalue, operators-on-sequence-spaces]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.9.3 The spectrum of a bounded, self-adjoint operator, Theorem 3.21 (p.88), Corollary 3.8 (pp.88–89), Corollary 3.9 (p.89), Theorem 3.22 (pp.89–90); 3.9.1 의 Corollary 3.7 (p.86)"
    checked: original
    note: "Theorem 3.21 이 스펙트럼이 실수뿐이라는 말이고 출처는 랙스–밀그램 정리를 쓴다. 이 항목은 아래에서의 어림을 쓴다. Corollary 3.8 이 (1)이다. 출처는 노름이 1 인 벡터의 수열이 있다는 꼴로 적고 증명에 자기수반을 쓰며, 이 항목은 양의 실수마다 벡터가 있다는 꼴로 정규작용소에 대하여 진술한다. Theorem 3.22 가 (2)와 (3)이고, Corollary 3.7 의 (ii)는 스펙트럼 반지름이 노름과 같다는 말로 (4)에 해당한다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/Rayleigh.lean, ContinuousLinearMap.rayleighQuotient_le_of_norm_mem_resolventSet :160, spectralRadius_eq_eNorm :182, IsSelfAdjoint.hasEigenvector_of_isMaxOn :278, hasEigenvector_of_isMinOn :297, LinearMap.IsSymmetric.hasEigenvalue_iSup_of_finiteDimensional :327, hasEigenvalue_iInf_of_finiteDimensional :346"
    checked: original
    note: "첫째는 노름이 스펙트럼에 들지 않으면 레일리 몫이 노름보다 일정한 만큼 작다는 것이고, 둘째는 그것으로 노름과 그 반대 부호의 수 가운데 하나가 스펙트럼에 든다는 것을 얻어 스펙트럼 반지름이 노름과 같음을 보인다. (4)에 해당한다. 다음 둘은 구면에서 이차식이 최대나 최소가 되는 벡터가 고유벡터라는 것으로 (3)의 마지막 문장이고, 출처는 미분으로 증명한다. 마지막 둘은 유한차원에서 상한과 하한이 고윳값이라는 것으로 (6)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, $H$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. $\mathscr{L}(H)$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 스펙트럼 $\operatorname{Sp}(T)$는 [[spectrum-of-an-operator|작용소의 스펙트럼]], 자기수반은 [[self-adjoint-operator|자기수반작용소]], 정규는 [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 항등함수 $i_H$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 상한과 하한은 [[upper-bound-and-supremum|상계와 상한]]의 것이다. 자기수반작용소에서처럼, $\mathbb{K} = \mathbb{C}$일 때 실수인 복소수를 부등식이나 실수의 구간에 관한 말에 쓰면 그 실수를 가리킨다.

1. (거의 고유벡터인 벡터) $T \in \mathscr{L}(H)$이고 $\lambda \in \mathbb{K}$라 하자. 양의 실수 $\varepsilon$마다 $\lVert x \rVert = 1$이고 $\lVert Tx - \lambda x \rVert < \varepsilon$인 $x \in H$가 있으면 $\lambda \in \operatorname{Sp}(T)$이다. $T$가 정규이면 거꾸로도 성립한다.

(2)–(5)에서 $H \ne \{0_H\}$이고 $T \in \mathscr{L}(H)$는 자기수반이며
$$
\begin{aligned}
m &= \inf\{\langle Tx, x \rangle : \lVert x \rVert = 1\}, \\
M &= \sup\{\langle Tx, x \rangle : \lVert x \rVert = 1\}
\end{aligned}
$$
이다. 이 집합은 공집합이 아니고 $-\lVert T \rVert_{\mathrm{op}}$와 $\lVert T \rVert_{\mathrm{op}}$ 사이에 있으므로 하한과 상한이 있다.

2. (스펙트럼이 있는 곳) $\operatorname{Sp}(T)$의 원소는 모두 $m$ 이상 $M$ 이하인 실수이다.
3. (끝값) $m \in \operatorname{Sp}(T)$이고 $M \in \operatorname{Sp}(T)$이다. 특히 $\mathbb{K} = \mathbb{R}$이어도 $\operatorname{Sp}(T) \ne \emptyset$이다. $\lVert x \rVert = 1$이고 $\langle Tx, x \rangle = M$이면 $Tx = Mx$이고, $\lVert x \rVert = 1$이고 $\langle Tx, x \rangle = m$이면 $Tx = mx$이다.
4. (노름) $\lVert T \rVert_{\mathrm{op}}$는 $-m$과 $M$ 가운데 작지 않은 것이다. 따라서 $\lVert T \rVert_{\mathrm{op}}$와 $-\lVert T \rVert_{\mathrm{op}}$ 가운데 적어도 하나는 $\operatorname{Sp}(T)$에 든다. 모든 $\lambda \in \operatorname{Sp}(T)$에서 $|\lambda| \le \lVert T \rVert_{\mathrm{op}}$이다.
5. (스펙트럼과 이차식) $a \le b$인 실수 $a$, $b$에 대하여, $\operatorname{Sp}(T)$의 원소가 모두 $a$ 이상 $b$ 이하인 것은 정확히 모든 $x \in H$에서
   $$
   a\, \lVert x \rVert^2 \le \langle Tx, x \rangle \le b\, \lVert x \rVert^2
   $$
   일 때이다. 특히 $\operatorname{Sp}(T)$가 한 점 $c$로 이루어지면 $T = c\, i_H$이다.
6. (유한차원) $H \ne \{0_H\}$가 유한차원이고 $T$가 자기수반이면, (2)의 $m$과 $M$은 $T$의 가장 작은 고윳값과 가장 큰 고윳값이다. $\mathbb{K} = \mathbb{R}$이고 $n$이 자연수이며 $A$가 $n \times n$ 대칭행렬이면, 표준내적을 준 $\mathbb{R}^n$ 위의 $T_A$에서 $m$과 $M$은 [[rayleigh-quotient|레일리 몫]]의 값의 집합 $\mathcal{R}_A$의 하한과 상한이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces, and $H$ is a Hilbert space over $\mathbb{K}$. $\mathscr{L}(H)$ is as in the entry on the space of bounded operators, $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm, the spectrum $\operatorname{Sp}(T)$ is as in the entry on the spectrum of an operator, self-adjointness is as in the entry on self-adjoint operators, normality is as in the entry on adjoints of unitary maps and normal operators, eigenvalues are as in the entry on eigenvalues over a field, and the identity function $i_H$ is as in the entry on matrices and linear maps over a field. Suprema and infima are as in the entry on upper bounds and suprema. As in the entry on self-adjoint operators, when $\mathbb{K} = \mathbb{C}$ a complex number that is real, used in an inequality or in a phrase about intervals of real numbers, denotes that real number.

1. (Vectors that are almost eigenvectors) Let $T \in \mathscr{L}(H)$ and $\lambda \in \mathbb{K}$. If for every positive real number $\varepsilon$ there is $x \in H$ with $\lVert x \rVert = 1$ and $\lVert Tx - \lambda x \rVert < \varepsilon$, then $\lambda \in \operatorname{Sp}(T)$. If $T$ is normal, the converse also holds.

In (2)–(5), $H \ne \{0_H\}$, $T \in \mathscr{L}(H)$ is self-adjoint, and
$$
\begin{aligned}
m &= \inf\{\langle Tx, x \rangle : \lVert x \rVert = 1\}, \\
M &= \sup\{\langle Tx, x \rangle : \lVert x \rVert = 1\}.
\end{aligned}
$$
This set is not empty and lies between $-\lVert T \rVert_{\mathrm{op}}$ and $\lVert T \rVert_{\mathrm{op}}$, so its infimum and supremum exist.

2. (Where the spectrum lies) All elements of $\operatorname{Sp}(T)$ are real numbers that are at least $m$ and at most $M$.
3. (End values) $m \in \operatorname{Sp}(T)$ and $M \in \operatorname{Sp}(T)$. In particular $\operatorname{Sp}(T) \ne \emptyset$ even if $\mathbb{K} = \mathbb{R}$. If $\lVert x \rVert = 1$ and $\langle Tx, x \rangle = M$, then $Tx = Mx$, and if $\lVert x \rVert = 1$ and $\langle Tx, x \rangle = m$, then $Tx = mx$.
4. (Norm) $\lVert T \rVert_{\mathrm{op}}$ is whichever of $-m$ and $M$ is not smaller than the other. Hence at least one of $\lVert T \rVert_{\mathrm{op}}$ and $-\lVert T \rVert_{\mathrm{op}}$ belongs to $\operatorname{Sp}(T)$. For every $\lambda \in \operatorname{Sp}(T)$, $|\lambda| \le \lVert T \rVert_{\mathrm{op}}$.
5. (Spectrum and quadratic form) For real numbers $a \le b$, all elements of $\operatorname{Sp}(T)$ are at least $a$ and at most $b$ exactly when for every $x \in H$
   $$
   a\, \lVert x \rVert^2 \le \langle Tx, x \rangle \le b\, \lVert x \rVert^2.
   $$
   In particular, if $\operatorname{Sp}(T)$ consists of one point $c$, then $T = c\, i_H$.
6. (Finite dimension) If $H \ne \{0_H\}$ is finite-dimensional and $T$ is self-adjoint, then the $m$ and $M$ of (2) are the smallest and the largest eigenvalue of $T$. If $\mathbb{K} = \mathbb{R}$, $n$ is a natural number and $A$ is an $n \times n$ symmetric matrix, then for $T_A$ on $\mathbb{R}^n$ with its standard inner product, $m$ and $M$ are the infimum and the supremum of the set $\mathcal{R}_A$ of values of the Rayleigh quotient.
:::

## 직관

유한차원의 대칭행렬에서는 단위벡터 위의 이차식 $\langle Tx, x \rangle$가 가장 커지는 방향이 고유벡터이고 그 값이 가장 큰 고윳값입니다. 무한차원에서는 이차식이 가장 커지는 방향이 없을 수 있습니다. 값이 상한에 가까워지기만 하고 닿지 않는 것입니다. 이때 고유벡터는 없지만 거의 고유벡터인 단위벡터는 얼마든지 정확하게 찾을 수 있습니다. 스펙트럼은 이런 수까지 담습니다.

(1)은 이 생각이 정규작용소에서 스펙트럼 전체를 설명한다고 말합니다. 정규작용소는 아래에서 어림되기만 하면 저절로 전단사이므로, 가역이 깨지는 길은 하나뿐입니다. 어떤 단위벡터를 거의 $0$으로 보내는 것입니다. 정규가 아니면 상이 모자라서 가역이 깨질 수도 있습니다.

(3)은 이차식의 두 끝값이 언제나 스펙트럼에 든다는 것입니다. 그래서 자기수반작용소에서는 실수 스칼라에서도 스펙트럼이 비지 않고, 리우빌 정리도 필요 없습니다. 대칭행렬에서 레일리 몫의 상한이 가장 큰 고윳값이라는 것은 선형대수 강의의 [[symmetric-matrix-has-eigenvalue|대칭행렬의 실고윳값]]의 (2)이고, (6)은 같은 사실을 스펙트럼의 말로 다시 얻습니다.

## 증명

:::idea
$\lambda$가 $m$과 $M$ 사이의 실수가 아니면 $\langle (\lambda i_H - T)x, x \rangle$의 절댓값이 $\lVert x \rVert^2$의 양의 배수 이상이라 $\lambda i_H - T$가 아래에서 어림된다. 끝값에서는 $S = M i_H - T$의 이차식이 음이 아니므로 $\lVert Sx \rVert^2 \le \lVert S \rVert_{\mathrm{op}} \langle Sx, x \rangle$이고, 오른쪽을 얼마든지 작게 할 수 있다.
:::

:::hint
(1)의 거꾸로는 "아래에서 어림되지 않는다"를 단위벡터로 풀어 쓴 것이다.
:::

:::hint
(2)에서 $\lambda = \alpha + i\beta$이고 $\beta \ne 0$이면 $\langle (\lambda i_H - T)x, x \rangle$의 허수부만 보라.
:::

:::proof
**(1).** 앞의 조건은 어떤 양의 실수 $c$에서도 "모든 단위벡터 $x$에서 $\lVert (\lambda i_H - T)x \rVert \ge c$"가 성립하지 않는다는 말이고, [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 (2)에 의해 $\lambda i_H - T$가 아래에서 어림되지 않는다는 말과 같다. 작용소의 스펙트럼의 (2)에 의해 이때 $\lambda \in \operatorname{Sp}(T)$이다. $T$가 정규이고 $\lambda i_H - T$가 아래에서 어림된다고 하자. 유니터리 사상의 수반과 정규작용소의 (4)에 의해 $\lambda i_H - T$는 정규이고, 같은 항목의 (8)에 의해 전단사이며 역이 유계이다. 따라서 $\lambda \notin \operatorname{Sp}(T)$이다.

**(2).** $\lambda \in \mathbb{K}$가 $m$ 이상 $M$ 이하인 실수가 아니라 하자. $\lambda i_H - T$가 아래에서 어림됨을 보이면 자기수반작용소는 정규이므로 (1)의 증명에 의해 $\lambda \notin \operatorname{Sp}(T)$이다. $x$가 단위벡터이면 $\lVert (\lambda i_H - T)x \rVert \ge |\langle (\lambda i_H - T)x, x \rangle| = |\lambda - \langle Tx, x \rangle|$이다. $\langle Tx, x \rangle$는 $m$ 이상 $M$ 이하인 실수이다. $\lambda$가 실수이고 $\lambda > M$이면 오른쪽은 $\lambda - M$ 이상이고, $\lambda < m$이면 $m - \lambda$ 이상이다. $\mathbb{K} = \mathbb{C}$이고 $\lambda$의 허수부 $\beta$가 $0$이 아니면 오른쪽은 $|\beta|$ 이상이다. 어느 경우나 단위벡터에 관계없는 양의 실수가 아래에서 누르므로 아래에서 어림되는 작용소와 닫힌 상의 (2)를 쓸 수 있다.

**(3).** $S = M i_H - T$라 하자. $S$는 자기수반이고, 단위벡터 $x$에서 $\langle Sx, x \rangle = M - \langle Tx, x \rangle \ge 0$이므로 모든 $x \in H$에서 $\langle Sx, x \rangle \ge 0$이다. [[self-adjoint-operator|자기수반작용소]]의 (6)에 의해
$$
\lVert Sx \rVert^2 \le \lVert S \rVert_{\mathrm{op}}\, \langle Sx, x \rangle
$$
이다. $\varepsilon > 0$이라 하자. $M$이 상한이므로 $\langle Tx, x \rangle > M - \varepsilon^2(\lVert S \rVert_{\mathrm{op}} + 1)^{-1}$인 단위벡터 $x$가 있고([[upper-bound-and-supremum|상계와 상한]]의 (4)), 이 $x$에서 $\lVert Sx \rVert^2 < \varepsilon^2$이다. (1)에 의해 $M \in \operatorname{Sp}(T)$이다. 단위벡터 $x$에서 $\langle Tx, x \rangle = M$이면 $\langle Sx, x \rangle = 0$이므로 $Sx = 0_H$이다.

$m$에 관한 말은 $-T$에 방금 보인 것을 써서 얻는다. $-T$는 자기수반이고 단위벡터에서의 이차식의 상한은 [[infimum-exists|하한의 존재]]의 (4)에 의해 $-m$이다. 작용소의 스펙트럼의 (4)에 의해 $-m \in \operatorname{Sp}(-T)$인 것은 $m \in \operatorname{Sp}(T)$인 것과 같다.

**(4).** 단위벡터 $x$에서 $m \le \langle Tx, x \rangle \le M$이므로 $|\langle Tx, x \rangle|$는 $-m$과 $M$ 가운데 작지 않은 것 이하이다. 그 수를 $c$라 하면, $-c \le m \le M \le c$에서 $c \ge 0$이고 자기수반작용소의 (4)에 의해 $\lVert T \rVert_{\mathrm{op}} \le c$이다. 거꾸로 $M \le \lVert T \rVert_{\mathrm{op}}$이고 $-m \le \lVert T \rVert_{\mathrm{op}}$이다. 둘째 문장은 (3)에서, 셋째 문장은 작용소의 스펙트럼의 (3)에서 나온다.

**(5).** (2)와 (3)에 의해 $\operatorname{Sp}(T)$의 원소가 모두 $a$ 이상 $b$ 이하인 것은 정확히 $a \le m$이고 $M \le b$일 때이다. 이것은 모든 단위벡터 $x$에서 $a \le \langle Tx, x \rangle \le b$라는 말이고, $x$를 $\lVert x \rVert$로 나누면 모든 $x \ne 0_H$에서의 부등식이 된다. $x = 0_H$이면 양쪽이 $0$이다. $\operatorname{Sp}(T) = \{c\}$이면 (3)에 의해 $c$는 실수이고 $a = b = c$로 두어 모든 $x$에서 $\langle (T - c\, i_H)x, x \rangle = 0$을 얻는다. 자기수반작용소의 (4)에 의해 $T = c\, i_H$이다.

**(6).** 유한차원에서 스펙트럼은 고윳값 전체의 집합이므로(작용소의 스펙트럼의 (1)) 첫 문장은 (2)와 (3)이다. 둘째 문장은 레일리 몫의 (1)이다.
:::

## 예시와 반례

:::example[유한차원에서의 계산]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (2x_1 + x_2,\ x_1 + 2x_2)$라 합시다. $\langle Tx, x \rangle = 2x_1^2 + 2x_1x_2 + 2x_2^2 = x_1^2 + x_2^2 + (x_1 + x_2)^2$입니다. 단위벡터에서 $(x_1 + x_2)^2$은 $0$과 $2$ 사이이므로 $m = 1$, $M = 3$입니다. 두 값은 $\frac{1}{\sqrt{2}}(1, -1)$과 $\frac{1}{\sqrt{2}}(1, 1)$에서 나오고, 이 벡터들이 고윳값 $1$과 $3$의 고유벡터입니다. $\lVert T \rVert_{\mathrm{op}} = 3$입니다.
:::

:::counterexample[상한이 고윳값이 아닌 곱셈 작용소]
$\ell^2(\mathbb{N})$에서 $a(n) = 1 - \frac{1}{n}$인 [[operators-on-sequence-spaces|곱셈 작용소]] $T = \mathsf{M}_a$를 봅시다. $T$는 자기수반이고 $\langle Tx, x \rangle = \sum_{n=1}^{\infty} \bigl(1 - \frac{1}{n}\bigr)|x(n)|^2$입니다. $e_n$을 넣으면 $1 - \frac{1}{n}$이므로 $M = 1$이고, (3)에 의해 $1 \in \operatorname{Sp}(T)$입니다. 그러나 $a(n) = 1$인 $n$이 없으므로 $1$은 고윳값이 아닙니다. 거의 고유벡터인 단위벡터는 $e_n$입니다. $\lVert Te_n - e_n \rVert = \frac{1}{n}$입니다. 반대쪽 끝 $m = 0$은 $a(1) = 0$이므로 고윳값입니다.
:::

:::counterexample[(1)의 거꾸로가 깨지는 오른쪽 밀기]
$\ell^2(\mathbb{N})$의 오른쪽 밀기 $\mathsf{S}_{+}$는 전사가 아니므로 $0 \in \operatorname{Sp}(\mathsf{S}_{+})$입니다. 그런데 모든 단위벡터 $x$에서 $\lVert \mathsf{S}_{+}x \rVert = 1$이므로 $\lVert \mathsf{S}_{+}x - 0x \rVert < 1$인 단위벡터는 없습니다.
:::

:::counterexample[이차식의 값이 1 뿐인데 스펙트럼이 빈 사상]
실수 스칼라의 $\mathbb{R}^2$에서 $T(x_1, x_2) = (x_1 - x_2,\ x_1 + x_2)$라 합시다. $\langle Tx, x \rangle = \lVert x \rVert^2$이므로 단위벡터에서 이차식의 값은 늘 $1$입니다. 그러나 $Tx = \lambda x$이면 $(1 - \lambda)^2 + 1 = 0$이어야 하므로 실수 $\lambda$가 없고 $\operatorname{Sp}(T) = \emptyset$입니다. (3)과 (5)는 $T^* = T$라는 가정 없이는 성립하지 않습니다.
:::

## 확인 질문

:::check[$T$가 자기수반이고 $\operatorname{Sp}(T) = \{0\}$이면 $T$는 무엇인가?]
$T = o$입니다. (5)에서 $c = 0$으로 두면 됩니다. (4)로도 $\lVert T \rVert_{\mathrm{op}} = 0$을 바로 얻습니다. 자기수반이 아니면 다릅니다. $\mathbb{K}^2$에서 $T(x_1, x_2) = (x_2, 0)$의 스펙트럼은 $\{0\}$이지만 $T \ne o$입니다.
:::

:::check[$T$가 자기수반이고 $m > 0$이면 $T$는 가역인가?]
그렇습니다. (2)에 의해 $0 \notin \operatorname{Sp}(T)$입니다. $m = 0$이면 (3)에 의해 $0 \in \operatorname{Sp}(T)$이므로 가역이 아닙니다. 모든 $x \ne 0_H$에서 $\langle Tx, x \rangle > 0$이라는 것만으로는 모자랍니다. $a(n) = \frac{1}{n}$인 $\mathsf{M}_a$는 이 조건을 만족하지만 $m = 0$입니다.
:::
