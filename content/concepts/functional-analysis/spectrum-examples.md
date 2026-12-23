---
title: 스펙트럼의 예
title_en: Examples of Spectra
aliases: [곱셈 작용소의 스펙트럼, 밀기 작용소의 스펙트럼, 직교사영의 스펙트럼, spectrum of a multiplication operator, spectrum of the shift]
kind: theorem
field: functional-analysis
msc: ["47A10", "47B37", "47B15"]
level: undergrad
summary: 수열공간의 곱셈 작용소의 스펙트럼은 곱하는 함수의 값의 폐포이고, 공집합이 아닌 유계 닫힌집합은 모두 어떤 작용소의 스펙트럼임을 보인다. 오른쪽 밀기와 왼쪽 밀기의 스펙트럼은 둘 다 닫힌 단위원판이다. 멱등인 작용소와 전사인 유니터리 사상의 스펙트럼이 있는 곳도 정한다.
requires: [normed-space, bounded-linear-operator, space-of-bounded-operators, invertible-operators-and-neumann-series, spectrum-of-an-operator, spectrum-of-a-self-adjoint-operator, unitary-and-normal-operators, self-adjoint-operator, orthogonal-decomposition-of-a-hilbert-space, hilbert-space, hilbert-space-adjoint, eigenvalue-over-a-field, matrices-and-linear-maps-over-a-field, operators-on-sequence-spaces, lp-space-on-a-set, completeness-of-lp-spaces, banach-space, closure-in-a-metric-space, interior-and-closure, open-set-in-metric-space, dense-subset]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.9.2 Spectrum and adjoint, Lemma 3.2 뒤의 문단 (p.86)과 z 를 곱하는 작용소의 예 (pp.87–88); 6.1.3 Example: the spectrum of a multiplication operator on L²(ν), Theorem 6.5 (p.140), Exercise 6.2 (p.141); 6.1.4 의 Proposition 6.1 (p.141); 6.3 Intermezzo: holomorphic calculus and Laurent series 의 예 (p.150); 7.2.1 The spectrum of a unitary operator, Proposition 7.1 (p.175); 7.2.6 The spectral theory of a multiplication operator, (b) (p.187)"
    checked: original
    note: "Theorem 6.5 는 L²(ν) 위의 곱셈 작용소의 스펙트럼이 본질적 치역이라는 것이고, (1)은 집합 위의 ℓᵖ 공간에서의 꼴이다. Exercise 6.2 는 곱셈 작용소의 고윳값이 되는 조건으로 (1)의 (i)의 둘째 문장에 해당한다. p.86 은 밀기 작용소에 고윳값이 없고 뒤로 밀기에서는 열린 단위원판의 점이 모두 고윳값이라고 적는다. p.150 은 2 × 2 행렬인 첫 좌표로의 사영의 스펙트럼이 {0, 1} 이라고 적고, (4)의 한 경우이다. Proposition 6.1 은 ℓ²(ℕ) 의 뒤로 밀기의 스펙트럼이 닫힌 단위원판이라는 것이다. 이 항목은 두 밀기를 함께 다루고, 고윳값을 쓰지 않는 등식 하나로 원판의 안쪽을 얻는다. 3.9.2 의 예는 다른 공간에서 |λ| = 1 인 경우와 |λ| < 1 인 경우를 나누어 상이 조밀한지 따지고, (3)이 같은 내용이다. Proposition 7.1 이 (5)이고, |λ| < 1 일 때 수반작용소의 노름을 쓰는 증명도 같다. 7.2.6 의 (b)는 절댓값이 1 인 함수의 곱셈 작용소의 스펙트럼이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$는 [[normed-space|노름공간]]의 것이다. $\mathscr{L}(X)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 스펙트럼 $\operatorname{Sp}(T)$는 [[spectrum-of-an-operator|작용소의 스펙트럼]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 영사상 $o$와 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. $\ell^p(I)$와 $e_s$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]], 곱셈 작용소 $\mathsf{M}_a$와 두 밀기 $\mathsf{S}_{+}$, $\mathsf{S}_{-}$는 [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 것이다. "유니터리 사상"은 [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]]에서처럼 읽는다. $\overline{E}$는 $E \subseteq \mathbb{K}$의 폐포이다. $1 \le p \le \infty$이다.

