---
title: 닫힌 상 정리
title_en: The Closed Range Theorem
aliases: [바나흐의 닫힌 상 정리, 닫힌 치역 정리, 쌍대작용소의 상, closed range theorem, Banach closed range theorem]
kind: theorem
field: functional-analysis
msc: ["47A05", "47A50", "46B25", "46B10"]
level: grad
summary: 정렬 가분인 바나흐 공간 사이의 유계 작용소의 상이 닫혀 있는 것, 쌍대작용소의 상이 닫혀 있는 것, 두 상이 상대의 핵의 소멸 부분공간인 것이 모두 같은 말임을 증명한다. 쌍대공간이 정렬 가분이라고는 가정하지 않는다. 전사인 것을 쌍대작용소의 아래쪽 어림으로 판정하는 법과, 핵과 상의 차원 사이의 관계가 따른다.
requires: [three-principles-of-banach-spaces, adjoint-between-banach-spaces, annihilator-in-the-dual-space, norm-preserving-extension-theorem, sublinear-functional-and-seminorm, separation-of-convex-sets-in-a-normed-space, quotient-of-a-normed-space, closed-sets-selection-theorem, well-orderably-separable-space, normed-space, banach-space, space-of-bounded-operators, operators-bounded-below, absolutely-convergent-series-in-a-normed-space, recursion-theorem, linear-maps-over-a-field, dimension-over-a-field, duals-of-lp-spaces, operators-on-sequence-spaces]
proof: full
sources:
  - ref: saito-bnb-theorem-and-minimum-modulus
    loc: "1.2절, Theorem 8 (p.5); 3절, Theorem 24, Example 27 (p.12), Theorem 28 과 증명 (pp.12–14), Theorem 29 (p.14), Theorem 30 (pp.14–15), Corollary 31, Remark 34 (p.15)"
    checked: original
    note: "네 조건이 같다는 것은 Corollary 31, 전사의 판정은 Theorem 29 와 30, 전단사의 판정은 Theorem 8 이다. Theorem 24 는 상이 닫혀 있는 것을 핵까지의 거리에 대한 어림으로 판정한다. 단위 공의 상의 폐포가 공을 포함한다는 것을 볼록집합의 분리로 얻고 열린 사상 정리의 뒷부분으로 잇는 길이 출처에 있다. 출처의 공역은 반사적인 바나흐 공간의 쌍대공간이고, 출처는 선택을 자유롭게 쓴다. Remark 34 는 정의역이 조밀한 닫힌 작용소에서 공역이 반사적이지 않아도 같은 방법으로 네 조건이 같다고 적는다. 이 항목은 반사성을 가정하지 않는다. 쌍대작용소의 상이 닫혀 있으면 쌍대작용소가 아래에서 어림된다는 단계에는 쌍대공간의 열린 사상 정리 대신, 하한으로 합친 반노름과 급수를 쓰는 논법을 쓴다. Example 27 은 구간의 L² 에서 변수를 곱하는 작용소의 상이 닫혀 있지 않다는 것으로, 반례 '상이 닫혀 있지 않은 작용소'와 같은 발상이다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "isClosed_range_iff_antilipschitz_of_injective, bijective_iff_dense_range_and_antilipschitz (Analysis/Normed/Operator/Banach.lean:408, 637)"
    checked: original
    note: "단사인 작용소의 상이 닫혀 있을 조건과 전단사의 판정에 해당하는 형식 진술이다. (1)의 증명에서 이 두 사실의 정렬 가분 판을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 소멸 부분공간 $\operatorname{Ann}_{X'}$, $\operatorname{Ann}_Y$는 [[annihilator-in-the-dual-space|쌍대공간의 소멸 부분공간]], 쌍대작용소 $T'$은 [[adjoint-between-banach-spaces|노름공간 사이의 쌍대작용소]]의 것이다. 몫노름은 [[quotient-of-a-normed-space|노름공간의 몫]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 아래에서 어림된다는 것은 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]], 핵과 상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 유한차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

$X$와 $Y$가 $\mathbb{K}$ 위의 정렬 가분인 바나흐 공간이고 $T \in \mathscr{L}(X, Y)$라 하자. $X'$과 $Y'$이 정렬 가분이라고는 가정하지 않는다. 다음이 성립한다.

