---
title: 수열공간의 곱셈 작용소와 밀기 작용소
title_en: Multiplication and Shift Operators on Sequence Spaces
aliases: [곱셈 작용소, 대각 작용소, 밀기 작용소, 오른쪽 밀기, 왼쪽 밀기, multiplication operator, diagonal operator, unilateral shift, backward shift]
kind: theorem
field: functional-analysis
msc: ["47B37", "47A10", "46B45"]
level: undergrad
summary: 좌표마다 정해진 수를 곱하는 작용소와 좌표를 한 칸씩 옮기는 작용소의 노름, 역, 고윳값을 구한다. 노름을 보존하면서 전사가 아닌 작용소와, 스칼라가 복소수일 때 고윳값이 원판을 채우는 작용소가 여기서 나온다.
requires: [set, subset, function, lp-space-on-a-set, completeness-of-lp-spaces, finitely-supported-and-null-functions, normed-space, bounded-linear-operator, space-of-bounded-operators, operators-bounded-below, linear-maps-over-a-field, eigenvalue-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, finite-set, injective-surjective-bijective, mathematical-induction, sum-of-nonnegative-terms-over-a-set, geometric-series, complex-conjugate, absolutely-summable-scalar-function, upper-bound-and-supremum, p-series]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Exercise 3.8 (i), p.63; 4.1.2 Compact operators: generalities, Exercise 4.1, p.94; Exercise 3.11 (i) (p.64); 6.1.3 Example: the spectrum of a multiplication operator on L²(ν), Lemma 6.1 (ii), (iii)과 증명 (p.139–140), Theorem 6.5 와 증명 (p.140)"
    checked: original
    note: "Exercise 3.8 (i)은 유한집합 밖에서 0 인 수열에 수열 m 을 곱하는 작용소의 ℓ² 에서의 노름이 m 의 ℓ^∞ 노름임을 보이라는 문제이다. 식은 'T_m(h)(n) = m(n)h(m)' 으로 인쇄되어 있고, 마지막 m 은 n 이어야 뜻이 통한다. (1)이 이것을 아무 번호 집합과 1 이상인 모든 p, ∞ 로 넓힌 것이다. Exercise 4.1 의 앞부분은 유계인 m 에 대하여 ℓ² 에서 m 을 곱하는 작용소의 상이 유한차원인 것이 m 이 유한 개의 번호 밖에서 0 일 때라는 것이고, (4)의 (iii)이다. 뒷부분은 콤팩트 작용소에 관한 것이다. Lemma 6.1 은 측도공간의 L² 에서 함수를 곱하는 작용소의 노름이 그 함수의 L^∞ 노름이고, 함수를 작용소로 보내는 사상이 곱을 지키며, 켤레를 곱하는 작용소가 수반이라는 것이다. (1)의 (i), (ii)와 (5)의 첫 문장이 이에 해당한다. Exercise 3.11 (i)은 노름에 관한 부분을 Lᵖ 에서 묻는다. Theorem 6.5 의 증명은 |φ − w| 가 양의 상수 이상이면 역수를 곱하는 작용소가 역이라는 것이고 (2)와 같은 논법이다."
  - ref: arcozzi-functional-analysis
    loc: "3.9.2 Spectrum and adjoint, p.86–89; 6.1.1 Definition and basic properties, p.136; 6.1.4 Example: the spectrum of a multiplier on H²(D), p.141"
    checked: original
    note: "출처는 번호를 0 부터 붙인 ℓ²(ℕ) 에서 오른쪽 밀기를 τ₁, 왼쪽 밀기를 τ₁* 로 쓰고 back-shift 라 부른다. p.136 은 τ₁*τ₁ = I 이고 τ₁τ₁* = I − δ₀ 이라 τ₁ 에 오른쪽 역이 없다는 것, p.86 은 τ₁ 에 고윳값이 없다는 것, p.89 는 τ₁* 의 핵이 영공간이 아닌데 상이 ℓ² 전체라는 것을 적는다. p.141 은 고유벡터가 λⁿ 의 상수배이고 고윳값 전체가 열린 단위원판임을 보인다. (6)과 (7)에서 p = 2 이고 스칼라가 복소수인 경우이다. p.136 에 인쇄된 τ₁*f(n) = f(n − 1) 은 f(n + 1) 이어야 그 뒤의 등식과 맞는다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "8절 B(ℓ²(X)) For DF Sets, Example 8.0.3 (p.34)"
    checked: original
    note: "ℓ²(ℕ) 의 한쪽 밀기를 유니터리가 아닌 등거리 작용소의 예로 쓴다. (6)의 오른쪽 밀기에서 p = 2 인 경우이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "1장 6절 Invertible transformations and matrices. Isomorphisms (pp.24–26); 2장 Proposition 3.8 (p.50); 6장 4절, 4.2 Operator norm of a linear transformation (p.181)"
    checked: original
    note: "1장은 왼쪽 역과 오른쪽 역을 나누어 정하고, 2장 Proposition 3.8 은 정사각행렬이면 한쪽 역만 있어도 가역이라고 한다. (6)의 (ii)는 무한차원에서 그것이 깨지는 예이다. 6장 4.2 는 대각성분이 0 이상인 대각행렬의 작용소 노름이 가장 큰 대각성분임을 보인다. (1)의 (i)에서 I 가 유한집합이고 p = 2 인 경우와 같은 계산이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$, $0_X$, 켤레 $\overline{z}$는 [[normed-space|노름공간]]의 것이고, $\ell^p(I)$와 그 노름, 한 점의 함수 $e_s$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 것이다. $\mathrm{c}_{00}(I)$, $\mathrm{c}_0(I)$와 자르기 $a_F$는 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 것이다. $\mathscr{L}(X)$와 합성 $ST$, 거듭제곱 $T^k$, 항등함수 $i_X$는 [[space-of-bounded-operators|유계 작용소의 공간]], 핵 $\operatorname{Ker}$와 상 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 아래에서 어림된다는 것은 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]], 고윳값과 고유벡터, 고유공간은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. 아래에서 $I$는 아무 집합이고 $1 \le p \le \infty$이다.

