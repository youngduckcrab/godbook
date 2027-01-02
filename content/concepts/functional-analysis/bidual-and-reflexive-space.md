---
title: 두 번 쌍대공간과 반사적인 노름공간
title_en: The Bidual and Reflexive Normed Spaces
aliases: [두 번 쌍대공간, 이중쌍대공간, 반사적인 노름공간, 반사적인 바나흐 공간, 반사성, 반사 공간, bidual, second dual, canonical embedding into the bidual, reflexive space, reflexivity]
kind: definition
field: functional-analysis
msc: ["46B10", "46B26"]
level: grad
summary: 벡터를 범함수의 범함수로 보는 표준 사상을 정하고, 이 사상이 노름을 지키는 전사일 때 공간이 반사적이라고 한다. 정렬 가분이면 표준 사상은 늘 노름을 지킨다. 유한차원 공간과 힐베르트 공간은 아무 가정 없이 반사적이고, 반사적인 공간은 바나흐 공간이다.
requires: [norm-preserving-extension-theorem, well-orderably-separable-space, normed-space, banach-space, bounded-linear-operator, space-of-bounded-operators, norms-on-finite-dimensional-spaces, hilbert-space, riesz-representation-in-hilbert-space, separable-normed-space, duals-of-lp-spaces]
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Theorem 3.7 과 증명, 그 뒤의 정의 (p.62)"
    checked: original
    note: "표준 사상이 노름을 지킨다는 것을 모든 바나흐 공간에서 증명하고, 표준 사상이 전사인 공간을 반사적이라고 정의한다. 이 항목은 정렬 가분을 가정하지 않은 공간도 다루므로 노름을 지킨다는 것을 정의에 넣는다."
  - ref: acosta-babb-exploring-convexity
    loc: "Definition 24 와 그 뒤의 글 (pp.9–10)"
    checked: original
    note: "바나흐 공간의 반사성을 표준 사상이 전사라는 것으로 정의하고, 유한차원 공간과 힐베르트 공간이 반사적이라고 적는다. 증명은 적지 않는다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "inclusionInDoubleDual, double_dual_bound, inclusionInDoubleDualLi, Analysis/Normed/Module/DoubleDual.lean:58, 73, 87"
    checked: original
    note: "표준 사상과 그 노름의 어림, 노름을 지킨다는 것의 형식 증명이다. (1)에 해당한다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2절 2.0.6 Theorem (p.6)"
    checked: original
    note: "리스 표현 정리에서 힐베르트 공간이 반사적이라는 것을 선택 없이 얻는다((5))."
  - ref: ramesh-weak-topologies
    loc: "3절, 식 (3.1), (3.2) (p.14); 5절, Definition 5.6, Theorem 5.7 (p.19)"
    checked: original
    note: "앞의 것은 표준 사상이고, Theorem 5.7 은 바나흐 공간이 반사적인 것과 모든 유계 범함수가 노름을 이루는 것이 같다는 제임스의 정리로 증명 없이 있다. (6)은 그 한 방향이고, 반례 '노름을 이루지 못하는 범함수'는 그 방향을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 쌍대공간 $X' = \mathscr{L}(X, \mathbb{K})$는 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 바나흐 공간은 [[banach-space|바나흐 공간]]의 것이다. $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이다.

**두 번 쌍대공간.** $X'$의 쌍대공간 $X'' = (X')'$을 $X$의 **두 번 쌍대공간**(bidual)이라 한다. $x \in X$에 대하여 $\varphi \in X'$에서의 값이
$$
(J_X x)(\varphi) = \varphi(x)
$$
인 함수 $J_X x : X' \to \mathbb{K}$는 아래 (1)에 의해 $X''$의 원소이다. $x$를 $J_X x$로 보내는 사상 $J_X : X \to X''$을 $X$의 **표준 사상**(canonical map)이라 한다.

**반사적인 공간.** $X$가 **반사적**(reflexive)인 것은 정확히 $J_X$가 전사이고 모든 $x \in X$에서 $\lVert J_X x \rVert_{\mathrm{op}} = \lVert x \rVert_X$일 때이다. 관계가 반사적이라는 말과는 다른 말이다.

다음이 성립한다.

