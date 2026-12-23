---
title: 힐베르트 공간
title_en: Hilbert Space
aliases: [힐버트 공간, 완비 내적공간, 내적의 연속, 노름은 내적의 상한, Hilbert space, continuity of the inner product]
kind: definition
field: functional-analysis
msc: ["46C05", "46C15", "03E25"]
level: undergrad
summary: 내적이 정하는 노름으로 바나흐 공간인 내적공간을 힐베르트 공간으로 정의한다. 유한차원 내적공간과 제곱합가능한 함수의 공간, 힐베르트 공간의 닫힌 부분공간이 힐베르트 공간임을 보이고, 내적이 연속이라는 것과 노름을 내적의 최댓값으로 읽는 식을 증명한다.
requires: [normed-space, banach-space, cantor-complete-metric-space, complete-metric-space, choice-function, separable-normed-space, normed-space-examples, inner-product-space, complex-inner-product-space, norm-in-inner-product-space, norm-in-complex-inner-product-space, cauchy-schwarz-inequality, complex-cauchy-schwarz-inequality, norms-on-finite-dimensional-spaces, dimension-over-a-field, bounded-linear-operator, linear-maps-over-a-field, orthogonal-map, unitary-map, injective-surjective-bijective, lipschitz-map, sequence-in-a-space, lp-space-on-a-set, completeness-of-lp-spaces, absolutely-summable-scalar-function, geometric-series, closed-set, dense-subset, interior-and-closure]
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2절 Hilbert Spaces, 2.0.1 Definition 과 그 뒤 문단 (p.5); 3.0.4 Proposition 과 증명 (pp.7–8)"
    checked: original
    note: "출처의 힐베르트 공간은 유도된 노름으로 σ-complete 인 복소 내적공간이고, 이것이 이 항목의 정의에서 스칼라가 복소수인 경우이다. 출처는 실수일 때에도 거의 모든 것이 똑같이 된다고 괄호 안에 적는다. 뒤 문단은 가산 선택이 있으면 보통의 정의와 같다는 것, 이 뜻의 힐베르트 공간은 코시 완비라는 것, 유한차원 내적공간이 힐베르트 공간이라는 것을 적는다. (1)과 (3)이 이에 해당한다. (1)의 거꾸로 방향은 가산 선택 대신 조밀한 수열이나 선택함수를 가정으로 둔다. 3.0.4 가 (4)이다."
  - ref: arcozzi-functional-analysis
    loc: "2.1.1 Definition and basic properties (p.40)"
    checked: original
    note: "출처는 내적이 정하는 노름으로 완비인 내적공간을 힐베르트 공간이라 한다. 출처의 완비는 모든 코시 수열이 수렴한다는 뜻이므로 이 항목의 정의와 글자가 다르고, 둘의 관계가 (1)이다. 출처의 내적은 둘째 자리에 대하여 선형이다. 직교 여공간이 닫혀 있다는 Proposition 2.2 (i)의 증명 (p.42)이 (5)의 내적의 연속을 코시–슈바르츠 부등식으로 보여 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$와 $\mathbb{K}$ 위의 내적공간, 내적이 정하는 노름 $\lVert \cdot \rVert$과 거리는 [[normed-space|노름공간]]의 것이다. 곧 $\mathbb{K}$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 내적은 첫째 자리에 대하여 선형이다. 바나흐 공간은 [[banach-space|바나흐 공간]], 칸토어 완비는 [[cantor-complete-metric-space|칸토어 완비인 거리공간]], 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 것이고, "완비"는 [[complete-metric-space|완비 거리공간]]의 뜻이다. 유계 작용소와 $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 것이다.

**힐베르트 공간.** $\mathbb{K}$ 위의 내적공간 $H$가 **힐베르트 공간**(Hilbert space)인 것은 정확히 내적이 정하는 노름으로 $H$가 바나흐 공간일 때, 곧 거리 $\lVert x - y \rVert$를 준 거리공간 $H$가 칸토어 완비일 때이다. 스칼라를 밝혀야 할 때는 $\mathbb{K}$ 위의 힐베르트 공간이라 한다.

다음이 성립한다. $V$, $W$는 $\mathbb{K}$ 위의 내적공간이고 $x, x', y, y' \in V$이다. $V$의 부분공간에는 내적의 제한을 준다.

