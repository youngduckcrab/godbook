---
title: 모스 함수의 예
title_en: "Examples of Morse Functions"
aliases: ["구면 위의 모스 함수", "원환면의 높이 함수", "원숭이 안장", "height function on the torus", "monkey saddle"]
kind: proposition
field: low-dimensional-topology
msc: ["57R70", "58K05"]
level: undergrad
summary: "구면 위의 일차함수와 이차함수, 원환면 위의 일차함수, 원의 곱 위의 좌표의 합에서 임계점과 모스 지수를 모두 구한다. 변수를 나눈 합에서는 모스 지수가 더해진다. 원숭이 안장의 퇴화 임계점은 일차함수를 조금만 더해도 안장 둘로 갈라진다."
requires: [nondegenerate-critical-point, smooth-manifold-in-rn, unit-sphere-in-rn, preimage-examples, vector-fields-and-forms, index-of-an-isolated-zero, number-of-subsets-of-given-size, smooth-manifold-examples, positive-definite-matrix, sylvester-law-of-inertia, local-parametrization-of-a-manifold, plane-and-complex-plane, injective-iff-surjective-equal-dimension, derivative-of-a-map-between-manifolds, trigonometric-addition-formulas, block-triangular-determinant, morse-functions-and-index-sum, index-sums-of-manifolds]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§14.5, p. 241–242"
    checked: original
    note: "출처는 구면에 극소와 극대가 하나씩인 모스 함수가 있다는 것(p. 241)과, 복소사영공간에서 계수가 1 부터 n + 1 까지인 절댓값 제곱의 합이 임계점 n + 1 개인 모스 함수라는 것(p. 242, 확인은 연습문제로 둔다)을 적는다. (2)는 계수가 서로 다른 제곱의 합이라는 같은 꼴을 구면에서 쓴 것이다. §14.5 는 곱의 특성수가 특성수의 곱이라는 것을 두 벡터장을 이어 붙여 보이고, 이때 영점의 지표는 두 지표의 곱이다. (4)는 모스 함수에서 같은 일을 하며, 곱하는 대신 모스 지수를 더한다."
  - ref: allcock-shivkumar-differential-topology
    loc: "p. 17–18; p. 36 의 여백 메모"
    checked: original
    note: "구면의 꼭대기는 포물면으로, 원환면의 안쪽은 안장으로 어림된다는 설명이 p. 17 에 있고, 퇴화 임계점이 일차함수를 더하면 없어지거나 둘로 갈라지는 한 변수의 예가 p. 18 에 있다. (3)의 안장과 (6)의 갈라지는 임계점이 같은 발상이다. p. 36 의 여백 메모는 종수 g 인 곡면의 높이 함수가 꼭대기 하나, 바닥 하나, 안장 2g 개를 갖는다고 적고, g = 1 인 경우가 (3)의 (i)의 임계점 넷과 같다."
  - ref: martelli-geometric-topology
    loc: "9.2.4 Alexander theorem, Figure 9.2, p.274"
    checked: original
    note: "원환면의 높이 함수가 모스 함수이고 임계점 넷의 지수가 아래에서부터 0, 1, 1, 2 라는 그림이 있다. (3)의 (i)이 같은 내용이고, 이 항목은 방향마다 임계점의 자리와 값을 계산한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
비퇴화 임계점, 모스 지수, 모스 함수는 [[nondegenerate-critical-point|비퇴화 임계점과 모스 지수]], 곱 $M \frown P$는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]], 원환면 $T = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}$은 [[preimage-examples|정칙값의 역상의 예]]의 것이다. 그래디언트 $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식]], $\mathbb{R}^2$ 위의 벡터장의 영점의 지표는 [[index-of-an-isolated-zero|고립 영점의 지표]]의 것이고, 이항계수 $C(k, \lambda)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다. $n$은 $0$ 이상인 정수이다. 다음이 성립한다.

