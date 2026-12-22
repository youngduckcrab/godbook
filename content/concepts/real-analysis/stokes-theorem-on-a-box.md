---
title: 상자 위의 스토크스 정리
title_en: Stokes' Theorem on a Box
aliases: [포함 입방체의 스토크스 정리, 상자의 발산 정리, 편도함수의 상자 위의 적분, divergence theorem on a box]
kind: theorem
field: real-analysis
msc: ["58A10", "26B20"]
level: undergrad
summary: "상자 위에서 한 좌표에 대한 편도함수를 적분하면 그 좌표의 두 면 위의 적분의 차가 된다는 것을 반복 적분과 미적분의 기본정리로 증명한다. 이것을 모으면 상자 위의 외미분의 적분이 경계 위의 적분과 같고, 벡터장의 말로 하면 발산의 적분이 면마다의 유량을 부호를 붙여 더한 것과 같다."
requires: [set, subset, function, function-composition, mathematical-induction, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, metric-space-examples, continuous-map, composition-of-continuous-maps, continuous-function, derivative, riemann-integral, fundamental-theorem-of-calculus-first-form, standard-basis, euclidean-metric-on-rn, open-set-in-metric-space, rn-identifications-and-concatenation, partial-derivative, continuously-differentiable-map, closed-box-in-rn, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, riemann-integral-on-a-box-in-low-dimensions, fubini-theorem-on-a-box, iterated-integrals-on-a-box, basis-of-alternating-forms, differential-form, exterior-derivative, curl-free-vector-field, vector-fields-and-forms, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, boundary-of-a-cube]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "2. Stokes' Theorem, 1절, Theorem 1.1 과 증명 (p.13–14)"
    checked: original
    note: "반공간 위의 콤팩트 받침 (n − 1)-형식에서 같은 정리를 증명한다. 형식을 dx_i 하나를 뺀 곱들의 합으로 쓰고, i번째 좌표로 먼저 적분해 한 변수의 기본정리를 쓰는 순서가 (1)–(3)의 증명과 같다. 출처는 콤팩트 받침을 쓰므로 한 면만 남고, 이 항목은 상자의 두 면을 모두 남긴다."
  - ref: hulak-stokes-singular-cubes
    loc: "3.3절 Boundary Integral (p.10); 4절 Box Stokes: Main Theorem, Theorem 4.1, Theorem 4.2 (p.10–11); 6절 Dimensional Specializations (p.12)"
    checked: original
    note: "상자의 경계 위의 적분을 면마다의 적분의 합으로 적고, 상자 위의 발산 꼴의 정리에서 스토크스 정리를 얻는다. (4)의 등식이 출처의 발산 꼴에 해당한다. 6절은 구간에서 미적분의 기본정리, 직사각형에서 P dx + Q dy 의 등식, 일반 차원에서 발산의 등식을 특별한 경우로 적고, 직사각형의 경계의 적분을 네 변의 적분으로 나눈다. 예시 '직사각형에서 양쪽을 계산하기'의 네 변의 계산과 부호가 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$k$는 자연수이고 $\mathbb{R}^k$에 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $T \subseteq \mathbb{R}^k$은 $a$와 $b$가 정하는 비퇴화 [[closed-box-in-rn|닫힌 상자]]이고, $O$는 $T$를 포함하는 $\mathbb{R}^k$의 [[open-set-in-metric-space|열린집합]]이다. 포함 입방체 $i_T$는 [[cube-in-rn|k-입방체]]의 (5), 형식은 [[differential-form|미분형식]], $\int_{i_T}$는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]], 사슬 위의 적분은 [[chain-of-cubes|입방체 사슬]]의 것이다. $k \ge 2$일 때의 좌표 끼워 넣기 $j_{i,\sigma}$와 상자 $T_{\hat{\imath}} \subseteq \mathbb{R}^{k-1}$, 면과 경계 $\partial i_T$는 [[boundary-of-a-cube|입방체의 경계]]의 것이다. $I_i = \{1, \dots, k\} - \{i\}$이고 $dx_{I_i}$는 [[basis-of-alternating-forms|교대형식의 기저]]의 것이다($k = 1$이면 $dx_{I_1} = dx_\emptyset = 1$이다).