1. (**닫힌 상 정리**, closed range theorem) 다음은 서로 같은 말이다.
   - (a) $\operatorname{Ran} T$는 $Y$의 닫힌집합이다.
   - (b) $\operatorname{Ran} T = \operatorname{Ann}_Y(\operatorname{Ker} T')$이다.
   - (c) $\operatorname{Ran} T'$은 $X'$의 닫힌집합이다.
   - (d) $\operatorname{Ran} T' = \operatorname{Ann}_{X'}(\operatorname{Ker} T)$이다.
2. (핵과 몫의 쌍대) $\operatorname{Ran} T$가 닫힌집합이라 하자.
   - (i) $g$를 $g \circ \pi$로 보내는 사상은 $(Y/\operatorname{Ran} T)'$에서 $\operatorname{Ker} T'$으로의 노름을 보존하는 전단사 선형사상이다. 여기서 $\pi : Y \to Y/\operatorname{Ran} T$는 몫사상이다.
   - (ii) $\varphi + \operatorname{Ran} T'$을 $\varphi|_{\operatorname{Ker} T}$로 보내는 사상은 $X'/\operatorname{Ran} T'$에서 $(\operatorname{Ker} T)'$으로의 노름을 보존하는 전단사 선형사상이다.
   - (iii) $Y/\operatorname{Ran} T$가 유한차원인 것은 정확히 $\operatorname{Ker} T'$이 유한차원일 때이고, 이때 두 차원은 같다. $\operatorname{Ker} T$가 유한차원인 것은 정확히 $X'/\operatorname{Ran} T'$이 유한차원일 때이고, 이때 두 차원은 같다.
3. (전사의 판정)
   - (i) $T$가 전사인 것은 정확히 $T'$이 아래에서 어림될 때이다.
   - (ii) $T'$이 전사인 것은 정확히 $T$가 아래에서 어림될 때이다.
   - (iii) $T$가 전단사인 것은 정확히 $T'$이 전단사일 때이다.
4. (가분인 경우) $X$와 $Y$가 가분 바나흐 공간이면 (1)–(3)이 아무 가정 없이 성립한다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, Banach spaces, well-orderable separability, the dual space $X'$, the annihilators $\operatorname{Ann}_{X'}$, $\operatorname{Ann}_Y$, the adjoint $T'$, the quotient norm, $\mathscr{L}(X, Y)$, operators bounded below, kernels and ranges, and finite dimension are as in the corresponding entries.

Let $X$ and $Y$ be well-orderably separable Banach spaces over $\mathbb{K}$ and $T \in \mathscr{L}(X, Y)$. It is not assumed that $X'$ and $Y'$ are well-orderably separable. The following hold.

1. (**Closed range theorem**) The following are equivalent.
   - (a) $\operatorname{Ran} T$ is closed in $Y$.
   - (b) $\operatorname{Ran} T = \operatorname{Ann}_Y(\operatorname{Ker} T')$.
   - (c) $\operatorname{Ran} T'$ is closed in $X'$.
   - (d) $\operatorname{Ran} T' = \operatorname{Ann}_{X'}(\operatorname{Ker} T)$.
2. (Duals of the kernel and the quotient) Suppose $\operatorname{Ran} T$ is closed.
   - (i) The map sending $g$ to $g \circ \pi$ is a norm-preserving linear bijection from $(Y/\operatorname{Ran} T)'$ onto $\operatorname{Ker} T'$, where $\pi : Y \to Y/\operatorname{Ran} T$ is the quotient map.
   - (ii) The map sending $\varphi + \operatorname{Ran} T'$ to $\varphi|_{\operatorname{Ker} T}$ is a norm-preserving linear bijection from $X'/\operatorname{Ran} T'$ onto $(\operatorname{Ker} T)'$.
   - (iii) $Y/\operatorname{Ran} T$ is finite-dimensional if and only if $\operatorname{Ker} T'$ is, and then the two dimensions are equal. $\operatorname{Ker} T$ is finite-dimensional if and only if $X'/\operatorname{Ran} T'$ is, and then the two dimensions are equal.
