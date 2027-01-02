---
title: 노름공간의 몫
title_en: Quotients of Normed Spaces
aliases: [몫공간의 노름, 몫노름, 노름공간의 몫공간, 바나흐 공간의 몫, quotient of a normed space, quotient norm, quotient Banach space]
kind: definition
field: functional-analysis
msc: ["46B25", "46B26", "46B99"]
level: grad
summary: 노름공간을 닫힌 부분공간으로 나눈 몫에 잉여류의 벡터의 노름의 하한으로 노름을 준다. 몫사상은 열린 공을 열린 공 위로 보내고, 부분공간에서 영인 유계 작용소는 노름을 지키며 몫으로 지나간다. 정렬 가분인 바나흐 공간의 몫은 바나흐 공간이고, 부분공간과 몫이 바나흐 공간이면 전체도 그렇다.
requires: [closed-sets-selection-theorem, well-orderably-separable-space, normed-space, banach-space, bounded-linear-operator, space-of-bounded-operators, quotient-module, quotient-topology, distance-to-a-set, cantor-complete-metric-space, absolutely-convergent-series-in-a-normed-space, cauchy-subsequence-and-limit, norms-on-finite-dimensional-spaces, finitely-supported-and-null-functions, lp-space-on-a-set, separable-normed-space, duals-of-lp-spaces]
sources:
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "norm_mk, norm_lt_iff, norm_normedMk, norm_lift_apply_le, Submodule.Quotient.completeSpace, Analysis/Normed/Group/Quotient.lean:162, 144, 313, 301, 431"
    checked: original
    note: "몫노름을 부분군까지의 거리로 적은 식, 노름이 조금 큰 대표, 몫사상의 노름, 몫으로 지나가는 사상의 노름을 형식으로 증명한다. (1)과 (2)가 이것에 해당한다. 몫의 완비를 가정 없이 진술한다. (3)은 정렬 가분을 가정한다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "6절 6.4.2 Lemma 와 증명 (p.29)"
    checked: original
    note: "모든 바나흐 공간이 단위구를 첨자로 한 ℓ¹ 공간의 몫이라는 것을 보인다. (6)은 첨자를 닫힌 단위 공으로 바꾸고 몫노름까지 맞춘 꼴이다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2절 2.1.1 과 2.1.2 Proposition, 2.1.3 (p.5)"
    checked: original
    note: "몫의 조밀한 부분집합을 원래 공간의 가산 집합으로 들어 올릴 수 있는지를 따로 물어야 한다고 적는다. 이 항목의 증명이 잉여류마다 대표를 정하는 방법을 밝혀 적는 까닭과 통한다."
  - ref: thill-normed-star-algebras
    loc: "§ 44. Quotient Spaces, (44.1), (44.2) Theorem 과 증명 (pp.189–190)"
    checked: original
    note: "몫노름의 정의와, 바나흐 공간의 몫이 바나흐 공간이라는 것((3)), 부분공간과 몫이 바나흐 공간이면 전체도 그렇다는 것((5))이 있다. 출처는 정렬 가분을 가정하지 않고 대표를 차례로 고른다."
  - ref: saito-bnb-theorem-and-minimum-modulus
    loc: "3절, 식 (15)–(17) (p.11)"
    checked: original
    note: "유계 작용소의 핵으로 나눈 몫의 노름과, 몫으로 지나가는 단사 작용소를 쓴다((2)의 M 이 핵인 경우)."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$와 노름공간, 열린 공 $B(x, r)$, 닫힌 공 $C(x, r)$는 [[normed-space|노름공간]], 거리 $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]], 잉여류 $x + M$과 벡터공간 $X/M$, 표준 준동형 $\pi_M$은 [[quotient-module|몫가군]]의 것이다. 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 바나흐 공간은 [[banach-space|바나흐 공간]]의 것이다.