1. (편도함수의 적분) $i \in \{1, \dots, k\}$라 하자.
   - (i) $k \ge 2$이고 $f : T \to \mathbb{R}$가 연속이면, $s \in T_{\hat{\imath}}$에서의 값이 $\int_{a_i}^{b_i} f(j_{i,t}(s))\,dt$인 함수 $T_{\hat{\imath}} \to \mathbb{R}$는 연속이고
     $$
     \begin{aligned}
     &\int_T f \\
     &\ = \int_{T_{\hat{\imath}}} \Bigl( \int_{a_i}^{b_i} f(j_{i,t}(s))\,dt \Bigr)\,ds
     \end{aligned}
     $$
     이다. 곧 어느 좌표든 하나를 먼저 적분해도 된다.
   - (ii) $h : O \to \mathbb{R}$가 연속미분가능하면, $k \ge 2$일 때
     $$
     \begin{aligned}
     &\int_T \partial_ih \\
     &\ = \int_{T_{\hat{\imath}}} \bigl( h(j_{i,b_i}(s)) \\
     &\qquad\qquad - h(j_{i,a_i}(s)) \bigr)\,ds
     \end{aligned}
     $$
     이고, $k = 1$일 때 $\int_T \partial_1h = h(b_1e_1) - h(a_1e_1)$이다.
2. (면 위의 적분) $k \ge 2$이고 $h_1, \dots, h_k : O \to \mathbb{R}$가 연속이며 $\eta = \sum_{i=1}^{k} h_i\,dx_{I_i}$이면
   $$
   \begin{aligned}
   \int_{(i_T)_i^+} \eta &= \int_{T_{\hat{\imath}}} h_i(j_{i,b_i}(s))\,ds, \\
   \int_{(i_T)_i^-} \eta &= \int_{T_{\hat{\imath}}} h_i(j_{i,a_i}(s))\,ds
   \end{aligned}
   $$
   이다. 곧 $i$번째 좌표를 묶은 면에는 $h_i$만 남는다.
3. (상자 위의 스토크스 정리) $\eta$가 $O$ 위의 연속미분가능한 $(k - 1)$-형식이면
   $$
   \int_{i_T} d\eta = \int_{\partial i_T} \eta
   $$
   이다. $d\eta$는 [[exterior-derivative|외미분]]이다.
4. (발산으로 쓴 꼴) $F$가 $O$ 위의 연속미분가능한 벡터장이면
   $$
   \int_T \operatorname{div} F = \int_{\partial i_T} {\operatorname{fl}_F}
   $$
   이다. $\operatorname{div} F$와 유량 형식 ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $k \ge 2$이면 두 값은
   $$
   \begin{aligned}
   \sum_{i=1}^{k} \int_{T_{\hat{\imath}}} \bigl( &F_i(j_{i,b_i}(s)) \\
   &- F_i(j_{i,a_i}(s)) \bigr)\,ds
   \end{aligned}
   $$
   와 같고, $k = 1$이면 $F_1(b_1e_1) - F_1(a_1e_1)$이다.
:::

:::english
$k$ is a natural number, $T \subseteq \mathbb{R}^k$ is the nondegenerate closed box determined by $a$ and $b$, and $O \subseteq \mathbb{R}^k$ is an open set containing $T$. For $k \ge 2$, the insertion $j_{i,\sigma}$ and the box $T_{\hat{\imath}} \subseteq \mathbb{R}^{k-1}$ are those of the entry on the boundary of a cube; $I_i = \{1, \dots, k\} - \{i\}$, and $dx_{I_1} = 1$ if $k = 1$.

