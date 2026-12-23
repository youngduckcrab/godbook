---
title: 여러 변수의 뉴턴 방법
title_en: Newton's Method in Several Variables
aliases: [연립방정식의 뉴턴 방법, 여러 변수의 뉴턴 반복열, 일차 근사의 오차, Newton's method for systems, error of the linear approximation]
kind: theorem
field: numerical-analysis
msc: ["65H10"]
level: undergrad
summary: "방정식의 개수와 변수의 개수가 같은 연립방정식에서 접선 대신 전미분을 쓰는 뉴턴 방법을 정의한다. 전미분이 립시츠 조건을 만족하면 일차 근사의 오차가 거리의 제곱으로 눌린다는 것을 보이고, 전미분이 가역인 근 둘레의 밝혀진 반지름의 공에서 시작하면 반복열이 정의되고 적어도 이차로 수렴함을 증명한다. 방정식을 가역 선형사상으로 바꾸어도 반복열이 그대로라는 것과 한 변수의 뉴턴 방법과 같다는 것도 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, open-set-in-metric-space, open-ball, absolute-value, power-of-a-real-number, maximum-of-finite-set, derivative, derivative-rules, derivative-of-power, derivative-and-monotonicity, continuous-function, continuous-map, sequence-in-a-space, continuity-preserves-convergence, convergence-in-metric-spaces, standard-inner-product, standard-basis, norm-in-inner-product-space, cauchy-schwarz-inequality, euclidean-metric-on-rn, isomorphism, linear-map, linear-maps-form-a-vector-space, composition-of-linear-maps, convex-set, operator-norm, operator-norm-properties, continuity-into-linear-maps, invertible-linear-maps, rn-identifications-and-concatenation, curves-and-mean-value-inequality, total-derivative, derivative-in-one-variable-and-total-derivative, chain-rule-for-total-derivative, chain-rule-along-a-curve, partial-derivative, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-rules, mean-value-inequality, second-partial-derivatives, bisection-and-order-of-convergence, local-convergence-of-fixed-point-iteration, newton-method]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Convergence in the multi-dimensional setting 소절, notes/mainmatter/nonlinear_equations.typ:589–719"
    checked: original
    note: "근 둘레에서 야코비 행렬이 근에서의 값과 립시츠 부등식으로 눌리면 적어도 이차로 수렴한다는 것을 증명한다. 적분으로 일차 근사의 오차를 어림하고, 가역인 행렬에 가까운 행렬의 역의 노름을 두 배 이하로 누르는 것이 (3)의 증명과 같다. 출처는 근과 다른 점 사이의 립시츠 부등식만 가정하고 반지름을 식으로 적지 않는다. 이 항목은 공 안의 모든 두 점에서 립시츠 부등식을 가정하고 반지름과 상수를 밝히며, 적분 대신 한 변수 함수의 단조성으로 (2)를 보인다."
  - ref: dionne-numerical-analysis
    loc: "Newton's Method 절, solve_equ_D.tex:195–310, Exercises 절 805–816"
    checked: original
    note: "반복 함수의 이계 편도함수가 있고 연속일 때 적어도 이차로 수렴한다고 진술하고, 증명은 한 변수의 것과 'similar'하다고만 적는다. (4)는 f의 성분이 두 번 연속미분가능하면 (3)의 가정이 성립한다는 것이다. 256–310의 예와 연습문제 805–816은 변수가 둘과 셋인 구체적인 방정식에 이 방법을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball|열린 공]], 전미분 $Df(x)$는 [[total-derivative|전미분]], 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]], $\lVert T \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]], 가역 선형사상과 $T^{-1}$은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이다. 반복열이 정의된다는 것은 [[local-convergence-of-fixed-point-iteration|고정점 반복의 국소 수렴]], 적어도 이차로 수렴한다는 것은 [[bisection-and-order-of-convergence|이분법과 수렴의 차수]]의 것이다. $U$는 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^n$은 미분가능한 사상이다.

**여러 변수의 뉴턴 방법.** $S_f = \{x \in U : Df(x)\text{는 가역}\}$으로 두고
$$
\nu_f(x) = x - Df(x)^{-1}f(x)
$$
로 정한 $\nu_f : S_f \to \mathbb{R}^n$을 $f$의 **뉴턴 반복 함수**, 그 반복열을 $f$의 **뉴턴 반복열**이라 한다. $h = \nu_f(x) - x$는 $f(x) + Df(x)h = 0_{\mathbb{R}^n}$인 하나뿐인 벡터이다.

1. (근과 고정점) $x \in S_f$에 대하여 $\nu_f(x) = x$인 것은 정확히 $f(x) = 0_{\mathbb{R}^n}$일 때이다. $f$가 연속미분가능하고 뉴턴 반복열 $(x_k)$가 $p \in U$로 수렴하면 $f(p) = 0_{\mathbb{R}^n}$이다.
2. (**일차 근사의 오차**) $A \subseteq U$가 [[convex-set|볼록]]이고 $0$ 이상인 실수 $L$이 모든 $x, y \in A$에서 $\lVert Df(x) - Df(y) \rVert_{\mathrm{op}} \le L\lVert x - y \rVert$를 만족하면, 모든 $x, y \in A$에서
   $$
   \begin{aligned}
   &\lVert f(y) - f(x) - Df(x)(y - x) \rVert \\
   &\quad \le \frac{L}{2}\,\lVert y - x \rVert^2
   \end{aligned}
   $$
   이다.
3. (**근 가까이의 수렴**) $p \in U$, $f(p) = 0_{\mathbb{R}^n}$이고 $Df(p)$가 가역이라 하자. 양수 $\rho$, $L$이 $C(p, \rho) \subseteq U$이고 모든 $x, y \in C(p, \rho)$에서 $\lVert Df(x) - Df(y) \rVert_{\mathrm{op}} \le L\lVert x - y \rVert$를 만족한다고 하고
   $$
   \begin{gathered}
   \beta = \lVert Df(p)^{-1} \rVert_{\mathrm{op}}, \\
   r = \min\left\{\rho,\ \frac{1}{2\beta L}\right\}
   \end{gathered}
   $$
   로 둔다.
   - (i) 모든 $x \in C(p, r)$에서 $Df(x)$는 가역이고 $\lVert Df(x)^{-1} \rVert_{\mathrm{op}} \le 2\beta$이며
     $$
     \begin{aligned}
     \lVert \nu_f(x) - p \rVert &\le \beta L\,\lVert x - p \rVert^2 \\
     &\le \frac{1}{2}\,\lVert x - p \rVert
     \end{aligned}
     $$
     이다. $C(p, r)$에서 $f$의 근은 $p$뿐이다.
   - (ii) 모든 $x_1 \in C(p, r)$에 대하여 $x_1$에서 시작하는 뉴턴 반복열 $(x_k)$가 정의되고 모든 항이 $C(p, r)$에 들며, $(x_k)$는 $p$로 적어도 이차로 수렴한다.
4. (립시츠 조건이 성립하는 경우) $f$의 모든 성분 함수가 [[second-partial-derivatives|두 번 연속미분가능]]하면, 모든 $p \in U$에 대하여 (3)의 립시츠 부등식을 만족하는 양수 $\rho$, $L$이 있다.
5. (방정식과 변수를 바꾸기) $T : \mathbb{R}^n \to \mathbb{R}^n$이 가역 선형사상이라 하자.
   - (i) $T \circ f$의 뉴턴 반복 함수는 $f$의 것과 정의역까지 같다.
   - (ii) $c \in \mathbb{R}^n$이고 $V = \{y \in \mathbb{R}^n : Ty + c \in U\}$, $\tilde f(y) = f(Ty + c)$라 하면 $V$는 열린집합이고, $y \in V$가 $\tilde f$의 뉴턴 반복 함수의 정의역에 드는 것은 정확히 $Ty + c \in S_f$일 때이며, 그때 $T\nu_{\tilde f}(y) + c = \nu_f(Ty + c)$이다.
6. ($n = 1$) $I$가 $\mathbb{R}$의 열린집합인 구간이고 $u : I \to \mathbb{R}$가 미분가능한 함수라 하자. $U_I = \{te_1 : t \in I\}$에서 $te_1$의 값이 $u(t)e_1$인 사상 $\hat{u}e_1 : U_I \to \mathbb{R}^1$에 대하여, $te_1$이 이 사상의 뉴턴 반복 함수의 정의역에 드는 것은 정확히 $u'(t) \ne 0$일 때이고 그 값은 $\nu_u(t)e_1$이다. 여기서 $\nu_u$는 [[newton-method|뉴턴 방법]]의 것이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open and $f : U \to \mathbb{R}^n$ differentiable. The **Newton map** is $\nu_f(x) = x - Df(x)^{-1}f(x)$, defined where $Df(x)$ is invertible.

1. $\nu_f(x) = x$ if and only if $f(x) = 0$. If $f$ is continuously differentiable and Newton iterates converge to $p \in U$, then $f(p) = 0$.
2. (**Error of the linear approximation**) If $A \subseteq U$ is convex and $\lVert Df(x) - Df(y) \rVert_{\mathrm{op}} \le L\lVert x - y \rVert$ on $A$, then $\lVert f(y) - f(x) - Df(x)(y - x) \rVert \le \frac{L}{2}\lVert y - x \rVert^2$ on $A$.
3. Let $f(p) = 0$, $Df(p)$ invertible, $\rho, L > 0$, $C(p, \rho) \subseteq U$ and $\lVert Df(x) - Df(y) \rVert_{\mathrm{op}} \le L\lVert x - y \rVert$ on $C(p, \rho)$. Put $\beta = \lVert Df(p)^{-1} \rVert_{\mathrm{op}}$ and $r = \min\{\rho, 1/(2\beta L)\}$. (i) On $C(p, r)$ the derivative is invertible with $\lVert Df(x)^{-1} \rVert_{\mathrm{op}} \le 2\beta$, $\lVert \nu_f(x) - p \rVert \le \beta L\lVert x - p \rVert^2 \le \frac{1}{2}\lVert x - p \rVert$, and $p$ is the only root. (ii) Newton iterates from any point of $C(p, r)$ are defined, stay there and converge to $p$ with order at least two.
4. If the components of $f$ are twice continuously differentiable, such $\rho$ and $L$ exist for every $p \in U$.
5. For an invertible linear map $T$: (i) $T \circ f$ has the same Newton map as $f$; (ii) for $\tilde f(y) = f(Ty + c)$ we have $T\nu_{\tilde f}(y) + c = \nu_f(Ty + c)$.
6. For $n = 1$ this is Newton's method for functions on an open interval.
:::

## 직관

방정식 $n$개를 변수 $n$개로 동시에 풀 때도 생각은 같습니다. 지금 자리 $x$에서 $f$를 일차 근사 $f(x) + Df(x)h$로 바꾸고, 그것을 $0$으로 만드는 $h$만큼 움직입니다. 한 걸음마다 연립일차방정식을 하나 풉니다. 식에는 역 $Df(x)^{-1}$이 있지만 셈할 때는 역행렬을 구하지 않고 방정식 $Df(x)h = -f(x)$를 풀면 됩니다.

(2)는 한 변수의 테일러 정리에서 이계 항이 하던 일을 합니다. 한 변수에서는 $f''$의 값 하나로 오차를 적을 수 있었지만, 여러 변수에서는 성분마다 그 점이 달라서 한 점의 값으로 적을 수 없습니다. 대신 $Df$가 거리에 비례해 변한다는 립시츠 상수 $L$로 오차의 크기를 누릅니다.

(3)의 반지름 $1/(2\beta L)$에는 두 양이 들어 있습니다. $\beta$는 근에서 일차 근사가 얼마나 뒤집기 어려운지를, $L$은 일차 근사가 얼마나 빨리 틀려지는지를 잽니다. 둘 가운데 하나라도 크면 더 가까이에서 시작해야 합니다.

(5)의 (i)은 방정식에 수를 곱하거나 방정식끼리 더하고 빼어도 뉴턴 반복열이 달라지지 않는다고 말합니다. (ii)는 변수를 일차식으로 바꾸어 놓고 셈해도 같은 점들을 지난다는 뜻입니다.

## 증명

:::idea
(2)는 $x$에서 $y$로 가는 선분 위에서 한 변수 함수를 만들어 도함수의 부호로 보입니다. (3)은 $\nu_f(x) - p$를 $Df(x)^{-1}$과 일차 근사의 오차의 곱으로 고쳐 쓴 것입니다.
:::

:::hint
(2)에서 $w = f(y) - f(x) - Df(x)(y - x)$로 두고, 선분 위의 값과 $w$의 내적을 $s \in [0, 1]$의 함수로 보세요.
:::

:::hint
$f(p) = 0_{\mathbb{R}^n}$이면 $\nu_f(x) - p = Df(x)^{-1}\bigl(f(p) - f(x) - Df(x)(p - x)\bigr)$입니다.
:::

:::proof
**1의 증명.** $Df(x)^{-1}$은 단사이므로 $Df(x)^{-1}f(x) = 0_{\mathbb{R}^n}$인 것은 정확히 $f(x) = 0_{\mathbb{R}^n}$일 때이다. $(x_k)$가 $p$로 수렴하면 $f(x_k) = Df(x_k)(x_k - x_{k+1})$이므로
$$
\lVert f(x_k) \rVert \le \lVert Df(x_k) \rVert_{\mathrm{op}}\,\lVert x_k - x_{k+1} \rVert
$$
이다. $f$가 연속미분가능하므로 [[continuity-preserves-convergence|연속함수는 수열의 수렴을 보존한다]]의 (1)에 의해 $Df(x_k)$는 $Df(p)$로 수렴하고, [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (2)에 의해 $\lVert Df(x_k) \rVert_{\mathrm{op}}$은 $\lVert Df(p) \rVert_{\mathrm{op}}$으로 수렴한다. $\lVert x_k - x_{k+1} \rVert$는 $0$으로 수렴하므로 $f(x_k)$는 $0_{\mathbb{R}^n}$으로 수렴하고, $f$의 연속에 의해 $f(p) = 0_{\mathbb{R}^n}$이다.

**2의 증명.** $v = y - x$, $w = f(y) - f(x) - Df(x)v$로 두자. $w = 0_{\mathbb{R}^n}$이면 보일 것이 없다. $w \ne 0_{\mathbb{R}^n}$이라 하자. $A$가 볼록이므로 $0 \le s \le 1$이면 $x + sv = (1 - s)x + sy \in A$이다. $[0, 1]$ 위의 실함수
$$
\begin{aligned}
h(s) &= \langle f(x + sv) - f(x),\ w \rangle \\
&\quad - s\,\langle Df(x)v,\ w \rangle \\
&\quad - \frac{L}{2}\,s^2\,\lVert v \rVert^2\,\lVert w \rVert
\end{aligned}
$$
를 생각한다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (4)에 의해 $s$에서의 값이 $f(x + sv)$인 곡선은 미분가능하고 미분계수는 $Df(x + sv)v$이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 $h$는 미분가능하고
$$
\begin{aligned}
h'(s) &= \langle Df(x + sv)v,\ w \rangle \\
&\quad - \langle Df(x)v,\ w \rangle \\
&\quad - L s\,\lVert v \rVert^2\,\lVert w \rVert
\end{aligned}
$$
이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]과 가정에 의해 앞의 두 항의 합 $\langle (Df(x + sv) - Df(x))v, w \rangle$는 $L\lVert sv \rVert\,\lVert v \rVert\,\lVert w \rVert = Ls\lVert v \rVert^2\lVert w \rVert$ 이하이므로 $h'(s) \le 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $h(1) \le h(0) = 0$이고, 이것은 $\lVert w \rVert^2 \le \frac{L}{2}\lVert v \rVert^2\lVert w \rVert$이다. $\lVert w \rVert > 0$으로 나누면 된다.

**3의 증명.** 가역 선형사상의 집합과 역의 연속의 (2)에 의해 $\beta > 0$이다. (i) $x \in C(p, r)$이면 $\lVert Df(x) - Df(p) \rVert_{\mathrm{op}} \le Lr \le \frac{1}{2\beta}$이므로, 같은 항목의 (3)에 의해 $Df(x)$는 가역이고 $\lVert Df(x)^{-1} \rVert_{\mathrm{op}} \le 2\beta$이다. $f(p) = 0_{\mathbb{R}^n}$이므로
$$
\begin{aligned}
&\nu_f(x) - p \\
&\quad = Df(x)^{-1}\bigl(f(p) - f(x) \\
&\qquad\quad - Df(x)(p - x)\bigr)
\end{aligned}
$$
이다. 닫힌 공 $C(p, \rho)$는 볼록이므로 (2)를 $A = C(p, \rho)$, $y = p$로 쓰면
$$
\begin{aligned}
\lVert \nu_f(x) - p \rVert &\le 2\beta \cdot \frac{L}{2}\,\lVert x - p \rVert^2 \\
&= \beta L\,\lVert x - p \rVert^2
\end{aligned}
$$
이고, $\beta L\lVert x - p \rVert \le \beta L r \le \frac{1}{2}$이다. $x \in C(p, r)$가 근이면 $\nu_f(x) = x$이므로 $\lVert x - p \rVert \le \frac{1}{2}\lVert x - p \rVert$이고 $x = p$이다.

(ii) (i)에 의해 $\nu_f$는 $C(p, r)$를 자기 안으로 보내므로 고정점 반복의 국소 수렴의 (1)의 (ii)에 의해 반복열이 정의되고 모든 항이 $C(p, r)$에 든다. 이웃한 오차의 비가 $\frac{1}{2}$ 이하이므로 $p$로 수렴하고, $\lVert x_{k+1} - p \rVert \le \beta L\lVert x_k - p \rVert^2$이므로 적어도 이차로 수렴한다.

**4의 증명.** 두 번 연속미분가능의 정의와 연속미분가능한 사상의 (1), (2)에 의해 $f$는 연속미분가능하고, 모든 편도함수 $\partial_j f_i : U \to \mathbb{R}$도 연속미분가능하다. $p \in U$라 하자. 유한 개인 연속함수 $\partial_l\partial_j f_i$의 $p$에서의 절댓값의 최댓값에 $1$을 더한 수를 $M$이라 하면, 양수 $\rho$가 있어 $C(p, \rho) \subseteq U$이고 $C(p, \rho)$에서 모든 $|\partial_l\partial_j f_i| \le M$이다. $x, y \in C(p, \rho)$라 하자. 닫힌 공은 볼록이므로 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (3)과 [[jacobian-matrix|야코비 행렬]]의 (4)에 의해, 선분 위의 한 점에서 $\partial_1\partial_j f_i, \dots, \partial_n\partial_j f_i$의 값을 성분으로 하는 벡터 $a$가 있어 $\partial_j f_i(y) - \partial_j f_i(x) = \langle a, y - x \rangle$이다. ℝⁿ 의 유클리드 거리의 (3)의 (iii)에 의해 $\lVert a \rVert \le nM$이므로 이 차의 절댓값은 $nM\lVert y - x \rVert$ 이하이다. 이것이 $[Df(y)] - [Df(x)]$의 모든 성분에서 성립하므로 [[continuity-into-linear-maps|선형사상값 함수의 연속과 성분]]의 (1)에 의해 $\lVert Df(y) - Df(x) \rVert_{\mathrm{op}} \le n^3M\lVert y - x \rVert$이다. $L = n^3M$으로 두면 된다.

**5의 증명.** (i) [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]에 의해 $D(T \circ f)(x) = T \circ Df(x)$이다. $T$가 가역이므로 이것이 가역인 것은 정확히 $Df(x)$가 가역일 때이고, 그때
$$
\begin{aligned}
&(T \circ Df(x))^{-1}\,Tf(x) \\
&\quad = Df(x)^{-1}f(x)
\end{aligned}
$$
이다. (ii) $y$에서의 값이 $Ty + c$인 사상은 연속이고 $V$는 $U$의 역상이므로 열린집합이다. 연쇄법칙에 의해 $D\tilde f(y) = Df(Ty + c) \circ T$이고, 이것이 가역인 것은 정확히 $Df(Ty + c)$가 가역일 때이다. 그때
$$
\begin{aligned}
&T\nu_{\tilde f}(y) + c \\
&\quad = Ty + c \\
&\qquad - Df(Ty + c)^{-1}f(Ty + c) \\
&\quad = \nu_f(Ty + c)
\end{aligned}
$$
이다.

**6의 증명.** [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 (3)에 의해 이 사상은 $te_1$에서 미분가능하고 그 전미분은 $h$를 $u'(t)h_1e_1$로 보낸다. 이 선형사상이 가역인 것은 정확히 $u'(t) \ne 0$일 때이고, 그때 역은 $h$를 $u'(t)^{-1}h_1e_1$로 보낸다. 따라서 뉴턴 반복 함수의 값은 $te_1 - u'(t)^{-1}u(t)e_1 = \nu_u(t)e_1$이다.
:::

## 예시와 반례

:::example[(2)의 상수 1/2 가 쓰이는 사상]
$\mathbb{R}^2$에서 $f(s, t) = (st - 2,\ s - t - 1)$을 봅니다. $Df(s, t)$의 행렬은 $\begin{pmatrix} t & s \\ 1 & -1 \end{pmatrix}$이고, 두 점의 차가 $(\sigma, \tau)$이면 전미분의 차는 $h$를 $(\tau h_1 + \sigma h_2,\ 0)$으로 보내므로 연산자 노름은 $\sqrt{\sigma^2 + \tau^2}$입니다. 그래서 $L = 1$로 둘 수 있습니다. 일차 근사의 오차는 $(\sigma\tau, 0)$이고, $\sigma = \tau$이면 그 노름 $\sigma^2$이 $\frac{1}{2}(\sigma^2 + \tau^2)$과 같습니다. 이 사상에서는 (2)의 $\frac{L}{2}$를 더 줄일 수 없습니다.

근은 $(2, 1)$과 $(-1, -2)$입니다. $x_1 = (3, 2)$에서 $f(x_1) = (4, 0)$이고 $2h_1 + 3h_2 = -4$, $h_1 - h_2 = 0$을 풀면 $h = \bigl(-\frac{4}{5}, -\frac{4}{5}\bigr)$이므로 $x_2 = \bigl(\frac{11}{5}, \frac{6}{5}\bigr)$입니다. $(2, 1)$까지의 거리는 $\sqrt{2}$에서 $\frac{\sqrt{2}}{5}$로 줄었습니다.
:::

:::example[일차 방정식은 한 걸음]
$T$가 가역 선형사상이고 $f(x) = Tx - c$이면 $Df(x) = T$이므로 $\nu_f(x) = x - T^{-1}(Tx - c) = T^{-1}c$입니다. 어디서 시작하든 둘째 항이 해입니다. (3)에서는 모든 양수 $L$이 조건을 만족하는 경우입니다.
:::

:::counterexample[근에서 전미분이 가역이 아닐 때]
$f(s, t) = (s, t^2)$의 근은 $(0, 0)$뿐이고, 그 점에서 전미분은 $h$를 $(h_1, 0)$으로 보내므로 가역이 아닙니다. $t \ne 0$이면 $Df(s, t)$는 가역이고 $\nu_f(s, t) = \bigl(0, \frac{t}{2}\bigr)$입니다. $t_1 \ne 0$인 $(s_1, t_1)$에서 시작한 뉴턴 반복열은 근으로 수렴하지만 오차가 둘째 항부터 매번 정확히 반으로 줄어듭니다. 그래서 적어도 이차로 수렴하지 않습니다.
:::

## 확인 질문

:::check[방정식에 수를 곱한 뒤의 뉴턴 방법]
$f = (f_1, f_2) : U \to \mathbb{R}^2$의 뉴턴 반복열과 $(100f_1,\ f_1 + f_2)$의 뉴턴 반복열은 어떻게 다른가요? (3)의 $\beta$와 $L$은 그대로인가요?

---

$T(a, b) = (100a,\ a + b)$는 가역 선형사상이므로 (5)의 (i)에 의해 두 반복열은 같습니다. 그러나 $\beta$는 $\lVert Df(p)^{-1} \circ T^{-1} \rVert_{\mathrm{op}}$으로 바뀌고 $L$도 바뀌므로, (3)이 보장하는 반지름 $r$은 달라질 수 있습니다. 반복열은 같은데 정리가 말해 주는 범위만 다른 것입니다.
:::

:::check[반지름 셈하기]
첫 예시의 $f(s, t) = (st - 2,\ s - t - 1)$과 근 $p = (2, 1)$에서 (3)의 $r$을 아래에서 어림하세요.

---

$Df(p)$의 행렬은 $\begin{pmatrix} 1 & 2 \\ 1 & -1 \end{pmatrix}$이고 역행렬은 $\dfrac{1}{3}\begin{pmatrix} 1 & 2 \\ 1 & -1 \end{pmatrix}$입니다. 연산자 노름은 프로베니우스 노름 이하이므로 $\beta \le \dfrac{\sqrt{7}}{3}$입니다. $L = 1$이고 $U = \mathbb{R}^2$이라 $\rho$는 얼마든지 크게 잡을 수 있으므로 $r \ge \dfrac{3}{2\sqrt{7}}$이고, 이것은 $\dfrac{1}{2}$보다 큽니다. 거리가 $1/2$ 이하인 곳에서 시작하면 적어도 이차로 수렴합니다. 앞의 $(3, 2)$는 거리가 $\sqrt{2}$라서 이 어림으로 얻은 범위 밖이지만 한 걸음 뒤의 거리 $\frac{\sqrt{2}}{5}$는 안에 듭니다.
:::
