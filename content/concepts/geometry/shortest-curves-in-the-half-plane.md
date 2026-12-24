---
title: 두 점을 잇는 가장 짧은 곡선
title_en: Shortest Curves Between Two Points of the Upper Half-Plane
aliases: [쌍곡 길이의 최솟값, shortest curves in the hyperbolic plane, hyperbolic distance as minimal length]
kind: theorem
field: geometry
msc: ["51M10", "30F45"]
level: undergrad
summary: "상반평면의 두 점의 쌍곡 거리는 두 점을 잇는 곡선열의 쌍곡 길이의 최솟값이다. 거리의 삼각부등식이 등호가 되는 가운데 점은 두 점을 지나는 쌍곡 직선 위에서 두 점 사이에 있는 점이고, 가장 짧은 곡선열은 그 점들을 되돌아가지 않고 지나는 것이다."
requires: [interval, order-properties-of-reals, absolute-value, telescoping-sum, natural-logarithm, exponential-function, hyperbolic-tangent-and-inverses, laws-of-logarithm, chain-rule, derivative-and-monotonicity, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, connected-subsets-of-reals, continuous-image-of-connected, curve-on-a-closed-interval, chain-of-curves, plane-and-complex-plane, complex-number, modulus-of-complex-number, derivative-of-complex-valued-function, complex-plane-as-metric-space, metric-space, hyperbolic-distance, hyperbolic-isometry, hyperbolic-length, hyperbolic-line]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, C Auxiliary statements, 12.9 Lemma, p.95–96; D Axioms, 12.14 Claim, p.98"
    checked: original
    note: "12.9 는 한 h-line 위에 차례로 놓인 세 점에서 거리가 더해진다는 것이고, 12.14 는 삼각부등식과, 등호가 정확히 세 점이 한 h-line 위에 차례로 놓일 때라는 것이다. (1)과 같은 내용이다. 출처는 원판 모형에서 h-circle 이 유클리드 원이라는 것으로 증명하고, 이 항목은 허수부의 비로 증명한다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Example 1, p.92–93"
    checked: original
    note: "출처는 두 점의 거리를 그 둘을 잇는 측지선의 길이로 구한다. 세로 선분에서는 ln(b/a) 이다. (4)의 길이가 이것과 같다."
  - ref: martelli-geometric-topology
    loc: "2.1.5 Lines, Proposition 2.1.12, p.48–49; 2.1.9 Geodesics in the conformal models, Proposition 2.1.24, p.55"
    checked: original
    note: "출처의 2.1.12 는 쌍곡공간의 측지선이 직선을 일정한 속력으로 지나는 곡선임을 반사로 보이고, 2.1.24 는 반공간 모형의 세로 측지선을 (x₁, …, x_{n−1}, e^t) 로 적는다. 이 항목은 측지선이라는 말 대신 쌍곡 길이가 가장 작은 곡선열로 말한다."
  - ref: petrunin-euclidean-plane
    loc: "4 Congruent triangles, D Side-side-side, 4.5 Corollary, p.33"
    checked: original
    note: "AB + BC = AC 이면 B 가 선분 AC 위에 있다는 것을 유클리드 평면과 쌍곡평면에 함께 통하는 공리에서 얻는다. (1)에서 삼각부등식의 등호를 이루는 점이 쌍곡 직선 위에 있다는 것과 같은 말이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$ 위의 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], $\mathfrak{H}$ 안의 곡선열과 그 $\mathfrak{H}$에서의 상, 쌍곡 길이 $\ell_{\mathfrak{H}}$는 [[hyperbolic-length|곡선의 쌍곡 길이]], 쌍곡 직선과 허수축은 [[hyperbolic-line|쌍곡 직선]], 함수 $h_A$는 [[hyperbolic-isometry|쌍곡 등거리사상]]의 것이다. 연속미분가능한 곡선과 곡선열은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]과 [[chain-of-curves|곡선열]]의 것이고, $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다. 단조증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다.