1. (곱셈 작용소) $I$가 집합이고 $a \in \ell^\infty(I)$라 하자.
   - (i) $\ell^p(I)$ 위의 $\mathsf{M}_a$에서 $\operatorname{Sp}(\mathsf{M}_a) = \overline{\{a(s) : s \in I\}}$이다. 고윳값 전체의 집합은 $\{a(s) : s \in I\}$이다.
   - (ii) $K$가 $\mathbb{K}$의 유계인 닫힌집합이고, $a \in \ell^\infty(K)$가 모든 $s \in K$에서 $a(s) = s$인 함수이면, $\ell^2(K)$ 위의 $\mathsf{M}_a$에서 $\operatorname{Sp}(\mathsf{M}_a) = K$이다.
2. (밀기 작용소) $\ell^p(\mathbb{N})$에서
   $$
   \begin{aligned}
   \operatorname{Sp}(\mathsf{S}_{+}) &= \operatorname{Sp}(\mathsf{S}_{-}) \\
   &= \{\lambda \in \mathbb{K} : |\lambda| \le 1\}
   \end{aligned}
   $$
   이다.
3. (오른쪽 밀기의 상) $\ell^2(\mathbb{N})$에서, $\lambda i - \mathsf{S}_{+}$의 상이 [[dense-subset|조밀]]한 것은 정확히 $|\lambda| \ge 1$일 때이다. $|\lambda| = 1$이면 상은 조밀하지만 공간 전체가 아니고 $e_1$이 상에 들지 않는다. 여기서 $i$는 $\ell^2(\mathbb{N})$의 항등함수이다.
4. (멱등인 작용소) $X$가 $\mathbb{K}$ 위의 노름공간이고 $P \in \mathscr{L}(X)$가 $P^2 = P$, $P \ne o$, $P \ne i_X$를 만족하면 $\operatorname{Sp}(P) = \{0, 1\}$이다. $\lambda \ne 0$이고 $\lambda \ne 1$이면
   $$
   \begin{aligned}
   &(\lambda i_X - P)^{-1} \\
   &\quad = \lambda^{-1}(i_X - P) + (\lambda - 1)^{-1}P
   \end{aligned}
   $$
   이다. 특히 $H$가 [[hilbert-space|힐베르트 공간]]이고 $M$이 $\{0_H\}$도 $H$도 아닌 닫힌 부분공간이면 직교사영 $\operatorname{proj}_M$의 스펙트럼은 $\{0, 1\}$이다.
5. (전사인 유니터리 사상) $H$가 힐베르트 공간이고 $V : H \to H$가 전사인 유니터리 사상이면 모든 $\lambda \in \operatorname{Sp}(V)$에서 $|\lambda| = 1$이다.
6. (거듭하면 영사상이 되는 작용소) $X \ne \{0_X\}$가 $\mathbb{K}$ 위의 노름공간이고 $T \in \mathscr{L}(X)$이며 $T^k = o$인 자연수 $k$가 있으면 $\operatorname{Sp}(T) = \{0\}$이다.
:::

:::english
$\mathbb{K}$ is as in the entry on normed spaces. $\mathscr{L}(X)$ is as in the entry on the space of bounded operators, the spectrum $\operatorname{Sp}(T)$ is as in the entry on the spectrum of an operator, eigenvalues are as in the entry on eigenvalues over a field, and the zero map $o$ and the identity function $i_X$ are as in the entry on matrices and linear maps over a field. $\ell^p(I)$ and $e_s$ are as in the entry on $\ell^p$ spaces on a set, and the multiplication operator $\mathsf{M}_a$ and the two shifts $\mathsf{S}_{+}$, $\mathsf{S}_{-}$ are as in the entry on multiplication and shift operators on sequence spaces. "Unitary map" is read as in the entry on adjoints of unitary maps and normal operators. $\overline{E}$ is the closure of $E \subseteq \mathbb{K}$. Here $1 \le p \le \infty$.

