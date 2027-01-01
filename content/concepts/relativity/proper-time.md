---
title: 시간꼴 세계선과 고유시간
title_en: Timelike World Lines and Proper Time
aliases: [고유시간, 고유 시간, 시간꼴 세계선, 세계선, proper time, timelike world line, timelike worldline]
kind: definition
field: relativity
msc: ["83A05", "53A04"]
level: undergrad
summary: 접벡터가 늘 미래 시간꼴 벡터인 곡선을 시간꼴 세계선이라 하고, 접벡터의 민코프스키 길이를 적분한 것을 고유시간이라 한다. 고유시간은 곡선을 매기는 방법과 로런츠 변환에 따르지 않고, 고유시간으로 다시 매기면 접벡터가 4-속도가 된다. 시각으로 매기면 속력이 들어간 적분이 된다.
requires: [minkowski-form, causal-vectors, reversed-cauchy-schwarz-inequality, orthochronous-lorentz-group, lorentz-group, inertial-observer, interval, curves-and-mean-value-inequality, piecewise-continuously-differentiable-curve, partition-of-an-interval, oriented-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-second-form, derivative-and-monotonicity, rules-for-higher-derivatives-of-real-functions, derivative-of-inverse-function, chain-rule, change-of-variables, norm-in-inner-product-space]
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.4절, 식 (1.20), p.13"
    checked: original
    note: "출처는 시간 쪽의 길이 요소를 적분한 것으로 고유시간을 적는다. 빛의 빠르기 c 를 남겨 두었고 이 항목은 c = 1 로 둔다. 곡선의 미분가능성, 끊긴 점, 매개변수를 바꾸는 조건은 이 항목에서 정했다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/Special/ProperTime.lean 72행(properTime), 95행(properTime_reparametrization)"
    checked: original
    note: "고유시간의 정의와 매개변수 바꾸기를 형식 증명으로 적은 것이다. 출처의 다시 매기기는 줄어들지 않는 C¹ 함수를 허용한다. 이 항목의 (3)은 다시 매긴 곡선도 시간꼴 세계선이 되도록 도함수가 양수인 것만 쓴다."
  - ref: jovanovic-affine-geometry-relativity
    loc: "6절, 두 사건 사이의 고유 시간의 정의, p.13; Remark 5, p.15"
    checked: original
    note: "출처는 시공간의 차원이 2 일 때 매끄러운 운동을 따라 흐른 고유시간을 (2)와 같은 적분으로 정하고, 그 값이 관성 기준틀에 따르지 않는다는 것을 증명 없이 적는다. 속력이 빛의 빠르기인 것도 허용한다. 반례 '빛을 따라가는 곡선은 고유시간으로 매길 수 없다'는 한 사건이 다른 사건의 빛원뿔 위에 있으면 둘 사이의 고유시간이 0 이라는 p.13 의 말과 같은 대상이다."
  - ref: zakamska-special-relativity
    loc: "4.3절, 식 (4.3)–(4.4), p.40; 세계선을 따라 하는 적분, p.41; Problem 4.4, p.42"
    checked: original
    note: "출처는 일정한 속도로 움직이는 입자의 고유시간이 관성 기준틀에 따르지 않는다는 것을 간격으로 보이고, p.41 에서 세계선을 따라 적분한다. 예시 '원을 도는 점'은 빠르기가 일정한 채 방향만 바뀌는 운동의 고유시간을 구하는 Problem 4.4 와 같은 발상이고 수는 다르다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$와 $q$, 표기 $x = (x_0, \mathbf{x})$는 [[minkowski-form|민코프스키 공간]], $\mathbb{R}^n$의 $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]], 미래 시간꼴 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], 민코프스키 길이 $|x|_\eta = \sqrt{-q(x)}$는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 것이다. 4-속도와 관찰자는 [[inertial-observer|관성 관찰자와 4-속도]], $\operatorname{O}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다. $I$는 [[interval|구간]]이고, 곡선과 그 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다. 곡선이 $k$번 연속미분가능하다는 것은 성분 함수가 모두 그렇다는 뜻이다. 끝점이 있는 구간에서는 끝점에서의 도함수도 생각한다.

