---
title: 매끄러운 함수의 나눗셈
title_en: "Division of Smooth Functions"
aliases: ["매끄러운 함수의 나눗셈 정리", "나눗셈 보조정리", "elementary division theorem", "division of smooth functions"]
kind: theorem
field: real-analysis
msc: ["26B05", "26E10"]
level: undergrad
summary: "한 점에 대해 별 모양인 열린집합 위의 매끄러운 함수에서 그 점의 값을 빼면, 좌표의 차에 매끄러운 함수를 곱해 더한 꼴이 된다. 한 번 더 나누면 계수가 매끄러운 대칭행렬인 이차식의 꼴이 되고, 기준점에서 그 행렬은 헤세 행렬의 절반이다."
requires: [smooth-map-on-a-subset, k-times-continuously-differentiable, star-shaped-open-set-in-rn, parameter-integral-on-an-open-set, hessian-matrix, quadratic-form, self-adjoint-map, partial-derivative, second-partial-derivatives, riemann-integral, continuous-function, fundamental-theorem-of-calculus-first-form, linearity-of-the-integral, finite-sum-of-reals, smooth-bump-functions]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Theorem 1.9, Remarks 1.10, p. 29–30; p. 31–32"
    checked: original
    note: "Theorem 1.9 는 0 을 품는 볼록 열린집합에서 f(0) = 0 인 사상을 나누고, Remarks 1.10 (1)은 0 에 대해 별 모양이면 충분하다고 적는다. 이 항목의 (2)는 기준점을 p 로, 값을 실수로 적은 것이다. 매개변수에 대한 적분이 매끄럽다는 것을 출처는 'It is a basic property of elementary integration' 이라 하고 넘어가며, 이 항목은 (1)로 증명한다. (3)은 출처 p. 32 의 꼴 f(x) = xᵗG(x)x 이다. 출처는 임계점에서 나눗셈을 두 번 하고, 이 항목은 무게 1 − t 를 곱한 적분 하나로 얻는다. Remarks 1.10 (2)는 변수가 하나일 때 f(x) = xg(x), 곧 좌표가 f 를 나눈다는 말로 이 정리를 읽는다. 직관의 첫 문단과 같은 내용이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 함수는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 별 모양은 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 것이다. 편도함수 $\partial_i f$는 [[partial-derivative|편도함수와 방향 미분계수]], 이계 편도함수 $\partial_j\partial_i f$는 [[second-partial-derivatives|이계 편도함수]], $\operatorname{Hess} f(p)$는 [[hessian-matrix|헤세 행렬]]의 것이고, 대칭행렬은 [[self-adjoint-map|자기수반사상과 대칭행렬]], $q_A$는 [[quadratic-form|쌍선형 형식과 이차형식]]의 것이다. 적분은 [[riemann-integral|리만 적분]]이다. $n$은 자연수, $U \subseteq \mathbb{R}^n$은 열린집합이고, $p \in U$이며 $U$는 $p$에 대해 별 모양이다. $U$가 $p$를 품는 볼록인 열린집합이면 이 조건이 성립한다.

1. (매개변수가 있는 적분) $\theta : [0, 1] \to \mathbb{R}$가 [[continuous-function|연속함수]]이고 $h : U \to \mathbb{R}$가 매끄러우면
   $$
   \begin{aligned}
   &G(x) = \int_0^1 \theta(t) \\
   &\quad \cdot h((1 - t)p + tx)\,dt
   \end{aligned}
   $$
   로 정한 $G : U \to \mathbb{R}$는 매끄럽고, $G(p) = h(p)\int_0^1 \theta(t)\,dt$이다.
2. (한 번 나누기) $f : U \to \mathbb{R}$가 매끄러우면, $i \in \{1, \dots, n\}$마다
   $$
   g_i(x) = \int_0^1 \partial_i f((1 - t)p + tx)\,dt
   $$
   로 정한 $g_i : U \to \mathbb{R}$는 매끄럽고 $g_i(p) = \partial_i f(p)$이며, 모든 $x \in U$에서
   $$
   f(x) = f(p) + \sum_{i=1}^n (x_i - p_i)\,g_i(x)
   $$
   이다.