**곱셈 작용소.** $a, x \in \mathbb{K}^I$에 대하여 $s$에서의 값이 $a(s)\,x(s)$인 함수를 $ax \in \mathbb{K}^I$로 쓴다. $a \in \ell^\infty(I)$일 때 $x$를 $ax$로 보내는 사상 $\mathsf{M}_a : \ell^p(I) \to \ell^p(I)$를 $a$의 **곱셈 작용소**(multiplication operator)라 한다. 값이 $\ell^p(I)$에 든다는 것은 (1)에 있다.

**밀기 작용소.** $I = \mathbb{N}$일 때, $x \in \ell^p(\mathbb{N})$에 대하여 $\mathsf{S}_{+} x$와 $\mathsf{S}_{-} x$를 모든 자연수 $n$에서
$$
\begin{aligned}
(\mathsf{S}_{+} x)(1) &= 0, \\
(\mathsf{S}_{+} x)(n + 1) &= x(n), \\
(\mathsf{S}_{-} x)(n) &= x(n + 1)
\end{aligned}
$$
로 정한다. $\mathsf{S}_{+}$를 **오른쪽 밀기**(right shift), $\mathsf{S}_{-}$를 **왼쪽 밀기**(left shift)라 한다.

다음이 성립한다. (1)–(4)에서 $X = \ell^p(I)$이고 (6)–(8)에서 $X = \ell^p(\mathbb{N})$이다.

1. (곱셈 작용소의 노름)
   - (i) $a \in \ell^\infty(I)$이면 $\mathsf{M}_a \in \mathscr{L}(X)$이고 $\lVert \mathsf{M}_a \rVert_{\mathrm{op}} = \lVert a \rVert_{\ell^\infty}$이다. 모든 $s \in I$에서 $\mathsf{M}_a e_s = a(s)\,e_s$이다.
   - (ii) $a$를 $\mathsf{M}_a$로 보내는 사상 $\ell^\infty(I) \to \mathscr{L}(X)$는 선형이다. $a, b \in \ell^\infty(I)$이면 $\mathsf{M}_a \mathsf{M}_b = \mathsf{M}_{ab} = \mathsf{M}_b \mathsf{M}_a$이고, 값이 모두 $1$인 함수의 곱셈 작용소는 $i_X$이다.
   - (iii) (거꾸로) $a \in \mathbb{K}^I$이고 $c \ge 0$이 실수이며, 모든 $x \in \mathrm{c}_{00}(I)$에서 $ax \in X$이고 $\lVert ax \rVert_{\ell^p} \le c\, \lVert x \rVert_{\ell^p}$이면, $a \in \ell^\infty(I)$이고 $\lVert a \rVert_{\ell^\infty} \le c$이다.
2. (곱셈 작용소의 역) $a \in \ell^\infty(I)$이고 $c > 0$이 실수라 하자. $\mathsf{M}_a$가 상수 $c$로 아래에서 어림되는 것은 정확히 모든 $s \in I$에서 $|a(s)| \ge c$일 때이다. 이때 $\mathsf{M}_a$는 전단사이고 그 역함수는 $s$에서의 값이 $a(s)^{-1}$인 함수의 곱셈 작용소이다. 거꾸로 $\mathsf{M}_a$가 전단사이고 역함수가 유계 작용소이면 그런 $c$가 있다.
3. (곱셈 작용소의 고윳값) $a \in \ell^\infty(I)$이고 $\lambda \in \mathbb{K}$이면 $\mathsf{M}_a$의 $\lambda$에 대한 고유공간은 $a(s) \ne \lambda$인 모든 $s$에서 $x(s) = 0$인 $x \in X$ 전체이다. $\lambda$가 $\mathsf{M}_a$의 고윳값인 것은 정확히 $a(s) = \lambda$인 $s \in I$가 있을 때이다. 따라서 $\mathsf{M}_a$가 단사인 것은 정확히 모든 $s$에서 $a(s) \ne 0$일 때이다.
4. (유한 부분집합으로 자르기) $a \in \ell^\infty(I)$라 하자.
   - (i) $E \subseteq I$이면 $\lVert \mathsf{M}_a - \mathsf{M}_{a_E} \rVert_{\mathrm{op}} = \lVert a - a_E \rVert_{\ell^\infty}$이다.
   - (ii) $a \in \mathrm{c}_0(I)$인 것은 정확히, 양의 실수 $\varepsilon$마다 $\lVert \mathsf{M}_a - \mathsf{M}_{a_F} \rVert_{\mathrm{op}} < \varepsilon$인 $I$의 유한 부분집합 $F$가 있을 때이다.
   - (iii) $\operatorname{Ran} \mathsf{M}_a$가 유한차원인 것은 정확히 $a \in \mathrm{c}_{00}(I)$일 때이다.
