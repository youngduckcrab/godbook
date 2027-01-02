---
title: 쌍대작용소의 콤팩트성에 관한 샤우더 정리
title_en: Schauder's Theorem on Adjoints of Compact Operators
aliases: [샤우더 정리, 콤팩트 작용소의 쌍대작용소, Schauder's theorem, adjoint of a compact operator]
kind: theorem
field: functional-analysis
msc: ["47B07", "47A05", "46B10"]
level: grad
summary: 콤팩트 작용소의 쌍대작용소는 콤팩트이다. 이 방향에는 공간에 대한 가정이 없다. 거꾸로 쌍대작용소가 콤팩트이면, 공역의 벡터의 크기를 범함수로 잴 수 있을 때 원래 작용소도 콤팩트이다. 유한 계수 작용소에서는 두 상의 차원을 비교하고, 힐베르트 공간에서는 수반작용소의 콤팩트성과 견준다.
requires: [normed-space, space-of-bounded-operators, compact-operator, norm-preserving-extension-theorem, adjoint-between-banach-spaces, bidual-and-reflexive-space, well-orderably-separable-space, linear-maps-over-a-field, dimension-over-a-field, hilbert-space, hilbert-space-adjoint, riesz-representation-in-hilbert-space, duals-of-lp-spaces]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "Exercise 3.11 바로 앞의 쌍대작용소의 정의와 Exercise 3.11 (ii) (p.64), 4.1.2 의 콤팩트 작용소의 정의 (p.94)"
    checked: original
    note: "두 정의의 근거이다. Exercise 3.11 의 (ii)는 '수열공간의 곱셈 작용소'의 쌍대작용소와 겹친다. 이 강의가 쓰는 출처의 텍스트를 Schauder, adjoint, transpose, dual operator 로 찾고 4장의 연습문제를 읽었으나 노름공간에 대한 (1)과 (2)의 진술은 나오지 않았다. 증명은 이 사이트가 썼다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "Proposition 7.1.4 (p.32), Corollary 7.1.5, 7.1.8 (p.33)"
    checked: original
    note: "힐베르트 공간에서 콤팩트 작용소의 수반작용소가 콤팩트라는 것으로 (4)의 일부이다. 출처는 콤팩트 작용소가 유한 계수 작용소의 노름 극한이라는 것에서 얻고, 선택 공리를 쓰지 않는다. 이 항목은 (1)에서 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 콤팩트 작용소와 유한 계수 작용소는 [[compact-operator|콤팩트 작용소]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 쌍대작용소 $K'$은 [[adjoint-between-banach-spaces|노름공간 사이의 쌍대작용소]], 표준 사상 $J_Y$와 반사적이라는 말은 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 상과 핵은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

$X$, $Y$가 $\mathbb{K}$ 위의 노름공간이고 $K \in \mathscr{L}(X, Y)$라 하자. 다음이 성립한다.

1. (**샤우더 정리**, Schauder's theorem) $K$가 콤팩트 작용소이면 $K' : Y' \to X'$은 콤팩트 작용소이다. $X$와 $Y$에 대한 가정은 없다.
2. (거꾸로) 모든 $y \in Y$에서 $\lVert J_Y y \rVert_{\mathrm{op}} = \lVert y \rVert_Y$라 하자. $Y$가 정렬 가분이거나 반사적이면 그렇다. 이때 $K$가 콤팩트 작용소인 것은 정확히 $K'$이 콤팩트 작용소일 때이다.
3. (유한 계수)
   - (i) $K$가 유한 계수 작용소이면 $K'$도 유한 계수 작용소이고 $\dim_{\mathbb{K}} \operatorname{Ran} K' \le \dim_{\mathbb{K}} \operatorname{Ran} K$이다.
   - (ii) $Y$가 정렬 가분이면, $K$가 유한 계수 작용소인 것은 정확히 $K'$이 유한 계수 작용소일 때이고, 이때 (i)의 두 차원은 같다.
4. (힐베르트 공간) $X$와 $Y$가 [[hilbert-space|힐베르트 공간]]이고 $K^*$가 [[hilbert-space-adjoint|수반작용소]]이면 $K$, $K'$, $K^*$ 가운데 하나가 콤팩트 작용소일 때 나머지 둘도 콤팩트 작용소이다. 정렬 가분을 가정하지 않는다.
5. (가분인 경우) $Y$가 가분이면 (2)의 동치와 (3)의 (ii)가 다른 가정 없이 성립한다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, $\mathscr{L}(X, Y)$, compact and finite-rank operators, the dual space $X'$, the adjoint $K'$, the canonical map $J_Y$, reflexivity, well-orderable separability, ranges and kernels, and dimension are as in the corresponding entries.

Let $X$ and $Y$ be normed spaces over $\mathbb{K}$ and $K \in \mathscr{L}(X, Y)$. The following hold.

1. (**Schauder's theorem**) If $K$ is a compact operator, then $K' : Y' \to X'$ is a compact operator. Nothing is assumed about $X$ and $Y$.
2. (Converse) Suppose $\lVert J_Y y \rVert_{\mathrm{op}} = \lVert y \rVert_Y$ for all $y \in Y$. This is so if $Y$ is well-orderably separable or reflexive. Then $K$ is a compact operator if and only if $K'$ is a compact operator.
3. (Finite rank)
   - (i) If $K$ is a finite-rank operator, then so is $K'$, and $\dim_{\mathbb{K}} \operatorname{Ran} K' \le \dim_{\mathbb{K}} \operatorname{Ran} K$.
   - (ii) If $Y$ is well-orderably separable, then $K$ is a finite-rank operator if and only if $K'$ is, and then the two dimensions in (i) are equal.
4. (Hilbert spaces) If $X$ and $Y$ are Hilbert spaces and $K^*$ is the Hilbert space adjoint, then whenever one of $K$, $K'$, $K^*$ is a compact operator, so are the other two. Well-orderable separability is not assumed.
5. (The separable case) If $Y$ is separable, then the equivalence in (2) and (3)(ii) hold without further assumptions.
:::

## 직관

$K$가 콤팩트라는 것은 단위 공의 벡터를 유한 개만 시험해 보아도 $K$의 움직임을 거의 안다는 뜻입니다. 쌍대작용소의 값 $K'\psi$는 범함수 $\psi$를 $K$의 상에서 읽은 것입니다. 상이 유한 개의 점 $Kg_1, \dots, Kg_m$의 가까이에 모두 모여 있으면, $\psi$의 값을 그 $m$개의 점에서만 알아도 $K'\psi$를 거의 압니다. 숫자 $m$개의 유계인 모임은 완전유계이므로 $K'$도 콤팩트입니다.

이 증명은 범함수를 연장하지 않고, 공간에서 점을 무한히 고르지도 않습니다. 그래서 공간에 가정이 없습니다.

거꾸로 가는 길은 쌍대를 한 번 더 취하는 것입니다. $K''$은 $K$를 두 번 쌍대공간으로 넓힌 작용소이므로 $K''$이 콤팩트이면 $K$도 콤팩트일 것 같습니다. 다만 $Y$가 $Y''$ 안에 제 크기대로 들어 있어야 합니다. 그것을 보장하는 것이 노름을 재는 범함수이고, 여기서 비로소 $Y$의 정렬 가분이 쓰입니다.

[[finite-rank-approximation-of-compact-operators|콤팩트 작용소의 유한 계수 어림]]은 힐베르트 공간에서 같은 결론을 유한차원 부분공간으로의 직교사영으로 얻었습니다. 여기서는 내적이 없는 공간까지 넓어지고, 유한 계수 작용소로 어림된다는 것을 쓰지 않습니다.

## 증명

:::idea
단위 공의 유한 개의 벡터 $g_i$에서의 값 $(\psi(Kg_i))$만 기억하는 유한 계수 작용소를 만들고, 그 값이 가까우면 $K'\psi$도 가깝다는 것을 보인다. (2)는 (1)을 두 번 쓰고 $K''J_X = J_Y K$로 돌아온다.
:::

:::hint
$\lVert K'\psi - K'\varphi \rVert_{\mathrm{op}}$는 $\lVert x \rVert_X \le 1$인 $x$에서의 $|(\psi - \varphi)(Kx)|$의 상한이다. $Kx$를 가까운 $Kg_i$로 바꾸어 보라.
:::

:::hint
(3)에서는 $\operatorname{Ran} K$의 기저 $b_1, \dots, b_r$을 잡는다. $K'\psi$는 $r$개의 수 $\psi(b_1), \dots, \psi(b_r)$으로 정해진다.
:::

:::proof
$C_X = \{x \in X : \lVert x \rVert_X \le 1\}$, $C_{Y'} = \{\psi \in Y' : \lVert \psi \rVert_{\mathrm{op}} \le 1\}$이라 하자.

**(1).** $\varepsilon > 0$을 실수라 하자. 콤팩트 작용소의 (1)의 (c)에 의해 $C_X$의 유한 부분집합 $G$가 있어, 모든 $x \in C_X$에 대하여 $\lVert Kx - Kg \rVert_Y < \varepsilon$인 $g \in G$가 있다. $0_X \in C_X$이므로 $G$는 공집합이 아니다. $G$의 원소를 $g_1, \dots, g_m$이라 하고 $\mathbb{K}^m$에 좌표의 절댓값의 최댓값을 노름으로 주자. 사상
$$
\begin{gathered}
\Phi : Y' \to \mathbb{K}^m, \\
\Phi\psi = (\psi(Kg_1), \dots, \psi(Kg_m))
\end{gathered}
$$
은 $|\psi(Kg_i)| \le \lVert \psi \rVert_{\mathrm{op}} \lVert Kg_i \rVert_Y$이므로 유계 작용소이고, 콤팩트 작용소의 (6)에 의해 콤팩트 작용소이다. 따라서 $C_{Y'}$의 유한 부분집합 $F$가 있어, 모든 $\psi \in C_{Y'}$에 대하여 모든 $i$에서 $|\psi(Kg_i) - \varphi(Kg_i)| < \varepsilon$인 $\varphi \in F$가 있다.

그런 $\psi$와 $\varphi$를 잡고 $x \in C_X$라 하자. $\lVert Kx - Kg_i \rVert_Y < \varepsilon$인 $i$를 잡으면
$$
\begin{aligned}
&|(K'\psi - K'\varphi)(x)| = |(\psi - \varphi)(Kx)| \\
&\quad \le |\psi(Kx - Kg_i)| \\
&\qquad + |(\psi - \varphi)(Kg_i)| \\
&\qquad + |\varphi(Kg_i - Kx)| \\
&\quad < 3\varepsilon
\end{aligned}
$$
이다. 따라서 $\lVert K'\psi - K'\varphi \rVert_{\mathrm{op}} \le 3\varepsilon < 4\varepsilon$이다. $\varepsilon$은 아무 양의 실수이므로 콤팩트 작용소의 (1)에 의해 $K'$은 콤팩트 작용소이다.

**(2).** $Y$가 정렬 가분이면 두 번 쌍대공간의 (1)에 의해, 반사적이면 정의에 의해 $J_Y$는 노름을 보존한다. $K$가 콤팩트 작용소이면 (1)에 의해 $K'$도 그렇다. 거꾸로 $K'$이 콤팩트 작용소라 하자. (1)에 의해 $K'' = (K')'$은 콤팩트 작용소이고, 콤팩트 작용소의 (3)에 의해 $K''J_X$도 그렇다. 쌍대작용소의 (3)에 의해 $K''J_X = J_Y K$이다. $\varepsilon > 0$을 실수라 하자. $C_X$의 유한 부분집합 $G$가 있어, 모든 $x \in C_X$에 대하여 $\lVert J_Y Kx - J_Y Kg \rVert_{\mathrm{op}} < \varepsilon$인 $g \in G$가 있다. $J_Y$는 선형이고 노름을 보존하므로 왼쪽은 $\lVert Kx - Kg \rVert_Y$이다. 따라서 $K$는 콤팩트 작용소이다.

**(3).** (i) $b_1, \dots, b_r$을 $\operatorname{Ran} K$의 기저라 하자. $\psi, \chi \in Y'$이면 $K'\psi = K'\chi$인 것은 정확히 $\psi$와 $\chi$가 $\operatorname{Ran} K$에서 같을 때이고, 정확히 모든 $i$에서 $\psi(b_i) = \chi(b_i)$일 때이다. 따라서 $K'\psi$를 $(\psi(b_1), \dots, \psi(b_r))$로 보내는 사상 $\operatorname{Ran} K' \to \mathbb{K}^r$은 잘 정해지고 단사인 선형사상이다. 따라서 $\operatorname{Ran} K'$은 유한차원이고 $\dim_{\mathbb{K}} \operatorname{Ran} K' \le r$이다.

(ii) $b_1, \dots, b_r$이 $\operatorname{Ran} K$의 일차독립인 열이라 하자. 노름을 지키는 연장과 쌍대공간의 (5)에 의해 $\psi_i(b_j)$가 $i = j$이면 $1$, 아니면 $0$인 $\psi_1, \dots, \psi_r \in Y'$이 있다. $\sum_i \alpha_i K'\psi_i = o$이면 $\sum_i \alpha_i \psi_i$는 $\operatorname{Ran} K$에서 $0$이고, $b_j$에서의 값이 $\alpha_j = 0$이다. 따라서 $K'\psi_1, \dots, K'\psi_r$은 일차독립이다. 그러므로 $\operatorname{Ran} K'$이 유한차원이면 $\operatorname{Ran} K$의 일차독립인 열의 길이는 $\dim_{\mathbb{K}} \operatorname{Ran} K'$ 이하이고, $\operatorname{Ran} K$는 유한차원이며 $\dim_{\mathbb{K}} \operatorname{Ran} K \le \dim_{\mathbb{K}} \operatorname{Ran} K'$이다. (i)와 합치면 된다.

**(4).** 두 번 쌍대공간의 (5)에 의해 힐베르트 공간은 반사적이므로 (2)에 의해 $K$가 콤팩트 작용소인 것은 정확히 $K'$이 그럴 때이다. 벡터 $u$가 주는 범함수를 $f_u(x) = \langle x, u \rangle$라 하자. [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]에 의해 $u$를 $f_u$로 보내는 사상은 $Y$에서 $Y'$으로, 또 $X$에서 $X'$으로의 전단사이고 $\lVert f_u - f_w \rVert_{\mathrm{op}} = \lVert u - w \rVert$이다. 쌍대작용소의 (8)에 의해 $K'f_v = f_{K^*v}$이므로, $v, w \in Y$에서
$$
\begin{aligned}
&\lVert K'f_v - K'f_w \rVert_{\mathrm{op}} \\
&\quad = \lVert K^*v - K^*w \rVert
\end{aligned}
$$
이다. $\lVert f_v \rVert_{\mathrm{op}} = \lVert v \rVert$이므로 콤팩트 작용소의 (1)의 (c)는 $K'$과 $K^*$에서 같은 말이다.

**(5).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[수열공간의 곱셈 작용소]
$1 \le p < \infty$이고 $a \in \ell^\infty(\mathbb{N})$이라 합시다. $\ell^p(\mathbb{N})$ 위의 곱셈 작용소 $\mathsf{M}_a$의 쌍대작용소는, [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (3)으로 쌍대공간을 $\ell^q(\mathbb{N})$으로 보면 같은 함수의 곱셈 작용소입니다. 두 작용소가 콤팩트인 조건은 모두 $a \in \mathrm{c}_0(\mathbb{N})$이므로 정리와 맞습니다. $p = 1$이면 쌍대공간은 가분이 아닌 $\ell^\infty(\mathbb{N})$이지만 정리는 쌍대공간에 아무것도 가정하지 않습니다.
:::

:::example[유한 계수 작용소]
$\varphi \in X'$과 $b \in Y$로 정한 $Kx = \varphi(x)b$의 쌍대작용소는 $K'\psi = \psi(b)\varphi$입니다. $\varphi \ne o$이고 $b \ne 0_Y$이면 $\operatorname{Ran} K$는 $1$차원입니다. $\operatorname{Ran} K'$이 $1$차원이려면 $\psi(b) \ne 0$인 $\psi \in Y'$이 하나는 있어야 합니다. (3)의 (ii)에서 $Y$의 정렬 가분이 하는 일이 이것입니다.
:::

:::counterexample[점마다 작아지는 작용소를 곱할 때 앞과 뒤가 다르다]
$1 \le p < \infty$이고 $\ell^p(\mathbb{N})$에서 $Kx = x(1)e_1$이라 합시다. 모든 $x$에서 $\mathsf{S}_{-}^k x$는 $0$으로 수렴합니다. $\mathsf{S}_{-}^k K$는 $k \ge 1$이면 영사상입니다. 그러나 $K\mathsf{S}_{-}^k$는 $e_{k+1}$을 $e_1$로 보내므로 모든 $k$에서 노름이 $1$입니다. 쌍대작용소로 옮기면 $(K\mathsf{S}_{-}^k)' = (\mathsf{S}_{-}^k)'K'$이고 $(\mathsf{S}_{-}^k)'$은 노름을 보존합니다. 콤팩트 작용소의 쌍대는 콤팩트이지만, 점마다 $0$으로 수렴한다는 성질은 쌍대작용소로 옮겨 가지 않습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $Y$의 벡터의 노름을 재는 범함수가 필요했는가?]
아닙니다. 쓴 것은 $|\psi(y)| \le \lVert \psi \rVert_{\mathrm{op}} \lVert y \rVert_Y$뿐입니다. 이 부등식은 모든 노름공간에서 성립합니다. $Y'$에 영사상밖에 없더라도 (1)은 성립하고, 그때 $K'$은 영공간에서 나가는 사상입니다.
:::

:::check[$K$가 영사상이면 (3)의 두 차원은 얼마인가?]
$\operatorname{Ran} K$와 $\operatorname{Ran} K'$은 모두 영공간이므로 차원은 둘 다 $0$입니다. 증명에서 기저는 길이가 $0$인 열이고 $\mathbb{K}^0$은 영공간입니다.
:::
