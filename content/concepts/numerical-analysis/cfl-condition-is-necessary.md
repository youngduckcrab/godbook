---
title: CFL 조건의 필요성
title_en: Necessity of the Courant–Friedrichs–Lewy Condition
aliases: [CFL 조건, 쿠란트–프리드리히스–레비 조건, 수치 의존 구간, CFL condition, Courant–Friedrichs–Lewy condition, numerical domain of dependence]
kind: theorem
field: numerical-analysis
msc: ["65M12", "35L05"]
level: grad
summary: "도약법의 값은 의존 구간을 쿠란트 수 r 로 나눈 넓이의 구간에 있는 처음 값으로 정해진다. r > 1 이면 참된 해가 쓰는 처음 값의 일부를 격자가 보지 못하므로, 간격을 아무리 줄여도 수치해가 해로 다가가지 않는 처음 값이 있다. 같은 논법이 한 걸음에 이웃 한 칸만 쓰는 모든 방법과, 어떤 구간에서 속력이 상수인 변수 계수 방정식에도 통한다."
requires: [absolute-value, leapfrog-scheme, dalembert-formula, domain-of-dependence, smooth-bump-functions, one-sided-limit, continuous-function]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "The Role of the Domain of Dependence, finite_diff.tex:4811-4860; Algorithm 소절의 CFL 조건, finite_diff.tex:5243-5252"
    checked: original
    note: "차분법의 값이 쓰는 자료의 범위(numerical domain of dependence)를 정하고, ∆x/∆t < c 이면 해가 쓰는 처음 값의 일부를 차분법이 보지 못한다고 설명한다. 출처의 그 집합은 앞 시각의 격자점까지 모은 삼각형이고, 이 항목의 수치 의존 구간은 그 밑변이다. 출처의 결론은 \"will generally not converge\" 이다. 범프 함수를 처음 모양으로 잡아 오차의 아래 한계를 얻는 (2)와, 그것을 다른 방법과 변수 계수로 넓힌 (3), (4)의 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.10.3절, 식 (2.89), p.190–191; 2.10.5절, 식 (2.100), p.195"
    checked: original
    note: "안정성의 조건 C ≤ 1 을 사인파가 커지는지로 얻고, 속력이 자리마다 다르면 가장 큰 속력으로 간격을 정하라고 권한다. 이 항목은 커지는지를 묻지 않고 처음 값이 전해지는 범위만으로 같은 조건을 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이고 $f, g : \mathbb{R} \to \mathbb{R}$이다. $h, k > 0$이고 $r = ck/h$이며, $U^j_i$는 [[leapfrog-scheme|파동방정식의 도약법]]의 실수 전체의 도약법이다. $x_i = ih$, $t_j = jk$이다. $f$가 두 번 연속미분가능하고 $g$가 연속미분가능하면 $u$는 $f$, $g$의 [[dalembert-formula|달랑베르 식]]이다.

닫힌구간 $\bigl[ x_i - \tfrac{1}{r}ct_j,\ x_i + \tfrac{1}{r}ct_j \bigr]$를 $(x_i, t_j)$의 **수치 의존 구간**(numerical domain of dependence)이라 한다. $r \le 1$이라는 조건을 **CFL 조건**(Courant–Friedrichs–Lewy condition)이라 한다.

1. (격자가 보는 곳) $U^j_i$는 $|l - i| \le j$인 $l$에서의 $f(x_l)$, $g(x_l)$로 정해진다. 곧 이런 $l$에서 $f(x_l) = \tilde{f}(x_l)$, $g(x_l) = \tilde{g}(x_l)$이면 두 처음 값에서 얻은 $U^j_i$가 같다. 이 $x_l$은 정확히 수치 의존 구간에 드는 격자점이다.
2. (**$r > 1$이면 수렴하지 않는 처음 값이 있다**) $r > 1$이고 $x$는 실수, $t > 0$이라 하자. 다음을 만족하는 매끄러운 함수 $f : \mathbb{R} \to \mathbb{R}$가 있다. $f$의 값은 $0$과 $1$ 사이이고, 처음 모양 $f$와 처음 속도 $0$에 대하여 $u(x, t) = \tfrac{1}{2}$이며, $ck/h = r$이고 $x = x_i$, $t = t_j$인 정수 $i$와 $j \ge 1$이 있는 모든 $h$, $k$에서 $U^j_i = 0$이다.
3. (다른 방법) 처음 모양 $f$와 처음 속도 $0$과 간격 $h$, $k$마다 수 $W^j_i(f)$를 내는 방법이 있어, $W^j_i(f)$가 $|l - i| \le j$인 $l$에서의 $f(x_l)$로 정해진다고 하자. $r$, $x$, $t$, $f$, $h$, $k$, $i$, $j$가 (2)와 같으면
   $$
   \begin{aligned}
   &|W^j_i(f) - u(x, t)| \\
   &\quad + |W^j_i(0) - 0| \ge \tfrac{1}{2}
   \end{aligned}
   $$
   이다. $W^j_i(0)$은 처음 모양도 $0$일 때의 값이고 이때의 해는 $0$이다. 따라서 이런 격자 가운데 $h$가 얼마든지 작은 것이 있으면(예를 들어 $x = 0$이고 $h = \tfrac{ct}{rj}$일 때이다), 처음 모양이 $f$일 때와 $0$일 때 둘 다 $h \to 0$에서 $(x, t)$에서의 오차가 $0$으로 가는 방법은 없다.