5. (내적과 두 작용소) $a \in \ell^\infty(I)$이고 $\overline{a}$가 $s$에서의 값이 $\overline{a(s)}$인 함수라 하자. 모든 $x, y \in \ell^2(I)$에서 $\langle \mathsf{M}_a x, y \rangle = \langle x, \mathsf{M}_{\overline{a}}\, y \rangle$이다. 모든 $x, y \in \ell^2(\mathbb{N})$에서 $\langle \mathsf{S}_{+} x, y \rangle = \langle x, \mathsf{S}_{-} y \rangle$이다.
6. (밀기 작용소)
   - (i) $\mathsf{S}_{+}, \mathsf{S}_{-} \in \mathscr{L}(X)$이고 두 작용소의 노름은 $1$이다. 모든 $x \in X$에서 $\lVert \mathsf{S}_{+} x \rVert_{\ell^p} = \lVert x \rVert_{\ell^p}$이다. 모든 자연수 $n$에서 $\mathsf{S}_{+} e_n = e_{n+1}$, $\mathsf{S}_{-} e_{n+1} = e_n$이고, $\mathsf{S}_{-} e_1 = 0$이다.
   - (ii) $\mathsf{S}_{-} \mathsf{S}_{+} = i_X$이고, 모든 $x \in X$에서 $\mathsf{S}_{+} \mathsf{S}_{-} x = x - x(1)\,e_1$이다. 따라서 $\mathsf{S}_{+} \mathsf{S}_{-} \ne i_X$이다.
   - (iii) $\mathsf{S}_{+}$는 단사이고 전사가 아니다. $\operatorname{Ran} \mathsf{S}_{+} = \{x \in X : x(1) = 0\}$이고 이것은 $X$의 닫힌 부분공간이다. $\mathsf{S}_{-}$는 전사이고 단사가 아니며 $\operatorname{Ker} \mathsf{S}_{-} = \{\alpha e_1 : \alpha \in \mathbb{K}\}$이다.
7. (밀기 작용소의 고윳값) $\mathsf{S}_{+}$에는 고윳값이 없다. $\lambda \in \mathbb{K}$가 $\mathsf{S}_{-}$의 고윳값인 것은 정확히, $p < \infty$이면 $|\lambda| < 1$일 때이고 $p = \infty$이면 $|\lambda| \le 1$일 때이다. 이때 고유공간은 $n$에서의 값이 $\lambda^{n-1}$인 함수의 스칼라배 전체이다($\lambda^0 = 1$이고, 특히 $0^0 = 1$이다).
8. (밀기 작용소의 거듭제곱) $k$가 $0$ 이상인 정수라 하자. 모든 $x \in X$와 자연수 $n$에서 $(\mathsf{S}_{-}^k x)(n) = x(n + k)$이고 $\lVert \mathsf{S}_{+}^k x \rVert_{\ell^p} = \lVert x \rVert_{\ell^p}$이다. $\lVert \mathsf{S}_{+}^k \rVert_{\mathrm{op}} = \lVert \mathsf{S}_{-}^k \rVert_{\mathrm{op}} = 1$이다. $p < \infty$이면 모든 $x \in X$에서 $k$번째 항이 $\mathsf{S}_{-}^k x$인 수열은 $0_X$로 수렴한다.
:::

:::english
$\mathbb{K}$, $0_X$ and the conjugate $\overline{z}$ are those of the entry on normed spaces, and $\ell^p(I)$ and its norm and the functions $e_s$ of one point are those of the entry on the space $\ell^p$ on a set. $\mathrm{c}_{00}(I)$, $\mathrm{c}_0(I)$ and the truncation $a_F$ are those of the entry on finitely supported functions and null functions. $\mathscr{L}(X)$, compositions $ST$, powers $T^k$ and the identity $i_X$, kernels $\operatorname{Ker}$ and ranges $\operatorname{Ran}$, being bounded below, and eigenvalues, eigenvectors and eigenspaces are those of the corresponding entries. Below, $I$ is any set and $1 \le p \le \infty$.

**Multiplication operators.** For $a, x \in \mathbb{K}^I$ we write $ax \in \mathbb{K}^I$ for the function with value $a(s)\,x(s)$ at $s$. For $a \in \ell^\infty(I)$, the map $\mathsf{M}_a : \ell^p(I) \to \ell^p(I)$ sending $x$ to $ax$ is called the **multiplication operator** of $a$. That its values lie in $\ell^p(I)$ is part of (1).