3. (두 번 나누기) $f : U \to \mathbb{R}$가 매끄러우면, $i, j \in \{1, \dots, n\}$마다
   $$
   \begin{aligned}
   &h_{ij}(x) = \int_0^1 (1 - t) \\
   &\quad \cdot \partial_j\partial_i f((1 - t)p + tx)\,dt
   \end{aligned}
   $$
   로 정한 $h_{ij} : U \to \mathbb{R}$는 매끄럽고 $h_{ij} = h_{ji}$이며 $h_{ij}(p) = \frac{1}{2}\partial_j\partial_i f(p)$이다. $(i, j)$ 성분이 $h_{ij}(x)$인 $n \times n$ 행렬을 $A(x)$라 하면 $A(x)$는 대칭행렬이고 $A(p) = \frac{1}{2}\operatorname{Hess} f(p)$이며, 모든 $x \in U$에서
   $$
   \begin{aligned}
   &f(x) = f(p) \\
   &\quad + \sum_{i=1}^n \partial_i f(p)(x_i - p_i) \\
   &\quad + q_{A(x)}(x - p)
   \end{aligned}
   $$
   이다. 특히 모든 $i$에서 $\partial_i f(p) = 0$이면 $f(x) = f(p) + q_{A(x)}(x - p)$이다.

(1)–(3)은 값이 $\mathbb{R}^P$에 있는 매끄러운 사상에도 성분마다 쓸 수 있다.
:::

:::english
Let $n$ be a natural number, let $U \subseteq \mathbb{R}^n$ be open and star-shaped with respect to $p \in U$; for instance $U$ may be a convex open set containing $p$. Smooth means infinitely differentiable, $\operatorname{Hess} f(p)$ is the Hessian matrix and $q_A(x) = \langle Ax, x \rangle$.

1. (Integrals with a parameter) If $\theta : [0, 1] \to \mathbb{R}$ is continuous and $h : U \to \mathbb{R}$ is **smooth**, then $G(x) = \int_0^1 \theta(t)\,h((1 - t)p + tx)\,dt$ defines a smooth function $G : U \to \mathbb{R}$, and $G(p) = h(p)\int_0^1 \theta(t)\,dt$.
2. (Dividing once) If $f : U \to \mathbb{R}$ is smooth, then the functions $g_i(x) = \int_0^1 \partial_i f((1 - t)p + tx)\,dt$ are smooth, $g_i(p) = \partial_i f(p)$, and $f(x) = f(p) + \sum_{i=1}^n (x_i - p_i)\,g_i(x)$ for all $x \in U$.
3. (Dividing twice) If $f : U \to \mathbb{R}$ is smooth, then the functions $h_{ij}(x) = \int_0^1 (1 - t)\,\partial_j\partial_i f((1 - t)p + tx)\,dt$ are smooth, $h_{ij} = h_{ji}$ and $h_{ij}(p) = \frac{1}{2}\partial_j\partial_i f(p)$. Let $A(x)$ be the matrix with entries $h_{ij}(x)$. It is symmetric, $A(p) = \frac{1}{2}\operatorname{Hess} f(p)$, and $f(x) = f(p) + \sum_{i=1}^n \partial_i f(p)(x_i - p_i) + q_{A(x)}(x - p)$ for all $x \in U$. In particular, if $\partial_i f(p) = 0$ for all $i$, then $f(x) = f(p) + q_{A(x)}(x - p)$.

All of this applies componentwise to smooth maps with values in $\mathbb{R}^P$.
:::

## 직관

다항식 $f(t)$에서 $f(0) = 0$이면 $f(t) = t\,g(t)$로 인수 $t$를 묶어 낼 수 있습니다. 매끄러운 함수에서도 같은 일이 됩니다. $t \ne 0$이면 $g(t) = f(t)/t$로 둘 수밖에 없는데, 문제는 $t = 0$에서도 $g$가 매끄러운가입니다. 나눗셈으로는 답하기 어렵지만, $g$를 도함수의 평균으로 적으면 나눗셈이 사라집니다. $0$에서 $t$까지 $f$가 늘어난 양은 도함수의 평균에 $t$를 곱한 것이고, 매끄러운 함수의 평균은 매끄럽습니다. 변수가 여럿이면 기준점 $p$에서 $x$까지의 선분을 따라 같은 일을 합니다.

테일러 정리도 $f$를 다항식과 나머지로 나누지만, 거기서는 나머지가 얼마나 작은지를 말합니다. 여기서는 나머지를 버리지 않습니다. (3)의 식은 어림이 아니라 등식이고, 그 대가로 이차식의 계수가 상수가 아니라 $x$의 함수입니다. 계수가 매끄럽게 변하므로 이차식을 다루듯 완전제곱을 할 수 있다는 것이 이 정리를 쓰는 까닭입니다.

## 증명

:::idea
선분 $(1 - t)p + tx$를 따라 $f$를 한 변수 함수 $\varphi(t)$로 보고 미적분의 기본정리를 쓴다. (2)는 $\varphi'$의 적분이고, (3)은 $(1 - t)\varphi''$의 적분이다. 계수가 매끄럽다는 것은 (1)이고, (1)은 편미분을 적분 안으로 넣는 일을 되풀이해 얻는다.
:::

:::hint
(1)에서 $G$를 $x_j$로 편미분하면 적분 안에 어떤 무게와 어떤 함수가 남는가? 그것은 다시 (1)의 꼴인가?
:::