1. (Multiplication operators) Let $I$ be a set and $a \in \ell^\infty(I)$.
   - (i) For $\mathsf{M}_a$ on $\ell^p(I)$, $\operatorname{Sp}(\mathsf{M}_a) = \overline{\{a(s) : s \in I\}}$. The set of all eigenvalues is $\{a(s) : s \in I\}$.
   - (ii) If $K$ is a bounded closed set of $\mathbb{K}$ and $a \in \ell^\infty(K)$ is the function with $a(s) = s$ for every $s \in K$, then $\operatorname{Sp}(\mathsf{M}_a) = K$ for $\mathsf{M}_a$ on $\ell^2(K)$.
2. (Shifts) On $\ell^p(\mathbb{N})$,
   $$
   \begin{aligned}
   \operatorname{Sp}(\mathsf{S}_{+}) &= \operatorname{Sp}(\mathsf{S}_{-}) \\
   &= \{\lambda \in \mathbb{K} : |\lambda| \le 1\}.
   \end{aligned}
   $$
3. (Range of the right shift) On $\ell^2(\mathbb{N})$, the range of $\lambda i - \mathsf{S}_{+}$ is dense exactly when $|\lambda| \ge 1$. If $|\lambda| = 1$, the range is dense but is not the whole space, and $e_1$ does not belong to it. Here $i$ is the identity function of $\ell^2(\mathbb{N})$.
4. (Idempotent operators) If $X$ is a normed space over $\mathbb{K}$ and $P \in \mathscr{L}(X)$ satisfies $P^2 = P$, $P \ne o$ and $P \ne i_X$, then $\operatorname{Sp}(P) = \{0, 1\}$. If $\lambda \ne 0$ and $\lambda \ne 1$, then
   $$
   \begin{aligned}
   &(\lambda i_X - P)^{-1} \\
   &\quad = \lambda^{-1}(i_X - P) + (\lambda - 1)^{-1}P.
   \end{aligned}
   $$
   In particular, if $H$ is a Hilbert space and $M$ is a closed subspace that is neither $\{0_H\}$ nor $H$, the spectrum of the orthogonal projection $\operatorname{proj}_M$ is $\{0, 1\}$.
5. (Surjective unitary maps) If $H$ is a Hilbert space and $V : H \to H$ is a surjective unitary map, then $|\lambda| = 1$ for every $\lambda \in \operatorname{Sp}(V)$.
6. (Operators with a power equal to the zero map) If $X \ne \{0_X\}$ is a normed space over $\mathbb{K}$, $T \in \mathscr{L}(X)$, and there is a natural number $k$ with $T^k = o$, then $\operatorname{Sp}(T) = \{0\}$.
:::

## 직관

대각행렬의 고윳값은 대각성분입니다. 곱셈 작용소는 대각성분이 무한히 많아도 되는 대각행렬로 볼 수 있고, 스펙트럼은 대각성분에 그 값들이 다가가는 점까지 더한 것입니다. $\lambda$와 같은 대각성분이 없어도 얼마든지 가까운 것이 있으면 $\lambda i - \mathsf{M}_a$의 역은 $(\lambda - a(s))^{-1}$이라는 유계가 아닌 함수를 곱해야 하기 때문입니다.

두 밀기는 성격이 정반대입니다. 왼쪽 밀기는 원판 안쪽의 모든 수를 고윳값으로 갖고, 오른쪽 밀기는 고윳값이 하나도 없습니다. 그런데 스펙트럼은 같습니다. $\ell^2$에서는 까닭이 분명합니다. 둘은 서로의 수반작용소이고, 한쪽의 고윳값은 다른 쪽에서 상이 조밀하지 않은 것으로 나타납니다.

