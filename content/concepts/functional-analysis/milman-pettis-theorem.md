---
title: 밀만–페티스 정리
title_en: Milman–Pettis Theorem
aliases: [고르게 볼록한 바나흐 공간의 반사성, 밀먼–페티스 정리, 밀만-페티스 정리, Milman–Pettis theorem, uniformly convex spaces are reflexive]
kind: theorem
field: functional-analysis
msc: ["46B20", "46B10", "46B26"]
level: grad
summary: 고르게 볼록한 바나흐 공간의 두 번 쌍대공간의 원소는 모두 벡터에서 오고, 그 가운데 노름이 같은 벡터는 하나뿐이다. 여기까지는 선택에 대한 가정이 없다. 정렬 가분이거나 범함수가 벡터를 가를 수 있으면 공간은 반사적이다.
requires: [uniformly-convex-space, helly-lemma-for-functionals, bidual-and-reflexive-space, norm-preserving-extension-theorem, well-orderably-separable-space, cantor-complete-metric-space, banach-space]
proof: full
sources:
  - ref: acosta-babb-exploring-convexity
    loc: "Theorem 29 와 증명 (p.11)"
    checked: original
    note: "고르게 볼록한 바나흐 공간이 반사적이라는 것을 쌍대공간의 약*위상에서 단위 공의 상이 조밀하다는 사실로 증명한다. 노름을 거의 이루는 범함수 하나가 정하는 조각의 지름이 작다는 생각이 이 항목의 증명에서도 중심이다. 이 항목은 위상 대신 헬리의 보조정리를 쓰고, 가정이 필요 없는 부분을 (1)로 나누어 적는다."
  - ref: zhou-characterizations-of-reflexive-spaces
    loc: "7절 Proposition 7.13 과 증명 (pp.57–58); Corollary 7.24 (p.64)"
    checked: original
    note: "같은 정리를 약*위상의 폐포와 그물로 증명한다. Corollary 7.24 는 동치인 고르게 볼록한 노름이 있을 조건을 적는다. 확인 질문의 동치인 고르게 볼록한 노름과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