3. (Criteria for surjectivity)
   - (i) $T$ is surjective if and only if $T'$ is bounded below.
   - (ii) $T'$ is surjective if and only if $T$ is bounded below.
   - (iii) $T$ is bijective if and only if $T'$ is bijective.
4. (The separable case) If $X$ and $Y$ are separable Banach spaces, then (1)–(3) hold without any further assumption.
:::

## 직관

방정식 $Tx = y$를 언제 풀 수 있을까요? 풀 수 있으려면 $\operatorname{Ran} T$에서 $0$인 범함수, 곧 $T'\psi = o$인 모든 $\psi$가 $y$에서도 $0$이어야 합니다. 유한차원에서는 이것으로 충분합니다. 일반으로는 이 조건이 상의 폐포를 묘사할 뿐입니다. 상이 닫혀 있으면 이 조건만 확인하면 된다는 것이 (b)입니다.

닫힌 상 정리는 상이 닫혀 있는지를 $T$에서 보든 $T'$에서 보든 답이 같다고 말합니다. 쓰기 좋은 꼴은 (3)의 (i)입니다. 모든 $y$에서 해가 있다는 것을 $T'$의 부등식 $c\lVert \psi \rVert \le \lVert T'\psi \rVert$ 하나로 확인합니다. 해를 만드는 대신 범함수를 아래에서 어림하면 됩니다.

증명에서 어려운 방향은 (c)에서 (a)로 가는 것입니다. 보통은 $T'$에 열린 사상 정리를 쓰지만, 그러려면 $Y'$이 정렬 가분이어야 합니다. 여기서는 그 대신 부등식이 깨졌다고 하고 나쁜 범함수를 급수로 쌓습니다. 깨졌다면 $T'\psi$는 작은데 $\psi$는 큰 범함수가 얼마든지 있습니다. 부호를 맞추어 더하면 $T'\psi_n$들의 급수는 수렴합니다. $\operatorname{Ran} T'$이 닫혀 있으므로 그 합은 어떤 $T'\psi$입니다. 그런데 이 $\psi$는 단위 공에서 아무리 큰 값도 가져야 하므로 유계일 수 없습니다.

나쁜 범함수를 고르는 규칙도 필요합니다. 쌍대공간에서 고를 수는 없으므로, $X$의 정렬된 조밀한 집합에서 벡터를 먼저 고릅니다. "$\lVert \psi \rVert \le M$이고 $\lVert T'\psi \rVert \le \delta$인 범함수가 $Tx$에서 가질 수 있는 가장 큰 값"을 반노름 하나로 적을 수 있어서, 벡터만 보고 그런 범함수가 있는지 알 수 있습니다. 범함수는 그다음에 연장 정리가 정해 줍니다.

## 증명

:::idea
(a)와 (b)는 상의 폐포의 식이고, (a)에서 (d)로는 해의 크기를 어림해 범함수를 연장한다. (c)에서 (a)로는 공역을 상의 폐포로 바꾼 작용소의 쌍대가 아래에서 어림된다는 것을 보인 뒤, 분리 정리로 단위 공의 상의 폐포가 공을 포함한다는 것을 얻는다.
:::

:::hint
$Z = \overline{\operatorname{Ran} T}$로 공역을 바꾸면 쌍대작용소의 상은 그대로이고 쌍대작용소는 단사가 된다.
:::

:::hint
$q(z) = \inf\{M\lVert z - T_0x \rVert + \delta\lVert x \rVert : x \in X\}$라 하자. $|\psi| \le q$라는 것은 $\psi$에 대한 어떤 두 부등식과 같은가?
:::

:::hint
부호를 맞추어 $\bigl|\sum_{j \le n} \varepsilon_j \psi_j(T_0x_n)\bigr| > n$이 되게 한다. $\delta_n$은 뒤의 범함수들이 앞의 $x_j$에서 작도록 정한다.
:::