**시간꼴 세계선.** 연속미분가능한 곡선 $z : I \to \mathbb{R}^{1+n}$에서 모든 $\lambda \in I$의 $z'(\lambda)$가 미래 시간꼴 벡터일 때, $z$를 $I$ 위의 **시간꼴 세계선**(timelike world line)이라 한다. 관성 관찰자의 세계선은 집합으로 정했고, 이것은 $\lambda$에서의 값이 $p + \lambda u$인 시간꼴 세계선의 상이다. 여기서는 굽은 것까지 넓히고, 점의 집합이 아니라 곡선이라는 함수를 세계선이라 부른다.

**고유시간.** $z$가 $I$ 위의 시간꼴 세계선이고 $\lambda_1, \lambda_2 \in I$, $\lambda_1 \le \lambda_2$일 때
$$
\tau_z(\lambda_1, \lambda_2) = \int_{\lambda_1}^{\lambda_2} |z'(\lambda)|_\eta\, d\lambda
$$
를 $z$를 따라 $\lambda_1$에서 $\lambda_2$까지 흐른 **고유시간**(proper time)이라 한다. 피적분함수는 연속이므로 적분이 있다. $I = [a, b]$이면 $\tau_z(a, b)$를 $\tau(z)$로 쓴다. 모든 $\lambda \in I$에서 $|z'(\lambda)|_\eta = 1$일 때, 곧 $z'(\lambda)$가 늘 4-속도일 때, $z$가 **고유시간으로 매겨져 있다**고 한다.

다음이 성립한다. 아래에서 $z$는 $I$ 위의 시간꼴 세계선이다.

1. (양수와 쪼개기) $\lambda_1 < \lambda_2$이면 $\tau_z(\lambda_1, \lambda_2) > 0$이고, $\lambda_1 \le \lambda_2 \le \lambda_3$이면
   $$
   \begin{aligned}
   \tau_z(\lambda_1, \lambda_3) &= \tau_z(\lambda_1, \lambda_2) \\
   &\quad + \tau_z(\lambda_2, \lambda_3)
   \end{aligned}
   $$
   이다.
