---
title: 가역인 작용소와 노이만 급수
title_en: Invertible Operators and the Neumann Series
aliases: [가역인 유계 작용소, 가역 작용소, 작용소의 노이만 급수, 역작용소의 연속, invertible bounded operator, Neumann series of an operator]
kind: theorem
field: functional-analysis
msc: ["47A05", "47A10", "46B28"]
level: undergrad
summary: 노름공간 위의 유계 작용소가 유계인 역을 가지면 가역이라 한다. 바나흐 공간에서 노름이 1보다 작은 작용소를 항등함수에서 뺀 것은 가역이고 그 역은 거듭제곱의 급수임을 증명한다. 가역인 작용소를 조금 바꾸어도 가역이고 역은 연속으로 변한다는 것을 어림과 함께 얻는다.
requires: [normed-space, banach-space, bounded-linear-operator, space-of-bounded-operators, operators-bounded-below, norms-on-finite-dimensional-spaces, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, absolutely-convergent-series-in-a-normed-space, hilbert-space, hilbert-space-adjoint, open-set-in-metric-space, continuity-in-metric-spaces, dense-subset, injective-surjective-bijective, neumann-series-of-a-matrix, limit-of-matrix-sequence, power-of-linear-map, operators-on-sequence-spaces, finitely-supported-and-null-functions, lp-space-on-a-set]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "6.1.1 과 6.1.2 의 가역에 관한 부분: 가역의 정의와 밀기 작용소의 예 (p.136), Theorem 6.1 (pp.136–137), Theorem 6.2 와 증명, 식 (6.1.2) (p.137), Neumann series 라는 이름과 Corollary 6.1 (p.138); 3.9.1, Theorem 3.20 의 (iv) (p.85)"
    checked: original
    note: "출처는 단위원이 있는 바나흐 대수의 원소에 대하여 말하고, 유계 작용소의 대수를 예로 든다. 이 항목은 작용소만 다룬다. Theorem 6.1 이 (2)의 (i)과 (ii), Theorem 6.2 의 증명의 앞부분이 (3)이고 뒷부분이 (5)이다. (5)의 어림의 상수는 출처의 증명에 나오는 급수를 어림한 것이다. Corollary 6.1 은 가역인 작용소에서 스펙트럼까지의 거리로 같은 사실을 적는다. p.136 의 예는 ℓ²(ℕ) 의 밀기 작용소가 한쪽 역만 갖는다는 것이고, 반례 '한쪽 역만 있는 밀기 작용소'와 같다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/Normed/Algebra/Spectrum.lean, isOpen_resolventSet :299, mem_resolventSet_of_norm_lt :305"
    checked: original
    note: "앞의 것은 (5)의 열린집합에 관한 말에서, 뒤의 것은 (4)에서 나오는 사실이다. 파일은 완비인 노름 대수의 원소에 대하여 적는다."
  - ref: lebl-basic-analysis-2
    loc: "8.2절 Analysis with vector spaces, 8.2.1소절 Norms, Proposition 8.2.6 과 증명 (pp.23–24); 8.2.4소절 Exercises, Exercise 8.2.16 (p.33)"
    checked: original
    note: "유한차원 노름공간 위의 가역인 작용소 A 에서 ‖A − B‖ < 1/‖A⁻¹‖ 이면 B 도 가역이고, 가역인 작용소 전체가 열린집합이며 역을 취하는 사상이 연속이라는 명제로 (5)의 유한차원인 경우이다. 출처는 급수를 쓰지 않고 B 가 단사임을 어림으로 보인다. Exercise 8.2.16 의 a)는 ℝⁿ 에서 그 부등식을 등호로 바꾸면 가역이 아닌 B 가 있다는 것을 보이라는 문제로, 등호인 경우를 묻는 확인 질문과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$, 노름공간과 급수의 합 $\sum_{n=m}^{\infty}$는 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]]의 것이다. $\mathscr{L}(X)$와 합성 $ST$, 거듭제곱 $T^k$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 영사상 $o$와 항등함수 $i_X$, 행렬이 정하는 사상 $T_Q$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 아래에서 어림된다는 것은 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]], 절대수렴은 [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 것이다. $X$는 $\mathbb{K}$ 위의 노름공간이고 $S, T, R \in \mathscr{L}(X)$이다.