4. (속력이 자리마다 다를 때) $a < b$이고 $\gamma : \mathbb{R} \to \mathbb{R}$가 양의 값을 갖는 함수이며 $a < y < b$인 모든 $y$에서 $\gamma(y) = c$라 하자. $r > 1$, $t > 0$, $a < x - ct$, $x + ct < b$이면, (2)의 $f$에 대하여 다음이 성립한다. $w, w_0 : \mathbb{R} \times [0, \infty) \to \mathbb{R}$가 연속이고 시각이 양수인 곳에서 두 번 연속미분가능하며 $\partial_2\partial_2w(y, s) = \gamma(y)^2\,\partial_1\partial_1w(y, s)$를 만족하고($w_0$도 같다), 모든 $y$에서
   $$
   \begin{aligned}
   &w(y, 0) = f(y), \\
   &w_0(y, 0) = 0, \\
   &\lim_{s \to 0^+}\partial_2w(y, s) \\
   &\quad = \lim_{s \to 0^+}\partial_2w_0(y, s) = 0
   \end{aligned}
   $$
   이면 $w(x, t) = \tfrac{1}{2}$이고 $w_0(x, t) = 0$이다. 따라서 (3)의 방법과 격자에서 $|W^j_i(f) - w(x, t)| + |W^j_i(0) - w_0(x, t)| \ge \tfrac{1}{2}$이다.
:::

:::english
Let $c > 0$ and $f, g : \mathbb{R} \to \mathbb{R}$. Let $h, k > 0$ and $r = ck/h$, and let $U^j_i$ be given by the leapfrog scheme on the whole line. Put $x_i = ih$, $t_j = jk$. If $f$ is twice continuously differentiable and $g$ is continuously differentiable, let $u$ be d'Alembert's expression for $f$, $g$.

The closed interval $\bigl[ x_i - \tfrac{1}{r}ct_j,\ x_i + \tfrac{1}{r}ct_j \bigr]$ is called the **numerical domain of dependence** of $(x_i, t_j)$. The condition $r \le 1$ is called the **CFL condition** (Courant–Friedrichs–Lewy condition).

1. (What the grid sees) $U^j_i$ is determined by $f(x_l)$, $g(x_l)$ for $|l - i| \le j$. That is, if $f(x_l) = \tilde{f}(x_l)$ and $g(x_l) = \tilde{g}(x_l)$ for these $l$, then the two sets of data give the same $U^j_i$. These $x_l$ are exactly the grid points in the numerical domain of dependence.
2. (**If $r > 1$, there are data without convergence**) Let $r > 1$, let $x$ be real and let $t > 0$. There is a smooth function $f : \mathbb{R} \to \mathbb{R}$ with values between $0$ and $1$ such that $u(x, t) = \tfrac{1}{2}$ for initial shape $f$ and initial velocity $0$, while $U^j_i = 0$ for all $h$, $k$ with $ck/h = r$ for which there are integers $i$ and $j \ge 1$ with $x = x_i$, $t = t_j$.
3. (Other methods) Suppose a method assigns to each initial shape $f$ with initial velocity $0$ and to spacings $h$, $k$ numbers $W^j_i(f)$, and that $W^j_i(f)$ is determined by $f(x_l)$ for $|l - i| \le j$. If $r, x, t, f, h, k, i, j$ are as in (2), then $|W^j_i(f) - u(x, t)| + |W^j_i(0) - 0| \ge \tfrac{1}{2}$. Here $W^j_i(0)$ is the value for initial shape $0$, for which the solution is $0$. Hence, if there are such grids with arbitrarily small $h$ (for instance $x = 0$ and $h = \tfrac{ct}{rj}$), no such method has an error at $(x, t)$ that tends to $0$ as $h \to 0$ both for initial shape $f$ and for initial shape $0$.
4. (Speed depending on position) Let $a < b$ and let $\gamma : \mathbb{R} \to \mathbb{R}$ be a function with positive values such that $\gamma(y) = c$ for all $a < y < b$. If $r > 1$, $t > 0$, $a < x - ct$ and $x + ct < b$, then the following holds for the $f$ of (2). Let $w, w_0 : \mathbb{R} \times [0, \infty) \to \mathbb{R}$ be continuous and, for positive times, twice continuously differentiable with $\partial_2\partial_2w(y, s) = \gamma(y)^2\,\partial_1\partial_1w(y, s)$, and likewise for $w_0$. If $w(y, 0) = f(y)$, $w_0(y, 0) = 0$ and $\lim_{s \to 0^+}\partial_2w(y, s) = \lim_{s \to 0^+}\partial_2w_0(y, s) = 0$ for all $y$, then $w(x, t) = \tfrac{1}{2}$ and $w_0(x, t) = 0$. Hence $|W^j_i(f) - w(x, t)| + |W^j_i(0) - w_0(x, t)| \ge \tfrac{1}{2}$ for the methods and grids of (3).
:::