:::proof
**(1).** *(a)와 (b).* 노름공간 사이의 쌍대작용소의 (4)의 (ii)에 의해 $\operatorname{Ann}_Y(\operatorname{Ker} T') = \overline{\operatorname{Ran} T}$이다. 이것이 $\operatorname{Ran} T$와 같은 것은 정확히 $\operatorname{Ran} T$가 닫힌집합일 때이다.

*(a)이면 (d)이다.* 같은 항목의 (4)의 (i)에 의해 $\operatorname{Ran} T' \subseteq \operatorname{Ann}_{X'}(\operatorname{Ker} T)$이다. $\varphi \in \operatorname{Ann}_{X'}(\operatorname{Ker} T)$라 하자. $Tx_1 = Tx_2$이면 $\varphi(x_1) = \varphi(x_2)$이므로 $f(Tx) = \varphi(x)$로 $\operatorname{Ran} T$ 위의 선형범함수 $f$가 정해진다. [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 (4)의 (i)의 상수를 $c$라 하자. $y \in \operatorname{Ran} T$이면 $Tx = y$이고 $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$인 $x$가 있으므로 $|f(y)| = |\varphi(x)| \le c\, \lVert \varphi \rVert_{\mathrm{op}} \lVert y \rVert_Y$이다. 노름을 지키는 연장과 쌍대공간의 (2)에 의해 $f$의 연장 $\psi \in Y'$이 있고 $T'\psi = \varphi$이다.

*(d)이면 (c)이다.* 쌍대공간의 소멸 부분공간의 (1)의 (i)에 의해 소멸 부분공간은 닫힌집합이다.

*(c)이면 (a)이다.* 네 단계로 나눈다.

*첫째 단계: 공역 바꾸기.* $Z = \overline{\operatorname{Ran} T}$라 하자. [[closed-sets-selection-theorem|닫힌집합에서 고르는 함수]]의 (4)에 의해 $Z$는 정렬 가분인 바나흐 공간이다. $T$를 $Z$로의 사상으로 본 것을 $T_0 \in \mathscr{L}(X, Z)$, 포함을 $j : Z \to Y$라 하면 $T = jT_0$이고 $T' = T_0'j'$이다. $j'$은 $Y'$의 범함수를 $Z$로 제한하는 사상이고, 노름을 지키는 연장과 쌍대공간의 (2)에 의해 전사이다. 따라서 $\operatorname{Ran} T_0' = \operatorname{Ran} T'$은 $X'$의 닫힌집합이다. $\operatorname{Ran} T_0$은 $Z$에서 조밀하므로 노름공간 사이의 쌍대작용소의 (4)의 (ii)에 의해 $T_0'$은 단사이다.

*둘째 단계: 어림이 깨질 때의 벡터와 범함수.* 실수 $c > 0$이 있어 모든 $\psi \in Z'$에서 $c\, \lVert \psi \rVert_{\mathrm{op}} \le \lVert T_0'\psi \rVert_{\mathrm{op}}$임을 보이려 한다. 그런 $c$가 없다고 하자. $(D, \preceq)$를 $X$의 정렬된 조밀한 집합이라 하고, 자연수 $n$과 실수 $\delta > 0$에 대하여 $z \in Z$에서
$$
\begin{aligned}
q_{n,\delta}(z) = \inf\{&(n + 1)\lVert z - T_0x \rVert_Y \\
&+ \delta \lVert x \rVert_X : x \in X\}
\end{aligned}
$$
라 하자. [[sublinear-functional-and-seminorm|부분선형 범함수와 반노름]]의 (6)에 의해 $q_{n,\delta}$는 $Z$ 위의 반노름이고 $q_{n,\delta}(z) \le (n + 1)\lVert z \rVert_Y$이다. 또 선형인 $\psi : Z \to \mathbb{K}$에서 $|\psi| \le q_{n,\delta}$인 것은 정확히 $\psi \in Z'$이고
$$
\begin{gathered}
\lVert \psi \rVert_{\mathrm{op}} \le n + 1, \\
\lVert T_0'\psi \rVert_{\mathrm{op}} \le \delta
\end{gathered}
$$
일 때이다.

모든 $n$과 $\delta$에 대하여 $\lVert T_0x \rVert_Y < 1$이고 $q_{n,\delta}(T_0x) > n$인 $x \in D$가 있다. 실제로 $c = \delta/(n + 1)$은 부등식의 상수가 아니므로 $\lVert T_0'\psi \rVert_{\mathrm{op}} < c\, \lVert \psi \rVert_{\mathrm{op}}$인 $\psi \in Z'$이 있다. $\psi$는 영사상이 아니므로 스칼라배를 하여 $\lVert \psi \rVert_{\mathrm{op}} = n + 1$이라 해도 되고, 그러면 $\lVert T_0'\psi \rVert_{\mathrm{op}} < \delta$이다. 따라서 $|\psi| \le q_{n,\delta}$이다. $\{z \in Z : \lVert z \rVert_Y < 1,\ |\psi(z)| > n\}$은 $Z$의 공집합이 아닌 열린집합이다. $T_0$의 상이 조밀하므로 이 집합의 $T_0$에 의한 역상은 $X$의 공집합이 아닌 열린집합이고, $D$의 점 $x$를 갖는다. $q_{n,\delta}(T_0x) \ge |\psi(T_0x)| > n$이다.

그런 $x$ 가운데 $D$에서 가장 작은 것을 $x(n, \delta)$라 하자. $z = T_0x(n, \delta)$는 $q_{n,\delta}(z) > 0$이므로 영벡터가 아니다. 부분공간 $\{\alpha z : \alpha \in \mathbb{K}\}$에서 $f(\alpha z) = \alpha\, q_{n,\delta}(z)$라 하면 $|f| \le q_{n,\delta}$이다. 노름을 지키는 연장과 쌍대공간의 (6)의 (i)의 함수(공간 $Z$의 정렬된 조밀한 집합을 하나 정해 둔다)가 $f$의 연장 가운데 $|\psi| \le q_{n,\delta}$인 $\psi \in Z'$을 하나 정한다. 이것을 $\psi(n, \delta)$라 하자.

*셋째 단계: 급수.* 수열 $(x_n)$, $(\psi_n)$과 부호 $\varepsilon_n \in \{1, -1\}$을 재귀적으로 정한다([[recursion-theorem|재귀 정리]]). $j < n$인 항이 정해졌으면
$$
\delta_n = \frac{2^{-n}}{1 + \max_{j < n} \lVert x_j \rVert_X}
$$
이라 하고($n = 1$이면 $\delta_1 = 1/2$) $x_n = x(n, \delta_n)$, $\psi_n = \psi(n, \delta_n)$이라 한다. $s_n = \sum_{j=1}^{n-1} \varepsilon_j \psi_j(T_0x_n)$의 실수부가 $0$ 이상이면 $\varepsilon_n = 1$, 아니면 $\varepsilon_n = -1$이다. $\psi_n(T_0x_n)$은 $n$보다 큰 실수이므로
$$
\begin{aligned}
&\Bigl| \sum_{j=1}^{n} \varepsilon_j \psi_j(T_0x_n) \Bigr| \\
&\quad \ge |\operatorname{Re} s_n + \varepsilon_n \psi_n(T_0x_n)| \\
&\quad = |\operatorname{Re} s_n| + \psi_n(T_0x_n) > n
\end{aligned}
$$
이다. $j > n$이면
$$
\begin{aligned}
|\psi_j(T_0x_n)| &\le \lVert T_0'\psi_j \rVert_{\mathrm{op}} \lVert x_n \rVert_X \\
&\le \delta_j \lVert x_n \rVert_X \le 2^{-j}
\end{aligned}
$$
이다.

$\lVert T_0'\psi_n \rVert_{\mathrm{op}} \le 2^{-n}$이고 $X'$은 바나흐 공간이므로 [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 (1)과 (3)에 의해 $\eta = \sum_{n=1}^{\infty} \varepsilon_n T_0'\psi_n$이 $X'$에 있다. 부분합은 모두 $\operatorname{Ran} T_0'$에 들고 이것은 닫힌집합이므로 $\eta = T_0'\psi$인 $\psi \in Z'$이 있다. 모든 $n$에서
$$
\begin{aligned}
|\psi(T_0x_n)| &= |\eta(x_n)| \\
&= \Bigl| \sum_{j=1}^{\infty} \varepsilon_j \psi_j(T_0x_n) \Bigr| \\
&> n - \sum_{j=n+1}^{\infty} 2^{-j} \ge n - 1
\end{aligned}
$$
이다. 그러나 $\lVert T_0x_n \rVert_Y < 1$이므로 왼쪽은 $\lVert \psi \rVert_{\mathrm{op}}$ 이하이다. $n \ge \lVert \psi \rVert_{\mathrm{op}} + 1$이면 모순이다. 따라서 둘째 단계의 $c > 0$이 있다.

*넷째 단계: 공을 포함한다.* $K = \overline{T_0(B(0_X, 1))}$이라 하자. 폐포는 $Z$에서 취한다. $T_0(B(0_X, 1))$은 영벡터를 원소로 갖는 볼록 균형집합이고, 연산이 연속이므로 $K$는 닫힌 볼록 균형집합이다. $B(0_Z, c) \subseteq K$임을 보인다. $z \in Z - K$라 하자. [[separation-of-convex-sets-in-a-normed-space|노름공간의 볼록집합의 분리]]의 (5)에 의해 $K$에서 $|\psi| \le 1$이고 $|\psi(z)| > 1$인 $\psi \in Z'$이 있다. 모든 $x \in B(0_X, 1)$에서 $|(T_0'\psi)(x)| \le 1$이므로 $\lVert T_0'\psi \rVert_{\mathrm{op}} \le 1$이고, $\lVert \psi \rVert_{\mathrm{op}} \le c^{-1}$이다. 따라서 $1 < |\psi(z)| \le c^{-1} \lVert z \rVert_Y$, 곧 $\lVert z \rVert_Y > c$이다.

세 원리의 정렬 가분 판의 (2)에 의해 $T_0 : X \to Z$는 전사이다. 곧 $\operatorname{Ran} T = Z$이고 이것은 $Y$의 닫힌집합이다.

**(2).** (i) $\operatorname{Ker} T' = \operatorname{Ann}_{Y'}(\operatorname{Ran} T)$이므로 쌍대공간의 소멸 부분공간의 (2)이다. (ii) (1)의 (d)에 의해 $\operatorname{Ran} T' = \operatorname{Ann}_{X'}(\operatorname{Ker} T)$이므로 같은 항목의 (3)의 (i)이다.