$z$, $w \in \mathfrak{H}$에 대하여, 거리의 삼각부등식이 등호가 되는 가운데 점 전체를
$$
\begin{aligned}
S(z, w) = &\{u \in \mathfrak{H} : \\
&\ \ d_{\mathfrak{H}}(z, u) + d_{\mathfrak{H}}(u, w) \\
&\quad = d_{\mathfrak{H}}(z, w)\}
\end{aligned}
$$
로 쓴다. 언제나 $z$, $w \in S(z, w)$이다.

다음이 성립한다.

1. (**삼각부등식의 등호**) $0 < a \le b$인 실수 $a$, $b$에 대하여
   $$
   S(ia, ib) = \{it : a \le t \le b\}
   $$
   이다. $S(z, z) = \{z\}$이고, $z \ne w$이면 $S(z, w)$는 $z$와 $w$를 지나는 쌍곡 직선의 부분집합이다. $A$의 성분이 실수이고 $\det A > 0$이면 $h_A(S(z, w)) = S(h_A(z), h_A(w))$이다.
2. (**거리는 길이 이하이다**) $\Gamma$가 $z$에서 $w$로 가는 $\mathfrak{H}$ 안의 곡선열이면
   $$
   d_{\mathfrak{H}}(z, w) \le \ell_{\mathfrak{H}}(\Gamma)
   $$
   이다.
3. (등호) $\Gamma = (\gamma_1, \dots, \gamma_k)$가 $z$에서 $w$로 가는 $\mathfrak{H}$ 안의 곡선열이고 $\gamma_j$의 정의역이 $[a_j, b_j]$이며 $g_j = \varpi \circ \gamma_j$라 하자. $\ell_{\mathfrak{H}}(\Gamma) = d_{\mathfrak{H}}(z, w)$인 것은 정확히 다음 둘이 모두 성립할 때이다.
   - (i) $\Gamma$의 $\mathfrak{H}$에서의 상은 $S(z, w)$의 부분집합이다.
   - (ii) 모든 $j$에서, $t$에서의 값이 $d_{\mathfrak{H}}(z, g_j(t))$인 함수 $[a_j, b_j] \to \mathbb{R}$는 단조증가이다.

   이때 $\Gamma$의 $\mathfrak{H}$에서의 상은 $S(z, w)$와 같다.
4. (**최솟값**) 모든 $z$, $w \in \mathfrak{H}$에 대하여 $\ell_{\mathfrak{H}}(\gamma) = d_{\mathfrak{H}}(z, w)$이고 $z$에서 $w$로 가는 $\mathfrak{H}$ 안의 연속미분가능한 곡선 $\gamma$가 있다. 따라서 $d_{\mathfrak{H}}(z, w)$는 $z$에서 $w$로 가는 $\mathfrak{H}$ 안의 곡선열의 쌍곡 길이의 최솟값이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$ on the upper half-plane $\mathfrak{H}$, chains of curves in $\mathfrak{H}$ and their images in $\mathfrak{H}$, the hyperbolic length $\ell_{\mathfrak{H}}$, hyperbolic lines and the imaginary axis, the functions $h_A$, continuously differentiable curves, chains of curves, the map $\varpi : \mathbb{R}^2 \to \mathbb{C}$ and increasing functions are those of their entries.

For $z$, $w \in \mathfrak{H}$ we write
$$
\begin{aligned}
S(z, w) = &\{u \in \mathfrak{H} : \\
&\ \ d_{\mathfrak{H}}(z, u) + d_{\mathfrak{H}}(u, w) \\
&\quad = d_{\mathfrak{H}}(z, w)\}
\end{aligned}
$$
for the set of all intermediate points for which the triangle inequality is an equality. Always $z$, $w \in S(z, w)$.

The following hold.

1. (**Equality in the triangle inequality**) For real numbers $a$, $b$ with $0 < a \le b$,
   $$
   S(ia, ib) = \{it : a \le t \le b\}.
   $$
   $S(z, z) = \{z\}$, and if $z \ne w$, then $S(z, w)$ is a subset of the hyperbolic line through $z$ and $w$. If $A$ is a real matrix with $\det A > 0$, then $h_A(S(z, w)) = S(h_A(z), h_A(w))$.