**Shift operators.** For $I = \mathbb{N}$ and $x \in \ell^p(\mathbb{N})$, define $\mathsf{S}_{+} x$ and $\mathsf{S}_{-} x$ by
$$
\begin{aligned}
(\mathsf{S}_{+} x)(1) &= 0, \\
(\mathsf{S}_{+} x)(n + 1) &= x(n), \\
(\mathsf{S}_{-} x)(n) &= x(n + 1)
\end{aligned}
$$
for all natural numbers $n$. We call $\mathsf{S}_{+}$ the **right shift** and $\mathsf{S}_{-}$ the **left shift**.

The following hold. In (1)–(4) we have $X = \ell^p(I)$, and in (6)–(8) we have $X = \ell^p(\mathbb{N})$.

1. (Norm of a multiplication operator)
   - (i) If $a \in \ell^\infty(I)$, then $\mathsf{M}_a \in \mathscr{L}(X)$ and $\lVert \mathsf{M}_a \rVert_{\mathrm{op}} = \lVert a \rVert_{\ell^\infty}$. We have $\mathsf{M}_a e_s = a(s)\,e_s$ for all $s \in I$.
   - (ii) The map $\ell^\infty(I) \to \mathscr{L}(X)$ sending $a$ to $\mathsf{M}_a$ is linear. If $a, b \in \ell^\infty(I)$, then $\mathsf{M}_a \mathsf{M}_b = \mathsf{M}_{ab} = \mathsf{M}_b \mathsf{M}_a$, and the multiplication operator of the function whose values are all $1$ is $i_X$.
   - (iii) (Conversely) If $a \in \mathbb{K}^I$, $c \ge 0$ is a real number, and $ax \in X$ and $\lVert ax \rVert_{\ell^p} \le c\, \lVert x \rVert_{\ell^p}$ for all $x \in \mathrm{c}_{00}(I)$, then $a \in \ell^\infty(I)$ and $\lVert a \rVert_{\ell^\infty} \le c$.
2. (Inverse of a multiplication operator) Let $a \in \ell^\infty(I)$ and let $c > 0$ be a real number. $\mathsf{M}_a$ is bounded below with constant $c$ if and only if $|a(s)| \ge c$ for all $s \in I$. In that case $\mathsf{M}_a$ is a bijection and its inverse is the multiplication operator of the function with value $a(s)^{-1}$ at $s$. Conversely, if $\mathsf{M}_a$ is a bijection whose inverse is a bounded operator, there is such a $c$.
3. (Eigenvalues of a multiplication operator) If $a \in \ell^\infty(I)$ and $\lambda \in \mathbb{K}$, the eigenspace of $\mathsf{M}_a$ for $\lambda$ is the set of all $x \in X$ with $x(s) = 0$ for every $s$ with $a(s) \ne \lambda$. The scalar $\lambda$ is an eigenvalue of $\mathsf{M}_a$ if and only if there is an $s \in I$ with $a(s) = \lambda$. Hence $\mathsf{M}_a$ is injective if and only if $a(s) \ne 0$ for all $s$.
4. (Truncating to finite subsets) Let $a \in \ell^\infty(I)$.
   - (i) If $E \subseteq I$, then $\lVert \mathsf{M}_a - \mathsf{M}_{a_E} \rVert_{\mathrm{op}} = \lVert a - a_E \rVert_{\ell^\infty}$.
   - (ii) $a \in \mathrm{c}_0(I)$ if and only if for every positive real number $\varepsilon$ there is a finite subset $F$ of $I$ with $\lVert \mathsf{M}_a - \mathsf{M}_{a_F} \rVert_{\mathrm{op}} < \varepsilon$.
   - (iii) $\operatorname{Ran} \mathsf{M}_a$ is finite-dimensional if and only if $a \in \mathrm{c}_{00}(I)$.
5. (Inner products and the two kinds of operators) Let $a \in \ell^\infty(I)$ and let $\overline{a}$ be the function with value $\overline{a(s)}$ at $s$. Then $\langle \mathsf{M}_a x, y \rangle = \langle x, \mathsf{M}_{\overline{a}}\, y \rangle$ for all $x, y \in \ell^2(I)$. We have $\langle \mathsf{S}_{+} x, y \rangle = \langle x, \mathsf{S}_{-} y \rangle$ for all $x, y \in \ell^2(\mathbb{N})$.
6. (Shift operators)
   - (i) $\mathsf{S}_{+}, \mathsf{S}_{-} \in \mathscr{L}(X)$, and both operators have norm $1$. We have $\lVert \mathsf{S}_{+} x \rVert_{\ell^p} = \lVert x \rVert_{\ell^p}$ for all $x \in X$. For all natural numbers $n$ we have $\mathsf{S}_{+} e_n = e_{n+1}$ and $\mathsf{S}_{-} e_{n+1} = e_n$, and $\mathsf{S}_{-} e_1 = 0$.
   - (ii) $\mathsf{S}_{-} \mathsf{S}_{+} = i_X$, and $\mathsf{S}_{+} \mathsf{S}_{-} x = x - x(1)\,e_1$ for all $x \in X$. Hence $\mathsf{S}_{+} \mathsf{S}_{-} \ne i_X$.
   - (iii) $\mathsf{S}_{+}$ is injective and not surjective. $\operatorname{Ran} \mathsf{S}_{+} = \{x \in X : x(1) = 0\}$, and this is a closed subspace of $X$. $\mathsf{S}_{-}$ is surjective and not injective, and $\operatorname{Ker} \mathsf{S}_{-} = \{\alpha e_1 : \alpha \in \mathbb{K}\}$.
