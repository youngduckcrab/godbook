---
title: 범함수마다 유계인 집합
title_en: Weakly Bounded Sets Are Bounded
aliases: [약하게 유계인 집합, 약유계 집합의 유계성, 범함수마다 수렴하는 수열의 유계성, 미끄러지는 혹 논법, weakly bounded set, gliding hump]
kind: theorem
field: functional-analysis
msc: ["46B10", "46A30", "46B25"]
level: grad
summary: 정렬 가분인 노름공간의 부분집합은 유계 범함수마다의 상이 유계이면 유계이다. 공간이 완비라는 것도 쌍대공간이 정렬 가분이라는 것도 가정하지 않는다. 선형사상의 유계성을 범함수와 합성해 확인하는 판정과, 범함수마다 수렴하는 수열이 유계이고 극한의 노름이 하극한을 넘지 않는다는 것이 따른다.
requires: [norm-preserving-extension-theorem, well-orderably-separable-space, normed-space, bounded-linear-operator, space-of-bounded-operators, absolutely-convergent-series-in-a-normed-space, recursion-theorem, limit-superior-and-inferior, linear-maps-over-a-field]
proof: full
sources:
  - ref: ramesh-weak-topologies
    loc: "2.2절 Remark 2.13 (p.9), Definition 2.22, Remark 2.23 과 그 뒤의 문단 (p.10), Proposition 2.17 (pp.9–10)"
    checked: original
    note: "노름공간에서 약하게 유계인 집합이 유계라는 것과, 약하게 수렴하는 수열이 유계이고 극한의 노름이 하극한 이하라는 것의 근거이다. 출처는 앞의 것을 고른 유계 원리의 응용이라고만 적고, 뒤의 것은 바나흐 공간에서 벡터를 쌍대공간 위의 범함수로 보아 바나흐–슈타인하우스 정리로 증명한다. 그 길을 정렬 가분의 틀로 옮기려면 쌍대공간이 정렬 가분이어야 한다. 이 항목은 벡터와 범함수를 차례로 골라 급수로 더하는 미끄러지는 혹 논법을 써서 그 가정을 피한다. Remark 2.13 의 정규직교 기저의 수열은 (3)의 등호를 묻는 확인 질문의 예와 같은 대상이다."
  - ref: arcozzi-functional-analysis
    loc: "3.4.1.1 The weak topology, Proposition 3.4 의 (2), 식 (3.4.2) (pp.65–66); 3.5절, Exercise 3.12 (p.72)"
    checked: original
    note: "Proposition 3.4 의 (2)는 약하게 수렴하는 수열의 극한의 노름이 하극한 이하라는 것이고((3)), 식 (3.4.2)의 정규직교계는 (3)의 등호를 묻는 확인 질문의 예와 같은 대상이다. Exercise 3.12 는 범함수와 합성한 함수가 모두 립시츠이면 벡터값 함수도 립시츠라는 연습문제로, (1)을 차분의 몫의 집합에 쓴 꼴이다. 예시 '벡터값 함수의 차분'과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 쌍대공간 $X' = \mathscr{L}(X, \mathbb{K})$는 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 유계 작용소는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 선형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], $\liminf$는 [[limit-superior-and-inferior|상극한과 하극한]]의 것이다.

$X$가 $\mathbb{K}$ 위의 정렬 가분인 노름공간이라 하자. $X$가 완비라고도, $X'$이 정렬 가분이라고도 가정하지 않는다. 다음이 성립한다.

1. (유계인 집합) $S \subseteq X$에 대하여 다음은 서로 같은 말이다.
   - (a) $\{\lVert x \rVert_X : x \in S\}$는 위로 유계이다.
   - (b) 모든 $\varphi \in X'$에서 $\{|\varphi(x)| : x \in S\}$는 위로 유계이다.
2. (유계 작용소) $V$가 $\mathbb{K}$ 위의 노름공간이고 $T : V \to X$가 선형사상이라 하자. $T \in \mathscr{L}(V, X)$인 것은 정확히 모든 $\varphi \in X'$에서 $\varphi \circ T \in V'$일 때이다. $V$에 대한 가정은 없다.
3. (범함수마다 수렴하는 수열) $(x_n)$이 $X$의 수열이고 $x \in X$이며, 모든 $\varphi \in X'$에서 $(\varphi(x_n))$이 $\varphi(x)$로 수렴한다고 하자. 그러면 $(\lVert x_n \rVert_X)$은 유계이고
   $$
   \lVert x \rVert_X \le \liminf_{n \to \infty} \lVert x_n \rVert_X
   $$
   이다.
