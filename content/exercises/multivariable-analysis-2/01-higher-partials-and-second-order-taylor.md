---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, 연습문제 5.4.16, trench_real_analysis.tex:25482–25499 — 문제 'x₁x₂x₃ + x₁² 의 헤세 행렬과 이차 어림'과 같은 종류의 계산(한 점에서 다항식의 테일러 다항식을 구하기). 출처는 3차 테일러 다항식 T₃ 을 묻고, 함수는 (c)의 (x + y + z − 3)⁵ 등이다"
  - ref: lebl-basic-analysis-2
    loc: "8.5절 8.5.2소절 Exercises, 연습문제 8.5.2 (p.58) — 문제 '삼각 꼴 사상의 전역 역함수'와 같은 발상(한 좌표를 그대로 두는 사상이 단사이고 전미분이 모든 점에서 가역임을 보이기). 출처의 사상은 (x, y + h(x)) 이고 전사도 묻는다"
added: 2026-12-03
---

:::exercise[x₁x₂x₃ + x₁² 의 헤세 행렬과 이차 어림]
$g(x) = x_1 x_2 x_3 + x_1^2$으로 정한 $g : \mathbb{R}^3 \to \mathbb{R}$와 $p = (1, 1, 1)$을 생각한다.

1. $g$가 $\mathbb{R}^3$ 위에서 두 번 연속미분가능함을 보이고, 모든 $x \in \mathbb{R}^3$에서 $\operatorname{Hess} g(x)$를 구하라.
2. $a = (\partial_1 g(p), \partial_2 g(p), \partial_3 g(p))$와 $A = \operatorname{Hess} g(p)$에 대하여 모든 $h \in \mathbb{R}^3$에서
   $$
   \begin{aligned}
   &g(p + h) - g(p) - \langle a, h \rangle \\
   &\quad - \tfrac{1}{2}\, q_A(h) = h_1 h_2 h_3
   \end{aligned}
   $$
   임을 보여라.
3. $h = (\tfrac{1}{10}, -\tfrac{1}{10}, \tfrac{1}{5})$에서 이차 어림 $g(p) + \langle a, h \rangle + \tfrac{1}{2} q_A(h)$의 값과 $g(p + h)$의 값을 구하고, 그 차를 2와 대조하라.
:::

:::solution
$c_1$, $c_2$, $c_3 : \mathbb{R}^3 \to \mathbb{R}$는 $x$에서의 값이 $x_1$, $x_2$, $x_3$인 좌표 함수이다. $\mathbb{R}^3$은 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이다.

**1.** [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)에 의해 상수함수와 $c_1$, $c_2$, $c_3$은 $0$ 이상인 모든 정수 $k$에서 $k$번 연속미분가능하고, 같은 항목의 (2)에 의해 이것들의 곱과 합도 그렇다. $g = c_1 c_2 c_3 + c_1 c_1$이므로 $g$는 $2$번 연속미분가능하고, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (iii)에 의해 $\mathbb{R}^3$ 위에서 두 번 연속미분가능하다.