1. (코시 수열) $V$가 힐베르트 공간이면 $V$는 완비이다. $V$가 가분이거나 $V$에 [[choice-function|선택함수]]가 있으면, $V$가 힐베르트 공간인 것은 정확히 $V$가 완비일 때이다.
2. (부분공간) $E$가 $V$의 부분공간이라 하자.
   - (i) $V$가 힐베르트 공간이고 $E$가 $V$의 닫힌집합이면 $E$는 힐베르트 공간이다.
   - (ii) $E$가 힐베르트 공간이면, $V$가 힐베르트 공간이 아니더라도 $E$는 $V$의 닫힌집합이다.
3. (유한차원) $V$가 유한차원이면 $V$는 힐베르트 공간이다. 특히 $\{0_V\}$와 $\mathbb{K}$, 표준내적을 준 $\mathbb{K}^n$($n$은 자연수)은 힐베르트 공간이다.
4. (제곱합가능한 함수의 공간) $I$가 아무 집합이면 $\ell^2(I)$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (6)의 내적으로 힐베르트 공간이다.
5. (내적의 연속) 다음 부등식이 성립한다.
   $$
   \begin{aligned}
   &|\langle x, y \rangle - \langle x', y' \rangle| \\
   &\quad \le \lVert x - x' \rVert\, \lVert y \rVert \\
   &\qquad + \lVert x' \rVert\, \lVert y - y' \rVert
   \end{aligned}
   $$
   따라서 $V$의 수열 $(x_n)$, $(y_n)$이 각각 $x$, $y$로 수렴하면 $\mathbb{K}$의 수열 $(\langle x_n, y_n \rangle)$은 $\langle x, y \rangle$로 수렴한다. 또 $y$를 고정하면, $x$를 $\langle x, y \rangle$로 보내는 사상과 $x$를 $\langle y, x \rangle$로 보내는 사상 $V \to \mathbb{K}$는 $\lVert y \rVert$-립시츠이고 연속이다.
6. (노름은 내적의 최댓값) $\lVert y \rVert \le 1$인 모든 $y \in V$에서 $|\langle x, y \rangle| \le \lVert x \rVert$이고, 등호가 성립하는 그런 $y$가 있다. 곧
   $$
   \begin{aligned}
   &\lVert x \rVert \\
   &\quad = \max\{|\langle x, y \rangle| : y \in V, \\
   &\qquad\qquad \lVert y \rVert \le 1\}
   \end{aligned}
   $$
   이다. 실수 $c \ge 0$이 모든 $y \in V$에서 $|\langle x, y \rangle| \le c\, \lVert y \rVert$를 만족하면 $\lVert x \rVert \le c$이다. $|\langle x, y \rangle|$를 $|\langle y, x \rangle|$로 바꾸어도 같다.
7. (내적으로 재는 작용소 노름) $T : V \to W$가 선형사상이고 $c \ge 0$이 실수라 하자. $T$가 유계 작용소이고 $\lVert T \rVert_{\mathrm{op}} \le c$인 것은 정확히 모든 $v \in V$와 $w \in W$에서 $|\langle Tv, w \rangle| \le c\, \lVert v \rVert\, \lVert w \rVert$일 때이다.
8. (전단사로 옮기기) 선형사상 $T : V \to W$가 전사이고 모든 $v \in V$에서 $\lVert Tv \rVert = \lVert v \rVert$라 하자. 곧 $T$는 전사인 유니터리 사상이다($\mathbb{K} = \mathbb{R}$이면 전사인 직교사상이다). 이때 $V$가 힐베르트 공간인 것은 정확히 $W$가 힐베르트 공간일 때이다.
:::

:::english
The convention on scalars $\mathbb{K}$, inner product spaces over $\mathbb{K}$, and the norm $\lVert \cdot \rVert$ and the metric determined by an inner product are as in the entry on normed spaces. That is, $\mathbb{K}$ is $\mathbb{R}$ or $\mathbb{C}$ and inner products are linear in the first slot. Banach spaces are as in the entry on Banach spaces, Cantor completeness is as in the entry on Cantor complete metric spaces, separability is as in the entry on separable metric spaces and separable normed spaces, and "complete" has the meaning of the entry on complete metric spaces. Bounded operators and $\lVert \cdot \rVert_{\mathrm{op}}$ are as in the entry on bounded operators and the operator norm.

**Hilbert spaces.** An inner product space $H$ over $\mathbb{K}$ is a **Hilbert space** exactly when $H$ is a Banach space in the norm determined by the inner product, that is, when the metric space $H$ with the metric $\lVert x - y \rVert$ is Cantor complete. When the scalars need to be specified we speak of a Hilbert space over $\mathbb{K}$.

