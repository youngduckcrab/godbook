---
title: 반사적인 공간과 그렇지 않은 공간
title_en: Reflexive and Non-Reflexive Spaces
aliases: [수열공간의 반사성, ℓᵖ 공간의 반사성, c₀ 의 두 번 쌍대공간, 연속함수 공간은 반사적이지 않다, reflexivity of sequence spaces, bidual of c0, non-reflexive spaces]
kind: proposition
field: functional-analysis
msc: ["46B10", "46B25", "46B45", "46B26"]
level: grad
summary: 지수가 1 보다 크고 유한한 수열공간은 첨자의 집합이 무엇이든 반사적이다. 첨자의 집합이 무한이면 0 으로 가는 함수의 공간은 반사적이지 않고 그 두 번 쌍대공간은 유계 함수의 공간이다. 닫힌구간의 연속함수의 공간도 반사적이지 않으며, 유계 함수의 공간이 정렬 가분이면 지수가 1 과 무한대인 공간도 그렇다.
requires: [bidual-and-reflexive-space, permanence-of-reflexivity, norm-preserving-extension-theorem, well-orderably-separable-space, duals-of-lp-spaces, lp-space-on-a-set, finitely-supported-and-null-functions, space-of-bounded-functions-is-banach, banach-space, separable-normed-space, milman-pettis-theorem, banach-limit]
proof: full
sources:
  - ref: acosta-babb-exploring-convexity
    loc: "Definition 24 뒤의 글 (p.10)"
    checked: original
    note: "지수가 1 보다 크고 유한한 L^p 가 반사적이고 L¹ 과 L^∞ 는 그렇지 않다고 적는다. 쌍대공간을 두 번 취하는 짧은 까닭만 적고 그것을 엄밀하게 만드는 일을 독자에게 묻는다. 이 항목의 (1)이 수열공간에서 그 일을 한다."
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Exercise 3.7 (pp.62–63), Exercise 3.9 뒤의 글 (p.63)"
    checked: original
    note: "수렴하는 수열의 공간에서 극한을 주는 범함수로 지수가 1 인 수열공간이 반사적이지 않다는 것을 이끌게 하는 연습문제이다. (4)는 같은 생각을 값이 모두 1 인 함수에서 1 이고 0 으로 가는 함수에서 0 인 범함수로 쓴다. p.63 의 글은 지수가 1 인 수열공간이 가분이고 유계 수열의 공간이 가분이 아니라는 것을 반사적이지 않은 또 하나의 까닭으로 적는다."
  - ref: karagila-zornian-functional-analysis
    loc: "3.3 Strange consequences, Theorem 36, Theorem 37 과 증명 (pp.17–18); 3.4절 Theorem 44 의 증명 (p.20)"
    checked: original
    note: "ZF 에 의존 선택과 실수의 모든 집합이 베어 성질을 갖는다는 가정을 더하면 지수가 1 인 수열공간이 반사적이라고 적는다. (4)에서 가정을 드러낸 까닭과 통하는 출처의 주장이고, 이 항목은 그것을 증명하지도 쓰지도 않는다. Theorem 44 의 증명은 바나흐 극한이 합이 수렴하는 수열에서 오지 않는다는 것을 쓴다. 반례 '바나흐 극한은 수열에서 오지 않는다'와 같은 발상이다."
  - ref: zhou-characterizations-of-reflexive-spaces
    loc: "4절의 머리글 (p.19)"
    checked: original
    note: "지수가 1 인 수열공간과 0 으로 가는 수열의 공간이 반사적이지 않은 바나흐 공간이라고 증명 없이 적는다. (2)와 (4)에서 다루는 공간이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell^p(I)$와 켤레 지수, 한 점의 함수 $e_s$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]], $\mathrm{c}_0(I)$는 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]], 짝짓기가 주는 범함수 $\varphi_y$와 $\psi_y$는 [[duals-of-lp-spaces|수열공간의 유계 범함수]], 고른 노름을 준 $C([a, b], \mathbb{K})$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 것이다. 두 번 쌍대공간, 표준 사상 $J_X$, 반사적이라는 말은 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. $I$는 아무 집합이다.