:::hint
$\varphi$가 두 번 연속미분가능할 때, 도함수가 $(1 - t)\varphi''(t)$인 함수를 $\varphi$와 $\varphi'$으로 만들 수 있는가?
:::

:::proof
$U$가 $p$에 대해 별 모양이므로 $x \in U$이고 $0 \le t \le 1$이면 $(1 - t)p + tx = p + t(x - p) \in U$이다.

**(1).** $k$가 $0$ 이상인 정수일 때 다음 주장을 $k$에 대한 귀납법으로 보인다. 모든 연속함수 $\theta : [0, 1] \to \mathbb{R}$와 모든 매끄러운 $h : U \to \mathbb{R}$에서 $G$는 [[k-times-continuously-differentiable|k번 연속미분가능]]하다. $k = 0$이면 [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (4)의 앞부분이다. $k$에서 참이라 하자. $h$는 연속미분가능하므로 같은 (4)에 의해 $G$는 연속미분가능하고, 모든 $j$에서
$$
\begin{aligned}
&\partial_j G(x) = \int_0^1 t\,\theta(t) \\
&\quad \cdot \partial_j h((1 - t)p + tx)\,dt
\end{aligned}
$$
이다. $t$에서의 값이 $t\,\theta(t)$인 함수는 연속이고 $\partial_j h$는 매끄러우므로, 귀납 가정에 의해 $\partial_j G$는 $k$번 연속미분가능하다. k번 연속미분가능한 함수의 (2)의 (i)에 의해 $G$는 $k + 1$번 연속미분가능하다. 따라서 $G$는 매끄럽다. $x = p$이면 적분되는 함수가 $\theta(t)h(p)$이므로 $G(p) = h(p)\int_0^1\theta(t)\,dt$이다.

**(2).** $\partial_i f$가 매끄러우므로 $\theta = 1$로 둔 (1)에 의해 $g_i$는 매끄럽고 $g_i(p) = \partial_i f(p)$이다. $x \in U$를 고정하고 $\varphi : [0, 1] \to \mathbb{R}$를 $\varphi(t) = f(p + t(x - p))$로 정한다. 헤세 행렬의 (4)에 의해 $\varphi$와 $\varphi'$은 연속이고
$$
\begin{aligned}
&\varphi'(t) = \sum_{i=1}^n (x_i - p_i) \\
&\quad \cdot \partial_i f(p + t(x - p))
\end{aligned}
$$
이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $f(x) - f(p) = \int_0^1 \varphi'(t)\,dt$이고, [[linearity-of-the-integral|적분의 선형성]]의 (4)로 적분을 합 안에 넣으면 이 값은 $\sum_{i=1}^n (x_i - p_i)g_i(x)$이다.

**(3).** $\partial_j\partial_i f$가 매끄러우므로 $\theta(t) = 1 - t$로 둔 (1)에 의해 $h_{ij}$는 매끄럽고, $\int_0^1 (1 - t)\,dt = \frac{1}{2}$이므로 $h_{ij}(p) = \frac{1}{2}\partial_j\partial_i f(p)$이다. 헤세 행렬의 (2)에 의해 $\partial_j\partial_i f = \partial_i\partial_j f$이므로 $h_{ij} = h_{ji}$이다. 따라서 $A(x)$는 대칭행렬이고 $A(p) = \frac{1}{2}\operatorname{Hess} f(p)$이다.

$x \in U$를 고정하고 $\varphi$를 (2)의 증명과 같이 둔다. 헤세 행렬의 (4)의 (ii)에 의해 $\varphi'$은 미분가능하고 $\varphi''(t) = q_{\operatorname{Hess} f(p + t(x - p))}(x - p)$이다. 이것은 $t$의 연속함수이다. $\Phi(t) = (1 - t)\varphi'(t) + \varphi(t)$로 두면
$$
\begin{aligned}
&\Phi'(t) = -\varphi'(t) + (1 - t)\varphi''(t) \\
&\quad + \varphi'(t) = (1 - t)\varphi''(t)
\end{aligned}
$$
이므로 미적분의 기본정리의 (2)에 의해
$$
\begin{aligned}
&\int_0^1 (1 - t)\varphi''(t)\,dt = \Phi(1) - \Phi(0) \\
&\quad = f(x) - f(p) - \varphi'(0)
\end{aligned}
$$
이다. $\varphi'(0) = \sum_{i=1}^n \partial_i f(p)(x_i - p_i)$이다. 한편 $\varphi''(t)$를 성분으로 쓰면 $(x_i - p_i)(x_j - p_j)\,\partial_j\partial_i f(p + t(x - p))$를 모든 $(i, j)$에 걸쳐 더한 것이므로, 적분의 선형성에 의해 왼쪽은 $(x_i - p_i)(x_j - p_j)h_{ij}(x)$를 모든 $(i, j)$에 걸쳐 더한 것, 곧 $q_{A(x)}(x - p)$이다.
:::

## 예시와 반례

:::example[사인을 $t$로 나누기]
$n = 1$, $p = 0$이고 $f(te_1) = \sin t$이면 (2)는 $\sin t = t\,g(t)$이고
$$
g(t) = \int_0^1 \cos(st)\,ds
$$
입니다. $t \ne 0$이면 $g(t) = t^{-1}\sin t$이고 $g(0) = 1$입니다. $t \ne 0$에서만 식으로 주어진 $t^{-1}\sin t$에 $t = 0$에서의 값 $1$을 주면 $\mathbb{R}$ 전체에서 매끄러운 함수가 된다는 것을 (1)이 바로 말해 줍니다.
:::

:::example[계수가 상수가 아닌 이차식]
$n = 2$, $p = 0$이고 $f(x) = x_1^2 + x_1x_2^2$이면 $\partial_1f(0) = \partial_2f(0) = 0$입니다. $\partial_1\partial_1f(x) = 2$, $\partial_2\partial_1f(x) = 2x_2$, $\partial_2\partial_2f(x) = 2x_1$이고 $\int_0^1 (1 - t)t\,dt = \frac{1}{6}$이므로
$$
A(x) = \begin{pmatrix} 1 & \frac{1}{3}x_2 \\ \frac{1}{3}x_2 & \frac{1}{3}x_1 \end{pmatrix}
$$
입니다. $q_{A(x)}(x) = x_1^2 + \frac{2}{3}x_1x_2^2 + \frac{1}{3}x_1x_2^2 = f(x)$이고, $A(0) = \operatorname{diag}(1, 0)$은 $\frac{1}{2}\operatorname{Hess} f(0)$입니다.
:::

:::counterexample[나눈 몫은 하나로 정해지지 않을 수 있다]
$n = 2$, $p = 0$이면 $0 = x_1 \cdot x_2 + x_2 \cdot (-x_1)$입니다. 상수함수 $f = 0$을 $g_1 = g_2 = 0$으로도, $g_1(x) = x_2$, $g_2(x) = -x_1$로도 나눌 수 있습니다. (2)의 적분은 여러 몫 가운데 하나를 고른 것입니다. 그러나 몫이 연속이기만 하면 $p$에서의 값은 늘 $\partial_i f(p)$입니다. $x = p + se_i$를 넣고 $s$로 나눈 뒤 $s$를 $0$으로 보내면 알 수 있습니다.
:::

:::counterexample[한 번 연속미분가능한 함수의 몫은 미분가능하지 않을 수 있다]
$f(te_1) = t\lvert t \rvert$은 연속미분가능하고 도함수는 $2\lvert t \rvert$입니다. $f(te_1) = t\,g(t)$인 연속함수 $g$는 $g(t) = \lvert t \rvert$ 하나뿐이고, 이것은 $0$에서 미분가능하지 않습니다. 나눌 때 미분할 수 있는 횟수를 하나 잃을 수 있습니다. 매끄러운 함수에서는 하나를 잃어도 몫이 다시 매끄럽습니다.
:::

## 확인 질문

:::check[$n = 1$이면 (2)의 $g_1$은 하나로 정해지는가?]
그렇습니다. $x \ne p$에서는 $g_1(x)$가 $f(x) - f(p)$를 $x_1 - p_1$로 나눈 값이고, $p$에서의 값은 연속성으로 정해집니다.
:::

:::check[$U$가 $p$에 대해 별 모양이 아니어도 (2)의 꼴로 쓸 수 있는가?]
쓸 수 있습니다. $B(p, s') \subseteq U$인 $0 < r < s < s'$과, $C(p, r)$ 위에서 $1$이고 $B(p, s)$ 밖에서 $0$인 [[smooth-bump-functions|범프 함수]] $\beta$를 잡습니다. $B(p, s')$ 위에서는 (2)의 $g_i$가 있고, $U - \{p\}$ 위에서는 $z = \lVert x - p \rVert^2$으로 나눈
$$
\tilde{g}_i(x) = z^{-1}(x_i - p_i)(f(x) - f(p))
$$
가 매끄럽고 $(x_i - p_i)\tilde{g}_i(x)$를 모두 더하면 $f(x) - f(p)$입니다. $\beta g_i + (1 - \beta)\tilde{g}_i$를 만들면($B(p, s')$ 밖에서는 앞의 항을, $p$에서는 뒤의 항을 $0$으로 읽습니다) $U$ 전체에서 매끄러운 몫입니다. 그러나 이때는 적분 하나로 된 식이 아닙니다.
:::