2. (**Distance is at most length**) If $\Gamma$ is a chain of curves in $\mathfrak{H}$ from $z$ to $w$, then
   $$
   d_{\mathfrak{H}}(z, w) \le \ell_{\mathfrak{H}}(\Gamma).
   $$
3. (Equality) Let $\Gamma = (\gamma_1, \dots, \gamma_k)$ be a chain of curves in $\mathfrak{H}$ from $z$ to $w$, let $[a_j, b_j]$ be the domain of $\gamma_j$ and $g_j = \varpi \circ \gamma_j$. Then $\ell_{\mathfrak{H}}(\Gamma) = d_{\mathfrak{H}}(z, w)$ if and only if both of the following hold.
   - (i) The image of $\Gamma$ in $\mathfrak{H}$ is a subset of $S(z, w)$.
   - (ii) For every $j$, the function $[a_j, b_j] \to \mathbb{R}$ whose value at $t$ is $d_{\mathfrak{H}}(z, g_j(t))$ is increasing.

   In that case the image of $\Gamma$ in $\mathfrak{H}$ is equal to $S(z, w)$.
4. (**Minimum**) For all $z$, $w \in \mathfrak{H}$ there is a continuously differentiable curve $\gamma$ in $\mathfrak{H}$ from $z$ to $w$ with $\ell_{\mathfrak{H}}(\gamma) = d_{\mathfrak{H}}(z, w)$. Hence $d_{\mathfrak{H}}(z, w)$ is the minimum of the hyperbolic lengths of the chains of curves in $\mathfrak{H}$ from $z$ to $w$.
:::

## 직관

두 점이 위아래로 나란하면 답이 바로 보입니다. $ia$에서 $ib$로 가는 길에서 옆으로 움직인 걸음은 높이를 바꾸는 데 아무 도움이 안 되므로 낭비이고, 내려갔다 다시 올라오는 것도 낭비입니다. 높이만 세어도 $\ln(b/a)$만큼은 가야 하고, 곧장 올라가면 꼭 그만큼 갑니다.

두 점이 비스듬히 놓여 있어도 일차분수변환으로 두 점을 위아래로 나란하게 옮길 수 있고, 그때 길이와 거리는 바뀌지 않습니다. 그래서 비스듬한 두 점 사이의 가장 짧은 길은 세로 선분을 되돌려 옮긴 것, 곧 반원의 호입니다.

거리를 식으로 먼저 정의했으므로 이 정리가 식과 길이를 이어 줍니다. 등호의 조건은 두 가지입니다. 가운데 점들이 두 점 사이에 있어야 하고, 지나는 동안 되돌아가지 않아야 합니다. 얼마나 빨리 지나는지는 상관이 없고, 중간에 잠시 머물러도 됩니다.

## 증명

:::idea
두 점의 쌍을 일차분수변환으로 허수축 위로 옮긴다. 거기서는 허수부의 로그만 보면 된다. 등호의 경우는 곡선 위의 점에서 곡선을 잘라 삼각부등식의 등호로 바꾸어 다룬다.
:::

:::hint
$|g'(t)| \ge |\operatorname{Im} g'(t)|$를 쓰면 쌍곡 길이의 적분을 $\ln \operatorname{Im} g(t)$의 도함수의 적분으로 아래에서 누를 수 있다.
:::

:::hint
가장 짧은 곡선 위의 점 $u$에서 곡선을 둘로 자르면, 두 조각의 길이는 각각 거리 이상이다. 합이 $d_{\mathfrak{H}}(z, w)$이면 $u$는 어떤 조건을 만족하는가?
:::

:::proof
"거리 (5)"처럼 쓴 것은 [[hyperbolic-distance|상반평면의 쌍곡 거리]], "등거리 (4)"는 [[hyperbolic-isometry|쌍곡 등거리사상]], "길이 (2)"는 [[hyperbolic-length|곡선의 쌍곡 길이]]의 번호이다.