4. (가분인 경우) $X$가 가분이면 (1)–(3)이 아무 가정 없이 성립한다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, the dual space $X' = \mathscr{L}(X, \mathbb{K})$, well-orderable separability, bounded operators, linear maps and $\liminf$ are as in the corresponding entries.

Let $X$ be a well-orderably separable normed space over $\mathbb{K}$. Neither completeness of $X$ nor well-orderable separability of $X'$ is assumed. The following hold.

1. (Bounded sets) For $S \subseteq X$ the following are equivalent.
   - (a) $\{\lVert x \rVert_X : x \in S\}$ is bounded above.
   - (b) For every $\varphi \in X'$, $\{|\varphi(x)| : x \in S\}$ is bounded above.
2. (Bounded operators) Let $V$ be a normed space over $\mathbb{K}$ and $T : V \to X$ a linear map. Then $T \in \mathscr{L}(V, X)$ if and only if $\varphi \circ T \in V'$ for every $\varphi \in X'$. There is no assumption on $V$.
3. (Sequences converging under every functional) Let $(x_n)$ be a sequence in $X$ and $x \in X$, and suppose $(\varphi(x_n))$ converges to $\varphi(x)$ for every $\varphi \in X'$. Then $(\lVert x_n \rVert_X)$ is bounded and
   $$
   \lVert x \rVert_X \le \liminf_{n \to \infty} \lVert x_n \rVert_X.
   $$
4. (The separable case) If $X$ is separable, then (1)–(3) hold without any further assumption.
:::

## 직관

벡터의 집합이 유계인지 알고 싶은데 잴 수 있는 것이 범함수의 값뿐이라고 합시다. 범함수마다 상한은 다를 수 있습니다. 그래도 범함수를 **모두** 재어 보고 매번 유한한 상한이 나왔다면 집합 자체가 유계라는 것이 (1)입니다.

벡터 $x$를 범함수 $\varphi$에 $\varphi(x)$를 주는 작용소로 보면, 이것은 $X'$ 위의 점마다 유계인 작용소들이 고르게 유계라는 말입니다. [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 고른 유계 원리를 $X'$에 쓰면 될 것 같지만, 그러려면 $X'$이 정렬 가분이어야 합니다. $\ell^1(\mathbb{N})$처럼 가분인 공간에서도 쌍대공간은 가분이 아닐 수 있습니다.

그래서 나쁜 범함수를 손으로 만듭니다. 집합이 유계가 아니면 아주 긴 벡터 $x_1, x_2, \dots$를 집합에서 찾을 수 있습니다. 각 $x_n$의 길이를 재는 범함수 $\varphi_n$에 빨리 줄어드는 계수를 곱해 더합니다. 이 합을 $x_n$에서 재면 $n$번째 항이 크게 튀어나옵니다. 뒤의 항들은 계수가 작아서 그것을 지우지 못하고, 앞의 항들은 부호를 맞추어 두어서 지우지 못합니다. 튀어나온 자리가 $n$을 따라 옮겨 가므로 이 방법을 미끄러지는 혹이라고 부릅니다.

## 증명

:::idea
$S$가 유계가 아니라고 하고, 범함수 $\varphi = \sum_n \varepsilon_n 3^{-n} \varphi_n$의 값이 $S$ 위에서 유계가 아니게 만든다. 부호 $\varepsilon_n$은 앞의 부분합과 어긋나지 않게 정한다.
:::

:::hint
$S$의 점을 직접 고르는 대신, $S$에서 거리가 $1$보다 작은 $D$의 점들을 쓴다.
:::

:::hint
$\lVert x_n \rVert_X \ge n 3^n$이고 $\varphi_n(x_n) = \lVert x_n \rVert_X$이면, $n$ 뒤의 항들이 $x_n$에서 갖는 값의 합은 $\frac{1}{2} 3^{-n} \lVert x_n \rVert_X$ 이하이다.
:::