7. (Eigenvalues of the shift operators) $\mathsf{S}_{+}$ has no eigenvalues. A scalar $\lambda \in \mathbb{K}$ is an eigenvalue of $\mathsf{S}_{-}$ if and only if $|\lambda| < 1$ when $p < \infty$, and if and only if $|\lambda| \le 1$ when $p = \infty$. In that case the eigenspace consists of all scalar multiples of the function with value $\lambda^{n-1}$ at $n$ (where $\lambda^0 = 1$ and in particular $0^0 = 1$).
8. (Powers of the shift operators) Let $k$ be an integer that is at least $0$. For all $x \in X$ and natural numbers $n$ we have $(\mathsf{S}_{-}^k x)(n) = x(n + k)$ and $\lVert \mathsf{S}_{+}^k x \rVert_{\ell^p} = \lVert x \rVert_{\ell^p}$. We have $\lVert \mathsf{S}_{+}^k \rVert_{\mathrm{op}} = \lVert \mathsf{S}_{-}^k \rVert_{\mathrm{op}} = 1$. If $p < \infty$, then for every $x \in X$ the sequence with $k$th term $\mathsf{S}_{-}^k x$ converges to $0_X$.
:::

## 직관

곱셈 작용소는 대각행렬을 무한히 크게 만든 것입니다. 좌표마다 정해진 수를 곱할 뿐 좌표끼리 섞지 않으므로, 작용소에 관한 물음이 모두 수 $a(s)$들에 관한 물음으로 바뀝니다. 가장 크게 늘이는 정도는 $|a(s)|$의 상한이고, 되돌리려면 $a(s)$로 나누면 됩니다. 유한한 대각행렬과 다른 점은 나누는 데서 나타납니다. 모든 $a(s)$가 $0$이 아니어도 $0$에 얼마든지 가까워지면 $a(s)^{-1}$이 유계가 아니어서 되돌리는 사상이 연속일 수 없습니다.

밀기 작용소는 좌표를 섞습니다. 좌표를 한 줄로 선 사람들이라고 생각해 봅시다. 오른쪽 밀기는 모두 한 칸씩 뒤로 물러서게 하고 맨 앞에 빈자리를 만듭니다. 아무도 잃지 않으므로 앞으로 한 칸 당기면 처음으로 돌아옵니다. 왼쪽 밀기는 맨 앞 사람을 내보냅니다. 한번 나간 사람은 뒤로 물러서도 돌아오지 않습니다. 유한차원에서는 $ST = i$이면 $TS = i$인데 여기서는 그렇지 않습니다. 줄에 끝이 없어서 생기는 일입니다.

고윳값도 유한차원과 다릅니다. 왼쪽 밀기를 해서 $\lambda$배가 되는 벡터는 등비수열입니다. 등비수열이 공간에 들기만 하면 되므로 $|\lambda| < 1$인 모든 $\lambda$가 한꺼번에 고윳값입니다. 오른쪽 밀기에는 고윳값이 하나도 없습니다. $p < \infty$일 때 왼쪽 밀기를 되풀이하면 벡터는 앞에서부터 차례로 지워져 결국 $0$으로 가지만, 작용소의 노름은 내내 $1$입니다. 아무리 여러 번 밀어도 아직 지워지지 않은 자리에 놓인 단위벡터가 있기 때문입니다.

## 증명

:::hint
(1), (2), (3)은 $e_s$를 넣어 보면 한쪽이 나온다. 다른 쪽은 좌표마다의 부등식이나 등식이다.
:::

:::hint
(7)에서 $\mathsf{S}_{-} x = \lambda x$를 좌표로 쓰면 $x(n + 1) = \lambda x(n)$이다. (8)의 마지막 문장은 $x$에서 처음 $k$개의 좌표를 지워도 $\mathsf{S}_{-}^k x$가 달라지지 않는다는 것을 쓴다.
:::

:::proof
"ℓᵖ (n)"은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]], "c₀ (n)"은 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]], "아래 어림 (n)"은 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 번호이다.

**(1).** (iii) $ae_s = a(s)\,e_s$이고 $\lVert e_s \rVert_{\ell^p} = 1$이므로 $x = e_s$를 넣으면 $|a(s)| \le c$이다. $s$가 임의이므로 ℓᵖ (4)의 (iii)을 쓴다.

(i) $x \in X$이면 모든 $s$에서 $|a(s)\,x(s)| \le \lVert a \rVert_{\ell^\infty} |x(s)|$이다. ℓᵖ (4)의 (ii)를 벡터 $\lVert a \rVert_{\ell^\infty} x$와 견주어 쓰면 $ax \in X$이고 $\lVert ax \rVert_{\ell^p} \le \lVert a \rVert_{\ell^\infty} \lVert x \rVert_{\ell^p}$이다. $\mathsf{M}_a$는 점마다 보면 선형이므로 유계 작용소이고 노름은 $\lVert a \rVert_{\ell^\infty}$ 이하이다. (iii)을 $c = \lVert \mathsf{M}_a \rVert_{\mathrm{op}}$로 쓰면 거꾸로의 부등식이 나온다.