**몫노름.** $X$가 $\mathbb{K}$ 위의 노름공간이고 $M$이 $X$의 닫힌 부분공간이라 하자. $\xi \in X/M$에 대하여
$$
\lVert \xi \rVert_{X/M} = \inf\{\lVert x \rVert_X : x \in \xi\}
$$
로 정한다. $x \in \xi$이면 이 수는 $\operatorname{dist}(x, M)$이다. 아래 (1)에 의해 이것은 $X/M$ 위의 노름이고, **몫노름**(quotient norm)이라 한다. 노름공간 $X/M$이라 하면 이 노름을 준 것이다.

다음이 성립한다. $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이고 $M$은 $X$의 닫힌 부분공간이다.

1. (노름과 몫사상)
   - (i) $\lVert \cdot \rVert_{X/M}$은 $X/M$ 위의 노름이다.
   - (ii) $\xi \in X/M$이고 $\varepsilon > 0$이 실수이면 $\lVert x \rVert_X < \lVert \xi \rVert_{X/M} + \varepsilon$인 $x \in \xi$가 있다. 모든 실수 $r > 0$에서 $\pi_M$은 $B(0_X, r)$을 $X/M$의 중심이 영벡터이고 반지름이 $r$인 열린 공 위로 보낸다.
   - (iii) $\pi_M \in \mathscr{L}(X, X/M)$이고, $M \ne X$이면 $\lVert \pi_M \rVert_{\mathrm{op}} = 1$이다. $M = X$이면 $X/M$은 영공간이다.
   - (iv) 몫노름이 정하는 $X/M$의 위상은 $\pi_M$이 정하는 [[quotient-topology|몫위상]]이다.
2. (몫으로 지나가는 작용소) $T \in \mathscr{L}(X, Y)$이고 $M \subseteq \operatorname{Ker} T$이면 $\widetilde{T} \circ \pi_M = T$인 함수 $\widetilde{T} : X/M \to Y$가 정확히 하나 있다. $\widetilde{T} \in \mathscr{L}(X/M, Y)$이고
   $$
   \lVert \widetilde{T} \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}
   $$
   이다. $S$를 $S \circ \pi_M$으로 보내는 사상은 $\mathscr{L}(X/M, Y)$에서 $\{T \in \mathscr{L}(X, Y) : M \subseteq \operatorname{Ker} T\}$로의 노름을 보존하는 전단사 선형사상이다.
3. (정렬 가분인 공간의 몫) $X$가 정렬 가분이면 $X/M$도 정렬 가분이다. 이에 더해 $X$가 바나흐 공간이면 $X/M$은 바나흐 공간이다.
4. (유한차원인 몫) $X/M$이 유한차원이면 $X/M$은 바나흐 공간이다. $X$에 대한 가정은 없다.
5. (부분공간과 몫에서 전체로) $M$과 $X/M$이 바나흐 공간이면 $X$는 바나흐 공간이다. 정렬 가분을 가정하지 않는다.
6. ($\ell^1$의 몫) $X$가 바나흐 공간이고 $C = C(0_X, 1)$이라 하자. 모든 $x \in C$에서 $Q e_x = x$인 $Q \in \mathscr{L}(\ell^1(C), X)$가 정확히 하나 있고, $\widetilde{Q} : \ell^1(C)/\operatorname{Ker} Q \to X$는 노름을 보존하는 전단사 선형사상이다. 여기서 $\ell^1(C)$와 $e_x$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 것이고 첨자의 집합이 $C$이다.
7. (가분인 경우) $X$가 가분이면 $X/M$은 가분이고, $X$가 가분인 바나흐 공간이면 $X/M$은 가분인 바나흐 공간이다. 다른 가정은 없다.
:::

:::english
$\mathbb{K}$, normed spaces, open balls $B(x, r)$ and closed balls $C(x, r)$, the distance $\operatorname{dist}$, cosets $x + M$, the vector space $X/M$ with its canonical map $\pi_M$, well-orderable separability and Banach spaces are as in their entries.