2. (시각으로 매기기)
   - (i) $z$의 시간 성분 $z_0$은 순증가이고 $J = z_0(I)$는 구간이다. 모든 $\lambda \in I$에서 $z(\lambda) = (t, \mathbf{x}(t))$, $t = z_0(\lambda)$인 곡선 $\mathbf{x} : J \to \mathbb{R}^n$이 꼭 하나 있다. $\mathbf{x}$는 연속미분가능하고 $\lVert \mathbf{x}'(t) \rVert < 1$이다.
   - (ii) $J$가 구간이고 $\mathbf{x} : J \to \mathbb{R}^n$이 연속미분가능하며 모든 $t \in J$에서 $\lVert \mathbf{x}'(t) \rVert < 1$이면, $t$에서의 값이 $(t, \mathbf{x}(t))$인 곡선은 시간꼴 세계선이다. $t_1 < t_2$일 때 그 고유시간은
     $$
     \begin{aligned}
     &\int_{t_1}^{t_2} \sqrt{1 - \lVert \mathbf{x}'(t) \rVert^2}\, dt \\
     &\quad \le t_2 - t_1
     \end{aligned}
     $$
     이다. 등호가 성립하는 것은 정확히 $\mathbf{x}$가 $[t_1, t_2]$에서 상수일 때이다.
3. (다시 매기기) $J$가 구간이고 $h : J \to I$가 연속미분가능하며 모든 $s \in J$에서 $h'(s) > 0$이면, $z \circ h$는 시간꼴 세계선이고 $s_1 \le s_2$일 때
   $$
   \begin{aligned}
   &\tau_{z \circ h}(s_1, s_2) \\
   &\quad = \tau_z(h(s_1), h(s_2))
   \end{aligned}
   $$
   이다.
4. (고유시간으로 매기기) $\lambda_* \in I$라 하고
   $$
   s(\lambda) = \int_{\lambda_*}^{\lambda} |z'|_\eta
   $$
   로 둔다. 오른쪽은 [[oriented-integral|방향 있는 적분]]이다.
   - (i) $s$는 연속미분가능한 순증가함수이고 $J = s(I)$는 구간이다. 역함수를 $h : J \to I$라 하면 $z \circ h$는 고유시간으로 매겨진 시간꼴 세계선이고, $\tau = s(\lambda)$일 때
     $$
     (z \circ h)'(\tau) = \frac{z'(\lambda)}{|z'(\lambda)|_\eta}
     $$
     이다. $k \ge 1$이고 $z$가 $k$번 연속미분가능하면 $z \circ h$도 그렇다.
   - (ii) $J_1$이 구간이고 $h_1 : J_1 \to I$가 연속미분가능하며 도함수가 늘 양수이고 $z \circ h_1$이 고유시간으로 매겨져 있으면, 모든 $\sigma \in J_1$에서 $h_1(\sigma) = h(\sigma + c)$인 실수 $c$가 있다. 곧 고유시간으로 매기는 방법은 시작점을 어디로 잡는가만큼만 자유롭다.
5. (관성 관찰자) $(p, u)$가 관찰자이면 $\lambda$에서의 값이 $p + \lambda u$인 곡선 $\mathbb{R} \to \mathbb{R}^{1+n}$은 고유시간으로 매겨진 시간꼴 세계선이고, 그 고유시간 $\lambda_2 - \lambda_1$은 관찰자 $(p, u)$ 자신이 재는 두 점의 시간 차와 같다.
6. (로런츠 변환) $\Lambda \in \operatorname{O}^{+}(1, n)$이고 $c \in \mathbb{R}^{1+n}$이면 $\Lambda z + c$도 시간꼴 세계선이고 $\tau_{\Lambda z + c}(\lambda_1, \lambda_2) = \tau_z(\lambda_1, \lambda_2)$이다.
7. (꺾인 세계선) $[a, b]$의 [[partition-of-an-interval|분할]] $P$의 점을 $\lambda_0, \dots, \lambda_m$이라 하자. 곡선 $z : [a, b] \to \mathbb{R}^{1+n}$의 작은 구간 $[\lambda_{i-1}, \lambda_i]$로의 제한 $z_i$가 모두 시간꼴 세계선이면 $z$를 **조각마다 시간꼴인 세계선**이라 하고
   $$
   \tau(z) = \tau(z_1) + \cdots + \tau(z_m)
   $$
   을 그 고유시간이라 한다. 이런 $z$는 연속이고, $\tau(z)$는 이 조건을 만족하는 $P$를 고르는 방법에 따르지 않는다. $[a, b]$ 위의 시간꼴 세계선에서는 앞에서 정한 $\tau(z)$와 같다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $q$ and $x = (x_0, \mathbf{x})$ be as in Minkowski space $\mathbb{R}^{1+n}$. Write $|x|_\eta = \sqrt{-q(x)}$ for the Minkowski length of a causal vector. Four-velocities and observers are as in the definition of inertial observers, and $\operatorname{O}^{+}(1, n)$ is the orthochronous Lorentz group. $I$ is an interval. A curve is $k$ times continuously differentiable if all its component functions are. At an endpoint belonging to an interval the one-sided derivative is used.

**Timelike world lines.** A continuously differentiable curve $z : I \to \mathbb{R}^{1+n}$ is called a **timelike world line** on $I$ if $z'(\lambda)$ is a future timelike vector for every $\lambda \in I$. The world line of an inertial observer was defined as a set. It is the image of the timelike world line with value $p + \lambda u$ at $\lambda$. Here we also allow curved ones, and a world line is the curve as a function, not a set of points.

**Proper time.** Let $z$ be a timelike world line on $I$ and let $\lambda_1, \lambda_2 \in I$ with $\lambda_1 \le \lambda_2$. Then
$$
\tau_z(\lambda_1, \lambda_2) = \int_{\lambda_1}^{\lambda_2} |z'(\lambda)|_\eta\, d\lambda
$$
is called the **proper time** along $z$ from $\lambda_1$ to $\lambda_2$. The integrand is continuous, so the integral exists. If $I = [a, b]$, we write $\tau(z)$ for $\tau_z(a, b)$. If $|z'(\lambda)|_\eta = 1$ for every $\lambda \in I$, that is, if $z'(\lambda)$ is always a four-velocity, then $z$ is said to be **parametrized by proper time**.

The following hold, where $z$ is a timelike world line on $I$.

1. (Positivity and splitting) If $\lambda_1 < \lambda_2$, then $\tau_z(\lambda_1, \lambda_2) > 0$. If $\lambda_1 \le \lambda_2 \le \lambda_3$, then
   $$
   \begin{aligned}
   \tau_z(\lambda_1, \lambda_3) &= \tau_z(\lambda_1, \lambda_2) \\
   &\quad + \tau_z(\lambda_2, \lambda_3) .
   \end{aligned}
   $$
2. (Parametrization by time)
   - (i) The time component $z_0$ is strictly increasing and $J = z_0(I)$ is an interval. There is exactly one curve $\mathbf{x} : J \to \mathbb{R}^n$ with $z(\lambda) = (t, \mathbf{x}(t))$, $t = z_0(\lambda)$, for every $\lambda \in I$. It is continuously differentiable and $\lVert \mathbf{x}'(t) \rVert < 1$.
   - (ii) Let $J$ be an interval and let $\mathbf{x} : J \to \mathbb{R}^n$ be continuously differentiable with $\lVert \mathbf{x}'(t) \rVert < 1$ for every $t \in J$. Then the curve with value $(t, \mathbf{x}(t))$ at $t$ is a timelike world line. For $t_1 < t_2$ its proper time is
     $$
     \begin{aligned}
     &\int_{t_1}^{t_2} \sqrt{1 - \lVert \mathbf{x}'(t) \rVert^2}\, dt \\
     &\quad \le t_2 - t_1 .
     \end{aligned}
     $$
     Equality holds if and only if $\mathbf{x}$ is constant on $[t_1, t_2]$.
3. (Reparametrization) Let $J$ be an interval and let $h : J \to I$ be continuously differentiable with $h'(s) > 0$ for every $s \in J$. Then $z \circ h$ is a timelike world line, and for $s_1 \le s_2$
   $$
   \begin{aligned}
   &\tau_{z \circ h}(s_1, s_2) \\
   &\quad = \tau_z(h(s_1), h(s_2)) .
   \end{aligned}
   $$
4. (Parametrization by proper time) Let $\lambda_* \in I$ and put
   $$
   s(\lambda) = \int_{\lambda_*}^{\lambda} |z'|_\eta ,
   $$
   where the right-hand side is an oriented integral.
   - (i) $s$ is continuously differentiable and strictly increasing, and $J = s(I)$ is an interval. If $h : J \to I$ is its inverse, then $z \circ h$ is a timelike world line parametrized by proper time, and for $\tau = s(\lambda)$
     $$
     (z \circ h)'(\tau) = \frac{z'(\lambda)}{|z'(\lambda)|_\eta} .
     $$
     If $k \ge 1$ and $z$ is $k$ times continuously differentiable, then so is $z \circ h$.
   - (ii) Let $J_1$ be an interval and let $h_1 : J_1 \to I$ be continuously differentiable with positive derivative everywhere. If $z \circ h_1$ is parametrized by proper time, then there is a real number $c$ with $h_1(\sigma) = h(\sigma + c)$ for every $\sigma \in J_1$. Thus a parametrization by proper time is free only up to the choice of its origin.
5. (Inertial observers) If $(p, u)$ is an observer, then the curve $\mathbb{R} \to \mathbb{R}^{1+n}$ with value $p + \lambda u$ at $\lambda$ is a timelike world line parametrized by proper time, and its proper time $\lambda_2 - \lambda_1$ equals the time difference of the two points measured by $(p, u)$ itself.
6. (Lorentz transformations) If $\Lambda \in \operatorname{O}^{+}(1, n)$ and $c \in \mathbb{R}^{1+n}$, then $\Lambda z + c$ is a timelike world line and $\tau_{\Lambda z + c}(\lambda_1, \lambda_2) = \tau_z(\lambda_1, \lambda_2)$.
7. (World lines with corners) Let $P$ be a partition of $[a, b]$ with points $\lambda_0, \dots, \lambda_m$. If the restrictions $z_i$ of a curve $z : [a, b] \to \mathbb{R}^{1+n}$ to the subintervals $[\lambda_{i-1}, \lambda_i]$ are all timelike world lines, then $z$ is called a **piecewise timelike world line**, and
   $$
   \tau(z) = \tau(z_1) + \cdots + \tau(z_m)
   $$
   is called its proper time. Such a $z$ is continuous, and $\tau(z)$ does not depend on the choice of a partition $P$ with this property. For a timelike world line on $[a, b]$ it agrees with $\tau(z)$ as defined before.
:::

## 직관

곡선의 길이는 접벡터의 길이를 적분한 것입니다. 시공간의 곡선에서 같은 일을 하면 길이 대신 시간이 나옵니다. 아주 짧은 동안에는 굽은 세계선도 곧은 선과 비슷하고, 곧은 선을 따라 움직이는 관찰자의 시계는 그 벡터의 민코프스키 길이만큼 갑니다. 그 값을 모두 더한 것이 고유시간입니다.

여기서 말하는 것은 수학의 정의입니다. 가속하는 시계가 실제로 이 적분만큼 간다는 것은 정리가 아니라 시계에 대한 약속이고, 이 강의에서 "세계선을 따라 움직이는 사람의 시계"라고 하면 고유시간을 가리키는 시계를 뜻합니다.

곡선의 길이와 다른 점이 하나 있습니다. 매개변수를 거꾸로 돌리면 접벡터가 과거를 향하므로 시간꼴 세계선이 아니게 됩니다. 그래서 (3)에서는 늘어나는 다시 매기기만 씁니다.

## 성질의 증명

:::proof
"고계의 ($k$)"는 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]], "기본정리"는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 번호이다. $q$는 연속이고([[minkowski-form|민코프스키 공간]]의 (7)) $z'$은 연속이므로([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (5)) $|z'|_\eta$는 연속이고, 시간꼴 벡터의 길이이므로 늘 양수이다.