## 직관

참된 해는 시각 $t$까지 처음 값을 양옆으로 $ct$만큼 봅니다. 도약법은 한 걸음에 이웃 한 칸씩만 보므로 $j$걸음이면 양옆으로 $jh = ct_j/r$만큼 봅니다. $r > 1$이면 격자가 보는 구간이 참된 해가 보는 구간보다 좁습니다.

그러면 격자가 보지 못하는 자리에만 봉우리를 놓을 수 있습니다. 참된 해는 그 봉우리가 $(x, t)$에 도착한 것을 알지만 격자는 처음 값이 모두 $0$일 때와 구별하지 못합니다. 간격을 줄여도 $r$이 그대로이면 격자가 보는 구간도 그대로이므로 사정이 나아지지 않습니다.

이 논법은 계산의 식을 거의 쓰지 않습니다. 그래서 한 걸음에 이웃 한 칸만 보는 방법이면 어떤 식을 쓰든 같은 한계가 있습니다. 반대로 CFL 조건이 성립한다고 수렴이 따라 나오는 것은 아닙니다. 값을 모두 $0$으로 내는 방법도 (3)의 가정을 만족합니다.

## 증명

:::idea
도약법의 점화식에서 값이 쓰는 처음 값의 범위가 걸음마다 한 칸씩 넓어진다는 것을 귀납으로 봅니다. 그 범위 밖이면서 참된 해의 의존 구간의 끝인 점에 범프 함수를 놓습니다.
:::

:::hint
$(x, t)$에서 해의 값은 $g = 0$일 때 두 점 $x - ct$, $x + ct$에서의 $f$의 값만으로 정해집니다. 수치 의존 구간의 오른쪽 끝과 $x + ct$ 사이의 거리는 얼마입니까?
:::

:::hint
$x + ct$를 중심으로 반지름이 $ct(1 - \tfrac{1}{r})$인 범프 함수를 처음 모양으로 잡습니다.
:::

:::proof
**(1).** $j$에 대한 귀납이다. $j = 0$이면 $U^0_i = f(x_i)$이다. $U^1_i$는 $f(x_{i-1})$, $f(x_i)$, $f(x_{i+1})$, $g(x_i)$로 정해진다. $j \ge 1$이고 $j$와 $j - 1$에서 모든 $i$에 대하여 성립하면, $U^{j+1}_i$는 $U^j_{i-1}$, $U^j_i$, $U^j_{i+1}$, $U^{j-1}_i$로 정해지고 이들이 쓰는 번호 $l$은 모두 $|l - i| \le j + 1$을 만족한다. 또 $|x_l - x_i| = |l - i|h$이고 $jh = jck/r = ct_j/r$이므로 $|l - i| \le j$는 $x_l$이 수치 의존 구간에 든다는 것과 같다.

**(2).** $\eta = ct\bigl(1 - \tfrac{1}{r}\bigr)$로 두면 $0 < \eta < ct$이다. $f$를 $\mathbb{R}$에서 중심 $x + ct$, 반지름 $\tfrac{\eta}{2}$와 $\eta$의 [[smooth-bump-functions|범프 함수]]라 하자. $f$는 매끄럽고 값이 $0$과 $1$ 사이이며, $f(x + ct) = 1$이고 $|y - x - ct| \ge \eta$이면 $f(y) = 0$이다. $|(x - ct) - (x + ct)| = 2ct > \eta$이므로 $f(x - ct) = 0$이고 $u(x, t) = \tfrac{1}{2}(1 + 0) = \tfrac{1}{2}$이다.

