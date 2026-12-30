---
title: 임계값의 예
title_en: "Examples of Critical Values"
aliases: ["원환면 위의 일차함수의 임계점", "critical values of linear functions on the torus"]
kind: proposition
field: low-dimensional-topology
msc: ["57R35", "58K05"]
level: undergrad
summary: "실수 위의 삼차함수, 상수 사상, 구면을 적도 평면으로 누르는 사영, 회전 원환면 위의 일차함수의 임계점과 임계값을 모두 구한다. 원환면의 회전축과 나란하지 않은 방향의 일차함수는 임계점이 정확히 넷이다."
requires: [regular-value-of-a-smooth-map, preimage-in-a-manifold-with-boundary, manifold-with-boundary, smooth-manifold-in-rn, unit-sphere-in-rn, standard-inner-product, preimage-examples, smooth-manifold-examples, tangent-space-of-a-manifold, derivative-of-a-map-between-manifolds, rn-identifications-and-concatenation, smooth-map-on-a-subset, norm-in-inner-product-space, preimage-of-a-regular-value]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "5.10절, 임계점과 임계값의 정의 (p.115)"
    checked: original
    note: "임계점, 임계값, 정칙값의 정의가 있는 곳이다. 이 항목은 그 정의로 네 가지 사상의 임계점과 임계값을 계산한다."
  - ref: allcock-shivkumar-differential-topology
    loc: "1.5절, Theorem 1.5.1 옆의 메모 (p.14); Remark 2.7.9 옆의 메모 (p.36)"
    checked: original
    note: "상수 사상 M → ℝ 에서 임계값은 하나이고 M 의 모든 점이 임계점이라는 말이 있다. (2)가 같은 사상을 다룬다. 종수 g 인 곡면의 높이 함수의 임계점이 꼭대기 하나, 바닥 하나, 안장 2g 개라는 p. 36 의 옆의 메모는 g = 1 일 때 (4)의 (i)의 임계점 네 개와 같은 그림이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정칙점, 임계점, 정칙값, 임계값은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 것이고, 정의역에 경계가 있으면 [[preimage-in-a-manifold-with-boundary|경계가 있을 때 정칙값의 역상]]의 것이다. 실숫값 함수의 임계점과 임계값도 정칙점과 정칙값의 것이다. 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 경계가 있는 다양체는 [[manifold-with-boundary|경계가 있는 다양체]], $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]의 것이고, $T$는 [[preimage-examples|정칙값의 역상의 예]]의 원환면