(ii) $|a(s)\,b(s)| \le \lVert a \rVert_{\ell^\infty} \lVert b \rVert_{\ell^\infty}$이므로 $ab \in \ell^\infty(I)$이다. 등식들은 $s$번째 좌표를 견주면 스칼라의 계산 법칙이다.

**(2).** $\mathsf{M}_a$가 상수 $c$로 아래에서 어림되면 $c = c\, \lVert e_s \rVert_{\ell^p} \le \lVert a(s)\,e_s \rVert_{\ell^p} = |a(s)|$이다. 거꾸로 모든 $s$에서 $|a(s)| \ge c$라 하고 $b(s) = a(s)^{-1}$로 두면, $|b(s)| \le c^{-1}$이므로 $b \in \ell^\infty(I)$이고 $\lVert b \rVert_{\ell^\infty} \le c^{-1}$이다. (1)의 (ii)에 의해 $\mathsf{M}_a \mathsf{M}_b = \mathsf{M}_b \mathsf{M}_a = i_X$이므로 $\mathsf{M}_a$는 전단사이고 역함수는 $\mathsf{M}_b$이다. 또 $\lVert x \rVert_{\ell^p} = \lVert \mathsf{M}_b \mathsf{M}_a x \rVert_{\ell^p} \le c^{-1} \lVert \mathsf{M}_a x \rVert_{\ell^p}$이므로 $\mathsf{M}_a$는 상수 $c$로 아래에서 어림된다. 마지막 문장은 아래 어림 (2)와 방금 보인 것이다.

**(3).** $\mathsf{M}_a x = \lambda x$는 모든 $s$에서 $(a(s) - \lambda)\,x(s) = 0$이라는 말이므로 첫 문장이 성립한다. $a(s) = \lambda$인 $s$가 있으면 $e_s$가 고유벡터이다. 없으면 고유공간은 $\{0_X\}$이다. 마지막 문장은 $\lambda = 0$인 경우이고, 이때 고유공간은 핵이다.

**(4).** (i) (1)의 (ii)에 의해 $\mathsf{M}_a - \mathsf{M}_{a_E} = \mathsf{M}_{a - a_E}$이므로 (1)의 (i)이다. (ii) $a \in \mathrm{c}_0(I)$이면 c₀ (3)의 (ii)에 의해 $\lVert a - a_F \rVert_{\ell^\infty} < \varepsilon$인 유한 부분집합 $F$가 있다. 거꾸로 $\varepsilon$마다 그런 $F$가 있으면, $a_F \in \mathrm{c}_{00}(I)$이므로 $a$는 $\ell^\infty(I)$에서 $\mathrm{c}_{00}(I)$의 폐포에 들고 c₀ (4)에 의해 $a \in \mathrm{c}_0(I)$이다.

(iii) $J = \{s \in I : a(s) \ne 0\}$이라 하자. $J$가 유한집합이면 $ax$는 $J$ 밖에서 $0$이므로 c₀ (2)에 의해 $\operatorname{Ran} \mathsf{M}_a$는 유한 개의 벡터 $e_s$($s \in J$)가 생성하는 부분공간에 포함되고, 유한차원이다. 거꾸로 $\operatorname{Ran} \mathsf{M}_a$가 유한차원이라 하자. $s \in J$이면 $e_s = \mathsf{M}_a(a(s)^{-1} e_s)$이므로 $\operatorname{Ran} \mathsf{M}_a$는 $J$ 밖에서 $0$인 $\mathrm{c}_{00}(I)$의 원소를 모두 원소로 갖는다. 이들이 이루는 부분공간은 유한차원 공간의 부분공간이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 유한차원이고, $J$로 제한하면 $\mathrm{c}_{00}(J)$와 동형이다. c₀ (2)에 의해 $J$는 유한집합이다.

**(5).** $a(s)\,x(s)\,\overline{y(s)} = x(s)\,\overline{\overline{a(s)}\,y(s)}$이므로 첫 등식이 성립한다. 둘째 등식에서 $\ell^2(\mathbb{N})$의 내적은 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 (9)에 의해 급수의 합이고,
$$
\begin{aligned}
\langle \mathsf{S}_{+} x, y \rangle &= \sum_{n=1}^{\infty} (\mathsf{S}_{+} x)(n)\,\overline{y(n)} \\
&= \sum_{n=1}^{\infty} x(n)\,\overline{y(n + 1)} \\
&= \langle x, \mathsf{S}_{-} y \rangle
\end{aligned}
$$
이다. 가운데 등호에서는 $0$인 첫 항을 빼고 번호를 하나 옮겼다.

