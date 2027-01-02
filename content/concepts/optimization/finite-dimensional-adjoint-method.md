---
title: 유한차원의 수반법
title_en: The Adjoint Method in Finite Dimensions
aliases: [수반법, 연립방정식의 수반법, 이산 수반법, adjoint method, discrete adjoint method, adjoint gradient]
kind: theorem
field: optimization
msc: ["90C31", "65K10", "15A06"]
level: undergrad
summary: "행렬과 오른쪽이 매개변수에 따라 바뀌는 연립일차방정식의 해를 수 하나로 재고, 그 수를 매개변수로 미분한다. 전치행렬로 된 방정식을 한 번 풀면 해의 도함수를 구하지 않고도 모든 매개변수에 관한 도함수를 얻는다."
requires: [matrix-valued-functions, curves-and-mean-value-inequality, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, transpose, invertible-matrix, inverse-matrix-properties, determinant-and-invertibility, standard-basis, partial-derivative, open-set-in-metric-space, adjugate-matrix]
proof: full
sources:
  - ref: kia-adjoint-gradients-tutorial
    loc: "3 Adjoint Method, 식 (3.2)–(3.5) (p.10), 식 (3.6)–(3.8) (p.11), 식 (3.9)–(3.11) (p.12), 식 (3.12)–(3.13)과 그 뒤의 문단 (p.13); 4.1 Linear State Equations (pp.17–18); 1 의 각주 2 (p.3)"
    checked: original
    note: "출처는 상태방정식을 F(x, p) = 0 의 꼴로 두고 행렬 ∂F/∂x 가 가역이라고 가정한다. 이 항목은 F 가 상태에 대하여 일차인 경우, 곧 A(s)u = b(s) 이다. 출처도 pp.17–18 에서 F(x, p) = A(p)x + b(p) 인 경우를 따로 적어 수반 방정식의 행렬이 A(p)의 전치행렬이 된다는 것과 ∂F/∂p 의 열을 보인다. 그 b 는 이 항목의 b 와 부호가 반대이다. 식 (3.6)이 (1)의 상태의 도함수이고, 식 (3.10)이 (4)의 도함수를 벡터로 모은 것이다. 식 (3.12)의 수반 변수는 오른쪽에 음의 부호가 있어 이 항목의 수반 상태와 부호가 반대이다. 출처도 상태의 도함수를 매개변수마다 구하면 방정식을 m 번 풀고 수반법은 한 번 푼다고 적는다. '수반행렬과는 다르다'는 출처의 각주 2 와 같은 말이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. 행렬값 함수와 그 미분은 [[matrix-valued-functions|행렬값 함수]], 곡선의 미분은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], 가역은 [[invertible-matrix|가역행렬과 역행렬]], $A^T$는 [[transpose|전치행렬]]의 것이다.

$I$는 열린구간이고 $s_0 \in I$이다. $A : I \to M_{n \times n}$은 모든 $s \in I$에서 $A(s)$가 가역인 행렬값 함수이고 $b : I \to \mathbb{R}^n$은 곡선이며, 둘은 $s_0$에서 미분가능하다. $s \in I$에서 방정식
$$
A(s)\, u(s) = b(s)
$$
의 하나뿐인 해 $u(s) = A(s)^{-1} b(s)$를 **상태**라 한다.

1. (상태의 도함수) 곡선 $u : I \to \mathbb{R}^n$은 $s_0$에서 미분가능하고
   $$
   \begin{aligned}
   &A(s_0)\, u'(s_0) \\
   &\quad = b'(s_0) - A'(s_0)\, u(s_0)
   \end{aligned}
   $$
   이다.