1. (구면 위의 일차함수) $a \in \mathbb{R}^{n+1}$이고 $a \ne 0_{\mathbb{R}^{n+1}}$이면, $x$에서의 값이 $\langle a, x \rangle$인 함수는 $\mathbb{S}^n$ 위의 모스 함수이다. 임계점은 $\lVert a \rVert^{-1}a$와 $-\lVert a \rVert^{-1}a$ 둘이고 모스 지수는 차례로 $n$과 $0$이다.
2. (구면 위의 이차함수) $c_1 < c_2 < \cdots < c_{n+1}$이 실수이면
   $$
   f(x) = c_1x_1^2 + \cdots + c_{n+1}x_{n+1}^2
   $$
   은 $\mathbb{S}^n$ 위의 모스 함수이다. 임계점은 $e_i$와 $-e_i$ ($1 \le i \le n + 1$)의 $2(n + 1)$개이고, $e_i$와 $-e_i$에서의 모스 지수는 모두 $i - 1$이다.
3. (원환면 위의 일차함수) $a \in \mathbb{R}^3$이라 하고 $f : T \to \mathbb{R}$를 $f(x) = \langle a, x \rangle$로 정한다.
   - (i) $(a_1, a_2) \ne (0, 0)$이면 $f$는 모스 함수이고 임계점은 정확히 넷이다. $r = \sqrt{a_1^2 + a_2^2}$, $b = r^{-1}(a_1, a_2, 0)$이라 하면 임계점은 $\varepsilon, \delta \in \{1, -1\}$에 대한
     $$
     p_{\varepsilon,\delta} = 2\varepsilon b + \delta\lVert a \rVert^{-1}a
     $$
     이고, $p_{1,1}$, $p_{1,-1}$, $p_{-1,1}$, $p_{-1,-1}$에서의 모스 지수는 차례로 $2$, $1$, $1$, $0$이며, $f(p_{\varepsilon,\delta}) = 2\varepsilon r + \delta\lVert a \rVert$이다.
   - (ii) $a_1 = a_2 = 0$이면 $f$의 임계점은 모두 퇴화이고, $f$는 모스 함수가 아니다. $a_3 \ne 0$이면 임계점 전체의 집합은 두 원 $\{x \in T : x_3 = 1\}$과 $\{x \in T : x_3 = -1\}$의 합집합이다.