The following hold. $V$ and $W$ are inner product spaces over $\mathbb{K}$ and $x, x', y, y' \in V$. Subspaces of $V$ carry the restriction of the inner product.

1. (Cauchy sequences) If $V$ is a Hilbert space, then $V$ is complete. If $V$ is separable or $V$ has a choice function, then $V$ is a Hilbert space exactly when $V$ is complete.
2. (Subspaces) Let $E$ be a subspace of $V$.
   - (i) If $V$ is a Hilbert space and $E$ is a closed set of $V$, then $E$ is a Hilbert space.
   - (ii) If $E$ is a Hilbert space, then $E$ is a closed set of $V$, even if $V$ is not a Hilbert space.
3. (Finite dimension) If $V$ is finite-dimensional, then $V$ is a Hilbert space. In particular $\{0_V\}$, $\mathbb{K}$, and $\mathbb{K}^n$ with the standard inner product ($n$ a natural number) are Hilbert spaces.
4. (The space of square-summable functions) For any set $I$, the space $\ell^2(I)$ is a Hilbert space with the inner product of (6) in the entry on the space $\ell^p$ on a set.
5. (Continuity of the inner product) The following inequality holds.
   $$
   \begin{aligned}
   &|\langle x, y \rangle - \langle x', y' \rangle| \\
   &\quad \le \lVert x - x' \rVert\, \lVert y \rVert \\
   &\qquad + \lVert x' \rVert\, \lVert y - y' \rVert
   \end{aligned}
   $$
   Hence if sequences $(x_n)$ and $(y_n)$ in $V$ converge to $x$ and $y$ respectively, then the sequence $(\langle x_n, y_n \rangle)$ in $\mathbb{K}$ converges to $\langle x, y \rangle$. Moreover, for fixed $y$ the maps $V \to \mathbb{K}$ sending $x$ to $\langle x, y \rangle$ and sending $x$ to $\langle y, x \rangle$ are $\lVert y \rVert$-Lipschitz and continuous.
6. (The norm is a maximum of inner products) We have $|\langle x, y \rangle| \le \lVert x \rVert$ for all $y \in V$ with $\lVert y \rVert \le 1$, and equality holds for some such $y$. That is,
   $$
   \begin{aligned}
   &\lVert x \rVert \\
   &\quad = \max\{|\langle x, y \rangle| : y \in V, \\
   &\qquad\qquad \lVert y \rVert \le 1\}.
   \end{aligned}
   $$
   If a real number $c \ge 0$ satisfies $|\langle x, y \rangle| \le c\, \lVert y \rVert$ for all $y \in V$, then $\lVert x \rVert \le c$. The same is true with $|\langle x, y \rangle|$ replaced by $|\langle y, x \rangle|$.
7. (The operator norm measured by inner products) Let $T : V \to W$ be a linear map and let $c \ge 0$ be a real number. Then $T$ is a bounded operator with $\lVert T \rVert_{\mathrm{op}} \le c$ exactly when $|\langle Tv, w \rangle| \le c\, \lVert v \rVert\, \lVert w \rVert$ for all $v \in V$ and $w \in W$.
8. (Transport by bijections) Let a linear map $T : V \to W$ be surjective with $\lVert Tv \rVert = \lVert v \rVert$ for all $v \in V$. That is, $T$ is a surjective unitary map (a surjective orthogonal map if $\mathbb{K} = \mathbb{R}$). Then $V$ is a Hilbert space exactly when $W$ is a Hilbert space.
:::

## 직관

유클리드 공간에서 익숙한 기하는 길이와 각도로 이루어집니다. 내적은 둘을 함께 줍니다. 그런데 벡터가 수열이나 함수이면 내적만으로는 모자란 일이 생깁니다. 점점 가까워지는 벡터들의 끝에 벡터가 없을 수 있기 때문입니다. 평면에 수선을 내리려고 발을 점점 옮겨 갔는데 마지막 자리에 바닥이 없는 것과 같습니다. 힐베르트 공간은 내적이 있으면서 그런 구멍이 없는 공간입니다.

구멍이 없다는 것을 이 강의는 바나흐 공간과 마찬가지로 닫힌집합의 감소열로 정했습니다. 많은 책은 코시 수열로 정합니다. (1)은 가분 공간에서는 두 정의가 같은 말임을 보여 줍니다.

