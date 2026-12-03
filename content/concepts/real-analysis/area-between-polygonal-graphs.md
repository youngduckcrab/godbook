---
title: 꺾은선으로 둘러싸인 넓이
title_en: Area Bounded by Polygonal Graphs
aliases: [삼각형의 넓이 공식, 신발끈 공식, 꺾은선을 따른 선적분, shoelace formula, area of a triangle, area of a polygon]
kind: theorem
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "선분 곡선 σ_{p,q} 를 따른 −y dx + x dy 의 적분은 p₁q₂ − q₁p₂ 이고, 꺾은선을 따른 적분은 이 값들의 합이다. 위아래 그래프가 조각마다 일차함수인 세로 단순 영역의 경계 곡선열을 따른 선적분은 꼭짓점을 잇는 꺾은선을 따른 선적분과 같아서 넓이가 꼭짓점 좌표의 식(신발끈 공식)으로 주어진다. 꼭짓점이 p, q, r 인 삼각형은 조르당 가측이고 넓이가 ½|p₁q₂ − q₁p₂ + q₁r₂ − r₁q₂ + r₁p₂ − p₁r₂| 이다."
requires: [set, subset, function, real-number-arithmetic, absolute-value, real-function-space, finite-sum-of-reals, open-set-in-metric-space, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-and-line-integrals, partition-of-an-interval, continuously-differentiable, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, simple-regions-in-the-plane, area-as-line-integral, antiderivative-and-integral-of-power, additivity-of-the-integral, linearity-of-the-integral]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6.1소절 Exercises, Exercise 10.6.5 (p.133)"
    checked: original
    note: "출처 Exercise 10.6.5 는 그린 정리를 써서 꼭짓점이 (x₁, y₁), (x₂, y₂), (x₃, y₃) 인 삼각형의 넓이가 ½|x₁y₂ + x₂y₃ + x₃y₁ − y₁x₂ − y₂x₃ − y₃x₁| 임을 보이라 하고 'See previous exercise' 를 힌트로 든다. (4)의 (iv)가 이 식이다(p = (x₁, y₁), q = (x₂, y₂), r = (x₃, y₃) 으로 두면 D 가 절댓값 안의 식과 같다). 이 항목은 (4)의 넓이를 세로 단순 영역의 넓이 공식으로 직접 구하고, 그린 정리를 거치는 길은 (3)으로 진술해 예시 '꼭짓점이 $(0, 0)$, $(1, 2)$, $(3, 1)$인 삼각형'에서 두 값을 맞춰 본다."
  - ref: lebl-basic-analysis-2
    loc: "8.2.3소절 Determinants, 본문 (p.28)"
    checked: original
    note: "출처는 행렬식을 소개하는 문단에서 A ∈ L(ℝ²) 이면 단위 정사각형의 상 A([0, 1]²) 의 넓이가 |det(A)| 라고 적는다(Figure 8.3). (4)의 (i)의 D = (q₁ − p₁)(r₂ − p₂) − (r₁ − p₁)(q₂ − p₂) 는 q − p, r − p 를 열로 갖는 행렬의 행렬식과 같은 식이다."
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Example 9.2.13 (p.77)"
    checked: original
    note: "출처 Example 9.2.13 은 단위원을 한 번 도는 γ 와 두 번 도는 β 를 따른 −y dx + x dy 의 적분을 계산해 2π 와 4π 를 얻는다. 반례 '나비넥타이 모양의 꺾은선'도 닫힌 곡선열을 따른 이 적분의 절반이 그 곡선열이 둘러싼 넓이와 다른 경우이다."
  - ref: lebl-basic-analysis-2
    loc: "9.2.3소절 Path integral of a function, Example 9.2.18 (p.80)"
    checked: original
    note: "출처 Example 9.2.18 은 두 점을 잇는 선분을 γ(t) = (1 − t)x + ty (0 ≤ t ≤ 1) 로 매개화하고 γ′(t) = y − x 로 그 길이를 구한다. (1)의 증명은 같은 매개화(선분 곡선 σ_{p,q})와 같은 도함수로 −y dx + x dy 의 적분을 계산한다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 출처 대목 Example 9.2.13과 10.6.5 직접 검색, 선분 적분 공식 재계산). 경계 경우의 설명 문장 4건과 근거 표기 4건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$의 원소 $(x, y)$, 표기 $\int_\Gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 것이고, $p \in \mathbb{R}^2$의 첫째, 둘째 좌표를 $p_1$, $p_2$로 쓴다. $\int_\Gamma -y\,dx + x\,dy$는 [[area-as-line-integral|선적분으로 구하는 넓이]]의 것, 곧 $P(x, y) = -y$, $Q(x, y) = x$로 정한 함수 $P, Q : \mathbb{R}^2 \to \mathbb{R}$의 $\int_\Gamma P\,dx + Q\,dy$이다. 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)의 것이고, 꺾은선은 [[chain-of-curves|곡선열]]의 (5)의 것이다. 세로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. 유한 합은 [[finite-sum-of-reals]]의 것이다.