1. (지수가 $1$보다 크고 유한한 경우) $1 < p < \infty$이면 $\ell^p(I)$는 반사적이다. $I$에 대한 가정은 없다.
2. ($\mathrm{c}_0(I)$의 두 번 쌍대공간) $z \in \ell^\infty(I)$에 대하여 모든 $y \in \ell^1(I)$에서
   $$
   \omega_z(\psi_y) = \sum_{s \in I} z(s)\,y(s)
   $$
   인 $\omega_z \in \mathrm{c}_0(I)''$이 정확히 하나 있다. $z$를 $\omega_z$로 보내는 사상은 $\ell^\infty(I)$에서 $\mathrm{c}_0(I)''$으로의 노름을 보존하는 전단사 선형사상이고, $x \in \mathrm{c}_0(I)$이면 $J_{\mathrm{c}_0(I)}\,x = \omega_x$이다. 따라서 $I$가 무한집합이면 $\mathrm{c}_0(I)$는 반사적이지 않다.
3. (연속함수의 공간) $a < b$이면 $C([a, b], \mathbb{K})$는 반사적이지 않다.
4. (지수가 $1$과 $\infty$인 경우) $I$가 무한집합이고 $\ell^\infty(I)$가 정렬 가분이면 $\ell^1(I)$와 $\ell^\infty(I)$는 반사적이지 않다. 특히 $\mathbb{R}$을 정렬할 수 있으면 $\ell^1(\mathbb{N})$과 $\ell^\infty(\mathbb{N})$은 반사적이지 않다.
5. (유한집합) $I$가 유한집합이면 $1 \le p \le \infty$인 모든 $p$에서 $\ell^p(I)$는 반사적이고 $\mathrm{c}_0(I)$도 반사적이다.
:::

:::english
$\ell^p(I)$, conjugate exponents, the point functions $e_s$, $\mathrm{c}_0(I)$, the functionals $\varphi_y$ and $\psi_y$ given by the pairing, and $C([a, b], \mathbb{K})$ with the uniform norm are as in their entries; so are the bidual, the canonical map $J_X$, reflexivity and well-orderable separability. $I$ is any set.

1. (Finite exponents larger than $1$) If $1 < p < \infty$, then $\ell^p(I)$ is reflexive. Nothing is assumed about $I$.
2. (The bidual of $\mathrm{c}_0(I)$) For $z \in \ell^\infty(I)$ there is exactly one $\omega_z \in \mathrm{c}_0(I)''$ with
   $$
   \omega_z(\psi_y) = \sum_{s \in I} z(s)\,y(s)
   $$
   for all $y \in \ell^1(I)$. The map taking $z$ to $\omega_z$ is a norm-preserving linear bijection from $\ell^\infty(I)$ onto $\mathrm{c}_0(I)''$, and $J_{\mathrm{c}_0(I)}\,x = \omega_x$ for $x \in \mathrm{c}_0(I)$. Hence $\mathrm{c}_0(I)$ is not reflexive if $I$ is infinite.
3. (Spaces of continuous functions) If $a < b$, then $C([a, b], \mathbb{K})$ is not reflexive.
4. (Exponents $1$ and $\infty$) If $I$ is infinite and $\ell^\infty(I)$ is well-orderably separable, then $\ell^1(I)$ and $\ell^\infty(I)$ are not reflexive. In particular, if $\mathbb{R}$ can be well-ordered, then $\ell^1(\mathbb{N})$ and $\ell^\infty(\mathbb{N})$ are not reflexive.
5. (Finite sets) If $I$ is finite, then $\ell^p(I)$ is reflexive for all $p$ with $1 \le p \le \infty$, and so is $\mathrm{c}_0(I)$.
:::

## 직관

수열공간에서는 쌍대공간이 다시 수열공간이므로 두 번 쌍대공간을 눈으로 볼 수 있습니다. 쌍대를 취할 때마다 지수가 켤레 지수로 바뀝니다. $1 < p < \infty$이면 $p$가 $q$로 갔다가 $p$로 돌아옵니다. 돌아온 공간이 처음과 같다는 것뿐 아니라, 돌아오는 길이 꼭 $J_X$라는 것까지 확인해야 반사적이라고 할 수 있습니다.