**가역인 작용소.** $T$가 **가역**(invertible)인 것은 정확히 $AT = TA = i_X$인 $A \in \mathscr{L}(X)$가 있을 때이다.

다음이 성립한다.

1. (가역의 뜻)
   - (i) $T$가 가역인 것은 정확히 $T$가 전단사이고 역함수 $T^{-1}$이 유계 작용소일 때이다. 이때 정의의 $A$는 $T^{-1}$ 하나이다.
   - (ii) $X$가 바나흐 공간이면, $T$가 가역인 것은 정확히 $T$가 아래에서 어림되고 $\operatorname{Ran} T$가 $X$에서 [[dense-subset|조밀]]할 때이다.
   - (iii) $X$가 유한차원이면, $T$가 가역인 것, 단사인 것, 전사인 것은 서로 같은 말이다.
2. (곱과 역)
   - (i) $S$, $T$가 가역이면 $ST$와 $T^{-1}$도 가역이고 $(ST)^{-1} = T^{-1}S^{-1}$, $(T^{-1})^{-1} = T$이다. $\alpha \in \mathbb{K}$이고 $\alpha \ne 0$이면 $\alpha T$는 가역이고 역은 $\alpha^{-1}T^{-1}$이다.
   - (ii) $ST = TS$이고 $ST$가 가역이면 $S$와 $T$는 둘 다 가역이다.
   - (iii) $H$가 [[hilbert-space|힐베르트 공간]]이고 $T \in \mathscr{L}(H)$이면, $T$가 가역인 것은 정확히 [[hilbert-space-adjoint|수반작용소]] $T^*$가 가역일 때이다. 이때 $(T^*)^{-1} = (T^{-1})^*$이다.
3. (**노이만 급수**, Neumann series) $X$가 바나흐 공간이라 하자.
   - (i) $n \ge 0$에서 정해진 실수 $\lVert R^n \rVert_{\mathrm{op}}$의 급수가 수렴하면, $i_X - R$는 가역이고 $\mathscr{L}(X)$에서
     $$
     (i_X - R)^{-1} = \sum_{n=0}^{\infty} R^n
     $$
     이다.
   - (ii) $\lVert R \rVert_{\mathrm{op}} < 1$이면 (i)의 가정이 성립하고, $0$ 이상인 모든 정수 $N$에서
     $$
     \begin{aligned}
     &\lVert (i_X - R)^{-1} \rVert_{\mathrm{op}} \\
     &\quad \le \frac{1}{1 - \lVert R \rVert_{\mathrm{op}}}, \\
     &\Bigl\lVert (i_X - R)^{-1} - \sum_{n=0}^{N} R^n \Bigr\rVert_{\mathrm{op}} \\
     &\quad \le \frac{\lVert R \rVert_{\mathrm{op}}^{N+1}}{1 - \lVert R \rVert_{\mathrm{op}}}
     \end{aligned}
     $$
     이다.
   - (iii) $\lVert R^k \rVert_{\mathrm{op}} < 1$인 자연수 $k$가 있으면 $i_X - R$는 가역이다.
4. ($\lambda i_X - T$) $X$가 바나흐 공간이고 $\lambda \in \mathbb{K}$, $\lambda \ne 0$이라 하자.
   - (i) $n \ge 0$에서 정해진 실수 $|\lambda|^{-n}\, \lVert T^n \rVert_{\mathrm{op}}$의 급수가 수렴하면 $\lambda i_X - T$는 가역이고 그 역은 $\sum_{n=0}^{\infty} \lambda^{-n-1}\, T^n$이다.
   - (ii) $|\lambda| > \lVert T \rVert_{\mathrm{op}}$이면 (i)의 가정이 성립하고 $\lVert (\lambda i_X - T)^{-1} \rVert_{\mathrm{op}} \le (|\lambda| - \lVert T \rVert_{\mathrm{op}})^{-1}$이다.