**Quotient norm.** Let $X$ be a normed space over $\mathbb{K}$ and $M$ a closed subspace of $X$. For $\xi \in X/M$ put
$$
\lVert \xi \rVert_{X/M} = \inf\{\lVert x \rVert_X : x \in \xi\}.
$$
If $x \in \xi$, this number is $\operatorname{dist}(x, M)$. By (1) below it is a norm on $X/M$, called the **quotient norm**. The normed space $X/M$ always carries this norm.

The following hold. $X$, $Y$ are normed spaces over $\mathbb{K}$ and $M$ is a closed subspace of $X$.

1. (The norm and the quotient map)
   - (i) $\lVert \cdot \rVert_{X/M}$ is a norm on $X/M$.
   - (ii) If $\xi \in X/M$ and $\varepsilon > 0$ is real, then there is $x \in \xi$ with $\lVert x \rVert_X < \lVert \xi \rVert_{X/M} + \varepsilon$. For every real $r > 0$, $\pi_M$ maps $B(0_X, r)$ onto the open ball of $X/M$ with centre the zero vector and radius $r$.
   - (iii) $\pi_M \in \mathscr{L}(X, X/M)$, and $\lVert \pi_M \rVert_{\mathrm{op}} = 1$ if $M \ne X$. If $M = X$, then $X/M$ is the zero space.
   - (iv) The topology of $X/M$ given by the quotient norm is the quotient topology determined by $\pi_M$.
2. (Operators factoring through the quotient) If $T \in \mathscr{L}(X, Y)$ and $M \subseteq \operatorname{Ker} T$, then there is exactly one function $\widetilde{T} : X/M \to Y$ with $\widetilde{T} \circ \pi_M = T$. Moreover $\widetilde{T} \in \mathscr{L}(X/M, Y)$ and
   $$
   \lVert \widetilde{T} \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}.
   $$
   The map taking $S$ to $S \circ \pi_M$ is a norm-preserving linear bijection from $\mathscr{L}(X/M, Y)$ onto $\{T \in \mathscr{L}(X, Y) : M \subseteq \operatorname{Ker} T\}$.
3. (Quotients of well-orderably separable spaces) If $X$ is well-orderably separable, so is $X/M$. If moreover $X$ is a Banach space, then $X/M$ is a Banach space.
4. (Finite-dimensional quotients) If $X/M$ is finite-dimensional, then $X/M$ is a Banach space. Nothing is assumed about $X$.
5. (From the subspace and the quotient to the whole space) If $M$ and $X/M$ are Banach spaces, then $X$ is a Banach space. Well-orderable separability is not assumed.
6. (Quotients of $\ell^1$) Let $X$ be a Banach space and $C = C(0_X, 1)$. There is exactly one $Q \in \mathscr{L}(\ell^1(C), X)$ with $Q e_x = x$ for all $x \in C$, and $\widetilde{Q} : \ell^1(C)/\operatorname{Ker} Q \to X$ is a norm-preserving linear bijection. Here $\ell^1(C)$ and $e_x$ are as in the entry on $\ell^p$ spaces over a set, with index set $C$.
7. (The separable case) If $X$ is separable, then $X/M$ is separable; if $X$ is a separable Banach space, then $X/M$ is a separable Banach space. No other assumption is made.
:::

## 직관

몫 $X/M$에서는 $M$의 방향으로 움직인 벡터들을 같은 것으로 봅니다. 평면을 한 직선으로 나누면 그 직선과 나란한 직선 하나하나가 몫의 벡터입니다. 그런 직선의 크기를 재는 자연스러운 수는 원점에서 직선까지의 거리입니다. 몫노름이 바로 그것입니다.

거리를 이루는 점이 직선 위에 있으면 그 점을 대표로 쓰면 되지만, 무한차원에서는 하한을 이루는 벡터가 없을 수 있습니다. 그래서 (1)의 (ii)는 하한보다 조금 큰 대표만 약속합니다. 이것으로 거의 모든 증명이 됩니다. 열린 공끼리는 꼭 맞고 닫힌 공끼리는 맞지 않을 수 있다는 차이도 여기서 생깁니다.