$\mathrm{c}_0$에서 시작하면 $\ell^1$을 거쳐 $\ell^\infty$에 닿습니다. 처음보다 큰 공간입니다. 값이 모두 $1$인 함수처럼 $0$으로 가지 않는 함수들이 새로 생긴 원소입니다.

$\ell^1$에서 시작하면 $\ell^\infty$의 쌍대공간에 닿습니다. 이 공간의 원소가 모두 수열에서 오는지는 앞의 경우처럼 계산만으로 정해지지 않습니다. 수열에서 오지 않은 범함수가 하나라도 있으면 $\ell^1$은 반사적이지 않습니다. 그런 범함수를 한–바나흐 정리로 만들려면 $\ell^\infty$가 정렬 가분이라는 가정이 필요하고, (4)는 그 가정을 드러내 적습니다. $\ell^\infty(\mathbb{N})$은 가분이 아니므로 이 가정을 가분에서 얻을 수는 없습니다.

연속함수의 공간에서는 쌍대공간을 구하지 않습니다. 서로 겹치지 않는 봉우리를 무한히 많이 세우고 봉우리의 높이를 수열로 정하면 $\mathrm{c}_0(\mathbb{N})$이 통째로 들어 있는 것이 보입니다. 반사적인 공간이라면 닫힌 부분공간도 반사적이어야 하므로 이것으로 끝납니다.

## 증명

:::idea
(1)과 (2)는 쌍대공간의 모양에서 바로 계산한다. (3)과 (4)는 반사적이지 않은 닫힌 부분공간이나, 수열에서 오지 않은 범함수 하나를 찾는다.
:::

:::hint
(4)에서 $\mathrm{c}_0(I)$의 모든 벡터에서 $0$이고 값이 모두 $1$인 함수에서 $1$인 범함수가 $\ell^1(I)$의 벡터에서 올 수 있는가? 한 점의 함수에서의 값을 보라.
:::

:::proof
**(1).** $q$를 $p$의 켤레 지수라 하면 $1 < q < \infty$이다. $I = \emptyset$이면 영공간이므로 $I \ne \emptyset$이라 하자. 수열공간의 유계 범함수의 (3)에 의해 $\ell^p(I)'$의 원소는 모두 $y \in \ell^q(I)$의 $\varphi_y$이다.

*노름을 보존한다.* $x \in \ell^p(I)$라 하자. 같은 항목의 (5)를 $p$와 $q$의 자리를 바꾸어 쓰면 $\sum_s x(s)\,y(s) = \lVert x \rVert_{\ell^p}$이고 $\lVert y \rVert_{\ell^q} = 1$인 $y$가 있다. $\lVert \varphi_y \rVert_{\mathrm{op}} = 1$이고 $\varphi_y(x) = \lVert x \rVert_{\ell^p}$이므로 $\lVert J x \rVert_{\mathrm{op}} \ge \lVert x \rVert_{\ell^p}$이다. 여기서 $J$는 $\ell^p(I)$의 표준 사상이다.

*전사이다.* $\omega \in \ell^p(I)''$이라 하자. $y$를 $\omega(\varphi_y)$로 보내는 사상은 $\ell^q(I)$ 위의 유계 범함수이고 $q < \infty$이므로, 수열공간의 유계 범함수의 (3)에 의해 모든 $y \in \ell^q(I)$에서
$$
\begin{aligned}
\omega(\varphi_y) &= \sum_{s \in I} y(s)\,x(s) \\
&= \varphi_y(x)
\end{aligned}
$$
인 $x \in \ell^p(I)$가 있다. 곧 $\omega = J x$이다.

**(2).** 수열공간의 유계 범함수의 (4)에 의해 $y$를 $\psi_y$로 보내는 사상은 $\ell^1(I)$에서 $\mathrm{c}_0(I)'$으로의 노름을 보존하는 전단사 선형사상이다. 따라서 $\mathrm{c}_0(I)''$의 원소를 이 사상과 합성하면 $\ell^1(I)'$의 원소가 노름을 지키며 정확히 한 번씩 나온다. 같은 항목의 (3)에서 $p = 1$로 두면 $\ell^1(I)'$의 원소는 $z \in \ell^\infty(I)$로 노름을 지키며 꼭 한 가지로 적힌다. 둘을 이으면 $z$를 $\omega_z$로 보내는 사상에 대한 진술이 된다. $x \in \mathrm{c}_0(I)$이면 $(J_{\mathrm{c}_0(I)}\,x)(\psi_y) = \psi_y(x) = \sum_s x(s)\,y(s) = \omega_x(\psi_y)$이다.