1. (선분) $p, q \in \mathbb{R}^2$이면
   $$
   \int_{\sigma_{p,q}} -y\,dx + x\,dy = p_1 q_2 - q_1 p_2
   $$
   이다.
2. (꺾은선) $M$이 자연수이고 $0 \le i \le M$인 정수 $i$마다 $v_i \in \mathbb{R}^2$가 정해져 있으며, $v_i$의 첫째, 둘째 좌표를 $x_i$, $y_i$로 쓰자. $v_0, \dots, v_M$을 차례로 잇는 꺾은선 $\Pi$에서
   $$
   \begin{aligned}
   &\int_\Pi -y\,dx + x\,dy \\
   &\quad = \sum_{i=1}^{M} (x_{i-1} y_i - x_i y_{i-1})
   \end{aligned}
   $$
   이다.
3. (그래프가 조각마다 일차함수인 세로 단순 영역) $a < b$이고 $T$가 점이 $a_0, \dots, a_m$인 $[a, b]$의 분할이며, $f, g : [a, b] \to \mathbb{R}$가 $[a, b]$의 모든 $x$에서 $f(x) \le g(x)$를 만족하고, $1 \le i \le m$이고 $a_{i-1} \le x \le a_i$이면
   $$
   \begin{aligned}
   &f(x) = f(a_{i-1}) \\
   &\quad + (x - a_{i-1})(a_i - a_{i-1})^{-1} \\
   &\qquad \cdot \bigl(f(a_i) - f(a_{i-1})\bigr)
   \end{aligned}
   $$
   이고 $g$도 같은 꼴이라 하자. 그러면 $(a, b, T, f, g)$는 세로 단순 영역의 자료이다. 그 영역을 $K$, 경계 곡선열을 $\Gamma$라 하고, $0 \le i \le m$에서 $v_i = (a_i, f(a_i))$, $0 \le j \le m$에서 $v_{m+1+j} = (a_{m-j}, g(a_{m-j}))$, 그리고 $v_{2m+2} = v_0$으로 두어 $v_0, \dots, v_{2m+2}$를 차례로 잇는 꺾은선을 $\Pi$라 하자. $\Pi$는 $v_0$에서 $v_0$으로 가는 닫힌 곡선열이다.
   - (i) $U$가 $K \subseteq U$인 $\mathbb{R}^2$의 열린집합이면 $\Pi$는 $U$ 안의 곡선열이고, $U$ 위의 모든 벡터장 $G$에서 $\int_\Gamma G = \int_\Pi G$이다.
   - (ii) $v_i$의 첫째, 둘째 좌표를 $x_i$, $y_i$로 쓰면
     $$
     \begin{aligned}
     &\operatorname{vol}(K) \\
     &= \frac{1}{2} \sum_{i=1}^{2m+2} \bigl(x_{i-1} y_i \\
     &\qquad - x_i y_{i-1}\bigr)
     \end{aligned}
     $$
     이다.
4. (삼각형) $p, q, r \in \mathbb{R}^2$에 대하여
   $$
   \begin{aligned}
   S = \{&t_1 p + t_2 q + t_3 r : \\
   &t_1, t_2, t_3 \ge 0, \\
   &t_1 + t_2 + t_3 = 1\}
   \end{aligned}
   $$
   을 **꼭짓점이 $p$, $q$, $r$인 삼각형**이라 하고
   $$
   \begin{aligned}
   D = {}&p_1 q_2 - q_1 p_2 + q_1 r_2 \\
   &- r_1 q_2 + r_1 p_2 - p_1 r_2
   \end{aligned}
   $$
   로 둔다. $S$, $D$는 이 항목 안의 이름이다. 복소해석 강의의 닫힌 삼각형은 $\mathbb{C}$의 부분집합이고 이 $S$와 다른 집합이다.
   - (i) $D = (q_1 - p_1)(r_2 - p_2) - (r_1 - p_1)(q_2 - p_2)$이고, (2)에 의해 $D$는 $p, q, r, p$를 차례로 잇는 꺾은선을 따른 $-y\,dx + x\,dy$의 적분이다. $p$, $q$, $r$ 가운데 두 점을 맞바꾸면 $S$는 그대로이고 $D$는 $-D$가 된다.
   - (ii) $p_1 = q_1 = r_1$이면 $D = 0$이고, $S$는 부피가 $0$인 집합이며 조르당 가측이고 $\operatorname{vol}(S) = 0$이다.
   - (iii) $p_1 \le q_1 \le r_1$이고 $p_1 < r_1$이라 하자. $[p_1, r_1]$ 위의 함수 $h$, $w$를
     $$
     \begin{aligned}
     &h(x) = p_2 + (x - p_1) \\
     &\quad \cdot (r_1 - p_1)^{-1}(r_2 - p_2)
     \end{aligned}
     $$
     와, $p_1 \le x \le q_1$이고 $p_1 < q_1$이면 $w(x) = (x - p_1)(q_1 - p_1)^{-1}$, $q_1 \le x \le r_1$이고 $q_1 < r_1$이면 $w(x) = (r_1 - x)(r_1 - q_1)^{-1}$로 정하고(두 식이 모두 적용되는 점은 $x = q_1$뿐이고 거기서 둘 다 $1$이다), $\delta = q_2 - h(q_1)$로 둔다. $\delta \ge 0$이면 $f = h$, $g = h + \delta w$, $\delta < 0$이면 $f = h + \delta w$, $g = h$로 두고, $T$를 $p_1 < q_1 < r_1$이면 $\{p_1, q_1, r_1\}$, 아니면 $\{p_1, r_1\}$로 둔다. 그러면 $(p_1, r_1, T, f, g)$는 세로 단순 영역의 자료이고, 그 영역은 $S$이며, $\delta(r_1 - p_1) = -D$이다. $h$, $w$, $\delta$는 이 번호 안의 이름이다.
   - (iv) 모든 $p, q, r \in \mathbb{R}^2$에서 $S$는 조르당 가측이고
     $$
     \operatorname{vol}(S) = \frac{1}{2} \lvert D \rvert
     $$
     이다.