2. (수반 상태) $c \in \mathbb{R}^n$이라 하고 $s \in I$에서 $J(s) = \langle c, u(s) \rangle$라 하자. 방정식
   $$
   A(s_0)^T q = c
   $$
   를 만족하는 $q \in \mathbb{R}^n$이 정확히 하나 있다. 이 $q$를 **수반 상태**(adjoint state)라 한다. $J(s_0) = \langle q, b(s_0) \rangle$이고, $J$는 $s_0$에서 미분가능하며
   $$
   \begin{aligned}
   &J'(s_0) \\
   &\quad = \langle q,\ b'(s_0) - A'(s_0)\, u(s_0) \rangle
   \end{aligned}
   $$
   이다.
3. (매개변수가 여럿일 때) $D$가 $\mathbb{R}^m$의 [[open-set-in-metric-space|열린집합]]이고 $p \in D$이며, 모든 $x \in D$에 가역인 행렬 $A(x) \in M_{n \times n}$과 벡터 $b(x) \in \mathbb{R}^n$이 정해져 있다고 하자. $u(x) = A(x)^{-1} b(x)$, $J(x) = \langle c, u(x) \rangle$이다. $k \in \{1, \dots, m\}$마다 $s$에서의 값이 $A(p + se_k)$, $b(p + se_k)$인 두 함수가 $0$에서 미분가능하다고 하고 그 미분계수를 $\partial_k A(p)$, $\partial_k b(p)$로 쓴다($e_k$는 [[standard-basis|표준기저]]의 벡터이다). 그러면 $A(p)^T q = c$인 하나의 $q$로 모든 $k$에서 [[partial-derivative|편미분계수]]가
   $$
   \begin{aligned}
   &\partial_k J(p) \\
   &\quad = \langle q,\ \partial_k b(p) - \partial_k A(p)\, u(p) \rangle
   \end{aligned}
   $$
   이다.
4. (일차가 아닌 범함수) 함수 $\varphi : I \times \mathbb{R}^n \to \mathbb{R}$와 실수 $\alpha$, 벡터 $g \in \mathbb{R}^n$이 다음을 만족한다고 하자. 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $s \in I$, $h \in \mathbb{R}^n$이 $|s - s_0| < \delta$, $\lVert h \rVert < \delta$이면
   $$
   \begin{aligned}
   &|\varphi(s, u(s_0) + h) - \varphi(s_0, u(s_0)) \\
   &\qquad - (s - s_0)\alpha - \langle g, h \rangle| \\
   &\quad \le \varepsilon\, (|s - s_0| + \lVert h \rVert)
   \end{aligned}
   $$
   이다. $A(s_0)^T q = g$이면, $s$에서의 값이 $\varphi(s, u(s))$인 실함수는 $s_0$에서 미분가능하고 미분계수는
   $$
   \alpha + \langle q,\ b'(s_0) - A'(s_0)\, u(s_0) \rangle
   $$
   이다.
:::

:::english
Let $n$, $m$ be natural numbers and give $\mathbb{R}^n$ the standard inner product and its norm. Matrix-valued functions and their derivatives are as in the entry on matrix-valued functions, derivatives of curves as in the entry on derivatives of curves and the mean value inequality, invertibility as in the entry on invertible matrices and inverses, and $A^T$ as in the entry on the transpose.

Let $I$ be an open interval and $s_0 \in I$. Let $A : I \to M_{n \times n}$ be a matrix-valued function with $A(s)$ invertible for all $s \in I$ and $b : I \to \mathbb{R}^n$ a curve, both differentiable at $s_0$. For $s \in I$ the only solution $u(s) = A(s)^{-1} b(s)$ of the equation
$$
A(s)\, u(s) = b(s)
$$
is called the **state**.

1. (Derivative of the state) The curve $u : I \to \mathbb{R}^n$ is differentiable at $s_0$ and
   $$
   \begin{aligned}
   &A(s_0)\, u'(s_0) \\
   &\quad = b'(s_0) - A'(s_0)\, u(s_0).
   \end{aligned}
   $$