**허수축으로 옮기기.** $z$, $w \in \mathfrak{H}$이고 $b = \exp(d_{\mathfrak{H}}(z, w))$이면 $1 \le b$이고 거리 (5)에 의해 $d_{\mathfrak{H}}(i, ib) = d_{\mathfrak{H}}(z, w)$이므로, 등거리 (4)에 의해 $h_B(z) = i$이고 $h_B(w) = ib$인 $B \in SL_2(\mathbb{R})$가 있다.

**1의 증명.** $u \in S(ia, ib)$라 하고 $y = \operatorname{Im} u$로 두자. 거리 (5)에 의해
$$
\begin{aligned}
d_{\mathfrak{H}}(ia, u) &\ge \Bigl|\ln\frac{y}{a}\Bigr| \ge \ln\frac{y}{a}, \\
d_{\mathfrak{H}}(u, ib) &\ge \Bigl|\ln\frac{b}{y}\Bigr| \ge \ln\frac{b}{y}
\end{aligned}
$$
이다. 양 끝의 합은 $\ln(b/a) = d_{\mathfrak{H}}(ia, ib)$이고 왼쪽의 합도 이 값이므로 네 부등호는 모두 등호이다. 앞쪽 부등호의 등호에서 $\operatorname{Re} u = 0$이고, 뒤쪽의 등호에서 $0 \le \ln(y/a)$, $0 \le \ln(b/y)$, 곧 $a \le y \le b$이다. 거꾸로 $a \le t \le b$이면 거리 (5)에 의해 $d_{\mathfrak{H}}(ia, it) + d_{\mathfrak{H}}(it, ib) = \ln(t/a) + \ln(b/t) = \ln(b/a)$이다.

$u \in S(z, z)$이면 $2d_{\mathfrak{H}}(z, u) = 0$이므로 $u = z$이다. $h_A$는 전단사인 쌍곡 등거리사상이므로(등거리 (1), (6)) $u \in S(z, w)$인 것은 정확히 $h_A(u) \in S(h_A(z), h_A(w))$일 때이다. 이것이 마지막 문장이다. $z \ne w$라 하고 허수축으로 옮기는 $h_B$를 잡으면 $h_B(S(z, w)) = S(i, ib)$는 허수축의 부분집합이다. 따라서 $S(z, w)$는 허수축을 $h_B^{-1}$로 옮긴 집합의 부분집합이고, 이것은 [[hyperbolic-line|쌍곡 직선]]의 (6)에 의해 $z$와 $w$를 원소로 갖는 쌍곡 직선이다.