1. (표준 사상) $J_X$는 선형이고 모든 $x \in X$에서 $\lVert J_X x \rVert_{\mathrm{op}} \le \lVert x \rVert_X$이다. $X$가 정렬 가분이면 모든 $x \in X$에서 $\lVert J_X x \rVert_{\mathrm{op}} = \lVert x \rVert_X$이다. 따라서 정렬 가분인 $X$가 반사적인 것은 정확히 $J_X$가 전사일 때이다.
2. (유한차원) $X$가 유한차원이면 $X$는 반사적이다.
3. (완비) $X$가 반사적이면 $X$는 바나흐 공간이다.
4. (옮기기와 곱)
   - (i) $T : X \to Y$가 노름을 보존하는 전단사 선형사상이고 $X$가 반사적이면 $Y$는 반사적이다.
   - (ii) $T \in \mathscr{L}(X, Y)$가 전단사이고 $T^{-1}$도 유계 작용소이며 $X$가 정렬 가분이고 반사적이면 $Y$는 반사적이다.
   - (iii) $X$와 $Y$가 반사적이면 $X \times Y$는 반사적이다.
5. (힐베르트 공간) $\mathbb{K}$ 위의 모든 [[hilbert-space|힐베르트 공간]]은 반사적이다.
6. (노름이 이루어지는 벡터) $X$가 반사적이고 $X'$이 정렬 가분이면, 모든 $\varphi \in X'$에 대하여 $\lVert x \rVert_X \le 1$이고 $\varphi(x) = \lVert \varphi \rVert_{\mathrm{op}}$인 $x \in X$가 있다.
7. (가분인 경우) $X$가 가분이면 $J_X$는 노름을 보존하고, $X$가 반사적인 것은 정확히 $J_X$가 전사일 때이다. $X'$이 가분이면 (6)이 $X$가 반사적이라는 것만으로 성립한다.
:::

:::english
$\mathbb{K}$, normed spaces, the dual space $X' = \mathscr{L}(X, \mathbb{K})$, well-orderable separability and Banach spaces are as in their entries. $X$, $Y$ are normed spaces over $\mathbb{K}$.