2. (Adjoint state) Let $c \in \mathbb{R}^n$ and $J(s) = \langle c, u(s) \rangle$ for $s \in I$. There is exactly one $q \in \mathbb{R}^n$ satisfying the equation
   $$
   A(s_0)^T q = c.
   $$
   We call this $q$ the **adjoint state**. We have $J(s_0) = \langle q, b(s_0) \rangle$, and $J$ is differentiable at $s_0$ with
   $$
   \begin{aligned}
   &J'(s_0) \\
   &\quad = \langle q,\ b'(s_0) - A'(s_0)\, u(s_0) \rangle.
   \end{aligned}
   $$
3. (Several parameters) Let $D$ be an open set in $\mathbb{R}^m$ and $p \in D$, and let an invertible matrix $A(x) \in M_{n \times n}$ and a vector $b(x) \in \mathbb{R}^n$ be given for every $x \in D$. Put $u(x) = A(x)^{-1} b(x)$ and $J(x) = \langle c, u(x) \rangle$. Suppose that for each $k \in \{1, \dots, m\}$ the two functions whose values at $s$ are $A(p + se_k)$ and $b(p + se_k)$ are differentiable at $0$, and write $\partial_k A(p)$ and $\partial_k b(p)$ for their derivatives ($e_k$ is a vector of the standard basis). Then with the single $q$ satisfying $A(p)^T q = c$ the partial derivatives are, for all $k$,
   $$
   \begin{aligned}
   &\partial_k J(p) \\
   &\quad = \langle q,\ \partial_k b(p) - \partial_k A(p)\, u(p) \rangle.
   \end{aligned}
   $$
4. (Functionals that are not linear) Suppose a function $\varphi : I \times \mathbb{R}^n \to \mathbb{R}$, a real number $\alpha$ and a vector $g \in \mathbb{R}^n$ satisfy the following. For every positive $\varepsilon$ there is a positive $\delta$ such that if $s \in I$ and $h \in \mathbb{R}^n$ satisfy $|s - s_0| < \delta$ and $\lVert h \rVert < \delta$, then
   $$
   \begin{aligned}
   &|\varphi(s, u(s_0) + h) - \varphi(s_0, u(s_0)) \\
   &\qquad - (s - s_0)\alpha - \langle g, h \rangle| \\
   &\quad \le \varepsilon\, (|s - s_0| + \lVert h \rVert).
   \end{aligned}
   $$
   If $A(s_0)^T q = g$, then the real function whose value at $s$ is $\varphi(s, u(s))$ is differentiable at $s_0$ and its derivative is
   $$
   \alpha + \langle q,\ b'(s_0) - A'(s_0)\, u(s_0) \rangle.
   $$
:::

## 직관

손잡이가 천 개 달린 기계가 있고, 기계의 상태는 방정식 $Au = b$로 정해지며, 계기 하나가 상태를 수 $J$로 잰다고 합시다. 손잡이마다 계기가 얼마나 움직이는지 알고 싶습니다. 곧바로 하는 방법은 손잡이 하나마다 (1)의 방정식을 풀어 상태의 도함수를 구하는 것입니다. 그러면 방정식을 천 번 풉니다.

그런데 계기가 보는 것은 상태의 도함수 전체가 아니라 그것과 $c$의 내적뿐입니다. 내적 $\langle c, A^{-1}r \rangle$에서 $A^{-1}$을 $r$ 쪽이 아니라 $c$ 쪽에서 먼저 계산하면 $\langle q, r \rangle$이 되고, $q$는 손잡이와 관계없습니다. 그래서 방정식은 상태를 구할 때 한 번, $q$를 구할 때 한 번 풀면 되고, 나머지는 손잡이마다 내적 하나입니다.

수반 상태의 성분에는 뜻이 있습니다. $J(s_0) = \langle q, b(s_0) \rangle$이므로 $q$의 $i$번째 성분은 방정식의 $i$번째 오른쪽을 $1$만큼 키울 때 계기가 움직이는 양입니다.

## 증명