:::

:::english
1. For $p, q \in \mathbb{R}^2$, $\int_{\sigma_{p,q}} -y\,dx + x\,dy = p_1 q_2 - q_1 p_2$.
2. If $\Pi$ is the polygonal chain through $v_0, \dots, v_M$ with $v_i = (x_i, y_i)$, then $\int_\Pi -y\,dx + x\,dy = \sum_{i=1}^{M} (x_{i-1} y_i - x_i y_{i-1})$.
3. Let $(a, b, T, f, g)$ be data with $f \le g$ and with $f$ and $g$ affine on each subinterval of $T$. Then it is vertically simple data, and with $v_i = (a_i, f(a_i))$ for $0 \le i \le m$, $v_{m+1+j} = (a_{m-j}, g(a_{m-j}))$ for $0 \le j \le m$ and $v_{2m+2} = v_0$, the polygonal chain $\Pi$ through these points is closed, (i) $\int_\Gamma G = \int_\Pi G$ for every vector field $G$ on an open set $U \supseteq K$, and (ii) $\operatorname{vol}(K) = \frac{1}{2} \sum_{i=1}^{2m+2} (x_{i-1} y_i - x_i y_{i-1})$.
4. Let $S$ be the triangle with vertices $p, q, r$ (the set of convex combinations) and $D = p_1 q_2 - q_1 p_2 + q_1 r_2 - r_1 q_2 + r_1 p_2 - p_1 r_2$. (i) $D = (q_1 - p_1)(r_2 - p_2) - (r_1 - p_1)(q_2 - p_2)$ is the integral of $-y\,dx + x\,dy$ along the polygonal chain $p, q, r, p$, and swapping two vertices changes $D$ to $-D$. (ii) If $p_1 = q_1 = r_1$, then $D = 0$ and $S$ has content zero. (iii) If $p_1 \le q_1 \le r_1$ and $p_1 < r_1$, then $S$ is the vertically simple region of explicit data built from the line $h$ through $p$, $r$ and a tent function $w$, and $\delta(r_1 - p_1) = -D$ with $\delta = q_2 - h(q_1)$. (iv) In every case $S$ is Jordan measurable and $\operatorname{vol}(S) = \frac{1}{2}\lvert D \rvert$.
:::

## 직관

선분 하나를 따른 $-y\,dx + x\,dy$의 적분은 두 끝점의 좌표로 곧장 계산됩니다. 선분 위에서 이 피적분함수가 상수이기 때문입니다((1)의 증명). 그러면 꺾은선을 따른 적분은 끝점 좌표의 합이 되고((2)), [[area-as-line-integral|선적분으로 구하는 넓이]]의 (2)가 넓이를 이 적분의 절반으로 주므로, 경계가 꺾은선인 영역의 넓이는 꼭짓점의 좌표만으로 정해집니다. 이 식을 흔히 신발끈 공식이라 부릅니다. 꼭짓점의 좌표를 두 줄로 적고 엇갈려 곱하는 모양이 신발끈을 닮아서입니다.

(3)은 이것을 세로 단순 영역에서 정확히 말한 것입니다. 경계 곡선열의 그래프 조각이 선분이면 그 조각을 선분 곡선으로 바꿔도 적분이 같고, 그래서 경계 곡선열 대신 꼭짓점을 잇는 꺾은선을 따라 적분해도 됩니다. 꼭짓점의 목록 $v_0, \dots, v_{2m+2}$에는 같은 점이 이어서 두 번 나올 수 있는데(예를 들어 $f(b) = g(b)$이면 $v_m = v_{m+1}$), 그 자리의 항은 $x_{i-1} y_i - x_i y_{i-1} = 0$이라 넓이에 아무것도 더하지 않습니다.

(4)는 삼각형의 넓이입니다. $D$는 $q - p$와 $r - p$를 열로 갖는 행렬의 행렬식과 같은 식이고, 세 점이 한 직선 위에 있지 않을 때 꼭짓점을 시계 반대 방향으로 늘어놓으면 양수, 시계 방향이면 음수가 됩니다. 넓이는 그 절댓값의 절반입니다. 세 꼭짓점이 한 직선 위에 있으면(세 점이 같거나 두 점이 같은 경우도 포함한다) $D = 0$이고 삼각형은 선분이나 점이라 넓이가 $0$입니다.