(5)와 (6)은 내적과 노름이 서로를 어떻게 정하는지 말합니다. 벡터가 조금 움직이면 내적도 조금 움직입니다. 거꾸로 벡터의 길이는 길이가 $1$ 이하인 모든 벡터와 내적을 해 보아 나오는 가장 큰 절댓값입니다. 벡터를 직접 보지 못하고 다른 벡터와의 내적만 알 때에도 크기를 어림할 수 있다는 뜻이고, (7)은 그 방법으로 작용소의 크기를 잽니다.

## 성질의 증명

:::proof
$\mathbb{K}$ 위의 내적공간의 노름의 성질은 $\mathbb{K} = \mathbb{R}$이면 [[norm-in-inner-product-space|내적공간의 노름]], $\mathbb{K} = \mathbb{C}$이면 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 것이고, 코시–슈바르츠 부등식 $|\langle x, y \rangle| \le \lVert x \rVert \lVert y \rVert$은 각각 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)와 [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (2)이다.

**(1).** 첫 문장은 바나흐 공간의 (1)이다. 둘째 문장은 $V$가 가분이면 가분 거리공간과 가분 노름공간의 (2), $V$에 선택함수가 있으면 바나흐 공간의 (2)이다.

**(2).** $E$의 내적은 $V$의 내적의 제한이므로([[inner-product-space|내적과 내적공간]]의 (4), [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (5)), 그것이 정하는 노름은 $V$의 노름의 제한이다. 따라서 두 문장은 바나흐 공간의 (3)의 (i)과 (ii)이다.

**(3).** 유한차원인 노름공간은 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)에 의해 바나흐 공간이다. $\{0_V\}$, $\mathbb{K}$, $\mathbb{K}^n$은 유한차원이다.

**(4).** $\ell^2(I)$는 집합 위의 ℓᵖ 공간의 (6)에 의해 내적공간이고 그 내적이 정하는 노름은 $\lVert \cdot \rVert_{\ell^2}$이다. 이 노름으로 $\ell^2(I)$는 [[completeness-of-lp-spaces|ℓᵖ 공간의 완비성]]의 (3)에 의해 칸토어 완비이다.

**(5).** $\langle x, y \rangle - \langle x', y' \rangle = \langle x - x', y \rangle + \langle x', y - y' \rangle$이므로 절댓값의 삼각부등식과 코시–슈바르츠 부등식에서 부등식이 나온다.

수열 $(x_n)$, $(y_n)$이 $x$, $y$로 수렴한다고 하자. 부등식에서 $x$, $y$를 $x_n$, $y_n$으로, $x'$, $y'$을 $x$, $y$로 바꾸면
$$
\begin{aligned}
&|\langle x_n, y_n \rangle - \langle x, y \rangle| \\
&\quad \le \lVert x_n - x \rVert\, \lVert y_n \rVert \\
&\qquad + \lVert x \rVert\, \lVert y_n - y \rVert
\end{aligned}
$$
이다. $(\lVert y_n \rVert)$은 노름공간의 (3)의 (ii)에 의해 $\lVert y \rVert$로 수렴하므로 오른쪽은 $\lVert y \rVert \cdot 0 + \lVert x \rVert \cdot 0 = 0$으로 수렴한다.

$y' = y$로 두면 $|\langle x, y \rangle - \langle x', y \rangle| \le \lVert y \rVert\, \lVert x - x' \rVert$이다. $\langle y, x \rangle$는 $\mathbb{K} = \mathbb{R}$이면 $\langle x, y \rangle$와 같고 $\mathbb{K} = \mathbb{C}$이면 그 켤레이므로 $|\langle y, x \rangle - \langle y, x' \rangle|$도 같은 값이다. 립시츠 사상은 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (3)에 의해 연속이다.

**(6).** $\lVert y \rVert \le 1$이면 코시–슈바르츠 부등식에 의해 $|\langle x, y \rangle| \le \lVert x \rVert$이다. $x = 0_V$이면 $y = 0_V$에서 양쪽이 $0$이다. $x \ne 0_V$이면 $y = \lVert x \rVert^{-1} x$는 단위벡터이고 $\langle x, y \rangle = \lVert x \rVert^{-1} \langle x, x \rangle = \lVert x \rVert$이다. 실수배는 켤레를 취해도 그대로이므로 $\mathbb{K} = \mathbb{C}$에서도 같다.

실수 $c \ge 0$이 가정을 만족하면, 방금의 $y$에서 $\lVert x \rVert = |\langle x, y \rangle| \le c\, \lVert y \rVert \le c$이다. $|\langle y, x \rangle| = |\langle x, y \rangle|$이므로 마지막 문장도 성립한다.

**(7).** $T$가 유계 작용소이고 $\lVert T \rVert_{\mathrm{op}} \le c$이면 유계 작용소와 작용소 노름의 (2)의 (i)과 코시–슈바르츠 부등식에 의해 $|\langle Tv, w \rangle| \le \lVert Tv \rVert\, \lVert w \rVert \le c\, \lVert v \rVert\, \lVert w \rVert$이다. 거꾸로 이 부등식이 모든 $w \in W$에서 성립하면 $W$의 벡터 $Tv$에 (6)을 써서 $\lVert Tv \rVert \le c\, \lVert v \rVert$를 얻는다. 이것이 모든 $v$에서 성립하므로 $T$는 유계 작용소이고 같은 (2)의 (ii)에 의해 $\lVert T \rVert_{\mathrm{op}} \le c$이다.

**(8).** 노름을 지키는 선형사상은 $\mathbb{K} = \mathbb{R}$이면 [[orthogonal-map|직교사상]]의 (1), $\mathbb{K} = \mathbb{C}$이면 [[unitary-map|유니터리 사상]]의 (1)에 의해 직교사상이거나 유니터리 사상이고, 각 항목의 (2)에 의해 단사이다. 따라서 $T$는 전단사이고, 바나흐 공간의 (6)을 $c = C = 1$로 쓴다.
:::

## 예시와 반례

:::example[등비수열 두 개의 내적]
$\ell^2(\mathbb{N})$에서 $x(n) = 2^{-n}$, $y(n) = 3^{-n}$으로 둡시다. 등비급수의 합으로
$$
\begin{aligned}
\langle x, y \rangle &= \sum_{n=1}^{\infty} 6^{-n} = \frac{1}{5}, \\
\lVert x \rVert^2 &= \sum_{n=1}^{\infty} 4^{-n} = \frac{1}{3}, \\
\lVert y \rVert^2 &= \sum_{n=1}^{\infty} 9^{-n} = \frac{1}{8}
\end{aligned}
$$
입니다. $\langle x, y \rangle^2 = 1/25$은 $\lVert x \rVert^2 \lVert y \rVert^2 = 1/24$보다 조금 작습니다. 두 벡터의 방향이 거의 같다는 뜻입니다. (6)의 최댓값 $\lVert x \rVert = 1/\sqrt{3}$을 주는 벡터는 $\sqrt{3}\, x$입니다.
:::

:::counterexample[적분으로 내적을 준 연속함수의 공간]
$C([0, 1], \mathbb{K})$에 $\langle f, g \rangle = \int_0^1 f(t)\, \overline{g(t)}\, dt$로 내적을 주면 [[normed-space-examples|노름공간의 예]]의 (2)에 의해 완비가 아닙니다. 따라서 (1)에 의해 힐베르트 공간이 아닙니다. 같은 벡터공간이 고른 노름으로는 바나흐 공간입니다. 다만 고른 노름은 내적에서 온 것이 아니므로 그쪽도 힐베르트 공간을 주지 않습니다.
:::

## 확인 질문

:::check[내적공간 $V$의 부분공간 $E$가 힐베르트 공간이고 $V$에서 조밀하면 $E$와 $V$는 어떤 관계인가?]
$E = V$입니다. (2)의 (ii)에 의해 $E$는 닫힌집합이므로 자신의 폐포와 같고, 조밀하므로 그 폐포는 $V$입니다. 그래서 힐베르트 공간이 아닌 $V$의 조밀한 부분공간은 어느 것도 힐베르트 공간이 아닙니다.
:::

:::check[$H$가 힐베르트 공간이고 $u, v \in H$일 때, $\langle x, u \rangle = \langle x, v \rangle$인 $x \in H$ 전체의 집합은 힐베르트 공간인가?]
그렇습니다. 이 집합은 $x$를 $\langle x, u \rangle - \langle x, v \rangle$로 보내는 사상의 핵이므로 부분공간입니다. 이 사상은 (5)에 의해 연속인 선형사상이므로 그 핵은 닫힌집합이고, (2)의 (i)을 쓰면 됩니다. $u = v$이면 $H$ 전체입니다.
:::