**허수부로 누르기.** $\gamma : [\alpha, \beta] \to \mathbb{R}^2$가 $\mathfrak{H}$ 안의 연속미분가능한 곡선이고 $g = \varpi \circ \gamma$, $y = \operatorname{Im} g$라 하자. $y$는 값이 양수인 연속미분가능한 함수이고 $y'(t) = \operatorname{Im} g'(t)$이므로 $|y'(t)| \le |g'(t)|$이다. [[chain-rule]]에 의해 $\ln y(t)$의 도함수는 $y'(t)/y(t)$이므로 길이 (1)과 [[monotonicity-of-the-integral|적분의 단조성]]의 (3), [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해
$$
\begin{aligned}
\ell_{\mathfrak{H}}(\gamma) &\ge \int_\alpha^\beta \frac{y'(t)}{y(t)}\,dt \\
&= \ln y(\beta) - \ln y(\alpha)
\end{aligned}
$$
이다. $\Gamma$가 $\mathfrak{H}$ 안의 곡선열이면 이 부등식을 모든 곡선에서 더한다. 앞 곡선의 끝점이 다음 곡선의 시작점이므로 가운데 항은 서로 지워지고([[telescoping-sum]]), $\ell_{\mathfrak{H}}(\Gamma)$는 끝점의 허수부의 로그에서 시작점의 허수부의 로그를 뺀 것 이상이다.

**2의 증명.** $h_B(z) = i$, $h_B(w) = ib$($b = \exp(d_{\mathfrak{H}}(z, w))$)인 $B$를 잡고 $\Gamma$를 $h_B$로 옮긴 곡선열을 $\Delta$라 하자. $\Delta$는 $i$에서 $ib$로 가고, 길이 (3)과 방금 보인 것에 의해 $\ell_{\mathfrak{H}}(\Gamma) = \ell_{\mathfrak{H}}(\Delta) \ge \ln b - \ln 1 = d_{\mathfrak{H}}(z, w)$이다.

**3의 증명.** $\ell_{\mathfrak{H}}(\Gamma) = d_{\mathfrak{H}}(z, w)$라 하자. $1 \le j \le k$이고 $a_j \le s \le t \le b_j$라 하고 $u = g_j(s)$, $v = g_j(t)$로 두자. $\Gamma$를 $\gamma_j$의 매개변수 $s$와 $t$에서 잘라 $z$에서 $u$로, $u$에서 $v$로, $v$에서 $w$로 가는 세 부분으로 나눈다. 길이 (2)의 (i), (iii)에 의해 세 부분의 쌍곡 길이의 합은 $\ell_{\mathfrak{H}}(\Gamma)$이다. 곡선이 하나도 없는 부분에서는 두 끝점이 같으므로 거리도 길이도 $0$으로 센다. (2)를 부분마다 쓰면
$$
\begin{aligned}
&d_{\mathfrak{H}}(z, u) + d_{\mathfrak{H}}(u, v) + d_{\mathfrak{H}}(v, w) \\
&\quad \le \ell_{\mathfrak{H}}(\Gamma) = d_{\mathfrak{H}}(z, w)
\end{aligned}
$$
이다. 삼각부등식에 의해 왼쪽은 $d_{\mathfrak{H}}(z, w)$ 이상이므로 등호가 성립한다. $s = t$로 두면 $u \in S(z, w)$이므로 (i)이다. 같은 까닭으로 $v \in S(z, w)$, 곧 $d_{\mathfrak{H}}(z, v) + d_{\mathfrak{H}}(v, w) = d_{\mathfrak{H}}(z, w)$이고, 위의 등식에서 이것을 빼면 $d_{\mathfrak{H}}(z, v) = d_{\mathfrak{H}}(z, u) + d_{\mathfrak{H}}(u, v) \ge d_{\mathfrak{H}}(z, u)$이다. 이것이 (ii)이다.

거꾸로 (i)과 (ii)가 성립한다고 하자. (1)과 길이 (3)에 의해 두 조건과 쌍곡 길이와 거리는 $h_B$로 옮겨도 그대로이므로 $z = i$, $w = ib$($1 \le b$)라 해도 된다. (i)과 (1)에 의해 $g_j(t) = iy_j(t)$이고 $1 \le y_j(t) \le b$인 연속미분가능한 함수 $y_j$가 있다. $d_{\mathfrak{H}}(i, g_j(t)) = \ln y_j(t)$이므로 (ii)에 의해 $y_j$는 단조증가이고, 도함수와 증가·감소의 (3)에 의해 $0 \le y_j'$이다. $|g_j'(t)| = y_j'(t)$이므로 $\ell_{\mathfrak{H}}(\gamma_j) = \ln y_j(b_j) - \ln y_j(a_j)$이고, $j$에 대해 더하면 $\ell_{\mathfrak{H}}(\Gamma) = \ln b = d_{\mathfrak{H}}(z, w)$이다.

끝으로 (i)이 성립할 때 상이 $S(z, w)$ 전체임을 보이자. 다시 $z = i$, $w = ib$라 해도 된다. 곡선열의 (2)에 의해 $\Gamma$의 상은 연결이고, $\varpi$와 허수부는 연속이므로 상의 점의 허수부 전체의 집합 $Y$는 [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)에 의해 $\mathbb{R}$의 연결 부분집합이다. $1$, $b \in Y$이므로 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (1)에 의해 $1 \le t \le b$인 $t$는 모두 $Y$의 원소이다. 상의 점은 모두 허수축에 있으므로 이런 $it$는 모두 상의 점이다.

**4의 증명.** $b = \exp(d_{\mathfrak{H}}(z, w))$이고 $h_B(z) = i$, $h_B(w) = ib$라 하자. $t$에서의 값이 $i(1 + t(b - 1))$인 함수 $[0, 1] \to \mathfrak{H}$를 $\varpi^{-1}$로 옮긴 것은 $\mathfrak{H}$ 안의 선분 곡선이고, 허수부가 단조증가이므로 (3)에 의해 쌍곡 길이는 $\ln b$이다. $b = 1$이면 상수 곡선이고 이때도 맞다. 이것을 $h_B^{-1}$로 옮긴 곡선은 $z$에서 $w$로 가고, 길이 (3)에 의해 쌍곡 길이가 $d_{\mathfrak{H}}(z, w)$이다. 나머지는 (2)에서 나온다.
:::

## 예시와 반례

:::example[반원 위의 두 점]
$z = 1 + 3i$, $w = -1 + 3i$는 $0$이 중심이고 반지름이 $\sqrt{10}$인 반원 위의 점이고, $u = \sqrt{10}\,i$는 그 꼭대기입니다. $\cosh d_{\mathfrak{H}}(z, w) = 1 + \tfrac{4}{18} = \tfrac{11}{9}$이고 $\cosh d_{\mathfrak{H}}(z, u) = \tfrac{10 + 10}{2 \cdot \sqrt{10} \cdot 3} = \tfrac{\sqrt{10}}{3}$입니다. $2\bigl(\tfrac{\sqrt{10}}{3}\bigr)^2 - 1 = \tfrac{11}{9}$이므로 $d_{\mathfrak{H}}(z, w) = 2d_{\mathfrak{H}}(z, u)$입니다. $d_{\mathfrak{H}}(u, w)$도 $d_{\mathfrak{H}}(z, u)$와 같으므로 $u \in S(z, w)$이고, 반원의 호를 따라 가는 길이 가장 짧은 길입니다. 가운데 점 $3i$를 지나는 선분은 더 깁니다. 그 쌍곡 길이는 $\tfrac{2}{3} \approx 0.6667$이고 거리는 $\operatorname{arcosh}\tfrac{11}{9} \approx 0.6549$입니다.
:::

:::counterexample[상이 두 점 사이에 들어도 되돌아가면 가장 짧지 않은 곡선열]
$i$에서 $3i$로 올라갔다가 $2i$로 내려오고 다시 $4i$로 올라가는 세로 선분 셋의 곡선열을 봅시다. 상은 $\{it : 1 \le t \le 4\} = S(i, 4i)$입니다. 그러나 쌍곡 길이는 $\ln 3 + \ln\tfrac{3}{2} + \ln 2 = \ln 9$이고 $d_{\mathfrak{H}}(i, 4i) = \ln 4$보다 큽니다. 둘째 곡선에서 $i$까지의 거리가 줄어들어 (3)의 (ii)가 깨집니다.
:::

:::counterexample[두 점을 잇는 유클리드 선분은 가장 짧은 곡선이 아닌 예]
$i$에서 $2 + i$로 가는 가로 선분의 쌍곡 길이는 $2$이고, $d_{\mathfrak{H}}(i, 2 + i) = 2\operatorname{arsinh} 1 \approx 1.7627$입니다. 가운데 점 $1 + i$는 두 점을 지나는 반원 $|z - 1| = \sqrt{2}$ 위에 있지 않으므로 $S(i, 2 + i)$에 들지 않습니다. 반원의 꼭대기 $1 + \sqrt{2}i$가 $S(i, 2 + i)$의 점입니다.
:::

## 확인 질문

:::check[$z$에서 $w$로 가는 가장 짧은 곡선은 하나뿐인가?]
함수로는 하나가 아닙니다. 같은 길을 다른 빠르기로 지나면 다른 곡선이지만 쌍곡 길이가 같습니다. 그러나 (3)에 의해 상은 언제나 $S(z, w)$로 정해집니다.
:::

:::check[$S(i, 2 + i)$에 허수부가 $1$보다 작은 점이 있는가?]
없습니다. $S(i, 2 + i)$는 반원 $|z - 1| = \sqrt{2}$에서 두 점 사이의 부분이고, 실수부가 $x$($0 \le x \le 2$)인 점의 허수부는 $\sqrt{2 - (x - 1)^2} \ge 1$입니다.
:::