:::idea
$A(s)u(s) = b(s)$를 미분하고, $c$를 $A(s_0)^T q$로 바꾸어 전치행렬을 내적의 다른 쪽으로 옮긴다.
:::

:::hint
$u = A^{-1}b$가 미분가능하다는 것을 먼저 확인해야 곱의 미분법을 쓸 수 있다.
:::

:::hint
$\langle A^T q, x \rangle = \langle q, Ax \rangle$이다.
:::

:::proof
**(1).** 모든 $s$에서 $A(s)$가 가역이므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 $\det A(s) \ne 0$이다. 행렬값 함수의 (6)의 (ii)에 의해 $A^{-1}$은 $s_0$에서 미분가능하고, 같은 항목의 (3)에 의해 $u = A^{-1}b$도 미분가능하다. 모든 $s$에서 $A(s)u(s) = b(s)$이므로 (3)의 곱의 미분법으로
$$
\begin{aligned}
&A'(s_0)\, u(s_0) + A(s_0)\, u'(s_0) \\
&\quad = b'(s_0)
\end{aligned}
$$
이다.

**(2).** [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 $A(s_0)^T$는 가역이므로 $q$는 정확히 하나 있다. 표준내적의 (4)에 의해 모든 $x \in \mathbb{R}^n$에서
$$
\begin{aligned}
\langle c, x \rangle &= \langle A(s_0)^T q, x \rangle \\
&= \langle q, A(s_0)\, x \rangle
\end{aligned}
$$
이다. $x = u(s_0)$을 넣으면 $J(s_0) = \langle q, b(s_0) \rangle$이다. 곡선의 미분의 (3)에 의해 $J$는 미분가능하고 $J'(s_0) = \langle c, u'(s_0) \rangle$이다. $x = u'(s_0)$을 넣고 (1)을 쓴다.

**(3).** $D$가 열린집합이므로 $k$마다 $0$을 포함하는 열린구간이 있어 그 안의 모든 $s$에서 $p + se_k \in D$이다. 이 구간에서 $s$에서의 값이 $A(p + se_k)$, $b(p + se_k)$인 함수에 (2)를 쓴다. $s_0 = 0$에서의 행렬은 모든 $k$에서 $A(p)$이므로 $q$는 $k$에 관계없다.

**(4).** $r = u'(s_0)$이라 하자. 양수 $\varepsilon$을 잡는다. 곡선의 미분의 (1)과 (2)에 의해 $s$가 $s_0$에 가까우면 $h = u(s) - u(s_0)$은 $\lVert h \rVert \le (\lVert r \rVert + 1)|s - s_0|$과 $\lVert h - (s - s_0)r \rVert \le \varepsilon |s - s_0|$을 만족하고, $\lVert h \rVert$는 가정의 $\delta$보다 작다. 따라서 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 쓰면
$$
\begin{aligned}
&|\varphi(s, u(s)) - \varphi(s_0, u(s_0)) \\
&\qquad - (s - s_0)(\alpha + \langle g, r \rangle)| \\
&\quad \le \varepsilon\, (|s - s_0| + \lVert h \rVert) \\
&\qquad + |\langle g, h - (s - s_0)r \rangle| \\
&\quad \le \varepsilon\, (2 + \lVert r \rVert + \lVert g \rVert)\, |s - s_0|
\end{aligned}
$$
이다. 괄호 안은 $s$와 $\varepsilon$에 관계없으므로 미분계수는 $\alpha + \langle g, r \rangle$이다. (2)의 증명에서 $c$의 자리에 $g$를 두면 $\langle g, r \rangle = \langle q, A(s_0)\, r \rangle$이고, (1)을 쓴다.
:::

## 예시와 반례

:::example[방정식이 하나일 때]
$n = 1$이면 $A$, $b$, $c$는 수이고 $J = \dfrac{cb}{A}$입니다. $q = \dfrac{c}{A}$이므로 (2)의 오른쪽은
$$
\begin{aligned}
&\frac{c}{A} \Bigl(b' - A'\, \frac{b}{A}\Bigr) \\
&\quad = \frac{c\,(b'A - bA')}{A^2}
\end{aligned}
$$
입니다. 몫의 미분법과 같습니다.
:::

:::example[손잡이가 셋인 두 방정식]
$x = (x_1, x_2, x_3)$에 대하여
$$
\begin{aligned}
A(x) &= \begin{pmatrix} 2 + x_1 & 1 \\ x_3 & 1 \end{pmatrix}, \\
b(x) &= (3,\ 1 + x_2), \quad c = (1, 0)
\end{aligned}
$$
이라 하고 $p = (0, 0, 0)$이라 합시다. $D$는 $2 + x_1 - x_3 > 0$인 $x$ 전체의 집합입니다. $2u_1 + u_2 = 3$, $u_2 = 1$이므로 $u(p) = (1, 1)$이고 $J(p) = 1$입니다.

$A(p)^T q = c$는 $2q_1 = 1$, $q_1 + q_2 = 0$이므로 $q = (\frac{1}{2}, -\frac{1}{2})$입니다. $\langle q, b(p) \rangle = \frac{3}{2} - \frac{1}{2} = 1$로 맞습니다. 이 $q$ 하나로 세 편미분계수를 얻습니다.

- $\partial_1 A(p)\, u(p) = (1, 0)$이므로 $\partial_1 J(p) = -\frac{1}{2}$입니다.
- $\partial_2 b(p) = (0, 1)$이므로 $\partial_2 J(p) = -\frac{1}{2}$입니다.
- $\partial_3 A(p)\, u(p) = (0, 1)$이므로 $\partial_3 J(p) = \frac{1}{2}$입니다.

직접 풀면 $J(x) = u_1 = \dfrac{2 - x_2}{2 + x_1 - x_3}$이고, 편미분하면 같은 값입니다.
:::

:::counterexample[전치하지 않은 행렬로 푼 방정식]
앞의 예에서 $A(p)^T q = c$ 대신 $A(p)\, q = c$를 풀면 $q = (\frac{1}{2}, 0)$입니다. 이것을 넣으면 $\partial_2 J(p)$의 자리에 $0$이 나오지만 바른 값은 $-\frac{1}{2}$입니다. $A(p)$가 대칭행렬이면 두 방정식은 같습니다.
:::

:::remark[수반행렬과는 다르다]
여기서 쓰는 행렬은 전치행렬 $A^T$입니다. 이름이 비슷한 [[adjugate-matrix|수반행렬]] $\operatorname{adj} A$는 여인수로 만든 다른 행렬이고 이 방법에는 나오지 않습니다.
:::

## 확인 질문

:::check[(3)에서 편미분계수 $m$개를 모두 얻으려면 $n$개의 방정식으로 된 연립방정식을 몇 번 풀어야 하는가? 상태의 도함수를 직접 구하면 몇 번인가?]
수반법에서는 $u(p)$와 $q$를 구하느라 두 번입니다. 상태의 도함수를 직접 구하면 $u(p)$를 구하는 데 한 번, $k$마다 (1)의 방정식을 푸는 데 한 번씩 모두 $m + 1$번입니다. $m = 1$이면 둘이 같습니다.
:::

:::check[상태의 노름의 제곱의 절반 $\varphi(s, x) = \frac{1}{2} \langle x, x \rangle$에서는 수반 상태의 방정식이 무엇인가?]
$A(s_0)^T q = u(s_0)$입니다. $\varphi(s, u(s_0) + h) - \varphi(s_0, u(s_0)) = \langle u(s_0), h \rangle + \frac{1}{2} \lVert h \rVert^2$이므로 $\alpha = 0$, $g = u(s_0)$입니다. 이때 수반 상태는 상태를 먼저 구해야 얻습니다.
:::