5. (조금 바꾸기) $X$가 바나흐 공간이고 $T$가 가역이며 $r = \lVert T^{-1} \rVert_{\mathrm{op}} \lVert S - T \rVert_{\mathrm{op}} < 1$이면 $S$는 가역이고
   $$
   \begin{aligned}
   \lVert S^{-1} \rVert_{\mathrm{op}} &\le \frac{\lVert T^{-1} \rVert_{\mathrm{op}}}{1 - r}, \\
   \lVert S^{-1} - T^{-1} \rVert_{\mathrm{op}} &\le \frac{r\, \lVert T^{-1} \rVert_{\mathrm{op}}}{1 - r}
   \end{aligned}
   $$
   이다. 따라서 가역인 작용소 전체의 집합은 $\mathscr{L}(X)$의 [[open-set-in-metric-space|열린집합]]이고, 그 집합에서 $T$를 $T^{-1}$로 보내는 사상은 연속이다.
6. (행렬의 노이만 급수와의 관계) $d$가 자연수이고 $Q$가 $d \times d$ 실행렬이며 $\mathbb{R}^d$에 표준내적의 노름을 주자. $\lVert T_Q \rVert_{\mathrm{op}} < 1$이면 행렬열 $(Q^n)_{n \ge 0}$은 영행렬로 수렴하고, [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 (2)의 합 $\sum_{n=0}^{\infty} Q^n = (I_d - Q)^{-1}$이 정하는 사상은 (3)의 합 $\sum_{n=0}^{\infty} (T_Q)^n$과 같다. $d \ge 2$이면, $(Q^n)_{n \ge 0}$이 영행렬로 수렴하지만 $\lVert T_Q \rVert_{\mathrm{op}} \ge 1$인 $Q$가 있다.
:::

:::english
$\mathbb{K}$, normed spaces and the sum $\sum_{n=m}^{\infty}$ of a series are as in the entry on normed spaces, and Banach spaces are as in the entry on Banach spaces. $\mathscr{L}(X)$, the composition $ST$ and the powers $T^k$ are as in the entry on the space of bounded operators, $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm, the zero map $o$, the identity function $i_X$ and the map $T_Q$ determined by a matrix are as in the entry on matrices and linear maps over a field, being bounded below is as in the entry on operators bounded below, and absolute convergence is as in the entry on absolutely convergent series in a normed space. $X$ is a normed space over $\mathbb{K}$ and $S, T, R \in \mathscr{L}(X)$.

**Invertible operators.** $T$ is **invertible** exactly when there is $A \in \mathscr{L}(X)$ with $AT = TA = i_X$.

The following hold.

1. (Meaning of invertibility)
   - (i) $T$ is invertible exactly when $T$ is a bijection and its inverse $T^{-1}$ is a bounded operator. In that case $T^{-1}$ is the only $A$ as in the definition.
   - (ii) If $X$ is a Banach space, then $T$ is invertible exactly when $T$ is bounded below and $\operatorname{Ran} T$ is dense in $X$.
   - (iii) If $X$ is finite-dimensional, then being invertible, being injective and being surjective are equivalent for $T$.
2. (Products and inverses)
   - (i) If $S$, $T$ are invertible, then so are $ST$ and $T^{-1}$, with $(ST)^{-1} = T^{-1}S^{-1}$ and $(T^{-1})^{-1} = T$. If $\alpha \in \mathbb{K}$ and $\alpha \ne 0$, then $\alpha T$ is invertible with inverse $\alpha^{-1}T^{-1}$.
   - (ii) If $ST = TS$ and $ST$ is invertible, then $S$ and $T$ are both invertible.
   - (iii) If $H$ is a Hilbert space and $T \in \mathscr{L}(H)$, then $T$ is invertible exactly when its adjoint $T^*$ is invertible. In that case $(T^*)^{-1} = (T^{-1})^*$.
3. (**Neumann series**) Let $X$ be a Banach space.
   - (i) If the series of the real numbers $\lVert R^n \rVert_{\mathrm{op}}$, defined for $n \ge 0$, converges, then $i_X - R$ is invertible and in $\mathscr{L}(X)$
     $$
     (i_X - R)^{-1} = \sum_{n=0}^{\infty} R^n.
     $$
   - (ii) If $\lVert R \rVert_{\mathrm{op}} < 1$, then the assumption of (i) holds, and for every integer $N \ge 0$
     $$
     \begin{aligned}
     &\lVert (i_X - R)^{-1} \rVert_{\mathrm{op}} \\
     &\quad \le \frac{1}{1 - \lVert R \rVert_{\mathrm{op}}}, \\
     &\Bigl\lVert (i_X - R)^{-1} - \sum_{n=0}^{N} R^n \Bigr\rVert_{\mathrm{op}} \\
     &\quad \le \frac{\lVert R \rVert_{\mathrm{op}}^{N+1}}{1 - \lVert R \rVert_{\mathrm{op}}}.
     \end{aligned}
     $$
   - (iii) If there is a natural number $k$ with $\lVert R^k \rVert_{\mathrm{op}} < 1$, then $i_X - R$ is invertible.
4. ($\lambda i_X - T$) Let $X$ be a Banach space and $\lambda \in \mathbb{K}$, $\lambda \ne 0$.
   - (i) If the series of the real numbers $|\lambda|^{-n}\, \lVert T^n \rVert_{\mathrm{op}}$, defined for $n \ge 0$, converges, then $\lambda i_X - T$ is invertible and its inverse is $\sum_{n=0}^{\infty} \lambda^{-n-1}\, T^n$.
   - (ii) If $|\lambda| > \lVert T \rVert_{\mathrm{op}}$, then the assumption of (i) holds and $\lVert (\lambda i_X - T)^{-1} \rVert_{\mathrm{op}} \le (|\lambda| - \lVert T \rVert_{\mathrm{op}})^{-1}$.
5. (Small changes) If $X$ is a Banach space, $T$ is invertible and $r = \lVert T^{-1} \rVert_{\mathrm{op}} \lVert S - T \rVert_{\mathrm{op}} < 1$, then $S$ is invertible and
   $$
   \begin{aligned}
   \lVert S^{-1} \rVert_{\mathrm{op}} &\le \frac{\lVert T^{-1} \rVert_{\mathrm{op}}}{1 - r}, \\
   \lVert S^{-1} - T^{-1} \rVert_{\mathrm{op}} &\le \frac{r\, \lVert T^{-1} \rVert_{\mathrm{op}}}{1 - r}.
   \end{aligned}
   $$
   Hence the set of all invertible operators is an open set of $\mathscr{L}(X)$, and the map sending $T$ to $T^{-1}$ on that set is continuous.
6. (Relation to the Neumann series of a matrix) Let $d$ be a natural number, $Q$ a $d \times d$ real matrix, and give $\mathbb{R}^d$ the norm of its standard inner product. If $\lVert T_Q \rVert_{\mathrm{op}} < 1$, then the sequence of matrices $(Q^n)_{n \ge 0}$ converges to the zero matrix, and the map determined by the sum $\sum_{n=0}^{\infty} Q^n = (I_d - Q)^{-1}$ of (2) of the entry on the Neumann series of a matrix equals the sum $\sum_{n=0}^{\infty} (T_Q)^n$ of (3). If $d \ge 2$, there is a $Q$ such that $(Q^n)_{n \ge 0}$ converges to the zero matrix but $\lVert T_Q \rVert_{\mathrm{op}} \ge 1$.
:::

## 직관

$|h| < 1$인 수에서 $\frac{1}{1 - h} = 1 + h + h^2 + \cdots$입니다. 노이만 급수는 수 $h$의 자리에 작용소 $R$를 넣은 것입니다. 방정식 $x - Rx = y$로 읽으면 뜻이 더 잘 보입니다. 이 식은 $x = y + Rx$이고, 오른쪽의 $x$에 다시 이 식을 넣기를 거듭하면 $x = y + Ry + R^2y + \cdots$가 됩니다. $R$를 거듭할수록 남는 항이 작아지면 이 과정이 해에 다가갑니다.

이 급수가 주는 가장 큰 이득은 가역이 안정된 성질이라는 것입니다. 가역인 작용소를 조금 바꾸면 여전히 가역이고, 얼마나 바꾸어도 되는지는 역의 노름이 알려 줍니다. 역의 노름이 크면, 곧 $T$가 어떤 단위벡터를 거의 $0$으로 보내면, 조금만 바꾸어도 가역이 깨질 수 있습니다.

"유계인 역"이라는 조건은 정의에 들어 있습니다. 완비가 아닌 공간에서는 전단사인데 역이 유계가 아닌 유계 작용소가 있습니다. $\ell^2$의 노름을 준 $\mathrm{c}_{00}(\mathbb{N})$에서 $n$번째 좌표를 $\frac{1}{n}$배 하는 사상이 그렇습니다. 역은 $e_n$을 $n e_n$으로 보냅니다.

## 증명

:::idea
부분합 $S_N = i_X + R + \cdots + R^N$은 $(i_X - R)S_N = S_N(i_X - R) = i_X - R^{N+1}$을 만족한다. $\mathscr{L}(X)$가 바나흐 공간이므로 절대수렴하는 급수가 합을 갖고, $N$을 키우면 그 합이 역이 된다. (5)는 $S = T(i_X - T^{-1}(T - S))$로 써서 (3)으로 옮긴다.
:::

:::hint
(2)의 (ii)에서는 $A = (ST)^{-1}$로 두고 $S$의 왼쪽 역과 오른쪽 역을 하나씩 찾으라.
:::

:::hint
(3)의 (iii)에서는 $i_X - R^k$를 $i_X - R$와 다른 작용소의 곱으로 쓰라.
:::

:::proof
작용소의 곱에 관한 계산 법칙은 체 위의 행렬과 선형사상의 (2)이고, 작용소 노름의 부등식은 [[space-of-bounded-operators|유계 작용소의 공간]]의 (2)이다.

**(1).** (i) $AT = i_X$이면 $T$는 단사이고 $TA = i_X$이면 전사이다. 이때 $A = T^{-1}$이다. 거꾸로 $T$가 전단사이고 $T^{-1}$이 유계이면 $A = T^{-1}$로 두면 된다. (ii)는 (i)과 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 (4)이다. (iii) $X$가 유한차원이면 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 단사, 전사, 전단사가 서로 같은 말이고, 전단사이면 $T^{-1}$은 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 유계이다.

**(2).** (i) $T^{-1}S^{-1}$은 유계 작용소이고 $ST$의 양쪽에서 곱하면 $i_X$가 된다. 나머지도 곱해 보면 된다. (ii) $A = (ST)^{-1}$이라 하자. $S(TA) = i_X$이고 $(AT)S = A(TS) = A(ST) = i_X$이다. 따라서
$$
AT = (AT)\,S(TA) = TA
$$
이고, 이 작용소가 $S$의 역이다. $S$와 $T$의 자리를 바꾸면 $T$도 가역이다. (iii) $T$가 가역이면 수반작용소의 (6)에 의해 $T^*$도 가역이고 등식이 성립한다. $T^*$가 가역이면 $(T^*)^* = T$도 가역이다.

**(3).** 유계 작용소의 공간의 (5)에 의해 $\mathscr{L}(X)$는 바나흐 공간이다. $S_N = \sum_{n=0}^{N} R^n$으로 두면, 항을 펼쳐
$$
\begin{aligned}
(i_X - R)S_N &= S_N(i_X - R) \\
&= i_X - R^{N+1}
\end{aligned}
$$
이다. (i) 가정에 의해 $R^n$의 급수는 절대수렴하므로 [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 (1)에 의해 합 $A \in \mathscr{L}(X)$를 갖는다. 수렴하는 급수의 항은 $0$으로 가므로([[normed-space|노름공간]]의 (8)) $R^{N+1}$은 $o$로 수렴한다. 유계 작용소의 공간의 (2)의 (iii)에 의해 곱은 극한과 바꿀 수 있으므로 $(i_X - R)A = A(i_X - R) = i_X$이다.

(ii) $\lVert R^n \rVert_{\mathrm{op}} \le \lVert R \rVert_{\mathrm{op}}^n$이므로 절대수렴하는 급수의 (3)에 의해 가정이 성립하고, 같은 항목의 (2)와 (3)에 의해 합의 노름은 $(1 - \lVert R \rVert_{\mathrm{op}})^{-1}$ 이하이다. $n \ge N + 1$인 항의 합에는 $\lVert R^n \rVert_{\mathrm{op}} \le \lVert R \rVert_{\mathrm{op}}^{N+1} \lVert R \rVert_{\mathrm{op}}^{n-N-1}$을 쓴다.

(iii) $S_{k-1}(i_X - R) = (i_X - R)S_{k-1} = i_X - R^k$이고 오른쪽은 (ii)에 의해 가역이다. (2)의 (ii)에 의해 $i_X - R$도 가역이다.

**(4).** $R = \lambda^{-1}T$로 두면 $\lambda i_X - T = \lambda(i_X - R)$이고 $\lVert R^n \rVert_{\mathrm{op}} = |\lambda|^{-n}\, \lVert T^n \rVert_{\mathrm{op}}$이다. (i)은 (3)의 (i)과 (2)의 (i)에서 나온다. $|\lambda| > \lVert T \rVert_{\mathrm{op}}$이면 $\lVert R \rVert_{\mathrm{op}} < 1$이고, (3)의 (ii)에 의해 역의 노름은 $|\lambda|^{-1}(1 - |\lambda|^{-1} \lVert T \rVert_{\mathrm{op}})^{-1} = (|\lambda| - \lVert T \rVert_{\mathrm{op}})^{-1}$ 이하이다.

**(5).** $R = T^{-1}(T - S)$로 두면 $S = T(i_X - R)$이고 $\lVert R \rVert_{\mathrm{op}} \le r < 1$이다. (3)과 (2)에 의해 $S$는 가역이고 $S^{-1} = (i_X - R)^{-1}T^{-1}$이다. (3)의 (ii)의 첫 부등식이 $S^{-1}$의 어림을 준다. 또
$$
S^{-1} - T^{-1} = \bigl((i_X - R)^{-1} - i_X\bigr)T^{-1}
$$
이고, (3)의 (ii)의 둘째 부등식에서 $N = 0$으로 두면 괄호 안의 노름은 $\lVert R \rVert_{\mathrm{op}}(1 - \lVert R \rVert_{\mathrm{op}})^{-1} \le r(1 - r)^{-1}$이다.

$T$가 가역이면 $\delta\, \lVert T^{-1} \rVert_{\mathrm{op}} < 1$인 $\delta > 0$이 있고, $\lVert S - T \rVert_{\mathrm{op}} < \delta$인 $S$는 모두 가역이다. 이것이 열린집합이라는 말이다. 또 $\lVert S - T \rVert_{\mathrm{op}}$가 $0$에 가까워지면 $r$도, 둘째 어림의 오른쪽도 $0$에 가까워지므로 $T$에서 연속이다([[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)).

**(6).** $\lVert T_Q \rVert_{\mathrm{op}} < 1$이라 하자. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)에 의해 $T_{Q^n} = (T_Q)^n$이다. $Q^n$의 $(j, k)$ 성분은 $\langle (T_Q)^n e_k, e_j \rangle$이고 그 절댓값은 $\lVert T_Q \rVert_{\mathrm{op}}^n$ 이하이므로 $0$으로 간다. 이것이 [[limit-of-matrix-sequence|행렬열의 극한]]의 뜻으로 영행렬로 수렴한다는 것이다. 따라서 행렬의 노이만 급수의 (2)를 쓸 수 있고 $I_d - Q$는 가역이다. $T_{(I_d - Q)^{-1}}$은 $i - T_Q$의 역이고, (3)에 의해 그 역은 $\sum_{n=0}^{\infty} (T_Q)^n$이다.

$d \ge 2$이면 $(1, 2)$ 성분이 $2$이고 다른 성분이 $0$인 행렬 $Q$를 잡는다. $QQ$가 영행렬이므로 $n \ge 2$에서 $Q^n$은 영행렬이고, $T_Q e_2 = 2e_1$이므로 $\lVert T_Q \rVert_{\mathrm{op}} \ge 2$이다.
:::

## 예시와 반례

:::example[급수로 푸는 방정식]
$\ell^2(\mathbb{N})$에서 $x - \frac{1}{2}\mathsf{S}_{+}x = e_1$을 풀어 봅시다($\mathsf{S}_{+}$는 [[operators-on-sequence-spaces|오른쪽 밀기]]입니다). $R = \frac{1}{2}\mathsf{S}_{+}$의 노름은 $\frac{1}{2}$이므로 해는 $\sum_{n=0}^{\infty} 2^{-n}\, \mathsf{S}_{+}^n e_1 = \sum_{n=0}^{\infty} 2^{-n} e_{n+1}$입니다. 좌표로 쓰면 $x(n) = 2^{-(n-1)}$입니다. 넣어 보면 $x(1) = 1$이고 $n \ge 2$에서 $x(n) - \frac{1}{2}x(n - 1) = 0$입니다. 해의 노름은 $\sqrt{4/3} \approx 1.155$이고 (3)의 (ii)가 주는 어림 $2$보다 작습니다.
:::

:::example[노름이 1 이상이어도 되는 경우]
$\mathbb{K}^2$에서 $R(x_1, x_2) = (2x_2, 0)$이면 $\lVert R \rVert_{\mathrm{op}} = 2$이지만 $R^2 = o$입니다. (3)의 (i)과 (iii)이 모두 $i - R$가 가역임을 알려 주고, 역은 $i + R$, 곧 $(y_1, y_2)$를 $(y_1 + 2y_2,\ y_2)$로 보내는 사상입니다. $\lVert R \rVert_{\mathrm{op}} < 1$은 가역이기 위한 충분조건이고 필요조건이 아닙니다.
:::

:::counterexample[한쪽 역만 있는 밀기 작용소]
$\ell^p(\mathbb{N})$에서 $\mathsf{S}_{-}\mathsf{S}_{+} = i$이므로 $\mathsf{S}_{+}$에는 왼쪽 역이, $\mathsf{S}_{-}$에는 오른쪽 역이 있습니다. 그러나 $\mathsf{S}_{+}$는 전사가 아니고 $\mathsf{S}_{-}$는 단사가 아니므로 둘 다 가역이 아닙니다. 정의에서 두 등식을 모두 요구하는 까닭이고, (2)의 (ii)에서 $ST = TS$라는 가정이 필요한 까닭이기도 합니다. 곱 $\mathsf{S}_{-}\mathsf{S}_{+} = i$는 가역이기 때문입니다.
:::

:::counterexample[완비가 아닌 공간의 노이만 급수]
$X = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2$의 노름을 주고 $R = \frac{1}{2}\mathsf{S}_{+}$를 $X$로 제한합시다. $\lVert R \rVert_{\mathrm{op}} = \frac{1}{2}$이지만 $i_X - R$는 전사가 아닙니다. $(i_X - R)x = e_1$이면 $x(n) = 2^{-(n-1)}$이어야 하는데 이 수열은 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수]]가 아닙니다. 급수의 부분합은 모두 $X$ 위의 작용소이지만 합이 $X$ 안으로 들어오지 않습니다.
:::

## 확인 질문

:::check[$X = \{0_X\}$이면 어떤 작용소가 가역인가?]
$\mathscr{L}(X)$의 원소는 $o$ 하나이고 $o = i_X$이므로 $o$가 가역입니다. $X \ne \{0_X\}$이면 $o$는 단사가 아니므로 가역이 아닙니다.
:::

:::check[$T$가 가역이고 $\lVert S - T \rVert_{\mathrm{op}} = \lVert T^{-1} \rVert_{\mathrm{op}}^{-1}$이면 $S$는 가역인가?]
그럴 수도 있고 아닐 수도 있습니다. $X \ne \{0_X\}$이고 $T = i_X$라 합시다. $S = o$이면 $\lVert S - T \rVert_{\mathrm{op}} = 1$이고 $S$는 가역이 아닙니다. $S = 2i_X$이면 역시 $\lVert S - T \rVert_{\mathrm{op}} = 1$이지만 $S$는 가역입니다. (5)의 가정 $r < 1$은 $r \le 1$로 바꿀 수 없습니다.
:::
