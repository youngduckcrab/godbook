---
title: 헬리의 보조정리
title_en: Helly's Lemma for Bounded Functionals
aliases: [유한 개의 범함수에 대한 헬리의 보조정리, 헬리의 조건, 유한 개의 범함수의 값을 이루는 벡터, Helly's lemma, Helly's condition, finitely many prescribed values of functionals]
kind: lemma
field: functional-analysis
msc: ["46B10", "46B20"]
level: grad
summary: 유계 범함수 유한 개의 값을 미리 정했을 때 그 값을 이루는 노름이 작은 벡터가 있을 조건을 범함수들의 일차결합의 노름으로 적는다. 그 결과로 두 번 쌍대공간의 원소는 유한 개의 범함수 위에서는 노름이 거의 같은 벡터와 구별되지 않는다. 공간에 대한 가정은 없다.
requires: [quotient-of-a-normed-space, bidual-and-reflexive-space, norm-preserving-extension-theorem, normed-space, bounded-linear-operator, norms-on-finite-dimensional-spaces, separable-normed-space]
proof: full
sources:
  - ref: zhou-characterizations-of-reflexive-spaces
    loc: "3.1절 Theorem 3.7 과 증명, Corollary 3.8 (pp.15–16)"
    checked: original
    note: "(1)과 (2)에 해당한다. Theorem 3.7 의 조건은 정한 값과 계수가 실수인 꼴이고 상수는 양수이며, 같은 정리의 둘째 꼴은 복소수 계수까지 쓴다. Corollary 3.8 은 스칼라를 따로 적지 않는다. 출처는 아핀 부분공간을 포함하는 초평면으로 증명한다. 이 항목은 공통 핵으로 나눈 유한차원 공간에서 노름을 재는 범함수를 쓰고, 상수가 0 인 경우와 복소수 스칼라를 함께 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 두 번 쌍대공간 $X''$은 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]]의 것이다.

$X$가 $\mathbb{K}$ 위의 노름공간이고 $n \ge 0$이 정수이며 $\varphi_1, \dots, \varphi_n \in X'$이라 하자. $X$에 대한 다른 가정은 없다. 다음이 성립한다.

1. (값을 이루는 벡터) $c_1, \dots, c_n \in \mathbb{K}$이고 $\gamma \ge 0$이 실수라 하자. 다음 둘은 서로 같은 말이다.
   - (a) 모든 $a_1, \dots, a_n \in \mathbb{K}$에서
     $$
     \Bigl| \sum_{i=1}^{n} a_i c_i \Bigr| \le \gamma\, \Bigl\lVert \sum_{i=1}^{n} a_i \varphi_i \Bigr\rVert_{\mathrm{op}}
     $$
     이다.
   - (b) 모든 실수 $\varepsilon > 0$에 대하여, $\lVert x \rVert_X < \gamma + \varepsilon$이고 모든 $i$에서 $\varphi_i(x) = c_i$인 $x \in X$가 있다.
2. (두 번 쌍대공간의 원소를 흉내 내기) $\omega \in X''$이고 $\varepsilon > 0$이 실수이면, $\lVert x \rVert_X < \lVert \omega \rVert_{\mathrm{op}} + \varepsilon$이고 모든 $i$에서 $\varphi_i(x) = \omega(\varphi_i)$인 $x \in X$가 있다.
3. (닫힌 단위 공의 벡터로 흉내 내기) $\omega \in X''$이고 $\lVert \omega \rVert_{\mathrm{op}} \le 1$이며 $\eta > 0$이 실수이면, $\lVert x \rVert_X \le 1$이고 모든 $i$에서 $|\varphi_i(x) - \omega(\varphi_i)| < \eta$인 $x \in X$가 있다.
:::

:::english
$\mathbb{K}$, normed spaces, the dual space $X'$ and the bidual $X''$ are as in their entries.