## 증명

:::idea
(1)은 선분 곡선 위에서 피적분함수가 상수임을 계산하는 것이고, (2)는 꺾은선을 따른 적분이 선분들의 적분의 합이라는 것입니다. (3)은 그래프 조각과 세로 변을 하나씩 선분 곡선으로 바꾸는 것입니다. (4)는 꼭짓점을 첫째 좌표의 크기순으로 늘어놓은 뒤, 아래와 위가 일차함수와 천막 모양 함수인 세로 단순 영역으로 삼각형을 쓰고 넓이 공식 $\int (g - f)$를 계산합니다.
:::

:::proof
**1의 증명.** [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)에 의해 $t \in [0, 1]$에서 $\sigma_{p,q}(t) = (p_1 + t(q_1 - p_1),\ p_2 + t(q_2 - p_2))$이고 $\sigma_{p,q}'(t) = q - p$이다. $P$, $Q$는 $\mathbb{R}^2$ 위의 연속함수이고 $\mathbb{R}^2$는 열린집합이며([[open-set-in-metric-space]]의 (1)) $\sigma_{p,q}$는 $\mathbb{R}^2$ 안의 곡선이다. [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 (i)에 의해 $\int_{\sigma_{p,q}} -y\,dx + x\,dy$는 $t$에서의 값이
$$
\begin{aligned}
&-\bigl(p_2 + t(q_2 - p_2)\bigr)(q_1 - p_1) \\
&\quad + \bigl(p_1 + t(q_1 - p_1)\bigr)(q_2 - p_2)
\end{aligned}
$$
인 함수의 $[0, 1]$ 위의 적분이다. $t$가 붙은 두 항 $-t(q_2 - p_2)(q_1 - p_1)$과 $t(q_1 - p_1)(q_2 - p_2)$는 서로 지워지므로 이 값은 모든 $t$에서
$$
\begin{aligned}
&-p_2(q_1 - p_1) + p_1(q_2 - p_2) \\
&\quad = p_1 q_2 - q_1 p_2
\end{aligned}
$$
이다. 이 상수를 $c$라 하면 $t$에서의 값이 $ct$인 함수는 [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 도함수가 값이 $c$인 상수함수이므로, [[antiderivative-and-integral-of-power|거듭제곱의 원시함수와 적분]]의 (2)에 의해 적분은 $c \cdot 1 - c \cdot 0 = c$이다. 따라서 (1)이 성립한다.

**2의 증명.** $\Pi = (\sigma_{v_0, v_1}, \dots, \sigma_{v_{M-1}, v_M})$이고([[chain-of-curves|곡선열]]의 (5)), 곡선열을 따른 선적분은 정의([[vector-field-and-line-integral|벡터장의 선적분]])에 의해 곡선마다의 선적분의 합이다. (1)에 의해 $i$번째 항은 $x_{i-1} y_i - x_i y_{i-1}$이다.

**3의 증명.** $1 \le i \le m$에서 $f$를 $[a_{i-1}, a_i]$로 제한한 $f_i$는 $f_i(x) = \mu x + k$ 꼴($\mu = (a_i - a_{i-1})^{-1}(f(a_i) - f(a_{i-1}))$, $k = f(a_{i-1}) - \mu a_{i-1}$)이므로 [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 연속미분가능하고, $g_i$도 그렇다. $f \le g$이므로 $(a, b, T, f, g)$는 세로 단순 영역의 자료이다. $v_{2m+2} = v_0$이므로 $\Pi$는 $v_0$에서 $v_0$으로 가는 닫힌 곡선열이다.

이제 $U$가 $K \subseteq U$인 열린집합이고 $G$가 $U$ 위의 벡터장이라 하자. $0 \le i \le m$에서 $w_i = (a_i, g(a_i))$로 두면 $v_{m+1+j} = w_{m-j}$이다. 경계 곡선열은
$$
\begin{aligned}
\Gamma = \bigl(&\beta_1, \dots, \beta_m,\ \lambda_b, \\
&\theta_m^-, \dots, \theta_1^-,\ \lambda_a^-\bigr)
\end{aligned}
$$
이고 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (4)에 의해 $U$ 안의 곡선열이다. $\Gamma$와 $\Pi$는 모두 곡선이 $2m + 2$개이므로, 번호가 같은 곡선끼리 적분이 같음을 보이면 된다.

- $1 \le i \le m$: $x \in [a_{i-1}, a_i]$이면 $\beta_i(x) = (x, f(x))$이고 가정에 의해
  $$
  \begin{aligned}
  &\beta_i(x) = v_{i-1} + (x - a_{i-1}) \\
  &\quad \cdot (a_i - a_{i-1})^{-1}(v_i - v_{i-1})
  \end{aligned}
  $$
  이다(첫째 좌표는 $a_{i-1} + (x - a_{i-1}) = x$이다). $\beta_i$는 $U$ 안의 곡선이므로 [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (3)에 의해 $\sigma_{v_{i-1}, v_i}$는 상이 $\beta_i$와 같아 $U$ 안의 곡선이고 $\int_{\beta_i} G = \int_{\sigma_{v_{i-1}, v_i}} G$이다. 이것이 $\Pi$의 $i$번째 곡선이다.
- $m + 1$번째: $v_m = (b, f(b))$, $v_{m+1} = w_m = (b, g(b))$이므로 $\Pi$의 $m + 1$번째 곡선 $\sigma_{v_m, v_{m+1}}$은 $\lambda_b$ 자체이다.
- $1 \le j \le m$인 $j$에 대하여 $m + 1 + j$번째: $i = m + 1 - j$로 두면 $\Gamma$의 곡선은 $\theta_i^-$이고 $\Pi$의 곡선은 $\sigma_{v_{m+j}, v_{m+1+j}} = \sigma_{w_i, w_{i-1}}$이다. 첫째 경우와 같이 다시 매기기와 선적분의 (3)에 의해 $\int_{\theta_i} G = \int_{\sigma_{w_{i-1}, w_i}} G = -\int_{\sigma_{w_i, w_{i-1}}} G$이며, $\sigma_{w_i, w_{i-1}} = (\sigma_{w_{i-1}, w_i})^-$([[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (4))는 $\sigma_{w_{i-1}, w_i}$와 상이 같아 $U$ 안의 곡선이다. [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\int_{\theta_i^-} G = -\int_{\theta_i} G = \int_{\sigma_{w_i, w_{i-1}}} G$이다.
- $2m + 2$번째: $v_{2m+1} = w_0 = (a, g(a))$, $v_{2m+2} = v_0 = (a, f(a))$이므로 $\sigma_{v_{2m+1}, v_{2m+2}} = \sigma_{(a, g(a)),\, (a, f(a))} = \lambda_a^-$이다.

곡선열을 따른 선적분은 곡선마다의 선적분의 합이므로 $\int_\Gamma G = \int_\Pi G$이고 $\Pi$는 $U$ 안의 곡선열이다. 이것이 (i)이다.

(ii): $U = \mathbb{R}^2$와 $P(x, y) = -y$, $Q(x, y) = x$로 만든 벡터장 $G$에 (i)을 쓰면 $\int_\Gamma -y\,dx + x\,dy = \int_\Pi -y\,dx + x\,dy$이다. [[area-as-line-integral|선적분으로 구하는 넓이]]의 (3)에 의해 왼쪽의 절반이 $\operatorname{vol}(K)$이고, (2)에 의해 오른쪽은 $\sum_{i=1}^{2m+2} (x_{i-1} y_i - x_i y_{i-1})$이다.

**4의 증명.** (i): 오른쪽을 전개하면
$$
\begin{aligned}
&q_1 r_2 - q_1 p_2 - p_1 r_2 + p_1 p_2 \\
&\quad - r_1 q_2 + r_1 p_2 + p_1 q_2 - p_1 p_2
\end{aligned}
$$
이고 $p_1 p_2$가 지워져 $D$가 된다. $v_0 = p$, $v_1 = q$, $v_2 = r$, $v_3 = p$로 (2)를 쓰면 합은 $(p_1 q_2 - q_1 p_2) + (q_1 r_2 - r_1 q_2) + (r_1 p_2 - p_1 r_2) = D$이다. 두 점을 맞바꾸어도 $S$의 정의에서 $t_1$, $t_2$, $t_3$의 이름만 바뀌므로 $S$는 그대로이다. $D$는 세 묶음 $p_1 q_2 - q_1 p_2$, $q_1 r_2 - r_1 q_2$, $r_1 p_2 - p_1 r_2$의 합이고, 각 묶음은 두 점을 맞바꾸면 부호만 바뀐다. $p$와 $q$를 맞바꾸면 첫 묶음은 부호가 바뀌고, 둘째와 셋째 묶음은 서로의 부호를 바꾼 것으로 바뀐다(둘째 묶음이 $p_1 r_2 - r_1 p_2$, 셋째 묶음이 $r_1 q_2 - q_1 r_2$가 된다). 그래서 $D$는 $-D$가 된다. $q$와 $r$, $p$와 $r$을 맞바꿀 때도 같다.

(ii): $p_1 = q_1 = r_1 = c$라 하자. (i)의 식에서 $q_1 - p_1 = r_1 - p_1 = 0$이므로 $D = 0$이다. $\rho = \lvert p_2 \rvert + \lvert q_2 \rvert + \lvert r_2 \rvert$로 두면, $S$의 점 $z = t_1 p + t_2 q + t_3 r$은 $z_1 = (t_1 + t_2 + t_3)c = c$이고, $0 \le t_k \le 1$이므로 $\lvert z_2 \rvert \le t_1 \lvert p_2 \rvert + t_2 \lvert q_2 \rvert + t_3 \lvert r_2 \rvert \le \rho$이다. 그래서 $S$는 $(c, -\rho)$와 $(c, \rho)$가 정하는 닫힌 상자([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]])에 포함되고, 이 상자는 첫째 자리의 두 끝이 같아 퇴화 닫힌 상자이다. [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)와 (i)에 의해 $S$는 부피가 $0$이고, [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 조르당 가측이며 $\operatorname{vol}(S) = 0$이다.

(iii): $p_1 \le q_1 \le r_1$, $p_1 < r_1$이라 하자. 먼저 $w$를 살핀다. $x < q_1$이면 $p_1 \le x$이므로 $p_1 < q_1$이고 첫째 식이 적용되며, $x > q_1$이면 $q_1 < r_1$이고 둘째 식이 적용되고, $x = q_1$에서는 적용되는 식이 모두 $1$을 준다. 그래서 $w$는 잘 정해지고, $[p_1, r_1]$의 모든 $x$에서 $0 \le w(x) \le 1$이며 $w(q_1) = 1$이다.

*자료.* $T$는 [[partition-of-an-interval|구간의 분할]]의 (5)(또는 $T = \{p_1, r_1\}$이면 (4))에 의해 $[p_1, r_1]$의 분할이고, 그 점은 $p_1 < q_1 < r_1$이면 $p_1, q_1, r_1$, 아니면 $p_1, r_1$이다. $h$는 $\mu x + k$ 꼴이고, $T$의 작은 구간마다 $w$를 제한한 것도 그 꼴이다($p_1 < q_1 < r_1$이 아니면 작은 구간은 $[p_1, r_1]$ 하나이고, $p_1 = q_1$이면 $w$는 둘째 식, $q_1 = r_1$이면 첫째 식 하나로 정해진다). 따라서 [[continuously-differentiable|연속미분가능한 함수]]의 (4)와 (3)에 의해 $f$와 $g$는 $T$에 대해 조각마다 연속미분가능하다. $w \ge 0$이므로 $\delta \ge 0$이면 $g - f = \delta w \ge 0$이고, $\delta < 0$이면 $g - f = -\delta w \ge 0$이다. 그래서 $(p_1, r_1, T, f, g)$는 세로 단순 영역의 자료이고, 어느 경우에도
$$
g - f = \lvert \delta \rvert\, w
$$
이다.

*한 가지 계산.* $h(p_1) = p_2$, $h(r_1) = r_2$이다. $t_1, t_2, t_3$가 실수이고 $t_1 + t_2 + t_3 = 1$이며 $x = t_1 p_1 + t_2 q_1 + t_3 r_1$이면, $h(x) = A + Bx$ 꼴($B = (r_1 - p_1)^{-1}(r_2 - p_2)$, $A = p_2 - B p_1$)이므로
$$
\begin{aligned}
h(x) &= t_1 h(p_1) + t_2 h(q_1) + t_3 h(r_1) \\
&= t_1 p_2 + t_2 h(q_1) + t_3 r_2
\end{aligned}
$$
이다. 따라서 $t_1 p_2 + t_2 q_2 + t_3 r_2 = h(x) + t_2 \delta$이다. 곧 $z = t_1 p + t_2 q + t_3 r$이면
$$
z_2 = h(z_1) + t_2 \delta
$$
이다.

*$S \subseteq K$.* $K$를 자료 $(p_1, r_1, T, f, g)$의 세로 단순 영역이라 하고, $z = t_1 p + t_2 q + t_3 r$이 $S$의 점이라 하자($t_k \ge 0$, $t_1 + t_2 + t_3 = 1$). $x = z_1$이라 하면 $p_1 = (t_1 + t_2 + t_3)p_1 \le x \le (t_1 + t_2 + t_3) r_1 = r_1$이다. $0 \le t_2 \le w(x)$를 보이자. $x = q_1$이면 $w(x) = 1 \ge t_2$이다. $x < q_1$이면 $p_1 < q_1$이고
$$
\begin{aligned}
x - p_1 &= t_2(q_1 - p_1) + t_3(r_1 - p_1) \\
&\ge t_2(q_1 - p_1)
\end{aligned}
$$
이므로 $t_2 \le (x - p_1)(q_1 - p_1)^{-1} = w(x)$이다. $x > q_1$이면 $q_1 < r_1$이고 $r_1 - x = t_1(r_1 - p_1) + t_2(r_1 - q_1) \ge t_2(r_1 - q_1)$이므로 $t_2 \le w(x)$이다. 이제 $z_2 = h(x) + t_2 \delta$이므로, $\delta \ge 0$이면 $h(x) \le z_2 \le h(x) + \delta w(x)$, $\delta < 0$이면 $h(x) + \delta w(x) \le z_2 \le h(x)$이다. 어느 경우에도 $f(x) \le z_2 \le g(x)$이므로 $z \in K$이다.

*$K \subseteq S$.* $(x, y) \in K$라 하자. $\delta = 0$이면 $f = g = h$이므로 $y = h(x)$이다. $t_2 = 0$, $t_3 = (x - p_1)(r_1 - p_1)^{-1}$, $t_1 = 1 - t_3$으로 두면 $p_1 \le x \le r_1$에서 셋 모두 $0$ 이상이고, $t_1 p_1 + t_3 r_1 = p_1 + t_3(r_1 - p_1) = x$이며 한 가지 계산에 의해 둘째 좌표는 $h(x) = y$이다. $\delta \ne 0$이면 $t_2 = (y - h(x))\delta^{-1}$로 둔다. $y$가 $h(x)$와 $h(x) + \delta w(x)$ 사이에 있으므로 $0 \le t_2 \le w(x) \le 1$이다. 이어서
$$
\begin{aligned}
t_3 &= \bigl(x - p_1 - t_2(q_1 - p_1)\bigr) \\
&\qquad \cdot (r_1 - p_1)^{-1}, \\
t_1 &= 1 - t_2 - t_3
\end{aligned}
$$
으로 둔다. $t_3 \ge 0$은 $x - p_1 \ge t_2(q_1 - p_1)$과 같다: $x < q_1$이면 $t_2 \le w(x) = (x - p_1)(q_1 - p_1)^{-1}$에서, $x \ge q_1$이면 $x - p_1 \ge q_1 - p_1 \ge t_2(q_1 - p_1)$에서 나온다. $t_1 \ge 0$은 $t_2 + t_3 \le 1$, 곧 양변에 $r_1 - p_1$을 곱해 정리한 $t_2(r_1 - q_1) \le r_1 - x$와 같다: $x > q_1$이면 $t_2 \le w(x) = (r_1 - x)(r_1 - q_1)^{-1}$에서, $x \le q_1$이면 $r_1 - x \ge r_1 - q_1 \ge t_2(r_1 - q_1)$에서 나온다. $z = t_1 p + t_2 q + t_3 r$의 첫째 좌표는 $p_1 + t_2(q_1 - p_1) + t_3(r_1 - p_1) = x$이고, 한 가지 계산에 의해 둘째 좌표는 $h(x) + t_2 \delta = y$이다. 그래서 $(x, y) \in S$이다.

*$\delta(r_1 - p_1) = -D$.* $h(q_1) = p_2 + (q_1 - p_1)(r_1 - p_1)^{-1}(r_2 - p_2)$이므로
$$
\begin{aligned}
\delta(r_1 - p_1) &= (q_2 - p_2)(r_1 - p_1) \\
&\quad - (q_1 - p_1)(r_2 - p_2)
\end{aligned}
$$
이고, (i)에 의해 이것은 $-D$이다.

(iv): $p_1$, $q_1$, $r_1$이 모두 같으면 (ii)이다. 아니면 세 점 가운데 첫째 좌표가 가장 작은 점 하나를 $p'$, 나머지 둘 가운데 첫째 좌표가 큰 쪽(같으면 아무쪽)을 $r'$, 남은 점을 $q'$으로 두면 $p'_1 \le q'_1 \le r'_1$이고, 세 첫째 좌표가 모두 같지는 않으므로 $p'_1 < r'_1$이다. $(p', q', r')$은 $(p, q, r)$에서 두 점 맞바꾸기를 두 번 이하 한 것이므로, (i)에 의해 $p', q', r'$로 만든 삼각형은 $S$이고 그 $D$는 $D$ 또는 $-D$이다. 그래서 처음부터 $p_1 \le q_1 \le r_1$, $p_1 < r_1$이라 해도 된다. (iii)과 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)에 의해 $S$는 조르당 가측이고
$$
\operatorname{vol}(S) = \int_{p_1}^{r_1} (g - f) = \int_{p_1}^{r_1} \lvert \delta \rvert\, w
$$
이다. $p_1 < q_1$이면 $[p_1, q_1]$에서 값이 $(x - p_1)^2 \bigl(2(q_1 - p_1)\bigr)^{-1}$인 함수는 연속미분가능한 함수의 (3), (4)에 의해 도함수가 $w$이므로 [[antiderivative-and-integral-of-power|거듭제곱의 원시함수와 적분]]의 (2)에 의해 $\int_{p_1}^{q_1} w = \tfrac{1}{2}(q_1 - p_1)$이다. 같은 방법으로 $q_1 < r_1$이면 값이 $-(r_1 - x)^2 \bigl(2(r_1 - q_1)\bigr)^{-1}$인 함수로 $\int_{q_1}^{r_1} w = \tfrac{1}{2}(r_1 - q_1)$이다. [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)(작은 구간이 하나이면 그 하나)에 의해 $\int_{p_1}^{r_1} w = \tfrac{1}{2}(r_1 - p_1)$이고, [[linearity-of-the-integral|적분의 선형성]]에 의해
$$
\begin{aligned}
\operatorname{vol}(S) &= \tfrac{1}{2} \lvert \delta \rvert (r_1 - p_1) \\
&= \tfrac{1}{2} \lvert \delta (r_1 - p_1) \rvert = \tfrac{1}{2} \lvert D \rvert
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[꼭짓점이 $(0, 0)$, $(1, 2)$, $(3, 1)$인 삼각형]
$p = (0, 0)$, $q = (1, 2)$, $r = (3, 1)$로 둡시다. 첫째 좌표가 $0 \le 1 \le 3$이므로 (4)의 (iii)을 그대로 쓸 수 있습니다. $h(x) = x/3$이고 $\delta = 2 - h(1) = 5/3 \ge 0$이므로 $f = h$, $g = h + \tfrac{5}{3} w$이며, $w(x) = x$($0 \le x \le 1$), $w(x) = (3 - x)/2$($1 \le x \le 3$)입니다.
$$
\begin{aligned}
D &= 0 \cdot 2 - 1 \cdot 0 + 1 \cdot 1 \\
&\quad - 3 \cdot 2 + 3 \cdot 0 - 0 \cdot 1 = -5
\end{aligned}
$$
이므로 (4)의 (iv)에 의해 넓이는 $\tfrac{1}{2} \lvert -5 \rvert = \tfrac{5}{2}$이고, 실제로 $\delta(r_1 - p_1) = \tfrac{5}{3} \cdot 3 = 5 = -D$입니다.

같은 넓이를 (3)의 그린 정리 쪽 길로 다시 구해 봅시다. $f$와 $g$는 $T = \{0, 1, 3\}$의 작은 구간마다 일차함수이고 $f(0) = 0$, $f(1) = \tfrac{1}{3}$, $f(3) = 1$, $g(0) = 0$, $g(1) = 2$, $g(3) = 1$입니다. (3)의 꼭짓점은
$$
\begin{aligned}
&v_0 = (0, 0),\ v_1 = (1, \tfrac{1}{3}),\ v_2 = (3, 1), \\
&v_3 = (3, 1),\ v_4 = (1, 2),\ v_5 = (0, 0), \\
&v_6 = (0, 0)
\end{aligned}
$$
이고, 항 $x_{i-1} y_i - x_i y_{i-1}$은 $i = 1, \dots, 6$에서 차례로 $0$, $1 - 1 = 0$, $3 - 3 = 0$, $6 - 1 = 5$, $0$, $0$입니다. 합이 $5$이므로 (3)의 (ii)에 의해 넓이는 $\tfrac{5}{2}$이고 두 값이 맞습니다. $v_1$은 $p$와 $r$을 잇는 선분 위의 점이라 처음 두 항의 합 $0$이 $p$, $r$ 사이의 항 $p_1 r_2 - r_1 p_2 = 0$과 같습니다.
:::

:::counterexample[나비넥타이 모양의 꺾은선]
$(0, 0)$, $(1, 1)$, $(1, 0)$, $(0, 1)$, $(0, 0)$을 차례로 잇는 꺾은선 $\Pi$를 생각합시다. (2)에 의해
$$
\begin{aligned}
&\int_\Pi -y\,dx + x\,dy \\
&\quad = 0 + (0 - 1) + (1 - 0) + 0 = 0
\end{aligned}
$$
입니다. 그런데 이 꺾은선의 두 선분은 $(\tfrac{1}{2}, \tfrac{1}{2})$에서 엇갈려서 꼭짓점이 $(0, 0)$, $(0, 1)$, $(\tfrac{1}{2}, \tfrac{1}{2})$인 삼각형과 $(\tfrac{1}{2}, \tfrac{1}{2})$, $(1, 1)$, $(1, 0)$인 삼각형을 둘러싸고, (4)의 (iv)에 의해 두 삼각형의 넓이는 모두 $\tfrac{1}{4}$입니다(두 경우 모두 $D = -\tfrac{1}{2}$). 왼쪽 삼각형은 시계 반대 방향으로, 오른쪽 삼각형은 시계 방향으로 돌아서 두 몫이 지워진 것입니다.

(3)의 (ii)가 넓이를 준다고 말하는 것은 꼭짓점이 세로 단순 영역의 자료에서 정해진 순서로 놓일 때입니다. 아무 닫힌 꺾은선의 꼭짓점을 넣은 식의 절반이 그 꺾은선이 둘러싼 넓이인 것은 아닙니다.
:::

## 확인 질문

:::check[$T = \{0, 2\}$, $f = 0$, $g(x) = 1 + x/2$인 사다리꼴의 넓이를 (3)으로 구하면?]
꼭짓점은 $v_0 = (0, 0)$, $v_1 = (2, 0)$, $v_2 = (2, 2)$, $v_3 = (0, 1)$, $v_4 = (0, 0)$이고 항은 차례로 $0$, $4$, $2$, $0$입니다. 넓이는 $\tfrac{1}{2} \cdot 6 = 3$이고, 세로 단순 영역의 넓이 공식 $\int_0^2 (1 + x/2)\,dx = 2 + 1 = 3$과 맞습니다.
:::

:::check[꼭짓점이 $(0, 0)$, $(1, 1)$, $(3, 3)$이면 넓이는?]
$D = (0 - 0) + (3 - 3) + (0 - 0) = 0$이므로 넓이는 $0$입니다. (4)의 (iii)으로 보면 $h(x) = x$, $\delta = 1 - h(1) = 0$이라 $f = g = h$이고, 삼각형은 $(0, 0)$과 $(3, 3)$을 잇는 선분입니다. 이것은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (9)와도 맞습니다.
:::