(3)에서 눈여겨볼 것은 가정입니다. 몫의 코시 수열에서 이웃한 항의 차이마다 대표를 하나씩 정해야 급수를 만들 수 있습니다. 대표를 무한히 많이 정하는 규칙이 있어야 하는데, 차이의 대표 가운데 노름이 작은 것 전체가 닫힌집합이므로 [[closed-sets-selection-theorem|닫힌집합에서 고르는 함수]]가 그 규칙을 줍니다.

(5)의 방향에서는 고를 것이 없습니다. 몫에서 점을 하나 찾고 그 대표를 하나 잡은 다음, $M$ 안에서 집합을 줄여 가며 점 하나를 더 찾으면 됩니다. 대표는 한 번만 고릅니다.

## 증명

:::idea
모든 것이 "노름이 하한보다 조금 큰 대표가 있다"에서 나온다. 완비를 보일 때는 (3)에서는 급수를 들어 올리고, (5)에서는 줄어드는 집합을 몫으로 내려 한 점을 찾은 뒤 부분공간 안에서 나머지를 맞춘다.
:::

:::hint
(5)에서 $X$의 줄어드는 닫힌집합 $K_n$을 $X/M$으로 보내면 공통점 $x_0 + M$의 후보가 하나 나온다. $x_0 + m$이 $K_n$에 가까운 $m \in M$은 얼마나 퍼져 있는가?
:::

:::proof
$x \in \xi$이면 $\xi = \{x - m : m \in M\}$이므로 $\lVert \xi \rVert_{X/M} = \operatorname{dist}(x, M)$이다.

**(1).** (i) $\lVert x + M \rVert_{X/M} = 0$인 것은 점과 집합 사이의 거리의 (5)에 의해 $x \in M$일 때, 곧 $x + M$이 영벡터일 때이다. $\alpha \ne 0$이면 $\alpha \xi = \{\alpha x : x \in \xi\}$이므로 $\lVert \alpha \xi \rVert_{X/M} = |\alpha|\,\lVert \xi \rVert_{X/M}$이고, $\alpha = 0$이면 양쪽이 $0$이다. $x \in \xi$, $y \in \eta$이면 $x + y \in \xi + \eta$이므로 $\lVert \xi + \eta \rVert_{X/M} \le \lVert x \rVert_X + \lVert y \rVert_X$이고, $x$와 $y$에 대하여 하한을 잡으면 삼각부등식이 된다.

(ii) 앞의 말은 하한의 뜻이다. $\lVert x \rVert_X < r$이면 $\lVert \pi_M x \rVert_{X/M} \le \lVert x \rVert_X < r$이다. 거꾸로 $\lVert \xi \rVert_{X/M} < r$이면 $\varepsilon = r - \lVert \xi \rVert_{X/M}$으로 두어 $\lVert x \rVert_X < r$인 $x \in \xi$를 얻고 $\pi_M x = \xi$이다.

(iii) $\pi_M$은 선형이고 $\lVert \pi_M x \rVert_{X/M} \le \lVert x \rVert_X$이므로 $\lVert \pi_M \rVert_{\mathrm{op}} \le 1$이다. $M \ne X$이면 $\lVert \xi \rVert_{X/M} = 1$인 $\xi$가 있다. $\varepsilon > 0$에 대하여 $\lVert x \rVert_X < 1 + \varepsilon$인 $x \in \xi$를 잡으면 $1 = \lVert \pi_M x \rVert_{X/M} \le \lVert \pi_M \rVert_{\mathrm{op}}(1 + \varepsilon)$이므로 $\lVert \pi_M \rVert_{\mathrm{op}} \ge 1$이다.