4. (변수를 나눈 합) $m, \ell \ge 1$이고 $M \subseteq \mathbb{R}^N$이 $m$차원, $P \subseteq \mathbb{R}^{N'}$이 $\ell$차원 다양체이며 $f : M \to \mathbb{R}$와 $g : P \to \mathbb{R}$가 매끄럽다고 하자. $F : M \frown P \to \mathbb{R}$를
   $$
   F(p \frown q) = f(p) + g(q)
   $$
   로 정한다. $p \frown q$가 $F$의 임계점인 것은 정확히 $p$가 $f$의, $q$가 $g$의 임계점일 때이고, 비퇴화 임계점인 것은 정확히 $p$와 $q$가 모두 비퇴화 임계점일 때이다. 이때 $F$의 모스 지수는 $f$와 $g$의 모스 지수의 합이다. 따라서 $f$와 $g$가 모스 함수이면 $F$도 모스 함수이다.
5. (원의 곱) $k$가 자연수이고 $L = \mathbb{S}^1 \frown \cdots \frown \mathbb{S}^1 \subseteq \mathbb{R}^{2k}$가 원 $k$개의 곱이면, $f(x) = x_1 + x_3 + \cdots + x_{2k-1}$은 $L$ 위의 모스 함수이다. 임계점은 $2^k$개이고, $0 \le \lambda \le k$인 정수 $\lambda$마다 모스 지수가 $\lambda$인 것은 $C(k, \lambda)$개이다.
6. (원숭이 안장) $f : \mathbb{R}^2 \to \mathbb{R}$, $f(x) = x_1^3 - 3x_1x_2^2$의 임계점은 $0_{\mathbb{R}^2}$ 하나이고 퇴화 임계점이다. $\operatorname{grad} f$와 $-\operatorname{grad} f$의 $0_{\mathbb{R}^2}$에서의 지표는 모두 $-2$이다. $a \in \mathbb{R}^2$이고 $a \ne 0_{\mathbb{R}^2}$이면, $x$에서의 값이 $f(x) + \langle a, x \rangle$인 함수는 모스 함수이고 임계점은 정확히 둘이며 두 모스 지수는 모두 $1$이다.
:::

:::english
Let $n \ge 0$ be an integer and let $T$ be the torus of revolution given by $(\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1$.

1. For $a \ne 0$ the function $\langle a, x \rangle$ on $\mathbb{S}^n$ is a Morse function with the two critical points $\lVert a \rVert^{-1}a$ and $-\lVert a \rVert^{-1}a$, of Morse index $n$ and $0$.
2. If $c_1 < \cdots < c_{n+1}$, then $c_1x_1^2 + \cdots + c_{n+1}x_{n+1}^2$ is a Morse function on $\mathbb{S}^n$. Its critical points are $\pm e_i$, and both $e_i$ and $-e_i$ have index $i - 1$.
3. Let $f(x) = \langle a, x \rangle$ on $T$.
   - (i) If $(a_1, a_2) \ne (0, 0)$, put $r = \sqrt{a_1^2 + a_2^2}$ and $b = r^{-1}(a_1, a_2, 0)$. Then $f$ is a Morse function with exactly the four critical points $p_{\varepsilon,\delta} = 2\varepsilon b + \delta\lVert a \rVert^{-1}a$, where $\varepsilon, \delta \in \{1, -1\}$. The indices at $p_{1,1}$, $p_{1,-1}$, $p_{-1,1}$, $p_{-1,-1}$ are $2$, $1$, $1$, $0$, and $f(p_{\varepsilon,\delta}) = 2\varepsilon r + \delta\lVert a \rVert$.
   - (ii) If $a_1 = a_2 = 0$, all critical points are degenerate and $f$ is not a Morse function. If $a_3 \ne 0$, they form the two circles $x_3 = 1$ and $x_3 = -1$ in $T$.
4. Let $M$ and $P$ be manifolds of dimensions $m, \ell \ge 1$ and let $F(p \frown q) = f(p) + g(q)$ on $M \frown P$. Then $p \frown q$ is critical for $F$ if and only if $p$ and $q$ are critical for $f$ and $g$, it is nondegenerate if and only if both are, and then the indices add. If $f$ and $g$ are Morse functions, so is $F$.
5. On the product $L \subseteq \mathbb{R}^{2k}$ of $k$ circles, $x_1 + x_3 + \cdots + x_{2k-1}$ is a Morse function with $2^k$ critical points, of which $C(k, \lambda)$ have index $\lambda$.
6. (Monkey saddle) The function $f(x) = x_1^3 - 3x_1x_2^2$ on $\mathbb{R}^2$ has the single critical point $0$, which is degenerate. The index of the zero $0$ of $\operatorname{grad} f$ and of $-\operatorname{grad} f$ is $-2$. For every $a \ne 0$, $f(x) + \langle a, x \rangle$ is a Morse function with exactly two critical points, both of index $1$.
:::

## 직관

도넛을 접시에 눕혀 놓고 높이를 재면 맨 위의 원 전체가 가장 높고, 접시에 닿는 원 전체가 가장 낮습니다. 가장 높은 점이 하나로 정해지지 않는 것이 퇴화입니다. 접시를 아주 조금만 기울이면 위쪽 원에서 한 점만 가장 높아지고, 그 맞은편 점은 원을 따라가면 가장 낮지만 원을 가로지르면 가장 높은 고개가 됩니다. 아래쪽 원에서도 한 점이 바닥, 맞은편 점이 고개가 됩니다. (3)은 이 네 점을 모든 기울기에 대해 식으로 적은 것입니다.

(2)의 이차함수에서는 $e_i$에서 $x_j$ 쪽으로 움직이면 값이 $(c_j - c_i)x_j^2$만큼 바뀝니다. $c_i$보다 작은 계수의 개수만큼 내려가는 방향이 있으므로 모스 지수는 순위를 세는 일이 됩니다. (4)도 같은 생각입니다. 두 함수의 변수가 섞이지 않으면 내려가는 방향도 따로 세어 더하면 됩니다.

원숭이 안장은 두 다리와 꼬리를 내릴 수 있게 내려가는 골이 셋인 안장입니다. 보통 안장은 골이 둘입니다. 헤세 행렬이 영행렬이라 모스 지수를 말할 수 없지만, 접그래디언트의 지표는 여전히 말할 수 있습니다. 그 값 $-2$는 살짝 기울였을 때 생기는 안장 둘의 $-1$을 합친 것입니다.

## 증명

:::idea
구면에서는 임계점의 조건이 좌표에 관한 연립방정식이 되고, 원환면에서는 두 각으로 읽으면 헤세 행렬이 대각행렬이 된다. 변수를 나눈 합의 헤세 행렬은 블록 대각행렬이다. 원숭이 안장의 그래디언트는 복소수로 $3\overline{x}^{\,2}$이다.
:::

:::hint
(1)에서 $x \in \mathbb{S}^n$이고 $\langle x, h \rangle = 0$일 때 $x$에서 $h$ 방향으로 떠나는 원을 따라 함수를 두 번 미분하라.
:::

:::hint
(3)에서 $(a_1, a_2) = r(\cos\alpha, \sin\alpha)$로 쓰면 함수는 $r(2 + \cos\varphi)\cos(\theta - \alpha) + a_3\sin\varphi$가 된다.
:::

:::proof
$0$은 그 자리에 맞는 영벡터를 뜻한다. $A$를 $c_1, \dots, c_{n+1}$을 대각성분으로 갖는 대각행렬이라 한다. [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)에 의해 $\mathbb{S}^n$은 $n$차원 다양체이고 $T_x\mathbb{S}^n = \{h : \langle x, h \rangle = 0\}$이다. $w \in \mathbb{R}^{n+1}$이 $T_x\mathbb{S}^n$의 모든 원소와 직교하는 것은 정확히 $w = \langle w, x \rangle x$일 때이다. 앞의 것을 가정하면 $h = w - \langle w, x \rangle x$가 $T_x\mathbb{S}^n$에 들어 $\langle w, h \rangle = 0$이고 $\langle x, h \rangle = 0$이므로 $\lVert h \rVert^2 = 0$이기 때문이다.

**(1).** 함수를 $f$라 하면 $d_xf(h) = \langle a, h \rangle$이므로, $x$가 임계점인 것은 정확히 $a = \langle a, x \rangle x$일 때이다. 이때 $\lvert \langle a, x \rangle \rvert = \lVert a \rVert$이므로 $x$는 $\lVert a \rVert^{-1}a$이거나 $-\lVert a \rVert^{-1}a$이고, 거꾸로 두 점은 조건을 만족한다. $n = 0$이면 $\mathbb{S}^0$은 $0$차원이고 두 점의 모스 지수는 모두 $0$이므로 주장이 성립한다.

$n \ge 1$이라 하고 $x$를 임계점, $\psi(u) = x$인 국소 매개화를 $\psi$, $H = \operatorname{Hess}(f \circ \psi)(u)$라 하자. $\xi \ne 0$이면 $h = D\psi(u)\xi$는 $0$이 아니고 $\langle x, h \rangle = 0$이다. $s = \lVert h \rVert$로 두고
$$
\gamma(t) = \cos(st)\,x + s^{-1}\sin(st)\,h
$$
로 정하면 $\lVert \gamma(t) \rVert = 1$이므로 $\gamma$는 $\mathbb{S}^n$ 안의 매끄러운 곡선이고 $\gamma(0) = x$, $\gamma'(0) = h$이다. $x$가 임계점이라 $\langle a, h \rangle = 0$이므로 $f(\gamma(t)) = \langle a, x \rangle\cos(st)$이고, 비퇴화 임계점과 모스 지수의 (4)에 의해
$$
q_H(\xi) = -\langle a, x \rangle\lVert h \rVert^2
$$
이다. $x = \lVert a \rVert^{-1}a$이면 $H$는 음의 정부호이고 $x = -\lVert a \rVert^{-1}a$이면 양의 정부호이다. 따라서 $H$는 가역이고([[positive-definite-matrix|양의 정부호 행렬]]의 (6)), [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 (5)에 의해 모스 지수 $n_-(H)$는 차례로 $n$과 $0$이다.

**(2).** $d_xf(h) = 2\langle Ax, h \rangle$이므로 $x$가 임계점인 것은 정확히 $\mu = \langle Ax, x \rangle$로 둘 때 $Ax = \mu x$, 곧 모든 $j$에서 $(c_j - \mu)x_j = 0$일 때이다. $c_j$가 서로 다르므로 $c_j = \mu$인 $j$는 많아야 하나이고, $x \ne 0$이므로 $x_i \ne 0$인 $i$가 꼭 하나 있다. $\lVert x \rVert = 1$이므로 $x = e_i$이거나 $x = -e_i$이다. 거꾸로 $Ae_i = c_ie_i$이므로 이 점들은 임계점이다. $n = 0$이면 모든 점의 모스 지수가 $0$이고 $i = 1$이므로 주장이 성립한다.

$n \ge 1$이라 하고 $\varepsilon \in \{1, -1\}$이라 하자. $\lVert u \rVert < 1$인 $u \in \mathbb{R}^n$을, $i$번째 성분이 $\varepsilon\sqrt{1 - \lVert u \rVert^2}$이고 나머지 성분이 차례로 $u_1, \dots, u_n$인 점으로 보내는 사상을 $\psi$라 하자. $\psi$는 매끄럽고, 상은 $\mathbb{S}^n$에서 열린집합인 $\{x \in \mathbb{S}^n : \varepsilon x_i > 0\}$이며, 역함수는 $i$번째 성분을 지우는 사상이라 매끄럽다. 따라서 $\psi$는 $\psi(0) = \varepsilon e_i$인 국소 매개화이다([[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (3)). $u$의 성분을 $j \ne i$인 $j$로 다시 번호 붙여 $x_j$로 쓰면
$$
\begin{aligned}
&f(\psi(u)) = c_i\Bigl(1 - \sum_{j \ne i} x_j^2\Bigr) \\
&\qquad + \sum_{j \ne i} c_jx_j^2 \\
&\quad = c_i + \sum_{j \ne i} (c_j - c_i)x_j^2
\end{aligned}
$$
이다. $0$에서의 헤세 행렬은 $2(c_j - c_i)$ ($j \ne i$)를 대각성분으로 갖는 대각행렬이고, $0$인 대각성분이 없으므로 가역이다. 음수인 것은 $j < i$인 $i - 1$개이다.

**(3).** $\Psi : \mathbb{R}^2 \to T$를
$$
\begin{aligned}
\Psi(\theta, \varphi) = (&(2 + \cos\varphi)\cos\theta, \\
&(2 + \cos\varphi)\sin\theta,\ \sin\varphi)
\end{aligned}
$$
로 정한다. [[preimage-examples|정칙값의 역상의 예]]의 (3)에 의해 $T$는 $2$차원 다양체이고, $T$의 모든 점은 원의 점 $(\cos\theta, \sin\theta)$와 $(\cos\varphi, \sin\varphi)$로 이렇게 적힌다([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (7)). $\partial_1\Psi$와 $\partial_2\Psi$는 서로 직교하고 길이가 $2 + \cos\varphi$와 $1$이므로 $D\Psi(\theta, \varphi)$는 단사이다. 그 값은 $2$차원인 $T_{\Psi(\theta, \varphi)}T$에 들므로 $D\Psi(\theta, \varphi)$는 그 위로의 동형사상이고([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]), [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (5)와 국소 매개화, 그래프, 방정식의 (3)에 의해 $\Psi$를 각 점의 어떤 열린 근방으로 제한한 것은 $T$의 국소 매개화이다. 따라서 임계점과 모스 지수는 $h = f \circ \Psi$의 편도함수와 헤세 행렬로 판정할 수 있다.

(i) $(a_1, a_2) = r(\cos\alpha, \sin\alpha)$인 $\alpha$를 잡으면 $b = (\cos\alpha, \sin\alpha, 0)$이고 [[trigonometric-addition-formulas|덧셈정리]]에 의해
$$
\begin{aligned}
&h(\theta, \varphi) = a_3\sin\varphi \\
&\quad + r(2 + \cos\varphi)\cos(\theta - \alpha)
\end{aligned}
$$
이다. 편도함수는
$$
\begin{aligned}
\partial_1h &= -r(2 + \cos\varphi)\sin(\theta - \alpha), \\
\partial_2h &= a_3\cos\varphi \\
&\quad - r\sin\varphi\cos(\theta - \alpha)
\end{aligned}
$$
이다. $r(2 + \cos\varphi) > 0$이므로 $\partial_1h = 0$인 것은 정확히 $\cos(\theta - \alpha) = \varepsilon \in \{1, -1\}$일 때이고, 이때 $(\cos\theta, \sin\theta, 0) = \varepsilon b$이다. 그러면 $\partial_2h = 0$은 $a_3\cos\varphi = \varepsilon r\sin\varphi$이다. $\lVert a \rVert = \sqrt{r^2 + a_3^2} > 0$이므로, 이것은 단위벡터 $(\cos\varphi, \sin\varphi)$가 $(\varepsilon r, a_3)$의 실수배라는 것, 곧 어떤 $\delta \in \{1, -1\}$에 대하여
$$
(\cos\varphi, \sin\varphi) = \delta\lVert a \rVert^{-1}(\varepsilon r, a_3)
$$
라는 것과 같다. 이때 $\Psi(\theta, \varphi)$는
$$
\begin{aligned}
&(2 + \cos\varphi)\varepsilon b + \sin\varphi\,e_3 \\
&\quad = 2\varepsilon b + \delta\lVert a \rVert^{-1}(rb + a_3e_3) \\
&\quad = 2\varepsilon b + \delta\lVert a \rVert^{-1}a
\end{aligned}
$$
이다. $b$와의 내적 $2\varepsilon + \delta\lVert a \rVert^{-1}r$은 $r \le \lVert a \rVert$이므로 $\varepsilon$과 부호가 같다. 따라서 점이 $\varepsilon$을 정하고 이어서 $\delta$도 정하므로 네 점은 서로 다르다. $\langle a, b \rangle = r$이므로 $f$의 값은 $2\varepsilon r + \delta\lVert a \rVert$이다.

이 점에서 $\sin(\theta - \alpha) = 0$이므로 $\partial_1\partial_2h = 0$이고
$$
\begin{aligned}
\partial_1^2h &= -\varepsilon r(2 + \cos\varphi), \\
\partial_2^2h &= -\varepsilon r\cos\varphi - a_3\sin\varphi \\
&= -\delta\lVert a \rVert
\end{aligned}
$$
이다. 둘 다 $0$이 아니므로 비퇴화이고, 앞의 것은 $\varepsilon = 1$일 때, 뒤의 것은 $\delta = 1$일 때 음수이다. 음수인 것의 개수가 모스 지수이다.

(ii) $h(\theta, \varphi) = a_3\sin\varphi$는 $\theta$에 따르지 않으므로 헤세 행렬의 첫째 행은 $0$이고 모든 임계점이 퇴화이다. $a_3 = 0$이면 $T$의 모든 점이 임계점이다. $a_3 \ne 0$이면 임계점의 조건은 $\cos\varphi = 0$, 곧 $\sin\varphi$가 $1$이나 $-1$이라는 것이고 $x_3 = \sin\varphi$이다. $T$에서 $x_3$이 $1$이나 $-1$이면 $\sqrt{x_1^2 + x_2^2} = 2$이므로 두 집합은 반지름이 $2$인 원이다. 어느 경우에나 임계점이 있으므로 $f$는 모스 함수가 아니다.

**(4).** $M \frown P$는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (3)에 의해 $m + \ell$차원 다양체이다. $\psi_1 : U_1 \to \mathbb{R}^N$과 $\psi_2 : U_2 \to \mathbb{R}^{N'}$이 $p = \psi_1(u)$, $q = \psi_2(v)$인 $M$과 $P$의 국소 매개화라 하자. $u' \frown v'$에서의 값이 $\psi_1(u') \frown \psi_2(v')$인 사상 $\psi$는 $U_1 \frown U_2$에서 $M \frown P$의 열린집합 $\psi_1(U_1) \frown \psi_2(U_2)$로 가는 매끄러운 미분동형이므로 국소 매개화이다. $F(\psi(u' \frown v')) = f(\psi_1(u')) + g(\psi_2(v'))$의 편도함수는 $f \circ \psi_1$과 $g \circ \psi_2$의 편도함수를 이어 놓은 것이므로 임계점에 대한 주장이 나온다. 임계점에서 $H_1 = \operatorname{Hess}(f \circ \psi_1)(u)$, $H_2 = \operatorname{Hess}(g \circ \psi_2)(v)$라 하면
$$
\begin{aligned}
&\operatorname{Hess}(F \circ \psi)(u \frown v) \\
&\quad = \begin{pmatrix} H_1 & O \\ O & H_2 \end{pmatrix}
\end{aligned}
$$
이고, 그 행렬식은 $\det H_1\det H_2$이다([[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (4)). 따라서 이 행렬이 가역인 것은 정확히 $H_1$과 $H_2$가 모두 가역일 때이다. 실베스터 관성 법칙의 (4)로 $H_1 = Q_1D_1Q_1^T$, $H_2 = Q_2D_2Q_2^T$로 쓰면, $Q_1$과 $Q_2$를 블록으로 갖는 블록 대각행렬 $Q$는 직교행렬이고 위의 행렬은 $D_1$과 $D_2$를 블록으로 갖는 대각행렬 $D$로 $QDQ^T$가 된다. 음수인 대각성분을 세면 모스 지수의 합이 나온다.

**(5).** $k = 1$이면 (1)에서 $n = 1$, $a = e_1$로 둔 것이다. 임계점은 $e_1$과 $-e_1$이고 모스 지수는 $1$과 $0$이다. (4)를 되풀이하면 $L$ 위의 $f$는 모스 함수이고, 임계점은 원마다 $e_1$이나 $-e_1$을 하나씩 고른 점이며, 모스 지수는 $e_1$을 고른 원의 개수이다. 고르는 방법은 길이 $k$인 $0$·$1$ 열과 짝지어지므로 $1$이 $\lambda$개인 것은 $C(k, \lambda)$개이고, 모두 $2^k$개이다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (2)와 (3)).

**(6).** $\operatorname{grad} f(x) = (3x_1^2 - 3x_2^2,\ -6x_1x_2)$이다. $x$를 복소수로 보면 이것은 $3\overline{x}^{\,2}$이므로 $0$만이 임계점이고, 이계 편도함수는 모두 $x_1$이나 $x_2$의 실수배이므로 $0$에서의 헤세 행렬은 영행렬이다. 고립 영점의 지표의 (7)과 (5)에 의해 $\operatorname{grad} f$의 $0$에서의 지표는 $-2$이고, $-\operatorname{grad} f$의 것은 $(-1)^2 \cdot (-2) = -2$이다.

$a \ne 0$이라 하자. $f(x) + \langle a, x \rangle$의 임계점은
$$
\begin{aligned}
x_1^2 - x_2^2 &= -\tfrac{1}{3}a_1, \\
2x_1x_2 &= \tfrac{1}{3}a_2
\end{aligned}
$$
인 점이다. 오른쪽을 성분으로 하는 벡터는 $0$이 아니므로 $\rho > 0$과 실수 $\omega$로 $\rho^2(\cos\omega, \sin\omega)$로 쓸 수 있다(ℝ² 와 ℂ, 직각 회전의 (7)). $x = 0$은 해가 아니다. $x = s(\cos\theta, \sin\theta)$, $s > 0$으로 두면 덧셈정리의 배각 공식에 의해 왼쪽은 $s^2(\cos 2\theta, \sin 2\theta)$이므로, 같은 (7)에 의해 $x$가 해인 것은 정확히 $s = \rho$이고 $2\theta - \omega$가 $2\pi$의 정수배일 때이다. 곧 해는 $\rho(\cos\frac{1}{2}\omega, \sin\frac{1}{2}\omega)$와 그 $-1$배의 둘이다. 일차함수를 더해도 헤세 행렬은 같고, 그 행렬식은 $-36\lVert x \rVert^2$이므로 두 임계점에서 음수이다. 따라서 둘 다 비퇴화이고, 비퇴화 임계점과 모스 지수의 (3)에 의해 모스 지수 $\lambda$는 $(-1)^\lambda < 0$이고 $0 \le \lambda \le 2$인 정수, 곧 $1$이다.
:::

## 예시와 반례

:::example[구면 위의 이차함수에서 임계점 여섯]
$\mathbb{S}^2$에서 $f(x) = x_1^2 + 2x_2^2 + 3x_3^2$으로 두면 임계점은 여섯입니다. $e_1$과 $-e_1$에서 최솟값 $1$, $e_3$과 $-e_3$에서 최댓값 $3$을 갖고, $e_2$와 $-e_2$는 값이 $2$인 안장입니다. 모스 지수가 $0$, $1$, $2$인 것이 둘씩이므로 교대합은 $2 - 2 + 2 = 2$이고, 임계점이 둘뿐인 일차함수로 센 $1 - 0 + 1 = 2$와 같습니다.
:::

:::example[기울어진 방향으로 잰 원환면의 높이]
$a = (3, 0, 4)$이면 $r = 3$, $\lVert a \rVert = 5$, $b = e_1$입니다. 네 임계점과 그곳의 값은 다음과 같습니다.

- $(\frac{13}{5}, 0, \frac{4}{5})$: 모스 지수 $2$, 값 $11$
- $(\frac{7}{5}, 0, -\frac{4}{5})$: 모스 지수 $1$, 값 $1$
- $(-\frac{7}{5}, 0, \frac{4}{5})$: 모스 지수 $1$, 값 $-1$
- $(-\frac{13}{5}, 0, -\frac{4}{5})$: 모스 지수 $0$, 값 $-11$

$a$가 $(0, 0, 4)$에 가까워지면 $r$이 $0$으로 가고, 값이 $4$에 가까운 두 점과 $-4$에 가까운 두 점으로 짝이 지어집니다. $r = 0$이 되는 순간 두 짝은 저마다 원 하나로 퍼집니다.
:::

:::example[갈라진 원숭이 안장]
(6)에서 $a = (-3, 0)$으로 두면 함수는 $x_1^3 - 3x_1x_2^2 - 3x_1$이고 임계점은 $(1, 0)$과 $(-1, 0)$, 값은 $-2$와 $2$입니다. 두 점에서 접그래디언트의 지표는 모두 $-1$이고, 합 $-2$는 갈라지기 전의 지표와 같습니다. $a = (-3t, 0)$, $t > 0$으로 두면 임계점은 $(\sqrt{t}, 0)$과 $(-\sqrt{t}, 0)$이므로 $t$가 $0$으로 갈 때 두 안장이 원점에서 하나로 합쳐집니다.
:::

:::counterexample[계수 가운데 같은 것이 있으면 모스 함수가 아닐 수 있다]
$\mathbb{S}^2$에서 $f(x) = x_3^2$은 계수가 $0$, $0$, $1$인 경우입니다. $e_3$과 $-e_3$은 모스 지수가 $2$인 비퇴화 임계점이지만, 적도 $\{x \in \mathbb{S}^2 : x_3 = 0\}$의 모든 점에서 최솟값 $0$을 가지므로 적도의 점은 고립되어 있지 않은 임계점이고 모두 퇴화입니다. (2)의 가정의 부등호를 등호를 허락하는 것으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[(2)의 임계점을 모스 지수로 세어 $\mathbb{S}^n$의 지표합을 구하면 얼마인가?]
모스 지수가 $0, 1, \dots, n$인 임계점이 둘씩 있습니다. [[morse-functions-and-index-sum|모스 함수의 임계점과 지표의 합]]의 (2)에 의해 지표합은 $2(1 - 1 + \cdots + (-1)^n)$이고, $n$이 짝수이면 $2$, 홀수이면 $0$입니다. 일차함수로 센 $1 + (-1)^n$과 같습니다.
:::

:::check[(5)의 임계점의 교대합은 이항계수에 대해 무엇을 말하는가?]
원 하나의 지표합이 $0$이므로 곱 $L$의 지표합도 $0$입니다([[index-sums-of-manifolds|지표합의 계산]]의 (1)과 (3)). 따라서 모든 자연수 $k$에서
$$
\begin{aligned}
&C(k, 0) - C(k, 1) + \cdots \\
&\quad + (-1)^kC(k, k) = 0
\end{aligned}
$$
입니다. 이항정리로 $(1 - 1)^k$을 펼친 등식을 원의 곱 위의 임계점을 세어 다시 얻은 것입니다.
:::