[[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (i), (ii)(상수와 좌표 함수의 편도함수)와 (5)(합과 곱의 법칙)에 의해 모든 $x \in \mathbb{R}^3$에서
$$
\begin{aligned}
\partial_1 g(x) &= x_2 x_3 + 2x_1, \\
\partial_2 g(x) &= x_1 x_3, \\
\partial_3 g(x) &= x_1 x_2
\end{aligned}
$$
이다. 예컨대 $\partial_1 (c_1 c_2 c_3)(x)$는 곱의 법칙을 두 번 써서 $1 \cdot x_2 x_3 + x_1 \cdot 0 \cdot x_3 + x_1 x_2 \cdot 0 = x_2 x_3$이다. [[hessian-matrix|헤세 행렬]]의 (1)의 마지막 문장에 의해 함수 $\partial_\ell g$의 $m$번째 편도함수의 $x$에서의 값이 $\partial_m \partial_\ell g(x)$이므로, 위의 세 함수에 같은 법칙을 다시 쓰면
$$
\begin{gathered}
\partial_1 \partial_1 g(x) = 2,\ \
\partial_2 \partial_1 g(x) = x_3,\\
\partial_3 \partial_1 g(x) = x_2,\ \
\partial_1 \partial_2 g(x) = x_3,\\
\partial_2 \partial_2 g(x) = 0,\ \
\partial_3 \partial_2 g(x) = x_1,\\
\partial_1 \partial_3 g(x) = x_2,\ \
\partial_2 \partial_3 g(x) = x_1,\\
\partial_3 \partial_3 g(x) = 0
\end{gathered}
$$
이다. 헤세 행렬의 $(\ell, m)$ 성분은 $\partial_m \partial_\ell g(x)$이므로
$$
\operatorname{Hess} g(x) =
\begin{pmatrix}
2 & x_3 & x_2 \\
x_3 & 0 & x_1 \\
x_2 & x_1 & 0
\end{pmatrix}
$$
이다. 헤세 행렬의 (2)가 말하는 대로 대칭행렬이다.

**2.** 1에 $x = p$를 넣으면 $a = (3, 1, 1)$이고
$$
A =
\begin{pmatrix}
2 & 1 & 1 \\
1 & 0 & 1 \\
1 & 1 & 0
\end{pmatrix}
$$
이다. [[quadratic-form|쌍선형 형식과 이차형식]]의 (1)의 성분 식에 의해 $(Ah)_1 = 2h_1 + h_2 + h_3$, $(Ah)_2 = h_1 + h_3$, $(Ah)_3 = h_1 + h_2$이고
$$
\begin{aligned}
q_A(h) &= (2h_1 + h_2 + h_3)h_1 \\
&\quad + (h_1 + h_3)h_2 \\
&\quad + (h_1 + h_2)h_3 \\
&= 2h_1^2 + 2h_1 h_2 \\
&\quad + 2h_1 h_3 + 2h_2 h_3
\end{aligned}
$$
이다. [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 진술에 적힌 대로 $\langle a, h \rangle = 3h_1 + h_2 + h_3$이고 $g(p) = 1 + 1 = 2$이다. 한편 전개하면
$$
\begin{aligned}
g(p + h) &= (1 + h_1)(1 + h_2)(1 + h_3) \\
&\quad + (1 + h_1)^2 \\
&= 2 + 3h_1 + h_2 + h_3 + h_1^2 \\
&\quad + h_1 h_2 + h_1 h_3 + h_2 h_3 \\
&\quad + h_1 h_2 h_3
\end{aligned}
$$
이다. 여기서 빼는 식은 $2 + (3h_1 + h_2 + h_3) + (h_1^2 + h_1 h_2 + h_1 h_3 + h_2 h_3)$이므로 차는 $h_1 h_2 h_3$이다.

**3.** $h_1 = \tfrac{1}{10}$, $h_2 = -\tfrac{1}{10}$, $h_3 = \tfrac{1}{5}$이면 $\langle a, h \rangle = \tfrac{3}{10} - \tfrac{1}{10} + \tfrac{2}{10} = \tfrac{2}{5}$이고, 2의 식에서
$$
\begin{aligned}
\tfrac{1}{2} q_A(h) &= \tfrac{1}{100} - \tfrac{1}{100} + \tfrac{2}{100} - \tfrac{2}{100} \\
&= 0
\end{aligned}
$$
이다. 따라서 이차 어림의 값은 $2 + \tfrac{2}{5} = \tfrac{12}{5}$이다. 한편 $p + h = (\tfrac{11}{10}, \tfrac{9}{10}, \tfrac{6}{5})$이고
$$
\begin{aligned}
g(p + h) &= \tfrac{11}{10} \cdot \tfrac{9}{10} \cdot \tfrac{6}{5} + \tfrac{121}{100} \\
&= \tfrac{594}{500} + \tfrac{605}{500} = \tfrac{1199}{500}
\end{aligned}
$$
이다. 차는 $\tfrac{1199}{500} - \tfrac{1200}{500} = -\tfrac{1}{500}$이고, 이것은 2가 말하는 $h_1 h_2 h_3 = \tfrac{1}{10} \cdot (-\tfrac{1}{10}) \cdot \tfrac{1}{5} = -\tfrac{1}{500}$과 같다.
:::

:::exercise[극소점에서 헤세 행렬의 대각성분]
$n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합, $g : U \to \mathbb{R}$는 $U$ 위에서 두 번 연속미분가능한 함수이고 $p \in U$이다.

1. $g$가 $p$에서 극소이면 모든 $j \in \{1, \dots, n\}$에서 $0 \le \partial_j \partial_j g(p)$임을 보여라.
2. $n \ge 2$이고 $\partial_1 \partial_1 g(p) > 0$, $\partial_2 \partial_2 g(p) < 0$이면 $g$는 $p$에서 극대도 극소도 아님을 보여라. 일계 편도함수에 관한 가정은 두지 않는다.
:::

:::solution
$A = \operatorname{Hess} g(p)$로 둔다. [[hessian-matrix|헤세 행렬]]의 (2)에 의해 $A$는 대칭행렬이고, 헤세 행렬의 정의에 의해 그 $(j, j)$ 성분은 $\partial_j \partial_j g(p)$이다. [[quadratic-form|쌍선형 형식과 이차형식]]의 (1)에 의해 $L_A(e_j, e_j) = a_{j,j}$이고, 이차형식의 정의에 의해 $q_A(e_j) = L_A(e_j, e_j)$이므로
$$
q_A(e_j) = \partial_j \partial_j g(p)
$$
이다. 이것을 (가)라 한다.

**1.** [[second-derivative-test-in-rn|다변수 이계 판정법]]의 (3)에 의해 $A$는 양의 준정부호이다. [[positive-definite-matrix|양의 정부호 행렬]]의 정의에 의해 모든 $x \in \mathbb{R}^n$에서 $0 \le q_A(x)$이고, $x = e_j$로 두면 (가)에 의해 $0 \le \partial_j \partial_j g(p)$이다.

**2.** (가)에 의해 $0 < q_A(e_1)$이고 $q_A(e_2) < 0$이다. 양의 정부호 행렬의 정의에 의해 $A$는 부정부호이고($x_1 = e_1$, $x_2 = e_2$), 이계도함수 판정법의 (4)의 (iii)에 의해 $g$는 $p$에서 극대도 극소도 아니다. 그 (iii)은 편도함수에 관한 가정을 두지 않으므로 $\partial_1 g(p)$, $\partial_2 g(p)$가 무엇이든 결론이 같다.
:::

:::exercise[두 변수 판정법에서 a 대신 c 의 부호]
$U$는 $\mathbb{R}^2$의 열린집합, $g : U \to \mathbb{R}$는 $U$ 위에서 두 번 연속미분가능한 함수이고 $p \in U$에서 $\partial_1 g(p) = \partial_2 g(p) = 0$이다. $a = \partial_1 \partial_1 g(p)$, $b = \partial_2 \partial_1 g(p)$, $c = \partial_2 \partial_2 g(p)$로 둔다.

1. $0 < ac - bb$이면 $a$와 $c$는 모두 양수이거나 모두 음수임을 보여라.
2. $0 < ac - bb$이고 $0 < c$이면 $g$가 $p$에서 엄격한 극소임을 보여라.
:::

:::solution
**1.** [[order-properties-of-reals]]의 (5)의 (iii)에 의해 $0 \le bb$이다. 같은 항목의 (3)의 (i)에 의해 $0 < ac - bb$는 $bb < ac$와 같고, (1)의 (v)(섞인 추이성)에 의해 $0 < ac$이다. 같은 항목의 (6)의 (iii)에 의해 "$0 < a$이고 $0 < c$"이거나 "$a < 0$이고 $c < 0$"이다.

**2.** 1에 의해 $a$와 $c$의 부호가 같고 $0 < c$이므로 $a < 0$일 수 없다. 따라서 $0 < a$이다. [[second-derivative-test-in-rn|다변수 이계 판정법]]의 (5)의 (i)에 의해 $g$는 $p$에서 엄격한 극소이다. 곧 (5)의 (i)의 조건 "$0 < a$"는 $0 < ac - bb$인 한 "$0 < c$"로 바꾸어도 된다. (ii)의 "$a < 0$"도 같은 까닭으로 "$c < 0$"으로 바꿀 수 있다.
:::

:::exercise[x₁³ + x₂³ − 3x₁x₂ 의 극값]
$g(x) = x_1^3 + x_2^3 - 3x_1 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. $\partial_1 g(x) = \partial_2 g(x) = 0$인 점 $x$를 모두 구하라.
2. 1의 점마다 $g$가 극대인지, 극소인지, 둘 다 아닌지 판정하라.
3. $g$가 극값을 갖는 점에서의 값은 $g(\mathbb{R}^2)$의 최솟값이 아님을 보여라.
:::

:::solution
문제 1의 해의 1과 같은 까닭으로 $g$는 $\mathbb{R}^2$ 위에서 두 번 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)와 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (iii)). [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 모든 $x$에서
$$
\begin{aligned}
\partial_1 g(x) &= 3x_1^2 - 3x_2, \\
\partial_2 g(x) &= 3x_2^2 - 3x_1
\end{aligned}
$$
이고, 이 두 함수를 다시 편미분하면([[hessian-matrix|헤세 행렬]]의 (1)의 마지막 문장)
$$
\begin{gathered}
\partial_1 \partial_1 g(x) = 6x_1, \quad
\partial_2 \partial_1 g(x) = -3, \\
\partial_2 \partial_2 g(x) = 6x_2
\end{gathered}
$$
이다.

**1.** 두 편도함수가 $0$이면 $x_2 = x_1^2$이고 $x_1 = x_2^2 = x_1^4$이다. 따라서 $x_1(x_1 - 1)(x_1^2 + x_1 + 1) = x_1^4 - x_1 = 0$이다. $x_1^2 + x_1 + 1 = (x_1 + \tfrac{1}{2})^2 + \tfrac{3}{4}$이고 [[order-properties-of-reals]]의 (5)의 (iii)과 (2)에 의해 이 수는 $\tfrac{3}{4}$ 이상이어서 $0$이 아니다. 실수의 곱이 $0$이면 한 인수가 $0$이므로 $x_1 = 0$이거나 $x_1 = 1$이고, $x_2 = x_1^2$에서 $x = (0, 0)$이거나 $x = (1, 1)$이다. 거꾸로 두 점에서 실제로 $3x_1^2 - 3x_2 = 0$, $3x_2^2 - 3x_1 = 0$이다.

**2.** [[second-derivative-test-in-rn|다변수 이계 판정법]]의 (5)를 쓴다.

- $p = (0, 0)$에서는 $a = 0$, $b = -3$, $c = 0$이므로 $ac - bb = -9 < 0$이다. (5)의 (iii)에 의해 $g$는 $(0, 0)$에서 극대도 극소도 아니다.
- $p = (1, 1)$에서는 $a = 6$, $b = -3$, $c = 6$이므로 $ac - bb = 36 - 9 = 27 > 0$이고 $0 < a$이다. (5)의 (i)에 의해 $g$는 $(1, 1)$에서 엄격한 극소이고, 같은 항목의 (1)에 의해 극소이다. 엄격한 극소의 $\delta$에 대하여 $0 < t < \delta$인 $t$로 $x = (1 + t, 1)$을 잡으면 $x \ne p$, $\lVert x - p \rVert = t < \delta$이므로 $g(p) < g(x)$이고, 그런 $x$가 $p$에 얼마든지 가까이 있으므로 $g$는 $(1, 1)$에서 극대가 아니다.

다른 점에서는 극값이 없다. 판정법의 (3)에 의해 $g$가 극소나 극대인 점에서는 두 편도함수가 $0$이고, 그런 점은 1에 의해 두 점뿐이기 때문이다. 따라서 $g$가 극값을 갖는 점은 $(1, 1)$ 하나이고, 그 값은 $g(1, 1) = 1 + 1 - 3 = -1$이다.

**3.** $g(-2, 0) = -8 < -1$이므로 $-1$은 $g(\mathbb{R}^2)$의 최솟값이 아니다. 엄격한 극소는 둘레의 점들과의 비교일 뿐이다.
:::

:::exercise[삼각 꼴 사상의 전역 역함수]
$f(x) = (x_1 + x_1^3 + x_2,\ x_2)$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^2$를 생각한다.

1. $f$가 $0$ 이상인 모든 정수 $k$에서 $k$번 연속미분가능하고 단사임을 보여라.
2. 모든 $x \in \mathbb{R}^2$에서 $Df(x)$가 가역임을 보여라.
3. $f(\mathbb{R}^2)$가 열린집합이고, 역함수 $g : f(\mathbb{R}^2) \to \mathbb{R}^2$가 $1$ 이상인 모든 정수 $k$에서 $k$번 연속미분가능함을 보이고, $[Dg(0, 0)]$을 구하라.
:::

:::solution
$f$의 성분 함수는 $f_1(x) = x_1 + x_1 x_1 x_1 + x_2$, $f_2(x) = x_2$이다.

**1.** [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)에 의해 좌표 함수는 모든 $k$에서 $k$번 연속미분가능하고, (2)에 의해 그 곱과 합인 $f_1$, $f_2$도 그렇다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 사상에 대한 정의에 의해 $f$는 모든 $k$에서 $k$번 연속미분가능하다.

$f(x) = f(y)$라 하자. 둘째 성분에서 $x_2 = y_2$이고, 첫째 성분에서 $x_1 + x_1^3 = y_1 + y_1^3$이다. 전개하면
$$
\begin{aligned}
0 &= (x_1 + x_1^3) - (y_1 + y_1^3) \\
&= (x_1 - y_1)(1 + x_1^2 + x_1 y_1 + y_1^2)
\end{aligned}
$$
이다. $1 + x_1^2 + x_1 y_1 + y_1^2 = 1 + (x_1 + \tfrac{1}{2}y_1)^2 + \tfrac{3}{4}y_1^2$이고 [[order-properties-of-reals]]의 (5)의 (iii)과 (2)에 의해 이 수는 $1$ 이상이어서 $0$이 아니다. 따라서 $x_1 = y_1$이고 $x = y$이다.

**2.** 1과 k번 연속미분가능한 함수의 (2)의 (iii)에 의해 $f$는 연속미분가능하므로 모든 점에서 미분가능하다([[continuously-differentiable-map|연속미분가능한 사상]]의 정의). [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 $\partial_1 f_1(x) = 1 + 3x_1^2$, $\partial_2 f_1(x) = 1$, $\partial_1 f_2(x) = 0$, $\partial_2 f_2(x) = 1$이므로, [[jacobian-matrix|야코비 행렬]]의 (2)에 의해
$$
[Df(x)] =
\begin{pmatrix}
1 + 3x_1^2 & 1 \\
0 & 1
\end{pmatrix}
$$
이다. $d = 1 + 3x_1^2$로 두면 $1 \le d$이므로 $d \ne 0$이고, 행렬
$$
B =
\begin{pmatrix}
d^{-1} & -d^{-1} \\
0 & 1
\end{pmatrix}
$$
에 대하여 곱을 계산하면 $B\,[Df(x)] = [Df(x)]\,B = I_2$이다. [[invertible-matrix|가역행렬과 역행렬]]의 정의에 의해 $[Df(x)]$는 가역이고 $[Df(x)]^{-1} = B$이며, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에서 (라)가 (가)를 주어 $Df(x)$는 가역이다.

**3.** 1, 2에 의해 $f$는 $k$번 연속미분가능하고 단사이며 모든 점에서 $Df(x)$가 가역이다. [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (3)을 $U = \mathbb{R}^2$에 쓰면 $f(\mathbb{R}^2)$는 열린집합이고 역함수 $g$는 $k$번 연속미분가능하다. $k$는 $1$ 이상인 아무 정수여도 된다. $f(0, 0) = (0, 0)$이므로 $g(0, 0) = (0, 0)$이고, 같은 항목의 (4)와 2의 $B$에서 $x_1 = 0$, 곧 $d = 1$로 두면
$$
\begin{aligned}
[Dg(0, 0)] &= [Df(0, 0)]^{-1} \\
&= \begin{pmatrix}
1 & -1 \\
0 & 1
\end{pmatrix}
\end{aligned}
$$
이다.
:::

:::exercise[음의 반평면에서 0 인 함수의 이차 어림]
$0 \le x_1$이면 $g(x) = x_1^2$, $x_1 < 0$이면 $g(x) = 0$으로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. $g$가 연속미분가능함을 보여라.
2. $\mathbb{R}^2$의 원소 $a$, $2 \times 2$ 행렬 $A$, 양수 $\delta$를 어떻게 잡아도, $\lVert h \rVert < \delta$인 모든 $h \in \mathbb{R}^2$에서
   $$
   \begin{aligned}
   &\bigl| g(h) - \langle a, h \rangle - \tfrac{1}{2} q_A(h) \bigr| \\
   &\quad \le \tfrac{1}{8} \lVert h \rVert^2
   \end{aligned}
   $$
   이 성립하지는 않음을 보여라.
3. $g$가 $\mathbb{R}^2$ 위에서 두 번 연속미분가능하지 않음을 보여라.
:::

:::solution
**1.** 먼저 편도함수를 구한다. $p \in \mathbb{R}^2$를 정한다. 모든 실수 $t$에서 $g(p + te_2) = g(p)$이므로(첫째 좌표가 그대로이다) $t$에서의 값이 $g(p + te_2)$인 함수는 상수이고, [[derivative|미분계수와 도함수]]의 (1)에 의해 $0$에서의 미분계수가 $0$이다. 곧 $\partial_2 g(p) = 0$이다.

$\partial_1 g(p)$는 세 경우로 나눈다. $\mathbb{R}^2$의 부분집합 $V_+ = \{x : 0 < x_1\}$와 $V_- = \{x : x_1 < 0\}$은 열린집합이다($x \in V_+$이면 $\lVert y - x \rVert < x_1$인 $y$에서 $|y_1 - x_1| \le \lVert y - x \rVert$이므로 $0 < y_1$이고, $V_-$도 같다).

- $0 < p_1$이면 $g$를 $V_+$로 제한한 함수는 $x_1^2$이므로, [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)(국소성)과 (5), (6)에 의해 $\partial_1 g(p) = 2p_1$이다.
- $p_1 < 0$이면 같은 방식으로 $V_-$ 위에서 $g = 0$이므로 $\partial_1 g(p) = 0$이다.
- $p_1 = 0$이면 $\alpha(t) = g(p + te_1)$은 $0 \le t$에서 $t^2$, $t < 0$에서 $0$이다. $t \ne 0$이면 차분몫 $\frac{\alpha(t) - \alpha(0)}{t}$는 $0 < t$에서 $t$, $t < 0$에서 $0$이어서 그 절댓값이 $|t|$ 이하이므로, 주어진 $\varepsilon$에 $\delta = \varepsilon$을 잡으면 차분몫이 $0$으로 수렴한다. [[derivative|미분계수와 도함수]]의 정의에 의해 $\alpha'(0) = 0$이다. 곧 $\partial_1 g(p) = 0$이다.

정리하면 $\partial_1 g(x)$는 $0 \le x_1$에서 $2x_1$, $x_1 < 0$에서 $0$이다. 두 점 $x$, $y$에서 $|\partial_1 g(x) - \partial_1 g(y)| \le 2|x_1 - y_1|$이다: 둘 다 $0$ 이상이면 등호이고, 둘 다 음수이면 왼쪽이 $0$이며, $y_1 < 0 \le x_1$이면 왼쪽은 $2x_1 \le 2(x_1 - y_1)$이다. $|x_1 - y_1| \le \lVert x - y \rVert$이므로 $\partial_1 g$는 연속이고($\delta = \varepsilon/2$), $\partial_2 g$는 상수 $0$이라 연속이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에서 (나)가 (가)를 주어 $ge_1$이, 따라서 $g$가 연속미분가능하다.

**2.** 그런 $a$, $A$, $\delta$가 있다고 하자. $0 < t < \delta$인 $t$를 정한다. [[standard-inner-product|ℝⁿ 의 표준내적]]의 (2)에 의해 $\langle a, \pm te_1 \rangle = \pm t a_1$이고 $\lVert \pm te_1 \rVert^2 = t^2$이다. [[quadratic-form|쌍선형 형식과 이차형식]]의 (3)과 (1)에 의해 $q_A(\pm te_1) = t^2 q_A(e_1) = t^2 a_{1,1}$이다. $g(te_1) = t^2$, $g(-te_1) = 0$이므로 가정을 $h = te_1$과 $h = -te_1$에 쓰면
$$
\begin{aligned}
|u| &\le \tfrac{1}{8} t^2, \quad
u = t^2 - a_1 t - \tfrac{1}{2} a_{1,1} t^2, \\
|v| &\le \tfrac{1}{8} t^2, \quad
v = a_1 t - \tfrac{1}{2} a_{1,1} t^2
\end{aligned}
$$
이다. $u - v = t^2 - 2a_1 t$이므로 $|t^2 - 2a_1 t| \le |u| + |v| \le \tfrac{1}{4} t^2$이고, 양변을 $t > 0$으로 나누면 $|t - 2a_1| \le \tfrac{1}{4} t$이다. 곧 $0 < t < \delta$인 모든 $t$에서
$$
\tfrac{3}{4} t \le 2a_1 \le \tfrac{5}{4} t
$$
이다. $t = \tfrac{\delta}{2}$로 두면 $\tfrac{3}{8}\delta \le 2a_1$이고, $t = \tfrac{\delta}{4}$로 두면 $2a_1 \le \tfrac{5}{16}\delta < \tfrac{6}{16}\delta = \tfrac{3}{8}\delta$이어서 모순이다.

**3.** $g$가 두 번 연속미분가능하다고 하자. [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 (2)를 $U = \mathbb{R}^2$, $p = 0$, $\varepsilon = \tfrac{1}{8}$에 쓰면, $a = (\partial_1 g(0), \partial_2 g(0))$, $A = \operatorname{Hess} g(0)$과 어떤 양수 $\delta$가 $\lVert h \rVert < \delta$인 모든 $h$에서 2의 부등식을 만족한다($g(0) = 0$이다). 이것은 2와 어긋난다. 따라서 $g$는 두 번 연속미분가능하지 않다. 1과 함께 보면, 이계 테일러 정리의 (2)는 가정을 "연속미분가능"으로 약하게 하면 성립하지 않을 수 있다.
:::