(iv) $V$가 몫노름의 열린집합이면 $\pi_M$이 연속이므로 $\pi_M^{-1}(V)$는 열린집합이다. 거꾸로 $\pi_M^{-1}(V)$가 열린집합이고 $\pi_M x \in V$라 하자. $B(x, r) \subseteq \pi_M^{-1}(V)$인 $r > 0$이 있고, (ii)에 의해 $\pi_M(B(x, r))$은 중심이 $\pi_M x$이고 반지름이 $r$인 열린 공이며 $V$에 포함된다. 따라서 $V$는 몫노름의 열린집합이다.

**(2).** $x + M = y + M$이면 $x - y \in M$이므로 $Tx = Ty$이다. 그래서 $\widetilde{T}(x + M) = Tx$는 잘 정해지고, 그런 함수는 이것뿐이며 선형이다. 모든 $x \in \xi$에서 $\lVert \widetilde{T} \xi \rVert_Y = \lVert Tx \rVert_Y \le \lVert T \rVert_{\mathrm{op}} \lVert x \rVert_X$이므로 하한을 잡으면 $\lVert \widetilde{T} \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}}$이다. 거꾸로 $\lVert T \rVert_{\mathrm{op}} \le \lVert \widetilde{T} \rVert_{\mathrm{op}} \lVert \pi_M \rVert_{\mathrm{op}} \le \lVert \widetilde{T} \rVert_{\mathrm{op}}$이다.

$S \in \mathscr{L}(X/M, Y)$이면 $S \circ \pi_M$은 유계이고 $M$에서 $0$이며, $S$는 $S \circ \pi_M$에서 위와 같이 얻는 함수이다. 따라서 마지막 문장이 성립한다.

**(3).** $\pi_M$이 연속인 전사이므로 정렬 가분 공간의 (3)의 (ii)에 의해 $X/M$은 정렬 가분이다. $X$가 바나흐 공간이라 하자. 닫힌집합에서 고르는 함수의 (4)에 의해 $X/M$이 완비인 것만 보이면 된다.