**Bidual.** The dual space $X'' = (X')'$ of $X'$ is called the **bidual** of $X$. For $x \in X$, the function $J_X x : X' \to \mathbb{K}$ whose value at $\varphi \in X'$ is
$$
(J_X x)(\varphi) = \varphi(x)
$$
is an element of $X''$ by (1) below. The map $J_X : X \to X''$ taking $x$ to $J_X x$ is called the **canonical map** of $X$.

**Reflexive spaces.** $X$ is **reflexive** exactly when $J_X$ is surjective and $\lVert J_X x \rVert_{\mathrm{op}} = \lVert x \rVert_X$ for all $x \in X$. This is unrelated to reflexivity of a relation.

The following hold.

1. (The canonical map) $J_X$ is linear and $\lVert J_X x \rVert_{\mathrm{op}} \le \lVert x \rVert_X$ for all $x \in X$. If $X$ is well-orderably separable, then $\lVert J_X x \rVert_{\mathrm{op}} = \lVert x \rVert_X$ for all $x \in X$. Hence a well-orderably separable $X$ is reflexive exactly when $J_X$ is surjective.
2. (Finite dimension) If $X$ is finite-dimensional, then $X$ is reflexive.
3. (Completeness) If $X$ is reflexive, then $X$ is a Banach space.
4. (Transfer and products)
   - (i) If $T : X \to Y$ is a norm-preserving linear bijection and $X$ is reflexive, then $Y$ is reflexive.
   - (ii) If $T \in \mathscr{L}(X, Y)$ is bijective, $T^{-1}$ is also a bounded operator, and $X$ is well-orderably separable and reflexive, then $Y$ is reflexive.
   - (iii) If $X$ and $Y$ are reflexive, then $X \times Y$ is reflexive.
5. (Hilbert spaces) Every Hilbert space over $\mathbb{K}$ is reflexive.
6. (Vectors attaining the norm) If $X$ is reflexive and $X'$ is well-orderably separable, then for every $\varphi \in X'$ there is $x \in X$ with $\lVert x \rVert_X \le 1$ and $\varphi(x) = \lVert \varphi \rVert_{\mathrm{op}}$.
7. (The separable case) If $X$ is separable, then $J_X$ preserves the norm, and $X$ is reflexive exactly when $J_X$ is surjective. If $X'$ is separable, then (6) holds assuming only that $X$ is reflexive.
:::

## 직관

범함수 $\varphi$는 벡터를 먹고 수를 내놓습니다. 그런데 $\varphi(x)$라는 수를 놓고 보면 $\varphi$와 $x$의 처지가 같습니다. 벡터 $x$를 고정하고 $\varphi$를 바꾸어 가며 읽으면, $x$가 범함수를 먹고 수를 내놓는 셈입니다. 이렇게 벡터를 범함수 위의 범함수로 본 것이 $J_X x$입니다.

그러면 $X''$에는 $X$의 벡터가 모두 들어 있습니다. 벡터에서 오지 않은 것이 더 있을 수도 있습니다. 더 있지 않고 크기도 그대로인 공간이 반사적인 공간입니다. 이런 공간에서는 쌍대공간을 두 번 취하면 처음으로 돌아오므로, $X'$에 대한 정리를 $X$에 대한 정리로 되돌려 읽을 수 있습니다. (6)이 그 첫 예입니다. $X'$의 벡터 $\varphi$의 노름을 재는 범함수는 $X''$의 원소인데, 그것이 $X$의 벡터에서 오므로 $\varphi$는 어떤 벡터에서 자기 노름을 이룹니다.

정의에 노름을 보존한다는 조건을 따로 넣은 까닭은 (1)에서 그것을 증명할 때 정렬 가분을 쓰기 때문입니다. 정렬 가분인 공간에서는 전사인지만 보면 됩니다. 유한차원 공간과 힐베르트 공간에서는 노름을 재는 범함수를 식으로 적을 수 있어서 가정이 필요 없습니다.

$X$와 $X''$ 사이에 노름을 보존하는 전단사 선형사상이 하나 있다는 것만으로는 반사적이라고 하지 않습니다. 꼭 $J_X$가 그런 사상이어야 합니다.

## 증명

:::idea
벡터의 노름을 재는 범함수가 있으면 $J_X$가 노름을 보존한다. 전사인지는 $X'$의 모양을 아는 공간에서는 직접, 나머지에서는 알려진 공간에서 옮겨서 확인한다.
:::

:::hint
힐베르트 공간 $H$에서는 $H'$도 힐베르트 공간이다. $\omega \in H''$을 $H'$의 내적으로 나타내 보라.
:::

:::proof
**(1).** $J_X x$는 선형이고 $|\varphi(x)| \le \lVert \varphi \rVert_{\mathrm{op}} \lVert x \rVert_X$이므로 유계이며 노름이 $\lVert x \rVert_X$ 이하이다. 모든 $\varphi$가 선형이므로 $J_X$는 선형이다. $X$가 정렬 가분이면 노름을 지키는 연장과 쌍대공간의 (3)의 (ii)에 의해 $\lVert \varphi \rVert_{\mathrm{op}} \le 1$인 $\varphi$에서의 $|\varphi(x)|$의 최댓값이 $\lVert x \rVert_X$이므로 등호가 성립한다.

**(2).** $X$가 유한차원이면 [[separable-normed-space|가분 거리공간]]의 (8)의 (i)에 의해 가분이므로 (1)에 의해 $J_X$가 전사인 것만 보이면 된다. $b_1, \dots, b_n$을 $X$의 기저라 하고 $x = \sum_i \alpha_i b_i$의 $i$째 좌표를 주는 선형범함수를 $\varphi_i$라 하자. [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 $\varphi_i \in X'$이다. 모든 $\varphi \in X'$에서 $\varphi = \sum_i \varphi(b_i)\,\varphi_i$이다. $\omega \in X''$에 대하여 $x = \sum_i \omega(\varphi_i)\,b_i$로 두면
$$
\begin{aligned}
\omega(\varphi) &= \sum_i \varphi(b_i)\,\omega(\varphi_i) \\
&= \varphi(x) = (J_X x)(\varphi)
\end{aligned}
$$
이다.

**(3).** $X'' = \mathscr{L}(X', \mathbb{K})$은 [[space-of-bounded-operators|유계 작용소의 공간]]의 (5)에 의해 바나흐 공간이다. $J_X$가 노름을 보존하는 전단사 선형사상이므로 바나흐 공간의 (6)에 의해 $X$도 바나흐 공간이다.

**(4).** (i)과 (ii)를 함께 본다. 두 경우 모두 $T$는 유계인 전단사이고 $T^{-1}$도 유계이다. $\omega \in Y''$이라 하자. $\varphi \in X'$을 $\omega(\varphi \circ T^{-1})$로 보내는 사상은 $X''$의 원소이므로 모든 $\varphi \in X'$에서 $\omega(\varphi \circ T^{-1}) = \varphi(x)$인 $x \in X$가 있다. $\psi \in Y'$이면 $\varphi = \psi \circ T$로 두어 $\omega(\psi) = \psi(Tx)$이므로 $\omega = J_Y(Tx)$이고 $J_Y$는 전사이다.

(i)에서는 $\psi$를 $\psi \circ T$로 보내는 사상이 $Y'$에서 $X'$으로의 노름을 보존하는 전단사이다. 따라서 모든 $x \in X$에서
$$
\begin{aligned}
&\lVert J_Y(Tx) \rVert_{\mathrm{op}} \\
&\quad = \sup\{|\psi(Tx)| : \lVert \psi \rVert_{\mathrm{op}} \le 1\} \\
&\quad = \sup\{|\varphi(x)| : \lVert \varphi \rVert_{\mathrm{op}} \le 1\} \\
&\quad = \lVert J_X x \rVert_{\mathrm{op}} = \lVert x \rVert_X = \lVert Tx \rVert_Y
\end{aligned}
$$
이다. (ii)에서는 $T$가 연속인 전사이므로 정렬 가분 공간의 (3)의 (ii)에 의해 $Y$가 정렬 가분이고 (1)을 쓴다.

(iii) $p : X \times Y \to X$, $q : X \times Y \to Y$를 두 사영이라 하면 작용소 노름이 $1$ 이하이다. $\omega \in (X \times Y)''$이라 하자. $\varphi \in X'$을 $\omega(\varphi \circ p)$로, $\psi \in Y'$을 $\omega(\psi \circ q)$로 보내는 사상은 각각 $X''$, $Y''$의 원소이므로 $\omega(\varphi \circ p) = \varphi(x)$, $\omega(\psi \circ q) = \psi(y)$인 $x \in X$, $y \in Y$가 있다. $\chi \in (X \times Y)'$은 $\varphi(a) = \chi(a, 0_Y)$, $\psi(b) = \chi(0_X, b)$로 두면 $\chi = \varphi \circ p + \psi \circ q$이므로 $\omega(\chi) = \varphi(x) + \psi(y) = \chi(x, y)$이다. 따라서 $J_{X \times Y}$는 전사이다. 또 $\lVert \varphi \rVert_{\mathrm{op}} \le 1$이면 $\lVert \varphi \circ p \rVert_{\mathrm{op}} \le 1$이므로
$$
\begin{aligned}
\lVert J_{X \times Y}(x, y) \rVert_{\mathrm{op}} &\ge \lVert J_X x \rVert_{\mathrm{op}} \\
&= \lVert x \rVert_X
\end{aligned}
$$
이고, 같은 까닭으로 왼쪽은 $\lVert y \rVert_Y$ 이상이다. 따라서 왼쪽은 $\lVert (x, y) \rVert_{X \times Y}$ 이상이고 (1)에 의해 등호가 성립한다.

**(5).** $H$가 힐베르트 공간이고 $u \in H$에 대하여 $f_u(x) = \langle x, u \rangle$라 하자. [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)와 (3)의 (ii)에 의해 $H'$의 원소는 모두 $f_u$의 꼴이고 $H'$은 내적 $\langle f_u, f_v \rangle = \langle v, u \rangle$으로 힐베르트 공간이며 그 노름은 $\lVert \cdot \rVert_{\mathrm{op}}$이다. $\omega \in H''$이면 그 정리를 $H'$에 써서 모든 $u \in H$에서 $\omega(f_u) = \langle f_u, f_v \rangle$인 $v \in H$를 얻는다.
$$
\omega(f_u) = \langle v, u \rangle = f_u(v)
$$
이므로 $\omega = J_H v$이다. 또 $x \ne 0_H$이면 $f_x(x) = \lVert x \rVert^2$이고 $\lVert f_x \rVert_{\mathrm{op}} = \lVert x \rVert$이므로 $\lVert J_H x \rVert_{\mathrm{op}} \ge \lVert x \rVert$이다.

**(6).** $\varphi = o$이면 $x = 0_X$로 둔다. $\varphi \ne o$이면 $X'$이 정렬 가분이므로 노름을 지키는 연장과 쌍대공간의 (3)의 (i)에 의해 $\lVert \omega \rVert_{\mathrm{op}} = 1$이고 $\omega(\varphi) = \lVert \varphi \rVert_{\mathrm{op}}$인 $\omega \in X''$이 있다. $\omega = J_X x$인 $x$를 잡으면 $\lVert x \rVert_X = \lVert \omega \rVert_{\mathrm{op}} = 1$이고 $\varphi(x) = \omega(\varphi) = \lVert \varphi \rVert_{\mathrm{op}}$이다.

**(7).** 가분이면 정렬 가분 공간의 (1)의 (i)에 의해 정렬 가분이므로 (1)과 (6)에서 나온다.
:::

## 예시와 반례

:::example[좌표로 본 유한차원의 경우]
$X = \mathbb{K}^n$에서는 범함수를 행 $(a_1, \dots, a_n)$으로, 벡터를 열 $(x_1, \dots, x_n)$으로 적고 값은 $\sum_i a_i x_i$입니다. 이 식은 행과 열에서 대칭입니다. 행을 고정하면 열의 범함수이고 열을 고정하면 행의 범함수입니다. 행의 범함수가 모두 열에서 온다는 것이 (2)입니다. $\mathbb{K}^n$의 노름이 무엇이든 그렇습니다.
:::

:::counterexample[완비가 아닌 공간]
$X = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2$ 노름을 주면 $X$는 가분이므로 $J_X$는 노름을 보존합니다. 그러나 $X$는 바나흐 공간이 아니므로 (3)에 의해 반사적이지 않습니다. 벡터에서 오지 않은 $X''$의 원소를 하나 들어 봅시다. $X$는 $\ell^2(\mathbb{N})$에서 조밀하므로 $X$ 위의 유계 범함수는 $\ell^2(\mathbb{N})$ 위의 유계 범함수로 한 가지로 연장됩니다. 연장의 $(1/n)$에서의 값을 읽는 사상이 그런 원소입니다.
:::

:::counterexample[노름을 이루지 못하는 범함수]
$X = \mathrm{c}_0(\mathbb{N})$에서 $\varphi(x) = \sum_k 2^{-k} x(k)$라 합시다. [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (4)에 의해 $X'$은 $\ell^1(\mathbb{N})$과 노름까지 같으므로 가분이고 $\lVert \varphi \rVert_{\mathrm{op}} = 1$입니다. 그런데 $\lVert x \rVert_{\ell^\infty} \le 1$이면 $|x(k)| < 1$인 $k$가 있어 $|\varphi(x)| < 1$입니다. (7)에 의해 $X$는 반사적이지 않습니다. 범함수 하나의 값만 보고 얻은 결론입니다.
:::

## 확인 질문

:::check[$J_X$가 전사이면 $X$는 바나흐 공간인가?]
$X$가 정렬 가분이면 그렇습니다. 그때는 (1)에 의해 $X$가 반사적이므로 (3)을 쓸 수 있습니다. 정렬 가분을 모르면 (3)의 증명을 그대로 쓸 수 없습니다. 그 증명은 $J_X$가 노름을 보존한다는 것도 쓰기 때문입니다.
:::

:::check[$X$가 반사적이면 $X''$도 반사적인가?]
그렇습니다. $J_X$가 $X$에서 $X''$으로의 노름을 보존하는 전단사 선형사상이므로 (4)의 (i)에 의해 그렇습니다.
:::