:::proof
**(1).** (a)이고 상계가 $C$이면 $|\varphi(x)| \le \lVert \varphi \rVert_{\mathrm{op}}\, C$이므로 (b)이다.

(b)이고 (a)가 아니라고 하자. $(D, \preceq)$를 $X$의 정렬된 조밀한 집합이라 하고
$$
\begin{aligned}
E = \{&a \in D : \lVert a - s \rVert_X < 1 \\
&\text{인 } s \in S \text{가 있다}\}
\end{aligned}
$$
라 하자. 모든 실수 $r$에 대하여 $\lVert a \rVert_X \ge r$인 $a \in E$가 있다. $\lVert s \rVert_X > r + 1$인 $s \in S$와 $\lVert a - s \rVert_X < 1$인 $a \in D$를 잡으면 된다. 또 $\varphi \in X'$이고 $S$에서 $|\varphi| \le c$이면 $E$에서 $|\varphi| \le c + \lVert \varphi \rVert_{\mathrm{op}}$이다.

자연수 $n$마다 $x_n$을 $\lVert a \rVert_X \ge n 3^n$인 가장 작은 $a \in E$라 하자. $x_n \ne 0_X$이므로 노름을 지키는 연장과 쌍대공간의 (6)의 (ii)의 함수가 $\lVert \varphi_n \rVert_{\mathrm{op}} = 1$이고 $\varphi_n(x_n) = \lVert x_n \rVert_X$인 $\varphi_n \in X'$을 정한다. $\varepsilon_n \in \{1, -1\}$을 재귀적으로 정한다([[recursion-theorem|재귀 정리]]). $\varepsilon_j$($j < n$)가 정해졌으면
$$
s_n = \sum_{j=1}^{n-1} \varepsilon_j 3^{-j} \varphi_j(x_n)
$$
이라 하고, $\operatorname{Re} s_n \ge 0$이면 $\varepsilon_n = 1$, 아니면 $\varepsilon_n = -1$로 둔다. $s_1 = 0$이다.

$\lVert \varepsilon_n 3^{-n} \varphi_n \rVert_{\mathrm{op}} = 3^{-n}$이고 $X'$은 바나흐 공간이므로 [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 (1)과 (3)에 의해 $\varphi = \sum_{n=1}^{\infty} \varepsilon_n 3^{-n} \varphi_n$이 $X'$에 있다. [[space-of-bounded-operators|유계 작용소의 공간]]의 (3)에 의해 $\varphi(x_n)$은 값들의 급수의 합이다.

자연수 $n$을 고정하자. $\operatorname{Re} s_n$과 $\varepsilon_n$의 부호가 같으므로
$$
\begin{aligned}
&|s_n + \varepsilon_n 3^{-n} \varphi_n(x_n)| \\
&\quad \ge |\operatorname{Re} s_n + \varepsilon_n 3^{-n} \lVert x_n \rVert_X| \\
&\quad = |\operatorname{Re} s_n| + 3^{-n} \lVert x_n \rVert_X \\
&\quad \ge 3^{-n} \lVert x_n \rVert_X
\end{aligned}
$$
이다. 뒤의 항들은
$$
\begin{aligned}
&\Bigl| \sum_{j=n+1}^{\infty} \varepsilon_j 3^{-j} \varphi_j(x_n) \Bigr| \\
&\quad \le \sum_{j=n+1}^{\infty} 3^{-j} \lVert x_n \rVert_X \\
&\quad = \tfrac{1}{2}\, 3^{-n} \lVert x_n \rVert_X
\end{aligned}
$$
이다. 따라서 $|\varphi(x_n)| \ge \frac{1}{2} 3^{-n} \lVert x_n \rVert_X \ge n/2$이다. $n$은 임의이므로 $\varphi$는 $E$에서 유계가 아니다. 이것은 (b)에 어긋난다.