1. (Integrals of partial derivatives) Let $i \in \{1, \dots, k\}$. (i) If $k \ge 2$ and $f : T \to \mathbb{R}$ is continuous, then the function with value $\int_{a_i}^{b_i} f(j_{i,t}(s))\,dt$ at $s$ is continuous on $T_{\hat{\imath}}$, and $\int_T f = \int_{T_{\hat{\imath}}} (\int_{a_i}^{b_i} f(j_{i,t}(s))\,dt)\,ds$; any one coordinate may be integrated first. (ii) If $h : O \to \mathbb{R}$ is continuously differentiable, then $\int_T \partial_ih = \int_{T_{\hat{\imath}}} (h(j_{i,b_i}(s)) - h(j_{i,a_i}(s)))\,ds$ for $k \ge 2$, and $\int_T \partial_1h = h(b_1e_1) - h(a_1e_1)$ for $k = 1$.
2. (Integrals over the faces) If $k \ge 2$, $h_1, \dots, h_k : O \to \mathbb{R}$ are continuous and $\eta = \sum_{i=1}^{k} h_i\,dx_{I_i}$, then $\int_{(i_T)_i^+} \eta = \int_{T_{\hat{\imath}}} h_i(j_{i,b_i}(s))\,ds$ and $\int_{(i_T)_i^-} \eta = \int_{T_{\hat{\imath}}} h_i(j_{i,a_i}(s))\,ds$.
3. (Stokes' theorem on a box) If $\eta$ is a continuously differentiable $(k-1)$-form on $O$, then $\int_{i_T} d\eta = \int_{\partial i_T} \eta$.
4. (Divergence form) If $F$ is a continuously differentiable vector field on $O$, then $\int_T \operatorname{div} F = \int_{\partial i_T} {\operatorname{fl}_F}$. For $k \ge 2$ both sides equal $\sum_{i=1}^{k} \int_{T_{\hat{\imath}}} (F_i(j_{i,b_i}(s)) - F_i(j_{i,a_i}(s)))\,ds$, and for $k = 1$ they equal $F_1(b_1e_1) - F_1(a_1e_1)$.
:::

## 직관

한 변수의 기본정리는 구간 안에서 일어난 변화를 모두 더하면 두 끝값의 차가 된다고 말합니다. 상자에서도 좌표 하나만 움직이는 선분마다 같은 일이 일어납니다. $\partial_ih$를 $i$번째 좌표로 먼저 적분하면 선분마다 두 끝값의 차가 남고, 그것을 나머지 좌표로 적분하면 마주 보는 두 면 위의 적분의 차가 됩니다. 이것이 (1)의 (ii)입니다.

$(k - 1)$-형식 $\eta$에는 계수함수가 $k$개 있습니다. $h_i\,dx_{I_i}$에는 $dx_i$가 없습니다. $i$번째 좌표를 묶은 면에서는 나머지 좌표가 모두 움직이므로 $h_i\,dx_{I_i}$가 값을 내지만, 다른 좌표를 묶은 면에서는 $dx_{I_i}$의 한 자리가 움직이지 않는 좌표라 $0$이 됩니다. 그래서 계수함수마다 자기 짝인 두 면만 만납니다. 외미분의 부호 $(-1)^{i-1}$과 경계의 부호 $(-1)^{i-1}$이 같으므로 모두 더하면 (3)이 됩니다.

형식이 연속미분가능하다는 가정은 $\partial_ih_i$를 적분하고 기본정리를 쓰는 데 필요합니다. 상자를 포함하는 열린집합에서 정의되었다는 가정은 상자의 가장자리에서도 편도함수를 말할 수 있게 합니다.

## 증명

:::idea
반복 적분의 정리는 마지막 좌표를 먼저 적분하는 꼴이므로, 이웃한 좌표를 맞바꾸며 $i$번째 좌표를 뒤로 보낸다. 그다음은 선분마다의 기본정리와, 면에서 형식의 값을 읽는 계산이다.
:::

:::hint
- (1)의 (i)이 $i + 1$에서 모든 상자에 대해 성립한다고 하고 $i$에서 보이자. $i$번째와 $(i + 1)$번째 좌표를 맞바꾸면 $j_{i+1,t}(s)$는 어느 점이 되는가?
- (2)에서 면 $(i_T)_i^+$의 편도함수들은 $e_1, \dots, e_k$ 가운데 무엇인가?
:::

:::proof
**1의 증명.** (i) $i = k$에서 시작해 $i$를 하나씩 줄이며, 모든 비퇴화 닫힌 상자 $T$와 연속인 $f$에 대하여 보인다.

$i = k$이면 $j_{k,t}(s) = s \frown te_1$이고 $T = T_{\hat{k}} \frown \{te_1 : a_k \le t \le b_k\}$이므로 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)이다.