**(6).** (i) $n$을 $n + 1$로 보내는 함수 $\varphi : \mathbb{N} \to \mathbb{N}$은 단사이고 그 상은 $\mathbb{N} - \{1\}$이다. $\mathsf{S}_{-} x = x \circ \varphi$이고, $\mathsf{S}_{+} x$는 $\varphi(n)$에서의 값이 $x(n)$이고 $1$에서의 값이 $0$인 함수이다. ℓᵖ (8)에 의해 $\mathsf{S}_{-} x, \mathsf{S}_{+} x \in X$이고 $\lVert \mathsf{S}_{-} x \rVert_{\ell^p} \le \lVert x \rVert_{\ell^p}$, $\lVert \mathsf{S}_{+} x \rVert_{\ell^p} = \lVert x \rVert_{\ell^p}$이다. 두 사상은 좌표마다 보면 선형이다. $e_n$에서의 값은 정의에서 바로 나오고, $e_1 = \mathsf{S}_{-} e_2$와 $e_2$가 단위벡터이므로 $\mathsf{S}_{-}$의 노름은 $1$이다. $\mathsf{S}_{+}$의 노름은 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (4)에 의해 $1$이다.

(ii) $(\mathsf{S}_{-} \mathsf{S}_{+} x)(n) = (\mathsf{S}_{+} x)(n + 1) = x(n)$이다. $\mathsf{S}_{+} \mathsf{S}_{-} x$의 첫째 좌표는 $0$이고 $n + 1$번째 좌표는 $(\mathsf{S}_{-} x)(n) = x(n + 1)$이다. $x = e_1$이면 $\mathsf{S}_{+} \mathsf{S}_{-} e_1 = 0 \ne e_1$이다.

(iii) (ii)의 첫 등식에 의해 $\mathsf{S}_{+}$는 단사이고 $\mathsf{S}_{-}$는 전사이다. $\mathsf{S}_{+} x$의 첫째 좌표는 $0$이고, $x(1) = 0$이면 (ii)에 의해 $x = \mathsf{S}_{+} \mathsf{S}_{-} x$이므로 상이 진술과 같다. $e_1$은 상에 들지 않는다. 상이 닫힌 부분공간이라는 것은 [[completeness-of-lp-spaces|ℓᵖ 공간의 완비성]]의 (5)를 $J = \mathbb{N} - \{1\}$에 쓴 것이다. $\mathsf{S}_{-} x = 0$인 것은 정확히 $n \ge 2$인 모든 $n$에서 $x(n) = 0$일 때이다.

**(7).** $\mathsf{S}_{+} x = \lambda x$라 하자. $\lambda = 0$이면 $\mathsf{S}_{+}$가 단사이므로 $x = 0$이다. $\lambda \ne 0$이면 첫째 좌표에서 $\lambda x(1) = 0$, $n + 1$번째 좌표에서 $\lambda x(n + 1) = x(n)$이므로, 귀납법으로 모든 $x(n)$이 $0$이다. 따라서 고유벡터가 없다.

$x \in \mathbb{K}^{\mathbb{N}}$이 모든 $n$에서 $x(n + 1) = \lambda x(n)$을 만족하는 것은, 귀납법에 의해 정확히 모든 $n$에서 $x(n) = \lambda^{n-1} x(1)$일 때이다. $n$에서의 값이 $\lambda^{n-1}$인 함수를 $v$라 하면 $v(1) = 1$이므로 $v \ne 0$이다. 따라서 $\lambda$가 $\mathsf{S}_{-}$의 고윳값인 것은 정확히 $v \in X$일 때이고, 이때 고유공간은 $v$의 스칼라배 전체이다. $|\lambda| \le 1$이면 모든 $n$에서 $|v(n)| \le 1$이므로 $v \in \ell^\infty(\mathbb{N})$이다. $|\lambda| > 1$이면 $|v(n)| = |\lambda|^{n-1}$은 유계가 아니므로 $v \notin \ell^\infty(\mathbb{N})$이고, ℓᵖ (5)에 의해 $v$는 어느 $\ell^p(\mathbb{N})$에도 들지 않는다. $p < \infty$라 하자. $|v(n)|^p = (|\lambda|^p)^{n-1}$이므로, $|\lambda| < 1$이면 [[geometric-series|등비급수]]의 (2)에 의해 $v \in \ell^p(\mathbb{N})$이다. $|\lambda| = 1$이면 $|v(n)| = 1$이므로 ℓᵖ (4)의 (ii)와 (9)에 의해 $v \notin \ell^p(\mathbb{N})$이다.

**(8).** $k$에 대한 귀납법으로 $(\mathsf{S}_{-}^k x)(n) = x(n + k)$이고 $\lVert \mathsf{S}_{+}^k x \rVert_{\ell^p} = \lVert x \rVert_{\ell^p}$이다. 뒤의 등식에서 $\lVert \mathsf{S}_{+}^k \rVert_{\mathrm{op}} = 1$이다. 유계 작용소의 공간의 (2)의 (iv)에 의해 $\lVert \mathsf{S}_{-}^k \rVert_{\mathrm{op}} \le 1$이고, $\mathsf{S}_{-}^k e_{k+1} = e_1$이므로 등호가 성립한다.

$p < \infty$이고 $\varepsilon$이 양의 실수라 하자. c₀ (3)의 (ii)의 유한집합 $F_0 \subseteq \mathbb{N}$을 잡고, $F_0 \subseteq \{1, \dots, K\}$인 자연수 $K$를 잡는다. $k \ge K$이고 $E = \{1, \dots, k\}$이면 $\lVert x - x_E \rVert_{\ell^p} < \varepsilon$이다. $x_E(n + k) = 0$이므로 $\mathsf{S}_{-}^k x_E = 0$이고, $\lVert \mathsf{S}_{-}^k x \rVert_{\ell^p} = \lVert \mathsf{S}_{-}^k (x - x_E) \rVert_{\ell^p} \le \lVert x - x_E \rVert_{\ell^p} < \varepsilon$이다.
:::