$I$가 무한집합이면 값이 모두 $1$인 함수 $z$는 $\ell^\infty(I)$의 원소이고 $\mathrm{c}_0(I)$의 원소가 아니다. $z$를 $\omega_z$로 보내는 사상이 단사이므로 이 $\omega_z$는 $J_{\mathrm{c}_0(I)}$의 상에 들지 않는다.

**(3).** $L = b - a$라 하자. 자연수 $n$에 대하여 $I_n$을 $a + L/(n + 1)$과 $a + L/n$을 끝점으로 하는 열린 구간이라 하면 이 구간들은 서로소이다. $h_n : [a, b] \to \mathbb{R}$를 $I_n$ 밖에서 $0$, $I_n$의 가운데 점에서 $1$이고 그 사이에서 일차식인 연속함수라 하자. $x \in \mathrm{c}_0(\mathbb{N})$에 대하여
$$
(Tx)(t) = \sum_{n=1}^{\infty} x(n)\,h_n(t)
$$
로 정한다. $t$마다 $0$이 아닌 항은 많아야 하나이다. 따라서
$$
\begin{aligned}
&\sup_{t \in [a, b]} \Bigl| (Tx)(t) - \sum_{n=1}^{N} x(n)\,h_n(t) \Bigr| \\
&\quad = \sup_{n > N} |x(n)|
\end{aligned}
$$
이고 이 수는 $N$이 커지면 $0$으로 간다. $C([a, b], \mathbb{K})$가 유계 함수의 공간의 닫힌집합이므로 $Tx$는 연속이다. $T$는 선형이고 $\lVert Tx \rVert_\infty = \sup_n |x(n)| = \lVert x \rVert_{\ell^\infty}$이다. $\mathrm{c}_0(\mathbb{N})$이 바나흐 공간이므로 $T$의 상 $W$도 바나흐 공간이고, [[banach-space|바나흐 공간]]의 (3)의 (ii)에 의해 $C([a, b], \mathbb{K})$의 닫힌 부분공간이다.

$C([a, b], \mathbb{K})$가 반사적이라 하자. 이 공간은 [[separable-normed-space|가분 거리공간]]의 (8)의 (ii)에 의해 가분이므로 [[permanence-of-reflexivity|반사성의 유지]]의 (5)에 의해 $W$가 반사적이다. 그러면 두 번 쌍대공간과 반사적인 노름공간의 (4)의 (i)에 의해 $\mathrm{c}_0(\mathbb{N})$이 반사적이 되어 (2)에 어긋난다.

**(4).** $\mathbf{1}$을 값이 모두 $1$인 함수라 하자. $x \in \mathrm{c}_0(I)$이고 $0 < \varepsilon < 1$이면 $I$가 무한집합이므로 $|x(s)| < \varepsilon$인 $s \in I$가 있고 $\lVert \mathbf{1} - x \rVert_{\ell^\infty} > 1 - \varepsilon$이다. 따라서 $\mathbf{1}$에서 $\mathrm{c}_0(I)$까지의 거리는 $1$이다. $\ell^\infty(I)$가 정렬 가분이므로 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]]의 (4)의 (i)에 의해 $\mathrm{c}_0(I)$에서 $0$이고 $\mu(\mathbf{1}) = 1$인 $\mu \in \ell^\infty(I)'$이 있다.

*$\ell^1(I)$.* 수열공간의 유계 범함수의 (3)에 의해 $y \in \ell^\infty(I)$를 $\varphi_y$로 보내는 사상은 $\ell^1(I)'$으로의 노름을 보존하는 전단사이므로 $\omega(\varphi_y) = \mu(y)$로 $\omega \in \ell^1(I)''$이 정해진다. $\ell^1(I)$가 반사적이면 모든 $y \in \ell^\infty(I)$에서 $\mu(y) = \varphi_y(x) = \sum_s x(s)\,y(s)$인 $x \in \ell^1(I)$가 있다. $y = e_s$이면 $e_s \in \mathrm{c}_0(I)$이므로 $x(s) = \mu(e_s) = 0$이다. 모든 $s$에서 그러므로 $x = 0$이고 $\mu(\mathbf{1}) = 0$이 되어 모순이다.