$1 \le i < k$이고 $i + 1$에서 성립한다고 하자. $\tau$를 $i$번째와 $(i + 1)$번째 좌표를 맞바꾸는 사상 $\tau_{i,i+1}$이라 하자. 상자 위의 반복 적분의 (3)의 (i), (ii)에 의해 $\tau \circ \tau$는 항등함수이고 $T' = \tau(T)$는 $\tau(a)$와 $\tau(b)$가 정하는 비퇴화 닫힌 상자이다. $T'$의 $(i + 1)$번째 변은 $a_i$에서 $b_i$까지이고, $\tau(a)$에서 $(i + 1)$번째 값을 뺀 점은 $a$에서 $i$번째 값을 뺀 점과 같으므로($b$도 같다) $T'$에서 $(i + 1)$번째 변을 뺀 상자는 $T_{\hat{\imath}}$이다. 또
$$
\begin{aligned}
&j_{i+1,t}(s) \\
&\ = (s_1, \dots, s_i, t, s_{i+1}, \dots, s_{k-1})
\end{aligned}
$$
에서 두 좌표를 맞바꾸면 $\tau(j_{i+1,t}(s)) = j_{i,t}(s)$이다. $h = f \circ \tau : T' \to \mathbb{R}$는 연속이고 $h \circ \tau = f$이므로, 같은 (3)의 (iv)와 $T'$, $h$, $i + 1$에 쓴 가정에 의해
$$
\begin{aligned}
\int_T f &= \int_{T'} h \\
&= \int_{T_{\hat{\imath}}} \Bigl( \int_{a_i}^{b_i} h(j_{i+1,t}(s))\,dt \Bigr)\,ds \\
&= \int_{T_{\hat{\imath}}} \Bigl( \int_{a_i}^{b_i} f(j_{i,t}(s))\,dt \Bigr)\,ds
\end{aligned}
$$
이고 안쪽 적분은 $s$의 연속함수이다.

(ii) $h$가 연속미분가능하므로 $\partial_ih$는 연속이다([[continuously-differentiable-map|연속미분가능한 사상]]의 (1)). $k \ge 2$이고 $s \in T_{\hat{\imath}}$라 하자. $j_{i,t}(s) = j_{i,0}(s) + te_i$이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (2)에 의해 $t$에서의 값이 $h(j_{i,t}(s))$인 $[a_i, b_i]$ 위의 함수는 미분가능하고 도함수는 $\partial_ih(j_{i,t}(s))$이며, 이것은 $t$의 연속함수이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
&\int_{a_i}^{b_i} \partial_ih(j_{i,t}(s))\,dt \\
&\quad = h(j_{i,b_i}(s)) - h(j_{i,a_i}(s))
\end{aligned}
$$
이고, (i)을 $f = \partial_ih|_T$에 쓰면 된다. $k = 1$이면 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)에 의해 $\int_T \partial_1h = \int_{a_1}^{b_1} \partial_1h(te_1)\,dt$이고, 같은 두 정리를 $t$에서의 값이 $h(te_1)$인 함수에 쓴다.

**2의 증명.** $\sigma$가 $b_i$나 $a_i$라 하자. 입방체의 경계의 (1)에 의해 $s$에서의 값이 $j_{i,\sigma}(s)$인 면의 $q$번째 편도함수는 $q < i$이면 $e_q$, $q \ge i$이면 $e_{q+1}$이다. 곧 $I_i$의 원소 $l$을 커지는 순서로 늘어놓은 $e_l$들이다. 교대형식의 기저의 (2)에 의해 이 벡터들에서 $dx_{I_i}$의 값은 $1$이고, $m \ne i$이면 $dx_{I_m}$의 값은 $0$이다. 따라서 $\eta$의 피적분함수는 $h_i(j_{i,\sigma}(s))$이다.