Let $X$ be a normed space over $\mathbb{K}$, $n \ge 0$ an integer and $\varphi_1, \dots, \varphi_n \in X'$. Nothing else is assumed about $X$. The following hold.

1. (Vectors attaining given values) Let $c_1, \dots, c_n \in \mathbb{K}$ and let $\gamma \ge 0$ be real. The following are equivalent.
   - (a) For all $a_1, \dots, a_n \in \mathbb{K}$,
     $$
     \Bigl| \sum_{i=1}^{n} a_i c_i \Bigr| \le \gamma\, \Bigl\lVert \sum_{i=1}^{n} a_i \varphi_i \Bigr\rVert_{\mathrm{op}}.
     $$
   - (b) For every real $\varepsilon > 0$ there is $x \in X$ with $\lVert x \rVert_X < \gamma + \varepsilon$ and $\varphi_i(x) = c_i$ for all $i$.
2. (Imitating an element of the bidual) If $\omega \in X''$ and $\varepsilon > 0$ is real, then there is $x \in X$ with $\lVert x \rVert_X < \lVert \omega \rVert_{\mathrm{op}} + \varepsilon$ and $\varphi_i(x) = \omega(\varphi_i)$ for all $i$.
3. (Imitation by vectors of the closed unit ball) If $\omega \in X''$, $\lVert \omega \rVert_{\mathrm{op}} \le 1$ and $\eta > 0$ is real, then there is $x \in X$ with $\lVert x \rVert_X \le 1$ and $|\varphi_i(x) - \omega(\varphi_i)| < \eta$ for all $i$.
:::

## 직관

계기 $\varphi_1, \dots, \varphi_n$이 정해진 눈금 $c_1, \dots, c_n$을 가리키게 하는 벡터를 찾는 문제입니다. 연립일차방정식이지만 벡터가 작아야 한다는 조건이 붙어 있습니다. 눈금을 아무렇게나 정할 수는 없습니다. 계기들을 섞어 만든 $\sum_i a_i \varphi_i$는 노름이 $\gamma$인 벡터에서 $\gamma \lVert \sum_i a_i \varphi_i \rVert_{\mathrm{op}}$보다 큰 눈금을 가리킬 수 없기 때문입니다. 보조정리는 이 뻔한 제한을 모두 지키면 작은 벡터가 정말 있다고 말합니다. 다만 노름은 $\gamma$보다 조금 클 수 있습니다.

(2)는 $X''$에 대한 말로 읽을 때 힘이 있습니다. $X''$에는 벡터에서 오지 않은 원소가 있을 수 있습니다. 그러나 범함수를 유한 개만 들고 가서 시험하면 그런 원소를 벡터와 구별하지 못합니다. 크기까지 거의 같은 벡터가 똑같은 답을 내놓습니다.

증명이 가정을 쓰지 않는 까닭은 유한 개의 범함수가 보는 것이 유한차원뿐이라는 데 있습니다. 공통 핵으로 나누면 유한차원 공간이 남고, 그곳에서는 노름을 재는 범함수가 언제나 있습니다.

이름이 비슷한 [[helly-theorem|헬리 정리]]는 볼록집합들이 공통점을 갖는 조건에 대한 정리이고, 이 보조정리와는 다른 것입니다.

## 증명

:::idea
$K$를 범함수들의 공통 핵이라 하면 $X/K$는 유한차원이다. 값이 $c_i$인 잉여류의 몫노름이 $\gamma$ 이하임을 그 노름을 재는 범함수로 보인다.
:::

:::hint
$X/K$ 위의 범함수를 $X$로 끌어 올리면 $\varphi_1, \dots, \varphi_n$의 일차결합이 된다. 왜 그런가?
:::