고르게 볼록한 공간은 [[uniformly-convex-space|고르게 볼록한 공간]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 두 번 쌍대공간 $X''$과 표준 사상 $J_X$, 반사적이라는 말은 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. 바나흐 공간은 [[banach-space|바나흐 공간]]의 뜻이다.

$X$가 $\mathbb{K}$ 위의 고르게 볼록한 바나흐 공간이라 하자. 다음이 성립한다.

1. (벡터로 나타내기) 모든 $\omega \in X''$에 대하여 $J_X p = \omega$이고 $\lVert p \rVert_X \le \lVert \omega \rVert_{\mathrm{op}}$인 $p \in X$가 정확히 하나 있다. 이때 $\lVert p \rVert_X = \lVert \omega \rVert_{\mathrm{op}}$이다. 특히 $J_X$는 전사이다. $X$에 대한 다른 가정은 없다.
2. (반사성) $J_X$가 단사이면 $X$는 반사적이다. $J_X$가 단사인 것은 정확히, $x \ne 0_X$인 모든 $x \in X$마다 $\varphi(x) \ne 0$인 $\varphi \in X'$이 있을 때이다.
3. (정렬 가분인 경우) $X$가 정렬 가분이면 $X$는 반사적이다. 특히 $X$가 가분이면 다른 가정 없이 반사적이다.
:::

:::english
Uniformly convex spaces, the dual space $X'$, the bidual $X''$ with the canonical map $J_X$, reflexivity, well-orderable separability and Banach spaces are as in their entries.

Let $X$ be a uniformly convex Banach space over $\mathbb{K}$. The following hold.

1. (Representation by vectors) For every $\omega \in X''$ there is exactly one $p \in X$ with $J_X p = \omega$ and $\lVert p \rVert_X \le \lVert \omega \rVert_{\mathrm{op}}$. For it, $\lVert p \rVert_X = \lVert \omega \rVert_{\mathrm{op}}$. In particular $J_X$ is surjective. Nothing else is assumed about $X$.
2. (Reflexivity) If $J_X$ is injective, then $X$ is reflexive. $J_X$ is injective exactly when for every $x \in X$ with $x \ne 0_X$ there is $\varphi \in X'$ with $\varphi(x) \ne 0$.
3. (The well-orderably separable case) If $X$ is well-orderably separable, then $X$ is reflexive. In particular, if $X$ is separable, then it is reflexive without any further assumption.
:::

## 직관

고르게 볼록하다는 것은 노름, 곧 공의 모양에 대한 말입니다. 반사적이라는 것은 쌍대공간을 두 번 취한 공간에 새 원소가 없다는 말입니다. 공이 둥글면 새 원소가 생기지 않는다는 것이 이 정리입니다.

노름이 $1$인 $\omega \in X''$을 벡터로 나타내려 한다고 합시다. 범함수 유한 개만 놓고 보면 [[helly-lemma-for-functionals|헬리의 보조정리]]가 $\omega$와 거의 똑같이 답하는 단위 공의 벡터를 줍니다. 범함수의 묶음을 바꾸면 벡터도 바뀌므로, 이 벡터들이 한 점으로 모이는지가 문제입니다.

여기서 공의 둥근 모양이 일합니다. $\omega$의 노름을 거의 이루는 범함수 $\varphi$를 하나 잡으면 흉내 내는 벡터들도 $\varphi$의 값이 $1$에 가깝습니다. 그런 벡터들은 공에서 $\varphi$가 잘라 낸 얇은 조각에 들어 있습니다. 둥근 공에서 잘라 낸 얇은 조각은 작습니다. 조각 안의 두 점은 가운데 점도 조각 안에 있어 노름이 $1$에 가깝고, 고르게 볼록하므로 두 점이 가까울 수밖에 없기 때문입니다. 납작한 면이 있는 공에서는 얇은 조각도 넓을 수 있습니다.

(1)과 (2)를 나누어 적은 까닭은 쓰는 것이 다르기 때문입니다. 전사라는 것에는 아무것도 고르지 않습니다. 노름을 보존한다는 것에는 벡터를 가르는 범함수가 넉넉해야 하고, 정렬 가분이면 한–바나흐 정리가 그것을 줍니다.

## 증명

:::idea
노름을 거의 이루는 범함수로 잘라 낸 조각들의 합집합을 $A_n$이라 하면 지름이 $0$으로 간다. 그 폐포들의 공통점이 $\omega$를 나타낸다.
:::

:::hint
두 조각이 서로 다른 범함수 $\varphi$, $\psi$로 잘라 낸 것이면, 두 조각에 함께 드는 벡터 $z$를 먼저 찾으라. 헬리의 보조정리는 범함수 둘을 함께 다룰 수 있다.
:::

:::proof
**(1).** $\omega = o$이면 $p = 0_X$뿐이다. $\omega \ne o$이면 $\lVert \omega \rVert_{\mathrm{op}}^{-1}\omega$로 바꾸어 $\lVert \omega \rVert_{\mathrm{op}} = 1$이라 해도 된다. $B = \{x \in X : \lVert x \rVert_X \le 1\}$이라 하고, 자연수 $n$에 대하여 다음을 만족하는 $x \in B$ 전체의 집합을 $A_n$이라 하자: $\lVert \varphi \rVert_{\mathrm{op}} \le 1$이고
$$
\begin{gathered}
\operatorname{Re} \omega(\varphi) > 1 - 1/n, \\
\operatorname{Re} \varphi(x) > 1 - 1/n
\end{gathered}
$$
인 $\varphi \in X'$이 있다. $A_{n+1} \subseteq A_n$이다.

*공집합이 아니다.* $\lVert \omega \rVert_{\mathrm{op}} = 1$이므로 $\lVert \varphi \rVert_{\mathrm{op}} \le 1$이고 $|\omega(\varphi)| > 1 - 1/n$인 $\varphi$가 있다. 절댓값이 $1$인 스칼라를 곱하여 $\omega(\varphi) = |\omega(\varphi)|$라 해도 된다. 헬리의 보조정리의 (3)에 의해 $\operatorname{Re} \varphi(x) > 1 - 1/n$인 $x \in B$가 있다.

*지름이 $0$으로 간다.* $0 < \varepsilon \le 2$라 하고 $\delta$를 고르게 볼록한 공간의 정의의 수라 하자. $1/n < \delta$인 $n$을 잡는다. $x, y \in A_n$이고 각각의 범함수가 $\varphi$, $\psi$라 하자. 헬리의 보조정리의 (3)을 $\varphi$, $\psi$에 쓰면 $\operatorname{Re} \varphi(z) > 1 - 1/n$이고 $\operatorname{Re} \psi(z) > 1 - 1/n$인 $z \in B$가 있다.
$$
\begin{aligned}
\Bigl\lVert \frac{x + z}{2} \Bigr\rVert_X &\ge \operatorname{Re} \varphi\Bigl(\frac{x + z}{2}\Bigr) \\
&> 1 - \frac{1}{n} > 1 - \delta
\end{aligned}
$$
이므로 $\lVert x - z \rVert_X < \varepsilon$이다. $\psi$로 같은 계산을 하면 $\lVert y - z \rVert_X < \varepsilon$이다. 따라서 $\lVert x - y \rVert_X < 2\varepsilon$이고 $\operatorname{diam} A_n \le 2\varepsilon$이다.

*공통점.* $X$가 칸토어 완비이므로 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (1)에 의해 모든 $A_n$의 폐포에 드는 점 $p$가 있고, $a \in A_n$이면 $\lVert a - p \rVert_X \le \operatorname{diam} A_n$이다. $B$가 닫힌집합이므로 $p \in B$이다.

*$J_X p = \omega$이다.* $\chi \in X'$이고 $n$이 자연수라 하자. $A_n$이 공집합이 아님을 보일 때의 $\varphi$와 $\chi$에 헬리의 보조정리의 (3)을 쓰면 $\operatorname{Re} \varphi(z) > 1 - 1/n$이고 $|\chi(z) - \omega(\chi)| < 1/n$인 $z \in B$가 있다. $z \in A_n$이므로
$$
\begin{aligned}
&|\chi(p) - \omega(\chi)| \\
&\quad \le |\chi(p - z)| + |\chi(z) - \omega(\chi)| \\
&\quad \le \lVert \chi \rVert_{\mathrm{op}} \operatorname{diam} A_n + 1/n
\end{aligned}
$$
이다. 이것이 모든 $n$에서 성립하고 오른쪽이 $0$으로 가므로 $\chi(p) = \omega(\chi)$이다.

*노름과 유일성.* $1 = \lVert J_X p \rVert_{\mathrm{op}} \le \lVert p \rVert_X \le 1$이므로 $\lVert p \rVert_X = 1$이다. $p' \in B$이고 $J_X p' = \omega$라 하자. $J_X((p + p')/2) = \omega$이므로 $\lVert (p + p')/2 \rVert_X \ge 1$이고, 고르게 볼록한 공간의 (1)의 (ii)에 의해 $p = p'$이다.

**(2).** $J_X$가 단사라 하자. $x \in X$이고 $\omega = J_X x$이면 (1)의 $p$에서 $J_X p = J_X x$이므로 $p = x$이고 $\lVert x \rVert_X = \lVert J_X x \rVert_{\mathrm{op}}$이다. (1)에 의해 $J_X$는 전사이므로 $X$는 반사적이다. $J_X$는 선형이므로 단사인 것은 $J_X x = o$인 $x$가 $0_X$뿐일 때이고, $J_X x = o$는 모든 $\varphi \in X'$에서 $\varphi(x) = 0$이라는 뜻이다.

**(3).** 두 번 쌍대공간과 반사적인 노름공간의 (1)에 의해 $J_X$는 노름을 보존하므로 단사이다. 가분이면 정렬 가분 공간의 (1)의 (i)에 의해 정렬 가분이다.
:::

## 예시와 반례

:::example[얇은 조각의 크기]
$\mathbb{R}^2$의 유클리드 노름과 $\varphi(x) = x_2$에서, 단위 공의 점 가운데 $x_2 \ge 1 - 1/n$인 것 전체의 지름은 $2\sqrt{2/n - 1/n^2}$이므로 $0$으로 갑니다. 큰 쪽의 절댓값을 노름으로 하면 같은 조각은 가로 길이가 $2$인 직사각형이고, $n$이 커져도 지름이 $2$입니다. 증명의 둘째 단계가 되는 공과 안 되는 공의 차이가 이것입니다.
:::

:::example[지수가 $2$ 이상인 수열공간]
$2 \le p < \infty$이면 $\ell^p(\mathbb{N})$은 가분인 바나흐 공간이고 고르게 볼록하므로 (3)에 의해 반사적입니다. 쌍대공간이 무엇인지 몰라도 공의 모양만으로 얻은 결론입니다.
:::

:::counterexample[거꾸로는 성립하지 않는다]
$\mathbb{R}^2$에 좌표의 절댓값의 합을 노름으로 주면 유한차원이므로 반사적이지만 고르게 볼록하지 않습니다. $\mathbb{R}^2$에서는 어느 노름으로도 반사적인데 고르게 볼록한지는 노름에 따라 다릅니다.
:::

## 확인 질문

:::check[가분 바나흐 공간 $X$가 반사적이지 않으면, $X$의 노름과 동치인 고르게 볼록한 노름이 있을 수 있는가?]
없습니다. 그런 노름을 준 공간은 가분인 바나흐 공간이고 고르게 볼록하므로 (3)에 의해 반사적입니다. 그러면 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]]의 (4)의 (ii)에 의해 처음 노름을 준 $X$도 반사적이어야 합니다.
:::

:::check[증명에서 완비는 어디에 쓰였는가?]
$A_n$의 폐포들에 공통점이 있다는 데에만 쓰였습니다. $\ell^2$ 노름을 준 $\mathrm{c}_{00}(\mathbb{N})$은 내적공간이므로 고르게 볼록하지만 완비가 아니고, 반사적이지도 않습니다.
:::