**3의 증명.** $k = 1$이면 $\eta$는 연속미분가능한 함수이고 $d\eta = (\partial_1\eta)\,dx_1$이므로, [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (iii)과 (1)의 (ii)에 의해
$$
\begin{aligned}
\int_{i_T} d\eta &= \int_T \partial_1\eta \\
&= \eta(b_1e_1) - \eta(a_1e_1)
\end{aligned}
$$
이고, 이것은 $0$-입방체 위의 적분의 정의에 의해 $\int_{\partial i_T} \eta$이다.

$k \ge 2$이면 [[exterior-derivative|외미분]]의 (5)에 의해 $\eta = \sum_{i=1}^{k} h_i\,dx_{I_i}$인 연속미분가능한 $h_1, \dots, h_k$가 있고 $d\eta = \bigl(\sum_{i=1}^{k} (-1)^{i-1}\partial_ih_i\bigr)\,dx_1 \wedge \cdots \wedge dx_k$이다. 입방체 위의 적분의 (7)의 (iii)과 적분의 선형성에 의해, 그리고 차례로 (1)의 (ii)와 (2)에 의해
$$
\begin{aligned}
&\int_{i_T} d\eta = \sum_{i=1}^{k} (-1)^{i-1} \int_T \partial_ih_i \\
&= \sum_{i=1}^{k} (-1)^{i-1} \int_{T_{\hat{\imath}}} \bigl( h_i(j_{i,b_i}(s)) \\
&\qquad\qquad\qquad - h_i(j_{i,a_i}(s)) \bigr)\,ds \\
&= \sum_{i=1}^{k} (-1)^{i-1} \Bigl( \int_{(i_T)_i^+} \eta \\
&\qquad\qquad\qquad - \int_{(i_T)_i^-} \eta \Bigr) \\
&= \int_{\partial i_T} \eta
\end{aligned}
$$
이다.

**4의 증명.** 벡터장과 형식의 (1)의 (ii)에 의해 ${\operatorname{fl}_F}$는 연속미분가능하고, (3)에 의해 $d({\operatorname{fl}_F}) = (\operatorname{div} F)\,dx_1 \wedge \cdots \wedge dx_k$이므로 $\int_{i_T} d({\operatorname{fl}_F}) = \int_T \operatorname{div} F$이다. 여기에 이 정리의 (3)을 쓴다. ${\operatorname{fl}_F} = \sum_{i=1}^{k} (-1)^{i-1}F_i\,dx_{I_i}$이므로 (2)에서 $h_i = (-1)^{i-1}F_i$이고, 경계의 부호 $(-1)^{i-1}$과 곱해져 $1$이 된다. $k = 1$이면 ${\operatorname{fl}_F}$는 함수 $F_1$이다.
:::

## 예시와 반례

:::example[직사각형에서 양쪽을 계산하기]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 2,\ 0 \le t_2 \le 1\}$이고 $\eta = x_1x_2\,dx_1 + x_1^2\,dx_2$라 합시다. $d\eta = (2x_1 - x_1)\,dx_1 \wedge dx_2$이므로
$$
\int_{i_T} d\eta = \int_0^2 u\,du \cdot 1 = 2
$$
입니다. 경계에서는 오른쪽 변에서 $\int_0^1 4\,dt = 4$, 왼쪽 변에서 $0$, 위 변에서 $\int_0^2 t\,dt = 2$, 아래 변에서 $0$이고
$$
\int_{\partial i_T} \eta = 4 - 0 - 2 + 0 = 2
$$
로 같습니다.
:::

:::example[정육면체에서 나가는 양]
$T = \{t \in \mathbb{R}^3 : 0 \le t_1, t_2, t_3 \le 1\}$이고 $F(x) = (x_1^2,\ x_2x_3,\ x_1)$이라 합시다. $\operatorname{div} F(x) = 2x_1 + x_3$이고 적분은 $1 + \frac{1}{2} = \frac{3}{2}$입니다. (4)의 합에서는 $i = 1$이 $1 - 0 = 1$, $i = 2$가 $\int_{T_{\hat{2}}} s_2\,ds - 0 = \frac{1}{2}$, $i = 3$이 $0$이어서 역시 $\frac{3}{2}$입니다. $F_3 = x_1$은 $0$이 아니지만 바닥으로 들어온 만큼 천장으로 나갑니다.
:::

:::counterexample[상자 안의 한 점에서 정해지지 않는 벡터장]
$F(x) = (1/x_1,\ 0)$을 $x_1 \ne 0$에서 정하고 $T = \{t \in \mathbb{R}^2 : -1 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$이라 합시다. $\operatorname{div} F(x) = -1/x_1^2$은 정해지는 곳마다 음수인데, 오른쪽 변의 값에서 왼쪽 변의 값을 뺀 것은 $1 - (-1) = 2$로 양수입니다. $F$는 $T$를 포함하는 열린집합 위의 벡터장이 아니므로 (4)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[(1)의 (i)을 증명할 때 왜 i번째 좌표를 마지막 좌표와 한 번에 맞바꾸지 않는가?]
한 번에 맞바꾸면 나머지 좌표의 순서가 달라지기 때문입니다. $k = 3$, $i = 1$에서 첫째와 셋째를 맞바꾸면 $(s_1, s_2, t)$는 $(t, s_2, s_1)$이 되고, 이것은 $j_{1,t}(s) = (t, s_1, s_2)$가 아닙니다. 이웃끼리 두 번 맞바꾸면 $(s_1, s_2, t)$, $(s_1, t, s_2)$, $(t, s_1, s_2)$로 순서가 지켜집니다.
:::

:::check[η 의 계수가 상수이면 (3)은 무엇을 말하는가?]
상수 형식의 외미분은 $0$이므로 왼쪽이 $0$입니다. 오른쪽에서는 (2)에 의해 마주 보는 두 면의 적분이 같은 수이고 부호가 반대라 지워집니다. 바람이 어디서나 똑같이 불면 상자로 들어온 양과 나간 양이 같다는 말입니다.
:::