(iii) $W$가 정렬 가분인 노름공간이면, $W$가 유한차원인 것은 정확히 $W'$이 유한차원일 때이고 두 차원이 같다는 것을 보이면 된다. 이것을 $W = Y/\operatorname{Ran} T$와 $W = \operatorname{Ker} T$에 쓴다. 두 공간은 노름공간의 몫의 (3)과 닫힌집합에서 고르는 함수의 (3)에 의해 정렬 가분이다. $w_1, \dots, w_n$이 $W$의 일차독립인 열이면 노름을 지키는 연장과 쌍대공간의 (5)에 의해 $\varphi_i(w_j)$가 $i = j$이면 $1$, 아니면 $0$인 $\varphi_1, \dots, \varphi_n \in W'$이 있고, $\sum_i \alpha_i \varphi_i = o$이면 $w_j$에서의 값 $\alpha_j$가 모두 $0$이므로 이 열은 일차독립이다. 따라서 $W'$이 유한차원이면 $W$도 유한차원이고 $\dim W \le \dim W'$이다. $W$가 유한차원이고 $w_1, \dots, w_n$이 기저이면 모든 $\varphi \in W'$은 $\varphi = \sum_i \varphi(w_i) \varphi_i$이므로 $W'$도 유한차원이고 $\dim W' \le n$이다.