*$\ell^\infty(I)$.* $\mathrm{c}_0(I)$는 $\ell^\infty(I)$의 닫힌 부분공간이다. $\ell^\infty(I)$가 반사적이면 반사성의 유지의 (1)에 의해 $\mathrm{c}_0(I)$가 반사적이 되어 (2)에 어긋난다.

$\mathbb{R}$을 정렬할 수 있으면 정렬 가분 공간의 (7)에 의해 $\ell^\infty(\mathbb{N})$은 정렬 가분이다.

**(5).** $I$가 유한집합이면 이 공간들은 모두 $\mathbb{K}^I$이고 유한차원이다. 두 번 쌍대공간과 반사적인 노름공간의 (2)를 쓴다.
:::

## 예시와 반례

:::example[높이를 수열로 정한 봉우리]
$[0, 1]$에서 $x(n) = 1/n$이라 합시다. (3)의 증명의 $Tx$는 $(1/2, 1)$에서 높이가 $1$, $(1/3, 1/2)$에서 높이가 $1/2$, $(1/4, 1/3)$에서 높이가 $1/3$인 봉우리를 갖습니다. $0$에 다가갈수록 봉우리가 낮아지므로 $0$에서도 연속입니다. $x(n) = 1$이면 봉우리의 높이가 줄지 않아 $0$에서 연속이 아닙니다. 봉우리의 높이가 $0$으로 간다는 것이 꼭 $\mathrm{c}_0(\mathbb{N})$의 조건입니다.
:::

:::counterexample[닮은 두 공간이 동형은 아니다]
$1 < p < \infty$일 때 $\ell^p(\mathbb{N})$과 $\mathrm{c}_0(\mathbb{N})$은 모두 가분인 바나흐 공간이고 $\mathrm{c}_{00}(\mathbb{N})$이 조밀합니다. 그러나 유계이고 역함수도 유계인 전단사 선형사상은 둘 사이에 없습니다. 있다면 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]]의 (4)의 (ii)에 의해 $\mathrm{c}_0(\mathbb{N})$도 반사적이어야 하기 때문입니다. 같은 까닭으로 $\mathrm{c}_0(\mathbb{N})$에는 동치인 고르게 볼록한 노름이 없습니다([[milman-pettis-theorem|밀만–페티스 정리]]).
:::

:::counterexample[바나흐 극한은 수열에서 오지 않는다]
스칼라가 실수이고 $\mathbb{R}$을 정렬할 수 있다고 합시다. [[banach-limit|바나흐 극한]]은 $0$으로 수렴하는 수열에서 $0$이고 값이 모두 $1$인 수열에서 $1$인 $\ell^\infty(\mathbb{N})$ 위의 유계 범함수입니다. (4)의 $\mu$로 이것을 써도 됩니다. 이동에 변하지 않는다는 성질은 쓰이지 않습니다.
:::

## 확인 질문

:::check[$\ell^2(I)$가 반사적이라는 것은 몇 가지 방법으로 알 수 있는가?]
세 가지입니다. 힐베르트 공간이므로 두 번 쌍대공간과 반사적인 노름공간의 (5)에서, 이 항목의 (1)에서 $p = 2$로 두어, 그리고 고르게 볼록한 바나흐 공간이므로 밀만–페티스 정리에서 나옵니다. 마지막 방법으로 $I$가 아무 집합일 때 쓰려면 정리의 (2)에 따라 범함수가 벡터를 가른다는 것을 확인해야 하고, 좌표를 읽는 범함수가 그 일을 합니다.
:::

:::check[$X$의 두 번 쌍대공간이 $X$와 노름을 보존하며 동형이면 $X$는 반사적인가?]
정의만으로는 그렇다고 할 수 없습니다. 반사적이라는 것은 $J_X$라는 정해진 사상이 전사이고 노름을 보존한다는 말입니다. (1)의 증명에서도 $\ell^p(I)''$이 $\ell^p(I)$와 같은 모양이라는 것에서 멈추지 않고 $\omega = Jx$까지 확인했습니다.
:::