원판의 경계에서는 일이 더 섬세합니다. 오른쪽 밀기에서 $|\lambda| = 1$이면 상은 조밀하지만 전체가 아닙니다. 이런 점은 고윳값이나 상의 폐포로는 보이지 않고, 스펙트럼이 닫혀 있다는 것으로 한꺼번에 잡힙니다.

## 증명

:::idea
곱셈 작용소에서는 가역의 판정이 "$|\lambda - a(s)|$가 양의 상수 이상"이고 이것은 $\lambda$가 값의 폐포 밖에 있다는 말이다. 밀기에서는 $\mathsf{S}_{-}(\lambda i - \mathsf{S}_{+}) = -(i - \lambda \mathsf{S}_{-})$에서 $|\lambda| < 1$이면 오른쪽이 가역이다. $\lambda i - \mathsf{S}_{+}$까지 가역이면 $\mathsf{S}_{-}$가 가역이 되어 어긋난다.
:::

:::hint
(2)의 $|\lambda| = 1$은 직접 다루지 말고 스펙트럼이 닫힌집합이라는 것을 쓰라.
:::

:::hint
(5)에서 $|\lambda| < 1$이면 $\lambda i_H - V = -V(i_H - \lambda V^{-1})$이다.
:::

:::proof
**(1).** (i) $\lambda \in \mathbb{K}$이면 [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (1)에 의해 $\lambda i - \mathsf{M}_a$는 $s$에서의 값이 $\lambda - a(s)$인 함수의 곱셈 작용소이다. 같은 항목의 (2)와 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (1)에 의해 이것이 가역인 것은 정확히 모든 $s \in I$에서 $|\lambda - a(s)| \ge c$인 양의 실수 $c$가 있을 때이다. [[closure-in-a-metric-space|거리공간의 폐포와 내부]]의 (1)에 의해 이것은 $\lambda$가 값의 집합의 폐포에 들지 않는다는 말이다. 고윳값에 관한 말은 수열공간의 곱셈 작용소와 밀기 작용소의 (3)이다. (ii) $K$가 유계이므로 $a \in \ell^\infty(K)$이고, 값의 집합은 닫힌집합 $K$이므로 [[interior-and-closure|내부와 폐포]]의 (3)에 의해 폐포도 $K$이다.

**(2).** 두 작용소의 노름은 $1$이고 $\ell^p(\mathbb{N})$은 바나흐 공간이므로([[completeness-of-lp-spaces|ℓᵖ 공간의 완비성]]의 (1)) 작용소의 스펙트럼의 (3)에 의해 두 스펙트럼은 $\{\lambda : |\lambda| \le 1\}$에 포함된다.

$|\lambda| < 1$이라 하자. $\mathsf{S}_{-}\mathsf{S}_{+} = i$이므로
$$
\begin{aligned}
\mathsf{S}_{-}(\lambda i - \mathsf{S}_{+}) &= -(i - \lambda \mathsf{S}_{-}), \\
(\lambda i - \mathsf{S}_{-})\mathsf{S}_{+} &= -(i - \lambda \mathsf{S}_{+})
\end{aligned}
$$
이다. $\lVert \lambda \mathsf{S}_{-} \rVert_{\mathrm{op}} < 1$이고 $\lVert \lambda \mathsf{S}_{+} \rVert_{\mathrm{op}} < 1$이므로 가역인 작용소와 노이만 급수의 (3)에 의해 두 식의 오른쪽은 가역이다. $\lambda i - \mathsf{S}_{+}$가 가역이면 첫 식에서 $\mathsf{S}_{-}$가 가역인 두 작용소의 곱이 되어 가역이지만, $\mathsf{S}_{-}$는 단사가 아니다. $\lambda i - \mathsf{S}_{-}$가 가역이면 둘째 식에서 $\mathsf{S}_{+}$가 가역이지만, $\mathsf{S}_{+}$는 전사가 아니다. 따라서 $\lambda$는 두 스펙트럼에 모두 든다.

스펙트럼은 닫힌집합이므로(작용소의 스펙트럼의 (3)) $\{\lambda : |\lambda| < 1\}$의 폐포를 포함하고, 그 폐포는 노름공간의 (6)을 $\mathbb{K}$에 써서 $\{\lambda : |\lambda| \le 1\}$이다.

**(3).** $\mathsf{S}_{+}^* = \mathsf{S}_{-}$이므로([[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (8)) 작용소의 스펙트럼의 (7)에 의해 $\lambda i - \mathsf{S}_{+}$의 상이 조밀한 것은 정확히 $\overline{\lambda}$가 $\mathsf{S}_{-}$의 고윳값이 아닐 때이고, 수열공간의 곱셈 작용소와 밀기 작용소의 (7)에 의해 정확히 $|\lambda| \ge 1$일 때이다. $|\lambda| = 1$이고 $\lambda x - \mathsf{S}_{+}x = e_1$이라 하자. 첫 좌표에서 $\lambda x(1) = 1$이고, 모든 자연수 $n$에서 $\lambda x(n + 1) = x(n)$이다. 따라서 모든 $n$에서 $|x(n)| = 1$이고, 이런 $x$는 $\ell^2(\mathbb{N})$에 들지 않는다.

**(4).** $\lambda \ne 0$, $\lambda \ne 1$이고 $Q = i_X - P$라 하자. $PQ = QP = o$, $Q^2 = Q$, $P + Q = i_X$이고 $\lambda i_X - P = \lambda Q + (\lambda - 1)P$이다. 이것과 $\lambda^{-1}Q + (\lambda - 1)^{-1}P$를 어느 순서로 곱해도 $Q + P = i_X$이다. 따라서 $\operatorname{Sp}(P) \subseteq \{0, 1\}$이다. $P \ne i_X$이면 $Qx \ne 0_X$인 $x$가 있고 $P(Qx) = 0_X$이므로 $0$은 고윳값이다. $P \ne o$이면 $Px \ne 0_X$인 $x$가 있고 $P(Px) = Px$이므로 $1$은 고윳값이다. $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (3)에 의해 멱등이고 상이 $M$, 핵이 $M^\perp$이다. $M \ne \{0_H\}$이므로 $o$가 아니고 $M \ne H$이므로 $i_H$가 아니다.

**(5).** 유니터리 사상의 수반과 정규작용소의 (1)과 (3)에 의해 $V$는 가역이고 $V^{-1} = V^*$는 유니터리 사상이다. 두 작용소의 노름은 $1$ 이하이다. $|\lambda| > 1$이면 작용소의 스펙트럼의 (3)에 의해 $\lambda \notin \operatorname{Sp}(V)$이다. $|\lambda| < 1$이면 $\lVert \lambda V^{-1} \rVert_{\mathrm{op}} < 1$이므로 $\lambda i_H - V = -V(i_H - \lambda V^{-1})$은 가역인 작용소의 곱이고 가역이다.

**(6).** $\lambda \in \operatorname{Sp}(T)$이면 작용소의 스펙트럼의 (6)에 의해 $\lambda^k \in \operatorname{Sp}(o)$이다. $X \ne \{0_X\}$이므로 $\lambda' i_X$가 가역이 아닌 것은 $\lambda' = 0$일 때뿐이고, 따라서 $\lambda = 0$이다. $T$가 가역이면 거듭제곱 $T^k = o$도 가역이어서 $X = \{0_X\}$가 된다. 그러므로 $0 \in \operatorname{Sp}(T)$이다.
:::

## 예시와 반례

:::example[구간 전체가 스펙트럼인 자기수반작용소]
$\mathbb{K} = \mathbb{R}$이고 $K = [0, 1]$이라 합시다. (1)의 (ii)에 의해 $\ell^2([0, 1])$에서 $(\mathsf{M}_a x)(s) = s\,x(s)$로 정한 작용소의 스펙트럼은 $[0, 1]$입니다. 이때는 $[0, 1]$의 모든 점이 고윳값입니다. $s$의 고유벡터는 $e_s$입니다. $I$가 $[0, 1]$의 유리수 전체이고 $\ell^2(I)$에서 같은 식으로 작용소를 정하면, 스펙트럼은 여전히 $[0, 1]$이지만 고윳값은 유리수뿐입니다.
:::

:::example[양쪽으로 끝없는 밀기]
$\ell^2(\mathbb{Z})$에서 $(Ux)(n) = x(n - 1)$로 정합시다. $U$는 노름을 지키고 전사이므로 전사인 유니터리 사상이고, (5)에 의해 스펙트럼은 $|\lambda| = 1$인 수들 안에 있습니다. 거꾸로 $|\lambda| = 1$이라 하고, 자연수 $N$에 대하여 $1 \le n \le N$이면 $x(n) = N^{-1/2}\, \overline{\lambda}^{\,n}$, 그 밖에서 $x(n) = 0$으로 둡시다. $\lVert x \rVert = 1$입니다. $2 \le n \le N$이면 $\lambda x(n) = N^{-1/2}\, \overline{\lambda}^{\,n-1} = x(n - 1)$이므로 $Ux - \lambda x$는 $n = 1$과 $n = N + 1$에서만 $0$이 아니고, $\lVert Ux - \lambda x \rVert = \sqrt{2/N}$입니다. [[spectrum-of-a-self-adjoint-operator|자기수반작용소의 스펙트럼]]의 (1)에 의해 $\lambda \in \operatorname{Sp}(U)$입니다. 그래서 스펙트럼은 $|\lambda| = 1$인 $\lambda \in \mathbb{K}$ 전체입니다. 고윳값은 없습니다. $Ux = \lambda x$이면 $|x(n)|$이 모두 같아서 $x = 0$입니다.
:::

:::counterexample[전사가 아닌 유니터리 사상]
$\ell^2(\mathbb{N})$의 $\mathsf{S}_{+}$는 유니터리 사상이지만 전사가 아닙니다. 스펙트럼은 닫힌 단위원판 전체이고 $|\lambda| < 1$인 수도 듭니다. (5)에서 전사라는 가정을 뺄 수 없습니다.
:::

:::counterexample[값의 집합만으로 모자라는 곱셈 작용소]
$\ell^2(\mathbb{N})$에서 $a(n) = \frac{1}{n}$이면 (1)에 의해 $\operatorname{Sp}(\mathsf{M}_a) = \{\frac{1}{n} : n \in \mathbb{N}\} \cup \{0\}$입니다. $0$은 $a$의 값이 아니고 고윳값도 아니지만 스펙트럼에 듭니다.
:::

## 확인 질문

:::check[스펙트럼이 $\{0, 1\}$이면 $P^2 = P$인가?]
아닙니다. $\mathbb{K}^3$에서 $T(x_1, x_2, x_3) = (x_2, 0, x_3)$이면 고윳값은 $0$과 $1$뿐이지만 $T^2(x_1, x_2, x_3) = (0, 0, x_3)$이어서 $T^2 \ne T$입니다.
:::

:::check[$\ell^\infty(\mathbb{N})$에서 왼쪽 밀기의 스펙트럼 가운데 고윳값이 아닌 것은 무엇인가?]
없습니다. $p = \infty$이면 $|\lambda| \le 1$인 모든 $\lambda$가 $\mathsf{S}_{-}$의 고윳값이고 이것이 스펙트럼 전체입니다. $p < \infty$이면 $|\lambda| = 1$인 $\lambda$가 스펙트럼에 들지만 고윳값은 아닙니다.
:::