$$
\begin{aligned}
&T = \{x \in \mathbb{R}^3 : \\
&\quad (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}
\end{aligned}
$$
이다. 다음이 성립한다.

1. (삼차함수) $te_1$에서의 값이 $2t^3 - 3t^2$인 함수 $\mathbb{R}^1 \to \mathbb{R}$의 임계점은 $0e_1$과 $e_1$이고 임계값은 $0$과 $-1$이다. 값이 $0$인 점은 임계점 $0e_1$과 정칙점 $\tfrac{3}{2}e_1$이고, 값이 $-1$인 점은 임계점 $e_1$과 정칙점 $-\tfrac{1}{2}e_1$이다.
2. (상수 사상) $M$이 공집합이 아닌 경계가 있는 다양체이고 $P$가 $1$차원 이상의 다양체이며 $c \in P$라 하자. 모든 값이 $c$인 사상 $M \to P$의 임계점은 $M$의 모든 점이고 임계값은 $c$ 하나이다.
3. (구면의 사영) $n$이 자연수이고, $x$에서의 값이 $(x_1, \dots, x_n)$인 사상을 $\pi : \mathbb{S}^n \to \mathbb{R}^n$이라 하자. $\pi$의 임계점 전체의 집합은 $\{x \in \mathbb{S}^n : x_{n+1} = 0\}$이고 임계값 전체의 집합은 $\{y \in \mathbb{R}^n : \lVert y \rVert = 1\}$이다. $\pi^{-1}(y)$의 원소의 개수는 $\lVert y \rVert < 1$이면 $2$, $\lVert y \rVert = 1$이면 $1$, $\lVert y \rVert > 1$이면 $0$이다.
4. (원환면 위의 일차함수) $c \in \mathbb{R}^3$이고 $g_c : T \to \mathbb{R}$를 $g_c(x) = \langle c, x \rangle$로 정하자. $r = \sqrt{c_1^2 + c_2^2}$, $R = \lVert c \rVert$로 쓴다.
   - (i) $r > 0$이면 $g_c$의 임계점은 정확히 네 개이다. $\varepsilon, \delta \in \{1, -1\}$에 대하여 $x_{\varepsilon, \delta} \in T$를
     $$
     \begin{aligned}
     &a = \tfrac{\varepsilon}{r}(c_1, c_2), \\
     &b = \tfrac{\delta}{R}(\varepsilon r, c_3), \\
     &x_{\varepsilon, \delta} = ((2 + b_1)a_1, \\
     &\qquad (2 + b_1)a_2,\ b_2)
     \end{aligned}
     $$
     로 정하면 이 네 점이 임계점 전체이고 $g_c(x_{\varepsilon, \delta}) = 2\varepsilon r + \delta R$이다. 임계값은 $R \ne 2r$이면 네 개이고, $R = 2r$이면 $-4r$, $0$, $4r$ 세 개이다.
   - (ii) $r = 0$이고 $c_3 \ne 0$이면 $g_c$의 임계점 전체의 집합은 $\{x \in T : x_3 = 1\}$과 $\{x \in T : x_3 = -1\}$의 합집합이고, 이 두 집합은 각각 $\{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 4,\ x_3 = 1\}$, $\{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 4,\ x_3 = -1\}$이다. 임계값은 $c_3$과 $-c_3$이다.
   - (iii) $c = 0_{\mathbb{R}^3}$이면 $T$의 모든 점이 임계점이고 임계값은 $0$ 하나이다.
:::

:::english
Here $T$ is the torus of revolution
$$
\begin{aligned}
&T = \{x \in \mathbb{R}^3 : \\
&\quad (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}.
\end{aligned}
$$
The following hold.

1. (A cubic function) The critical points of the function $\mathbb{R}^1 \to \mathbb{R}$ whose value at $te_1$ is $2t^3 - 3t^2$ are $0e_1$ and $e_1$, and its critical values are $0$ and $-1$. The points with value $0$ are the critical point $0e_1$ and the regular point $\tfrac{3}{2}e_1$; the points with value $-1$ are the critical point $e_1$ and the regular point $-\tfrac{1}{2}e_1$.
2. (Constant maps) Let $M$ be a nonempty manifold with boundary, $P$ a manifold of dimension at least $1$, and $c \in P$. For the map $M \to P$ all of whose values are $c$, every point of $M$ is a critical point and $c$ is the only critical value.
3. (Projection of a sphere) Let $n$ be a natural number and let $\pi : \mathbb{S}^n \to \mathbb{R}^n$ be the map whose value at $x$ is $(x_1, \dots, x_n)$. The set of critical points of $\pi$ is $\{x \in \mathbb{S}^n : x_{n+1} = 0\}$ and the set of its critical values is $\{y \in \mathbb{R}^n : \lVert y \rVert = 1\}$. The number of elements of $\pi^{-1}(y)$ is $2$ if $\lVert y \rVert < 1$, $1$ if $\lVert y \rVert = 1$, and $0$ if $\lVert y \rVert > 1$.
4. (Linear functions on the torus) Let $c \in \mathbb{R}^3$ and define $g_c : T \to \mathbb{R}$ by $g_c(x) = \langle c, x \rangle$. Write $r = \sqrt{c_1^2 + c_2^2}$ and $R = \lVert c \rVert$.
   - (i) If $r > 0$, then $g_c$ has exactly four critical points. For $\varepsilon, \delta \in \{1, -1\}$ define $x_{\varepsilon, \delta} \in T$ by
     $$
     \begin{aligned}
     &a = \tfrac{\varepsilon}{r}(c_1, c_2), \\
     &b = \tfrac{\delta}{R}(\varepsilon r, c_3), \\
     &x_{\varepsilon, \delta} = ((2 + b_1)a_1, \\
     &\qquad (2 + b_1)a_2,\ b_2).
     \end{aligned}
     $$
     These four points are all the critical points, and $g_c(x_{\varepsilon, \delta}) = 2\varepsilon r + \delta R$. There are four critical values if $R \ne 2r$, and three, namely $-4r$, $0$, $4r$, if $R = 2r$.
   - (ii) If $r = 0$ and $c_3 \ne 0$, the set of critical points of $g_c$ is the union of $\{x \in T : x_3 = 1\}$ and $\{x \in T : x_3 = -1\}$, and these two sets are $\{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 4,\ x_3 = 1\}$ and $\{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 4,\ x_3 = -1\}$, respectively. The critical values are $c_3$ and $-c_3$.
   - (iii) If $c = 0_{\mathbb{R}^3}$, every point of $T$ is a critical point and $0$ is the only critical value.
:::

## 직관

임계점의 집합은 유한집합일 수도, 원일 수도, 정의역 전체일 수도 있습니다. 네 예에서 임계값의 집합은 어느 것이나 작습니다. 삼차함수에서는 두 점이고, 상수 사상에서는 한 점이며, 구면의 사영에서는 평면이나 공간 안의 구면입니다.

(3)은 투명한 공을 바로 위에서 내려다본 그림입니다. 원판 안쪽의 점에는 공의 윗면과 아랫면의 점이 하나씩 겹쳐 있고, 바깥쪽의 점에는 아무것도 없습니다. 시선이 공에 스치는 자리가 임계점이고, 눈에 보이는 윤곽이 임계값입니다. 역상의 개수는 윤곽을 건널 때만 바뀝니다. 정칙값을 조금 움직일 때 [[counting-preimages-of-regular-values|역상의 개수]]가 바뀌지 않는다는 정리와 맞습니다.

(4)는 도넛을 기울여 놓고 높이를 재는 것과 같습니다. $c$가 높이를 재는 방향입니다. 임계점은 접평면이 $c$와 수직인 점, 곧 도넛의 맨 위와 맨 아래의 점, 그리고 구멍 쪽에 있는 안장 모양의 두 점입니다. 도넛을 상 위에 평평하게 눕히면 맨 위와 맨 아래가 한 점이 아니라 원이 됩니다. 이것이 (ii)입니다.

## 증명

:::idea
(4)에서는 원환면을 두 원의 곱과 같게 보는 미분동형으로 함수를 옮긴다. 두 원의 접선 방향으로 미분한 것이 모두 $0$이라는 두 식을 푼다. 첫째 식이 $a$를, 둘째 식이 $b$를 정한다.
:::

:::hint
$\mathbb{S}^n$의 점 $x$에서 $e_{n+1}$이 접벡터인 것은 언제인가?
:::

:::hint
$w \in \mathbb{R}^2$가 $0$이 아니고 $a \in \mathbb{S}^1$이 $a_1w_2 = a_2w_1$을 만족하면, $a$는 $w$를 정규화한 벡터이거나 그것에 $-1$을 곱한 벡터이다.
:::

:::proof
**(1).** $u(t) = 2t^3 - 3t^2$이라 하자. $te_1$에서의 미분이 $he_1$에서 갖는 값은 $u'(t)h$이고
$$
u'(t) = 6t^2 - 6t = 6t(t - 1)
$$
이므로 임계점은 $t = 0$과 $t = 1$인 점이고, 임계값은 $u(0) = 0$과 $u(1) = -1$이다. $u(t) = t^2(2t - 3)$이므로 $u(t) = 0$인 $t$는 $0$과 $\tfrac{3}{2}$이고, $u(t) + 1 = (t - 1)^2(2t + 1)$이므로 $u(t) = -1$인 $t$는 $1$과 $-\tfrac{1}{2}$이다.

**(2).** 상수 사상의 미분은 모든 점에서 영사상이고 과녁의 접공간은 $1$차원 이상이므로 전사가 아니다. $M \ne \emptyset$이므로 $c$는 임계값이고, $c$가 아닌 점은 값이 아니므로 정칙값이다.

**(3).** $x \in \mathbb{S}^n$이라 하자. [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)에 의해 $T_x\mathbb{S}^n = \{v \in \mathbb{R}^{n+1} : \langle x, v \rangle = 0\}$이고 그 차원은 $n$이다. $\pi$는 선형사상을 제한한 것이므로 $d_x\pi(v) = (v_1, \dots, v_n)$이다([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (1)). $d_x\pi(v) = 0_{\mathbb{R}^n}$인 $v \in T_x\mathbb{S}^n$은 $v = te_{n+1}$이고 $tx_{n+1} = 0$인 것이다. $x_{n+1} \ne 0$이면 핵이 $\{0\}$이므로, 같은 $n$차원 공간 사이의 단사인 선형사상 $d_x\pi$는 전사이다. $x_{n+1} = 0$이면 $e_{n+1}$이 핵의 원소이므로 상의 차원이 $n$보다 작아 전사가 아니다.

$y \in \mathbb{R}^n$이고 $s$가 실수일 때 $y \frown se_1 \in \mathbb{S}^n$인 것은 정확히 $\lVert y \rVert^2 + s^2 = 1$일 때이다([[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (iii)). 이런 $s$는 $\lVert y \rVert < 1$이면 $0$이 아닌 두 수, $\lVert y \rVert = 1$이면 $0$ 하나이고, $\lVert y \rVert > 1$이면 없다. 여기서 개수가 나오고, $x_{n+1} = 0$인 점 $x$의 값 전체가 $\{y : \lVert y \rVert = 1\}$이라는 것도 나온다.

**(4).** *두 원의 곱으로 옮기기.* 정칙값의 역상의 예의 (3)의 매끄러운 미분동형을 $k : \mathbb{S}^1 \frown \mathbb{S}^1 \to T$라 하고 $h = g_c \circ k$라 하자. $a, b \in \mathbb{S}^1$이면
$$
\begin{aligned}
&h(a \frown b) = (2 + b_1) \cdot \\
&\quad (c_1a_1 + c_2a_2) + c_3b_2
\end{aligned}
$$
이다. 정칙점과 정칙값의 (7)에 의해 $k(a \frown b)$가 $g_c$의 임계점인 것은 정확히 $a \frown b$가 $h$의 임계점일 때이다. [[tangent-space-of-a-manifold|다양체의 접공간]]의 (6)과 다양체인 것과 아닌 것의 (1)에 의해 $a \frown b$에서의 접공간은 $v \frown w$ ($\langle a, v \rangle = 0$, $\langle b, w \rangle = 0$) 전체이고, 그 기저는
$$
\begin{aligned}
&(-a_2, a_1) \frown 0_{\mathbb{R}^2}, \\
&0_{\mathbb{R}^2} \frown (-b_2, b_1)
\end{aligned}
$$
이다. $h$의 식은 $\mathbb{R}^4$ 전체로 늘어나는 다항식이므로, 그 전미분으로 두 벡터에서의 $d_{a \frown b}h$의 값을 구하면 차례로
$$
\begin{aligned}
&(2 + b_1)(c_2a_1 - c_1a_2), \\
&-b_2(c_1a_1 + c_2a_2) + c_3b_1
\end{aligned}
$$
이다. $a \frown b$가 $h$의 임계점인 것은 정확히 두 값이 모두 $0$일 때이다. $b_1 \ge -1$이므로 $2 + b_1 \ge 1$이다. 따라서 임계점의 조건은
$$
\begin{aligned}
&c_2a_1 = c_1a_2, \\
&c_3b_1 = (c_1a_1 + c_2a_2)b_2
\end{aligned}
$$
이다.

*보조 사실.* $w \in \mathbb{R}^2$가 $0$이 아니고 $a \in \mathbb{S}^1$이라 하자. $w_2a_1 = w_1a_2$인 것은 정확히 $a = \lVert w \rVert^{-1}w$이거나 $a = -\lVert w \rVert^{-1}w$일 때이다. 오른쪽이면 왼쪽인 것은 대입하면 된다. 왼쪽을 가정하고 $s = \lVert w \rVert^{-2}(a_1w_1 + a_2w_2)$라 하면
$$
\begin{aligned}
&\lVert w \rVert^2 sw_1 = a_1w_1^2 + (a_2w_1)w_2 \\
&\quad = a_1(w_1^2 + w_2^2) = \lVert w \rVert^2 a_1
\end{aligned}
$$
이고, 같은 식으로 $\lVert w \rVert^2 sw_2 = (a_1w_2)w_1 + a_2w_2^2 = \lVert w \rVert^2 a_2$이다. 따라서 $a = sw$이고, $\lVert a \rVert = 1$에서 $|s| = \lVert w \rVert^{-1}$이다.

*(i).* $r > 0$이라 하자. 보조 사실을 $w = (c_1, c_2)$에 쓰면 첫째 조건은 어떤 $\varepsilon \in \{1, -1\}$에서 $a = \tfrac{\varepsilon}{r}(c_1, c_2)$라는 것이다. 이때 $c_1a_1 + c_2a_2 = \varepsilon r$이므로 둘째 조건은 $c_3b_1 = \varepsilon r b_2$이다. $w = (\varepsilon r, c_3)$은 노름이 $R > 0$이므로 보조 사실에 의해 이것은 어떤 $\delta \in \{1, -1\}$에서 $b = \tfrac{\delta}{R}(\varepsilon r, c_3)$이라는 것이다. $\varepsilon$이 다르면 $a$가 다르고, $\varepsilon$이 같고 $\delta$가 다르면 $b$가 다르다. $k$가 단사이므로 네 점 $x_{\varepsilon, \delta} = k(a \frown b)$는 서로 다르다. 값은
$$
\begin{aligned}
&(2 + b_1)\varepsilon r + c_3b_2 \\
&\quad = 2\varepsilon r + \tfrac{\delta}{R}(r^2 + c_3^2) \\
&\quad = 2\varepsilon r + \delta R
\end{aligned}
$$
이다. $r > 0$이고 $R > 0$이므로 $-2r - R$은 $-2r + R$과 $2r - R$보다 작고 $2r + R$은 두 수보다 크다. 가운데 두 수가 같은 것은 정확히 $R = 2r$일 때이고, 그때 네 값은 $-4r$, $0$, $0$, $4r$이다.

*(ii).* $r = 0$이고 $c_3 \ne 0$이면 $c_1 = c_2 = 0$이므로 첫째 조건은 늘 성립하고 둘째 조건은 $b_1 = 0$, 곧 $b = (0, 1)$이거나 $b = (0, -1)$이라는 것이다. 임계점은 $a \in \mathbb{S}^1$에 대한 $(2a_1, 2a_2, 1)$과 $(2a_1, 2a_2, -1)$ 전체이다. $x \in T$이고 $x_3$이 $1$이나 $-1$이면 $\sqrt{x_1^2 + x_2^2} = 2$이고, 거꾸로 이런 점은 $T$의 점이므로 진술의 두 집합이 나온다. 값은 $c_3$과 $-c_3$이다.

*(iii).* 이때 $g_c$는 상수함수이다. $T \ne \emptyset$이므로 (2)와 같다.
:::

## 예시와 반례

:::example[수를 넣은 원환면]
$c = (3, 4, 12)$이면 $r = 5$, $R = 13$이고 임계값은 $-23$, $-3$, $3$, $23$입니다. 가장 큰 값 $23$은 $\varepsilon = \delta = 1$일 때, 곧 $a = \tfrac{1}{5}(3, 4)$, $b = \tfrac{1}{13}(5, 12)$일 때의 값입니다.

$c = e_1$이면 $r = R = 1$이고 임계점은 $(3, 0, 0)$, $(1, 0, 0)$, $(-1, 0, 0)$, $(-3, 0, 0)$입니다. 원환면이 $x_1$축과 만나는 네 점입니다.
:::

:::example[임계점은 넷이고 임계값은 셋]
$c = (1, 0, \sqrt{3})$이면 $r = 1$, $R = 2$이므로 $R = 2r$이고 임계값은 $-4$, $0$, $4$입니다. 값이 $0$인 임계점은 $(\varepsilon, \delta)$가 $(1, -1)$일 때와 $(-1, 1)$일 때의 두 점입니다. 기울인 정도가 꼭 맞아서 안장 모양의 두 점이 같은 높이에 놓인 경우입니다.
:::

:::counterexample[임계값의 역상이면서 다양체인 집합]
정칙값의 역상은 다양체이지만, 역상이 다양체라고 해서 정칙값인 것은 아닙니다. $c = e_3$이면 $1$은 $g_c$의 임계값인데, 그 역상 $\{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 4,\ x_3 = 1\}$은 원이고 [[preimage-of-a-regular-value|정칙값의 역상]]의 정리가 말할 차원과 같은 $1$차원 다양체입니다. 다른 것은 접공간입니다. 이 원의 점 $x$에서 $d_xg_c$는 영사상이므로 핵이 $2$차원인 $T_xT$ 전체이고, 원의 접공간보다 큽니다.
:::

## 확인 질문

:::check[$te_1$에서의 값이 $2t^3 + 3t$인 함수의 임계값은 무엇인가?]
없습니다. 도함수 $6t^2 + 3$은 모든 $t$에서 양수이므로 임계점이 없고, 모든 실수가 정칙값입니다.
:::

:::check[$c = (0, 0, -5)$일 때 $g_c$의 임계값은 무엇이고, 임계점은 몇 개인가?]
$r = 0$이고 $c_3 = -5$이므로 (4)의 (ii)에 의해 임계값은 $-5$와 $5$입니다. 임계점은 무한히 많습니다. 두 원의 모든 점이 임계점입니다.
:::