$x = x_i$, $t = t_j$인 격자에서 $|l - i| \le j$이면 (1)에 의해 $x_l \le x + \tfrac{ct}{r} = x + ct - \eta$이므로 $f(x_l) = 0$이다. 따라서 (1)에 의해 $U^j_i$는 처음 값이 모두 $0$일 때의 값과 같고, 그 값은 $0$이다.

**(3).** (2)의 증명에서 $|l - i| \le j$인 모든 $l$에서 $f(x_l) = 0$이므로 $W^j_i(f) = W^j_i(0)$이다. 이 값을 $W$라 하면 삼각부등식에 의해 $|W - \tfrac{1}{2}| + |W| \ge \tfrac{1}{2}$이다. 오차 둘이 모두 $0$으로 가면 이 합도 $0$으로 가므로 마지막 문장이 나온다.

**(4).** 꼭짓점이 $(x, t)$인 특성삼각형에서 빗변을 뺀 집합 $D$([[domain-of-dependence|파동방정식의 의존 구간]])의 점 $(y, s)$는 $a < y < b$이므로, $w$는 $D$에서 연속이고 $D$의 $s > 0$인 부분에서 속력이 $c$인 파동방정식의 해이다. 그 항목의 (1)의 (ii)에 의해 $0 \le s < t$이면
$$
\begin{aligned}
w(x, s) = \tfrac{1}{2}\bigl( &f(x + cs) \\
&+ f(x - cs) \bigr)
\end{aligned}
$$
이다. $w$와 $f$가 연속이므로 $s$를 $t$로 보내면 $w(x, t) = \tfrac{1}{2}(f(x + ct) + f(x - ct)) = \tfrac{1}{2}$이다. $w_0$에 같은 일을 하면 $w_0(x, t) = 0$이다. 마지막 부등식은 (3)의 증명과 같다.
:::

## 예시와 반례

:::example[$r = 2$일 때 걸음마다 보는 구간]
$c = 1$, $r = 2$이고 $(x, t) = (0, 1)$이라 합시다. 참된 해의 의존 구간은 $[-1, 1]$이고 수치 의존 구간은 $[-\tfrac{1}{2}, \tfrac{1}{2}]$입니다. $h = \tfrac{1}{2j}$, $k = \tfrac{1}{j}$로 두면 모든 $j \ge 1$에서 $(0, 1)$이 격자점입니다. (2)의 $f$는 중심이 $1$이고 $|y - 1| \ge \tfrac{1}{2}$에서 $0$인 범프 함수이므로 $[-\tfrac{1}{2}, \tfrac{1}{2}]$에서 모두 $0$입니다. $j = 10$이든 $j = 10^6$이든 도약법은 $0$을 내고 참값은 $\tfrac{1}{2}$입니다.
:::

:::counterexample[CFL 조건을 만족하지만 수렴하지 않는 방법]
처음 값이 무엇이든 $W^j_i = f(x_i)$를 내는 방법은 (3)의 가정을 만족합니다. $r = \tfrac{1}{2}$이면 수치 의존 구간이 참된 의존 구간을 품습니다. 그러나 $f(y) = \cos y$, $g = 0$의 해는 $\cos y\cos(ct)$이고, $y = 0$, $t = \pi/c$에서 해의 값은 $-1$인데 이 방법의 값은 늘 $1$입니다. CFL 조건은 수렴에 필요한 조건일 뿐입니다.
:::

## 확인 질문

:::check[$r = 1$이면 (2)의 증명에서 무엇이 달라지는가?]
$\eta = ct(1 - 1) = 0$이 되어 범프 함수를 놓을 자리가 없습니다. 수치 의존 구간이 의존 구간과 같아지고, 그 양 끝 $x \pm ct$가 격자점입니다. 실제로 $g = 0$이고 $r = 1$이면 도약법의 값은 $\tfrac{1}{2}(f(x_{i+j}) + f(x_{i-j}))$로 해의 값과 같습니다.
:::

:::check[(2)는 어떤 처음 값에서든 $r > 1$이면 수렴하지 않는다는 뜻인가?]
아닙니다. 그런 $f$가 있다는 뜻입니다. 예를 들어 $f = g = 0$이면 $r$이 무엇이든 수치해와 해가 모두 $0$입니다. $f(y) = y$, $g = 0$이어도 $\delta^2$이 $0$을 내므로 $U^j_i = x_i$이고, 해도 $u(y, t) = y$입니다.
:::