**(3).** (i) $T$가 전사이면 세 원리의 정렬 가분 판의 (3)과 노름공간 사이의 쌍대작용소의 (5)에 의해 $T'$은 아래에서 어림된다. 거꾸로 $T'$이 아래에서 어림된다고 하자. $Y'$은 바나흐 공간이므로 아래에서 어림되는 작용소와 닫힌 상의 (3)에 의해 $\operatorname{Ran} T'$은 닫힌집합이다. (1)에 의해 $\operatorname{Ran} T = \operatorname{Ann}_Y(\operatorname{Ker} T')$이고, $T'$은 단사이므로 이것은 $Y$이다.

(ii) 노름공간 사이의 쌍대작용소의 (6)이다.

(iii) $T$가 전단사이면 세 원리의 정렬 가분 판의 (3)에 의해 $T^{-1}$은 유계 작용소이고, 쌍대작용소의 (2)의 (ii)에 의해 $T'$은 전단사이다. $T'$이 전단사이면 전사이므로 (ii)에 의해 $T$는 아래에서 어림되고, 따라서 단사이다. 또 $\operatorname{Ran} T' = X'$은 닫힌집합이므로 (1)에 의해 $\operatorname{Ran} T = \operatorname{Ann}_Y(\{o\}) = Y$이다.

**(4).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[밀기 작용소]
$X = Y = \ell^p(\mathbb{N})$이고 $1 \le p < \infty$라 합시다. [[operators-on-sequence-spaces|오른쪽 밀기]] $\mathsf{S}_{+}$의 상은 첫 좌표가 $0$인 벡터 전체이고 닫힌집합입니다. [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (3)으로 쌍대공간을 $\ell^q(\mathbb{N})$으로 보면 쌍대작용소는 왼쪽 밀기이고, 그 핵은 첫 좌표만 $0$이 아닐 수 있는 수열 전체입니다. 이 핵의 범함수가 모두 $0$인 벡터는 첫 좌표가 $0$인 벡터이므로 (b)가 맞습니다. 몫 $Y/\operatorname{Ran} \mathsf{S}_{+}$와 쌍대작용소의 핵은 모두 $1$차원입니다. $p = 1$이면 쌍대공간은 $\ell^\infty(\mathbb{N})$이어서 가분이 아니지만 정리는 그대로 성립합니다.
:::

:::counterexample[상이 닫혀 있지 않은 작용소]
$\ell^2(\mathbb{N})$에서 $n$번째 좌표에 $1/n$을 곱하는 작용소를 $A$라 합시다. $A$는 단사이고 $\lVert Ae_n \rVert = 1/n$이므로 아래에서 어림되지 않아, 상은 닫혀 있지 않습니다. $\ell^2(\mathbb{N})'$을 $\ell^2(\mathbb{N})$으로 보면 $A'$도 같은 작용소이므로 네 조건이 모두 깨집니다. $\operatorname{Ker} A' = \{o\}$이어서 $\operatorname{Ann}_Y(\operatorname{Ker} A')$은 전체이지만, $n$번째 좌표가 $1/n$인 벡터 $y$에서 $Ax = y$의 해는 $\ell^2(\mathbb{N})$에 없습니다. 모든 좌표가 $1$인 수열이어야 하기 때문입니다.
:::

:::counterexample[정의역이 완비가 아니면]
$X = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2$의 노름을 주고 $T : X \to \ell^2(\mathbb{N})$을 포함이라 합시다. 조밀한 부분공간 위의 유계 범함수는 하나뿐인 방법으로 노름을 지키며 연장되므로 $T'$은 노름을 보존하는 전단사입니다. $T'$의 상은 닫혀 있고 $T'$은 아래에서 어림됩니다. 그러나 $T$의 상은 닫혀 있지 않고 $T$는 전사가 아닙니다. $X$가 바나흐 공간이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$T$가 영사상이면 네 조건은 무엇을 말하는가?]
$\operatorname{Ran} T = \{0_Y\}$이고 $\operatorname{Ker} T' = Y'$, $\operatorname{Ran} T' = \{o\}$, $\operatorname{Ker} T = X$입니다. (b)는 $\operatorname{Ann}_Y(Y') = \{0_Y\}$라는 것이고 (d)는 $\operatorname{Ann}_{X'}(X) = \{o\}$라는 것입니다. 네 조건이 모두 성립합니다.
:::

:::check[증명의 셋째 단계에서 $\operatorname{Ran} T'$이 닫혀 있다는 가정은 어디에 쓰였는가?]
$T_0'\psi_n$들의 급수의 합 $\eta$가 다시 $T_0'\psi$ 꼴이라는 곳입니다. 이 가정이 없으면 $\eta$는 $X$ 위의 유계 범함수일 뿐이고, $Z$ 위의 유계 범함수 $\psi$에서 온다고 할 수 없어 모순이 나오지 않습니다.
:::

:::check[$Y$가 유한차원이면 이 정리는 무엇을 주는가?]
$\operatorname{Ran} T$가 유한차원이어서 닫혀 있으므로 네 조건이 언제나 성립합니다. $y$가 $T$의 상에 드는 것은 정확히 $T'\psi = o$인 모든 $\psi$에서 $\psi(y) = 0$일 때입니다. 일차연립방정식을 풀 수 있는 조건입니다.
:::