$(\zeta_n)$이 $X/M$의 코시 수열이라 하자. $n_0 = 0$으로 두고, 자연수 $k$마다 $n_k$를 $n_{k-1}$보다 크고 모든 $i, j \ge n_k$에서 $\lVert \zeta_i - \zeta_j \rVert_{X/M} < 2^{-k}$인 가장 작은 자연수로 정한다. $z_k = \zeta_{n_k}$로 두면 $\lVert z_{k+1} - z_k \rVert_{X/M} < 2^{-k}$이다.
$$
\begin{aligned}
&F_k = \{x \in z_{k+1} - z_k : \\
&\qquad\qquad \lVert x \rVert_X \le 2^{-k}\}
\end{aligned}
$$
은 (1)의 (ii)에 의해 공집합이 아니고, 잉여류가 닫힌집합이므로 $X$의 닫힌집합이다. 닫힌집합에서 고르는 함수의 (1)의 $c$로 $x_k = c(F_k)$라 하자. $\sum_k \lVert x_k \rVert_X$가 수렴하므로 [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 (1)에 의해 $x_k$의 급수는 어떤 $s \in X$로 수렴한다.
$$
\pi_M\Bigl(\sum_{k=1}^{K} x_k\Bigr) = z_{K+1} - z_1
$$
이고 $\pi_M$이 연속이므로 $(z_k)$는 $z_1 + \pi_M s$로 수렴한다. 수렴하는 부분수열을 가진 코시 수열은 수렴하므로([[cauchy-subsequence-and-limit|코시 수열의 부분수열과 극한]]의 (2)) $(\zeta_n)$은 수렴한다.

**(4).** [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)이다.

**(5).** $(K_n)$이 $X$의 공집합이 아니고 유계인 닫힌집합의 감소하는 수열이고 $\operatorname{diam} K_n$이 $0$으로 수렴한다고 하자. $\pi_M$이 $1$-립시츠이므로 $\pi_M(K_n)$은 $X/M$의 공집합이 아닌 유계 집합의 감소하는 수열이고 $\operatorname{diam} \pi_M(K_n) \le \operatorname{diam} K_n$이다. [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (1)의 (i)에 의해 모든 $n$에서 $\pi_M(K_n)$의 폐포에 드는 점이 있다. 그 점의 대표를 하나 잡아 $x_0$이라 하자.
$$
\begin{aligned}
&A_n = \{m \in M : \\
&\qquad \operatorname{dist}(x_0 + m, K_n) \le 1/n\}
\end{aligned}
$$
으로 둔다.

- *공집합이 아니다.* $\lVert \pi_M(x_0) - \pi_M(k) \rVert_{X/M} < 1/n$인 $k \in K_n$이 있고, (1)의 (ii)에 의해 $\lVert x_0 - k + m \rVert_X < 1/n$인 $m \in M$이 있다. 이 $m$은 $A_n$에 든다.
- *닫힌집합이고 감소한다.* $\operatorname{dist}(\cdot, K_n)$이 연속이므로 $A_n$은 $M$의 닫힌집합이다. $K_{n+1} \subseteq K_n$이므로 $\operatorname{dist}(x_0 + m, K_n) \le \operatorname{dist}(x_0 + m, K_{n+1})$이고 $A_{n+1} \subseteq A_n$이다.
- *지름.* $m, m' \in A_n$이고 $\delta > 0$이면 $x_0 + m$과 $x_0 + m'$에서 각각 거리가 $1/n + \delta$보다 작은 $K_n$의 점이 있으므로 $\lVert m - m' \rVert_X \le 2/n + 2\delta + \operatorname{diam} K_n$이다. 따라서 $A_n$은 유계이고 $\operatorname{diam} A_n \le 2/n + \operatorname{diam} K_n$이다.

$M$이 칸토어 완비이므로 모든 $A_n$에 드는 $m \in M$이 있다. $N$을 고정하면 $n \ge N$인 모든 $n$에서 $\operatorname{dist}(x_0 + m, K_N) \le \operatorname{dist}(x_0 + m, K_n) \le 1/n$이므로 $\operatorname{dist}(x_0 + m, K_N) = 0$이고, $K_N$이 닫힌집합이므로 $x_0 + m \in K_N$이다. 따라서 $X$는 칸토어 완비이다.

**(6).** $y \in \mathrm{c}_{00}(C)$이고 $F$가 $y$가 $0$이 아닌 점 전체의 집합이면
$$
\begin{aligned}
\Bigl\lVert \sum_{x \in F} y(x)\,x \Bigr\rVert_X &\le \sum_{x \in F} |y(x)| \\
&= \lVert y \rVert_{\ell^1}
\end{aligned}
$$
이다. [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (5)의 (ii)에 의해 $Q$가 정확히 하나 있고 $\lVert Q \rVert_{\mathrm{op}} \le 1$이다. (2)에 의해 $\lVert \widetilde{Q} \rVert_{\mathrm{op}} \le 1$이고, 핵으로 나누었으므로 $\widetilde{Q}$는 단사이다. $x \in X$가 영벡터가 아니면 $u = \lVert x \rVert_X^{-1} x \in C$이고 $y = \lVert x \rVert_X\,e_u$는 $Qy = x$, $\lVert y \rVert_{\ell^1} = \lVert x \rVert_X$를 만족한다. 따라서 $\widetilde{Q}$는 전사이고, $\widetilde{Q} \xi = x$인 $\xi = y + \operatorname{Ker} Q$에서 $\lVert \xi \rVert \le \lVert y \rVert_{\ell^1} = \lVert x \rVert_X = \lVert \widetilde{Q} \xi \rVert_X \le \lVert \xi \rVert$이다.

**(7).** $\pi_M$이 연속인 전사이므로 [[separable-normed-space|가분 거리공간]]의 (3)의 (i)에 의해 $X/M$은 가분이다. 가분이면 정렬 가분이므로 나머지는 (3)에서 나온다.
:::

## 예시와 반례

:::example[유계 수열을 $0$으로 가는 수열로 나누기]
$X = \ell^\infty(\mathbb{N})$, $M = \mathrm{c}_0(\mathbb{N})$이면 몫노름은 꼬리의 상한의 극한
$$
\lVert x + M \rVert_{X/M} = \lim_{n \to \infty} \sup_{k \ge n} |x(k)|
$$
입니다. $x$의 처음 $n$개의 항만 남긴 수열을 $x$에서 빼면 노름이 $\sup_{k > n} |x(k)|$가 되므로 왼쪽이 오른쪽 이하입니다. 거꾸로 $y \in M$이면 $k$가 클 때 $|y(k)|$가 작으므로 $\lVert x - y \rVert_{\ell^\infty}$는 오른쪽의 극한 이상입니다. 몫의 벡터는 수열에서 먼 곳의 모습만 기억합니다.
:::

:::example[한 점에서의 값]
$X = C([0, 1], \mathbb{K})$에 고른 노름을 주고 $M = \{f \in X : f(0) = 0\}$이라 합시다. $f$를 $f(0)$으로 보내는 범함수는 노름이 $1$이고 핵이 $M$입니다. (2)에 의해 이 범함수는 노름이 $1$인 선형사상 $X/M \to \mathbb{K}$로 지나가고, $X/M$이 1차원이므로 $\lVert f + M \rVert_{X/M} = |f(0)|$입니다. 상수함수 $f(0)$이 노름이 가장 작은 대표입니다.
:::

:::counterexample[닫힌 공은 닫힌 공 위로 가지 않을 수 있다]
$X = \mathrm{c}_0(\mathbb{N})$에서 $\varphi(x) = \sum_{k} 2^{-k} x(k)$라 하고 $M = \operatorname{Ker} \varphi$라 합시다. [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (4)에 의해 $\lVert \varphi \rVert_{\mathrm{op}} = \sum_k 2^{-k} = 1$입니다. 그러므로 $\varphi(x) = 1$인 벡터 전체로 된 잉여류 $\xi$의 몫노름은 $1$입니다. 그런데 $\lVert x \rVert_{\ell^\infty} \le 1$인 $x \in X$에서는 $|x(k)| < 1$인 $k$가 있으므로 $|\varphi(x)| < 1$입니다. $\xi$에는 노름이 $1$ 이하인 대표가 없고, $\pi_M(C(0_X, 1))$은 $X/M$의 닫힌 단위 공보다 작습니다.
:::

:::counterexample[닫히지 않은 부분공간]
$X = \mathrm{c}_0(\mathbb{N})$, $M = \mathrm{c}_{00}(\mathbb{N})$이면 $M$은 $X$에서 조밀하므로 모든 $x \in X$에서 $\operatorname{dist}(x, M) = 0$입니다. $M \ne X$이므로 영벡터가 아닌 잉여류의 값도 $0$이 되어 노름이 아닙니다. $M$이 닫힌집합이라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$M = \{0_X\}$일 때 몫노름은 무엇인가? $M$이 유한차원이면 잉여류마다 노름이 가장 작은 대표가 있는가?]
$M = \{0_X\}$이면 잉여류가 한 점 집합 $\{x\}$이므로 몫노름은 $\lVert x \rVert_X$입니다. $M$이 유한차원이면 있습니다. 유한차원 공간의 노름의 (6)에 의해 $\lVert x - m \rVert_X = \operatorname{dist}(x, M)$인 $m \in M$이 있고, $x - m$이 그런 대표입니다.
:::

:::check[노름공간 $X$의 닫힌 부분공간 $M$이 바나흐 공간이고 $X/M$이 유한차원이면 $X$는 바나흐 공간인가?]
그렇습니다. (4)에 의해 $X/M$이 바나흐 공간이므로 (5)를 쓸 수 있습니다.
:::