## 예시와 반례

:::example[왼쪽 밀기의 고유벡터]
$\ell^2(\mathbb{N})$에서 $\lambda = 1/2$이면 고유벡터는 $v = (1, 1/2, 1/4, \dots)$입니다. 한 칸 당기면 $(1/2, 1/4, \dots) = v/2$입니다. $\lVert v \rVert_{\ell^2} = (1 - 1/4)^{-1/2} = 2/\sqrt{3}$입니다. 고유벡터이므로 $\mathsf{S}_{-}^k v = 2^{-k} v$이고, (8)이 말하는 대로 $0$으로 갑니다.
:::

:::counterexample[0 이 고윳값이 아닌데 전사가 아닌 곱셈 작용소]
$\ell^2(\mathbb{N})$에서 $a(n) = 1/n$이라 합시다. 모든 $a(n)$이 $0$이 아니므로 $\mathsf{M}_a$는 단사입니다. 그러나 $y(n) = 1/n$으로 정한 $y \in \ell^2(\mathbb{N})$는 상에 들지 않습니다. $\mathsf{M}_a x = y$이면 모든 $n$에서 $x(n) = 1$이어야 하는데 이 $x$는 $\ell^2(\mathbb{N})$에 들지 않습니다. 모든 $e_n$이 상에 들므로 상은 조밀하지만 전체는 아닙니다. $|a(n)| \ge c$가 모든 $n$에서 성립하는 $c > 0$이 없으므로 (2)와도 맞습니다. 유한차원에서는 단사인 선형사상 $V \to V$가 늘 전사입니다.
:::

:::counterexample[유계가 아닌 함수를 곱하기]
$a(n) = n$은 $\ell^\infty(\mathbb{N})$에 들지 않습니다. $x(n) = 1/n$은 $\ell^2(\mathbb{N})$의 원소인데 $ax$는 값이 모두 $1$이어서 $\ell^2(\mathbb{N})$에 들지 않습니다. $\mathrm{c}_{00}(\mathbb{N})$에서만 $a$를 곱하면 값은 $\ell^2(\mathbb{N})$에 들지만, $\lVert ae_n \rVert_{\ell^2} = n$이므로 (1)의 (iii)에서 요구하는 $c$가 없습니다.
:::

:::counterexample[ℓ^∞ 에서 되풀이한 왼쪽 밀기]
$x \in \ell^\infty(\mathbb{N})$의 값이 모두 $1$이면 모든 $k$에서 $\mathsf{S}_{-}^k x = x$이므로 $0$으로 가지 않습니다. (8)의 마지막 문장에 $p < \infty$가 필요합니다. (7)에서 본 대로 이 $x$는 $\lambda = 1$에 속하는 고유벡터입니다.
:::

## 확인 질문

:::check[$p < \infty$이고 $|\lambda| = 1$이면 $\lambda$는 $\mathsf{S}_{-}$의 고윳값이 아니다. 그러면 $\mathsf{S}_{-} - \lambda i_X$는 아래에서 어림되는가?]
아닙니다. $N$이 자연수일 때 $n \le N$이면 $x_N(n) = N^{-1/p} \lambda^{n-1}$, $n > N$이면 $x_N(n) = 0$이라 합시다. $\lVert x_N \rVert_{\ell^p} = 1$입니다. $\mathsf{S}_{-} x_N - \lambda x_N$은 $N$번째 좌표만 $0$이 아니고 그 값은 $-N^{-1/p} \lambda^N$이므로 노름은 $N^{-1/p}$입니다. 이 수는 얼마든지 작아지므로 아래에서 어림하는 상수가 없습니다. 등비수열을 길게 자른 벡터는 거의 고유벡터처럼 움직입니다.
:::

:::check[$\mathsf{S}_{+}$는 노름을 보존하고 $\ell^2(\mathbb{N})$에서는 (5)에 의해 $\langle \mathsf{S}_{+} x, \mathsf{S}_{+} y \rangle = \langle x, y \rangle$이다. $\mathsf{S}_{-}$도 내적을 보존하는가?]
보존하지 않습니다. $\mathsf{S}_{-} e_1 = 0$이므로 $\langle \mathsf{S}_{-} e_1, \mathsf{S}_{-} e_1 \rangle = 0$인데 $\langle e_1, e_1 \rangle = 1$입니다. $\mathsf{S}_{+}$가 보존하는 것은 $\langle \mathsf{S}_{+} x, \mathsf{S}_{+} y \rangle = \langle x, \mathsf{S}_{-} \mathsf{S}_{+} y \rangle$이고 $\mathsf{S}_{-} \mathsf{S}_{+} = i$이기 때문입니다. $\mathsf{S}_{-}$에서 같은 계산을 하면 $\mathsf{S}_{+} \mathsf{S}_{-}$가 나오고, 이것은 항등함수가 아닙니다.
:::