:::proof
**(1).** (b)에서 (a)가 나온다. (b)의 $x$에서
$$
\begin{aligned}
\Bigl| \sum_i a_i c_i \Bigr| &= \Bigl| \Bigl(\sum_i a_i \varphi_i\Bigr)(x) \Bigr| \\
&\le (\gamma + \varepsilon) \Bigl\lVert \sum_i a_i \varphi_i \Bigr\rVert_{\mathrm{op}}
\end{aligned}
$$
이고 $\varepsilon > 0$이 임의이기 때문이다.

(a)를 가정하고 (b)를 보인다. $n = 0$이면 $x = 0_X$가 조건을 만족하므로 $n \ge 1$이라 하자. $\Phi(x) = (\varphi_1(x), \dots, \varphi_n(x))$로 정한 선형사상 $\Phi : X \to \mathbb{K}^n$의 상을 $R$, 핵을 $K$라 하자. $\mathbb{K}^n$ 위의 선형범함수는 모두 $\sum_i a_i z_i$의 꼴이다.

*$c = (c_1, \dots, c_n) \in R$이다.* 그렇지 않다고 하자. $R$는 유한차원이므로 $\mathbb{K}^n$의 닫힌집합이고, $\mathbb{K}^n$은 가분이므로 노름을 지키는 연장과 쌍대공간의 (4)의 (i)에 의해 $R$에서 $0$이고 $c$에서 $0$이 아닌 선형범함수 $\sum_i a_i z_i$가 있다. 그러면 $\sum_i a_i \varphi_i = o$인데 $\sum_i a_i c_i \ne 0$이므로 (a)에 어긋난다.

*잉여류의 노름.* $K$는 닫힌 부분공간 $\operatorname{Ker} \varphi_1, \dots, \operatorname{Ker} \varphi_n$의 교집합이므로 닫힌집합이다. $\Phi(x_0) = c$인 $x_0 \in X$를 잡고 $\xi = x_0 + K \in X/K$라 하자. $\xi$는 $\Phi(x) = c$인 $x$ 전체이다. $\lVert \xi \rVert_{X/K} \le \gamma$임을 보인다. $\xi$가 영벡터이면 그렇다. $\xi$가 영벡터가 아니라 하자. $\Phi$가 $X/K$에서 $R$로의 전단사 선형사상으로 지나가므로 $X/K$는 유한차원이고, [[separable-normed-space|가분 거리공간]]의 (8)의 (i)에 의해 가분이다. 노름을 지키는 연장과 쌍대공간의 (3)의 (i)에 의해 $\lVert g \rVert_{\mathrm{op}} = 1$이고 $g(\xi) = \lVert \xi \rVert_{X/K}$인 $g \in (X/K)'$이 있다.