**0 이상의 연속함수.** $a < b$이고 $f : [a, b] \to \mathbb{R}$가 연속이며 $f \ge 0$이고 $\int_a^b f = 0$이면 $f = 0$이다. $F(x) = \int_a^x f$로 두면 기본정리의 (4)에 의해 $F' = f \ge 0$이므로 $F$는 단조증가이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)), $F(a) = 0 = F(b)$이므로 $F$는 상수함수이며 $f = F' = 0$이다. 이 사실을 (가)라 하자.

**(1)의 증명.** 첫 문장은 (가)와 [[monotonicity-of-the-integral|적분의 단조성]]의 (4)에서 나온다. 둘째 문장은 기본정리의 (1)이다.

**(2)의 증명.** (i) 미래 벡터의 시간 성분은 양수이므로 $z_0' > 0$이다. 고계의 (7)에 의해 $z_0$은 순증가이고 $J$는 구간이며 $z_0 : I \to J$는 전단사이다. 역함수 $g : J \to I$는 연속미분가능하고 $g'(t) = 1/z_0'(g(t))$이다([[derivative-of-inverse-function|역함수의 미분]]의 (2)). 조건은 $\mathbf{x}(t) = \mathbf{z}(g(t))$와 같으므로 $\mathbf{x}$는 꼭 하나이다. 성분마다 [[chain-rule|연쇄법칙]]을 쓰면 $\mathbf{x}$는 연속미분가능하고 $\mathbf{x}'(t) = \mathbf{z}'(\lambda)/z_0'(\lambda)$, $\lambda = g(t)$이다. $z'(\lambda)$가 미래 시간꼴이므로 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 (2)에 의해 $\lVert \mathbf{x}'(t) \rVert < 1$이다.