**(2).** $T$가 유계 작용소이면 합성 $\varphi \circ T$도 유계 작용소이다. 거꾸로 모든 $\varphi \circ T$가 $V'$에 들면, $S = \{Tv : v \in V,\ \lVert v \rVert_V \le 1\}$에서 $|\varphi|$는 $\lVert \varphi \circ T \rVert_{\mathrm{op}}$ 이하이다. (1)에 의해 $S$는 유계이고, 유계 작용소와 작용소 노름의 (1)에 의해 $T$는 유계 작용소이다.

**(3).** 수렴하는 스칼라의 수열은 유계이므로 $S = \{x_n : n \in \mathbb{N}\}$은 (1)의 (b)를 만족하고, $(\lVert x_n \rVert_X)$은 유계이다. $x = 0_X$이면 부등식은 분명하다. $x \ne 0_X$이면 노름을 지키는 연장과 쌍대공간의 (3)의 (i)에 의해 $\lVert \varphi \rVert_{\mathrm{op}} = 1$이고 $\varphi(x) = \lVert x \rVert_X$인 $\varphi \in X'$이 있다. $t < \lVert x \rVert_X$이면 어떤 $k$가 있어 모든 $n \ge k$에서 $\lVert x_n \rVert_X \ge |\varphi(x_n)| > t$이므로 하극한은 $t$ 이상이다. $t$는 임의이므로 부등식을 얻는다.

**(4).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[완비가 아닌 공간에서]
$X = \mathrm{c}_{00}(\mathbb{N})$에 상한의 노름을 주면 가분이고 완비가 아닙니다. $\varphi_n(x) = n\,x(n)$이라 하면 $x$마다 $0$이 아닌 값이 유한 개이므로 $(\varphi_n)$은 점마다 유계이지만 $\lVert \varphi_n \rVert_{\mathrm{op}} = n$입니다. 이 공간에서 범함수의 집합에 대한 고른 유계 원리는 성립하지 않습니다. 그런데 벡터의 집합에 대한 (1)은 이 공간에서도 성립합니다. 증명에서 급수를 더한 곳이 $X$가 아니라 언제나 완비인 $X'$이기 때문입니다.
:::

:::example[벡터값 함수의 차분]
$X$가 가분 노름공간이고 $f : \mathbb{R} \to X$가 함수이며, 모든 $\varphi \in X'$에서 $\varphi \circ f$가 립시츠 함수라고 합시다. 상수는 $\varphi$마다 달라도 됩니다. $s \ne t$인 모든 $s$, $t$에서 $(s - t)^{-1}(f(s) - f(t))$를 모은 집합을 $S$라 하면 (1)의 (b)가 성립합니다. 따라서 $S$는 유계이고 $f$는 립시츠 함수입니다.
:::

:::counterexample[범함수의 일부만 재면]
$X = \ell^2(\mathbb{N})$이고 $S = \{n e_n : n \in \mathbb{N}\}$이라 합시다. 좌표를 읽는 범함수만 재면 $k$번째 좌표의 값은 $0$과 $k$뿐이어서 모두 유계입니다. 유한 개의 좌표의 일차결합도 그렇습니다. 그러나 $S$는 유계가 아닙니다. $y(n) = n^{-3/4}$은 $\ell^2(\mathbb{N})$에 들고, $y$와의 내적으로 정해지는 범함수의 $n e_n$에서의 값은 $n^{1/4}$입니다. (1)의 (b)에서 조밀한 부분공간의 범함수만 확인하는 것으로는 모자랍니다.
:::

## 확인 질문

:::check[증명에서 $S$의 원소를 직접 고르지 않고 $E$의 원소를 고른 까닭은 무엇인가?]
$S$는 아무 집합이어서 그 원소를 하나씩 고르는 규칙이 없습니다. $E$는 정렬된 집합 $D$의 부분집합이므로 조건을 만족하는 가장 작은 원소를 말할 수 있습니다. $E$의 점은 $S$의 점과 거리가 $1$보다 작으므로 두 집합은 범함수마다 유계인지도, 유계인지도 같습니다.
:::

:::check[(3)의 부등식에서 등호가 성립하지 않는 예는 무엇인가?]
$\ell^2(\mathbb{N})$의 $x_n = e_n$입니다. 모든 유계 범함수에서 값이 $0$으로 가므로 극한은 $0$이고 노름은 $0$이지만, $\lVert e_n \rVert = 1$이므로 하극한은 $1$입니다.
:::