$g \circ \pi_K$는 $K$에서 $0$이므로 $g \circ \pi_K = h \circ \Phi$인 선형사상 $h : R \to \mathbb{K}$가 있다. [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 $h$는 유계이고 $\mathbb{K}^n$까지 연장되므로 모든 $z \in R$에서 $h(z) = \sum_i a_i z_i$인 $a_1, \dots, a_n \in \mathbb{K}$가 있다. 곧 $g \circ \pi_K = \sum_i a_i \varphi_i$이다. [[quotient-of-a-normed-space|노름공간의 몫]]의 (2)에 의해 이 범함수의 노름은 $\lVert g \rVert_{\mathrm{op}} = 1$이다. 따라서
$$
\begin{aligned}
\lVert \xi \rVert_{X/K} &= g(\pi_K x_0) = \sum_i a_i c_i \\
&\le \gamma\, \Bigl\lVert \sum_i a_i \varphi_i \Bigr\rVert_{\mathrm{op}} = \gamma
\end{aligned}
$$
이다.

*벡터를 얻기.* 노름공간의 몫의 (1)의 (ii)에 의해 $\lVert x \rVert_X < \lVert \xi \rVert_{X/K} + \varepsilon \le \gamma + \varepsilon$인 $x \in \xi$가 있고 $\Phi(x) = c$이다.

**(2).** $c_i = \omega(\varphi_i)$, $\gamma = \lVert \omega \rVert_{\mathrm{op}}$로 두면 $\sum_i a_i c_i = \omega(\sum_i a_i \varphi_i)$이므로 (a)가 성립한다.

**(3).** $m$을 모든 $\lVert \varphi_i \rVert_{\mathrm{op}}$ 이상인 양의 실수라 하고 $\theta = \eta/(2m)$으로 두자. (2)에 의해 $\lVert y \rVert_X < 1 + \theta$이고 $\varphi_i(y) = \omega(\varphi_i)$인 $y$가 있다. $x = (1 + \theta)^{-1} y$로 두면 $\lVert x \rVert_X \le 1$이고
$$
\begin{aligned}
&|\varphi_i(x) - \omega(\varphi_i)| \\
&\quad = \frac{\theta}{1 + \theta}\,|\omega(\varphi_i)| \\
&\quad \le \theta m < \eta
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[평면에서 방정식 하나]
$X = \mathbb{R}^2$에 유클리드 노름을 주고 $\varphi(x) = 3x_1 + 4x_2$라 합시다. $\lVert \varphi \rVert_{\mathrm{op}} = 5$이므로 $\varphi(x) = c$에 대한 조건 (a)는 $|c| \le 5\gamma$입니다. 가장 작은 $\gamma$는 $|c|/5$이고, 이것은 원점에서 직선 $3x_1 + 4x_2 = c$까지의 거리입니다. 유한차원에서는 이 노름을 정확히 이루는 벡터 $(3c/25, 4c/25)$가 있어서 $\varepsilon$이 필요 없습니다.
:::

:::counterexample[$\varepsilon$을 뺄 수 없다]
$X = \mathrm{c}_0(\mathbb{N})$, $\varphi(x) = \sum_k 2^{-k} x(k)$, $c = 1$, $\gamma = 1$이라 합시다. $\lVert \varphi \rVert_{\mathrm{op}} = 1$이므로 (a)가 성립합니다. 그런데 $\lVert x \rVert_{\ell^\infty} \le 1$인 $x \in X$에서는 $|x(k)| < 1$인 $k$가 있으므로 $|\varphi(x)| < 1$입니다. 노름이 $1$ 이하이면서 $\varphi(x) = 1$인 벡터는 없습니다.
:::

:::counterexample[범함수가 무한히 많으면 성립하지 않는다]
$X = \mathrm{c}_0(\mathbb{N})$에서 $\varphi_n(x) = x(n)$이라 하고 모든 $n$에서 $c_n = 1$이라 합시다. 어느 유한 개를 골라도 $|\sum_i a_i| \le \sum_i |a_i| = \lVert \sum_i a_i \varphi_i \rVert_{\mathrm{op}}$이므로 $\gamma = 1$로 조건 (a)가 성립합니다. 그러나 모든 $n$에서 $x(n) = 1$인 수열은 $0$으로 가지 않으므로 $X$에 없습니다. 이 값들은 $X''$의 원소 하나에서 온 것입니다.
:::

## 확인 질문

:::check[$\gamma = 0$이면 (a)는 무엇을 뜻하는가?]
모든 $i$에서 $c_i = 0$이라는 뜻입니다. $a_i = 1$이고 나머지가 $0$일 때를 보면 그렇습니다. 이때 $x = 0_X$가 (b)를 만족합니다.
:::

:::check[$\varphi_1, \varphi_2$가 일차종속이면 (a)는 $c_1$, $c_2$에 어떤 제한을 주는가?]
같은 관계를 강요합니다. $\varphi_2 = 2\varphi_1$이면 $a_1 = 2$, $a_2 = -1$에서 오른쪽이 $0$이므로 $c_2 = 2c_1$입니다. 증명에서 $c$가 $\Phi$의 상에 든다고 한 것이 이 말입니다.
:::