(ii) 이 곡선의 접벡터는 $(1, \mathbf{x}'(t))$이고 $q$의 값은 $-1 + \lVert \mathbf{x}'(t) \rVert^2 < 0$이며 시간 성분은 양수이다. 그러므로 시간꼴 세계선이고 고유시간은 적은 식이다. 피적분함수는 $1$ 이하이므로 적분의 단조성의 (3)에 의해 부등식이 성립한다. 등호는 $\int_{t_1}^{t_2}\bigl(1 - \sqrt{1 - \lVert \mathbf{x}' \rVert^2}\bigr) = 0$과 같고, (가)에 의해 $[t_1, t_2]$에서 $\mathbf{x}' = \mathbf{0}$인 것과 같다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)을 성분마다 쓰면 이것은 $\mathbf{x}$가 상수인 것과 같다.

**(3)의 증명.** 연쇄법칙에 의해 $(z \circ h)'(s) = h'(s)z'(h(s))$이고, 양수배는 미래 시간꼴을 지킨다(벡터의 종류의 (3)). $|cx|_\eta = c|x|_\eta$($c > 0$)이므로 $s_1 < s_2$일 때
$$
\begin{aligned}
&\int_{s_1}^{s_2} |z'(h(s))|_\eta\, h'(s)\, ds \\
&\quad = \int_{h(s_1)}^{h(s_2)} |z'|_\eta
\end{aligned}
$$
이다([[change-of-variables|치환적분]]의 (2)). $s_1 = s_2$이면 두 쪽이 $0$이다.

**(4)의 증명.** (i) 기본정리의 (4)에 의해 $s$는 연속미분가능하고 $s' = |z'|_\eta > 0$이다. 고계의 (7)과 역함수의 미분의 (2)에 의해 $s$는 순증가, $J$는 구간이고 $h$는 연속미분가능하며 $h'(\tau) = 1/|z'(h(\tau))|_\eta > 0$이다. (3)과 연쇄법칙에서 적은 식이 나오고, 그 민코프스키 길이는 $1$이다. $z$가 $k$번 연속미분가능하면 $z'$의 성분은 $k - 1$번 연속미분가능하므로 고계의 (2), (3), (6)에 의해 $s' = \sqrt{-q(z')}$도 $k - 1$번 연속미분가능하고 $s$는 $k$번 연속미분가능하다. 고계의 (8)에 의해 $h$가, (5)에 의해 $z \circ h$가 $k$번 연속미분가능하다.

(ii) $(s \circ h_1)'(\sigma) = |z'(h_1(\sigma))|_\eta\, h_1'(\sigma) = |(z \circ h_1)'(\sigma)|_\eta = 1$이다. 그러므로 $s(h_1(\sigma)) = \sigma + c$인 실수 $c$가 있고($\sigma$와의 차의 도함수가 $0$이다) $h_1(\sigma) = h(\sigma + c)$이다.

**(5)의 증명.** 접벡터는 늘 $u$이고 $|u|_\eta = 1$이다. 시간 차는 [[inertial-observer|관성 관찰자와 4-속도]]의 (1)의 (iv)에 의해 $\lambda_2 - \lambda_1$이다.

**(6)의 증명.** 접벡터는 $\Lambda z'(\lambda)$이다(곡선의 미분의 (3)). [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]은 미래 벡터를 미래 벡터로 보내고 $q$를 보존하므로([[lorentz-group|로런츠 군]]의 (1)) 이 벡터는 미래 시간꼴이고 길이가 같다.

**(7)의 증명.** $z$는 $P$에 대해 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]이므로 그 항목의 (1)에 의해 연속이다. $P$의 작은 구간 안에 점을 하나 더하면, 그 구간의 제한은 두 시간꼴 세계선으로 나뉘고 (1)에 의해 합은 바뀌지 않는다. $P$, $Q$가 둘 다 조건을 만족하면 $P$에 $Q$의 점을 하나씩 더해도, $Q$에 $P$의 점을 하나씩 더해도 $P \cup Q$에 이르므로 두 합은 같다. 마지막 문장은 $P = \{a, b\}$로 둔 것이다.
:::

## 예시와 반례

:::example[원을 도는 점]
$n = 2$, $r > 0$, $\Omega > 0$이고 $r\Omega < 1$일 때 $\mathbf{x}(t) = (r\cos(\Omega t), r\sin(\Omega t))$를 봅시다. 속력은 늘 $v = r\Omega$이므로 한 바퀴를 도는 동안의 고유시간은 $\frac{2\pi}{\Omega}\sqrt{1 - v^2}$입니다. 예시로 $v = \frac{3}{5}$로 잡으면 표준 관찰자의 시간의 $\frac{4}{5}$입니다.
:::

:::example[점점 빨라지는 점]
$n = 1$이고 $x(t) = \sqrt{1 + t^2}$이면 $x'(t) = t/\sqrt{1 + t^2}$이고 $1 - x'(t)^2 = 1/(1 + t^2)$입니다. 따라서 $0$에서 $t$까지의 고유시간은 $\int_0^t \frac{ds}{\sqrt{1 + s^2}} = \operatorname{arsinh} t$입니다([[hyperbolic-tangent-and-inverses|역쌍곡사인]]). $t = \frac{3}{4}$이면 $\ln 2$로 약 $0.69$입니다. 고유시간으로 매기면 $(\sinh \tau, \cosh \tau)$입니다.
:::

:::counterexample[빛을 따라가는 곡선은 고유시간으로 매길 수 없다]
$z(\lambda) = (\lambda, \lambda)$의 접벡터 $(1, 1)$은 빛꼴이고 $q$의 값이 $0$입니다. 이 곡선은 시간꼴 세계선이 아닙니다. 그래도 $\sqrt{-q(z')}$을 적분하면 늘 $0$이라서, (4)의 $s$가 상수가 되어 역함수가 없습니다.
:::

:::counterexample[식이 매끄러워도 시간꼴이 아닐 수 있다]
$n = 1$이고 $x(t) = t^2$이면 $x'(t) = 2t$입니다. $|t| < \frac{1}{2}$인 구간에서만 시간꼴 세계선이고, $t = \frac{1}{2}$에서 접벡터가 빛꼴이 됩니다. 시간꼴이라는 조건은 곡선의 모든 점에서 확인해야 합니다.
:::

## 확인 질문

:::check[두 세계선의 그림이 같은 점집합이면 고유시간도 같은가?]
$[a, b]$ 위의 시간꼴 세계선이라면 그렇습니다. 시간 성분이 순증가이므로 점마다 시각이 정해지고, (2)의 (i)에 의해 두 세계선은 같은 $\mathbf{x}(t)$를 다르게 매긴 것입니다. (3)에 의해 고유시간이 같습니다.
:::

:::check[고유시간의 값 $\tau = 5$는 그 자체로 뜻이 있는가?]
시작점을 정해야 뜻이 있습니다. (4)의 (ii)에 의해 고유시간으로 매긴 매개변수에는 상수를 더할 수 있습니다. 뜻이 있는 것은 두 점 사이의 차입니다.
:::
