---
title: 닫힌 형식의 적분과 변형
title_en: Integrals of Closed Forms under Deformation
aliases: [입방체의 변형, 닫힌 형식의 적분의 불변성, 닫힌 형식과 호모토피, deformation of cubes, homotopy invariance of integrals of closed forms]
kind: theorem
field: real-analysis
msc: ["58A10", "58C35", "26B20"]
level: undergrad
summary: "k-입방체를 움직여 다른 k-입방체로 옮기는 과정을 (k + 1)-입방체 하나로 나타내고, 닫힌 형식의 두 적분의 차가 옆면의 적분만으로 정해진다는 것을 스토크스 정리로 증명한다. 가장자리를 움직이지 않거나 마주 보는 옆면이 같으면 적분이 변하지 않는다. 별 모양 열린집합에서는 경계의 적분만으로 닫힌 형식의 적분이 정해진다."
requires: [euclidean-metric-on-rn, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, boundary-of-a-cube, closed-and-exact-forms, closed-box-in-rn, open-set-in-metric-space, boundary, curl-free-vector-field, star-shaped-open-set-in-rn, stokes-theorem, integrals-over-cubes-and-known-integrals, poincare-lemma-for-forms, angle-form-is-not-exact, real-number-arithmetic, order-properties-of-reals, function, image-and-preimage]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "2. Stokes' Theorem, 2절 뒤의 Exercise 9, Exercise 10 (p.16); 5. de Rham Cohomology, 3절 Integration over a fiber and the Poincare Lemma, Theorem 3.3 (p.37)"
    checked: original
    note: "Exercise 9 는 경계가 없는 콤팩트이고 방향이 있는 n차원 다양체 X 에서 Y 로 가는 호모토픽한 두 사상으로 Y 의 닫힌 n-형식을 당겨 적분한 값이 같음을 보이게 하고, Theorem 3.3 은 호모토픽한 두 사상이 코호몰로지에 같은 사상을 준다고 진술한다. 이 항목은 다양체를 쓰지 않고, 가장자리가 있는 입방체에서 옆면의 적분을 남긴 등식 (2)로 진술한다. 경계가 없다는 가정의 자리에 (3)의 옆면에 대한 조건이 온다. Exercise 10 은 원에서 원점을 뺀 평면으로 가는 사상으로 각 형식을 당겨 적분하면 2π 에 감는 수를 곱한 값이 됨을 보이게 하며, 예시 '타원을 원으로 변형해 적분 하나를 계산하기'는 한 바퀴 도는 타원의 경우이다. 반례 '원점을 지나가는 변형'의 두 곡선은 감는 수가 1 과 0 인 경우이고, 확인 질문 '(3)의 (i)에서 가장자리만 고정하고 안쪽은 마음대로 움직여도 되는가?'도 같은 1-형식을 쓴다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, 연습문제, tex/diffgeo/stokes.tex:899–909"
    checked: original
    note: "중심이 같은 두 원 위에서 완전 1-형식의 적분이 같음을 보이게 하고, 원환을 그려 보라는 힌트를 준다. (4)의 (ii)에서 반지름만 바꾸는 변형을 잡은 경우와 같은 그림이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$k$, $n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 두 번 연속미분가능한 입방체와 그 정의역은 [[cube-in-rn|k-입방체]], 적분과 퇴화한 입방체는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]], 사슬과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], 끝 면 $H_i^+$, 시작 면 $H_i^-$, 경계 $\partial H$와 $T_{\hat{\imath}}$은 [[boundary-of-a-cube|입방체의 경계]], 닫힌 형식은 [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 것이다.

**입방체의 변형.** $S \subseteq \mathbb{R}^{k+1}$이 $a$와 $b$가 정하는 비퇴화 닫힌 상자([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]])이고 $H : S \to \mathbb{R}^n$이 두 번 연속미분가능한 $(k + 1)$-입방체라 하자. $T = S_{\hat{1}} \subseteq \mathbb{R}^k$은 $S$에서 첫째 변을 뺀 상자이다. $a_1 \le \tau \le b_1$이면 $t \in T$에서의 값이
$$
h_\tau(t) = H((\tau, t_1, \dots, t_k))
$$
인 사상 $h_\tau : T \to \mathbb{R}^n$은 $k$-입방체이고, $h_{a_1} = H_1^-$, $h_{b_1} = H_1^+$이다. $H$를 $H_1^-$에서 $H_1^+$로 가는 **입방체의 변형**(deformation of cubes)이라 하고, $i \in \{1, \dots, k\}$에서 $H_{i+1}^+$와 $H_{i+1}^-$를 이 변형의 **옆면**이라 한다. 첫째 좌표 $\tau$가 변형의 시각이다.

$U$는 $\mathbb{R}^n$의 열린집합([[open-set-in-metric-space]])이고 $H(S) \subseteq U$이며 $\omega$는 $U$ 위의 닫힌 $k$-형식이라 하자. 다음이 성립한다.

1. (변형의 경계) $\partial H$는 사슬
   $$
   \begin{aligned}
   &H_1^+ - H_1^- \\
   &\ + \sum_{i=1}^{k} \bigl((-1)^iH_{i+1}^+ \\
   &\qquad\qquad - (-1)^iH_{i+1}^-\bigr)
   \end{aligned}
   $$
   이다. 입방체의 경계의 정의와 같이, 합은 항을 차례로 늘어놓은 것이다.
2. (적분의 차는 옆면이 정한다)
   $$
   \begin{aligned}
   &\int_{H_1^+} \omega - \int_{H_1^-} \omega \\
   &\ = \sum_{i=1}^{k} (-1)^{i-1}\Bigl(\int_{H_{i+1}^+} \omega \\
   &\qquad\qquad\qquad - \int_{H_{i+1}^-} \omega\Bigr)
   \end{aligned}
   $$
   이다.
3. (적분이 변하지 않는 경우) 모든 $i \in \{1, \dots, k\}$에서 $\int_{H_{i+1}^+} \omega = \int_{H_{i+1}^-} \omega$이면 $\int_{H_1^+} \omega = \int_{H_1^-} \omega$이다. 다음은 이 가정이 모든 닫힌 $k$-형식 $\omega$에서 성립하는 경우이다.
   - (i) (가장자리를 고정한 변형) $T$의 [[boundary|경계]] $\partial T$의 점 $t$마다 $h_\tau(t)$가 $\tau$에 따르지 않는다. 이때 옆면은 모두 퇴화한 입방체이다.
   - (ii) (마주 보는 옆면이 같은 변형) 모든 $i \in \{1, \dots, k\}$에서 $H_{i+1}^+ = H_{i+1}^-$이다.
   - (iii) $i \in \{1, \dots, k\}$마다 $H_{i+1}^+ = H_{i+1}^-$이거나 두 옆면이 모두 퇴화한 입방체이다.
4. ($k = 1$, 곡선의 말) $k = 1$이고 $F$가 $U$ 위의 [[curl-free-vector-field|회전이 없는 벡터장]]이라 하자. $a_2 \le t \le b_2$에서의 값이 $H((a_1, t))$, $H((b_1, t))$인 연속미분가능한 곡선을 $\gamma_0$, $\gamma_1$이라 하자. 다음 둘 가운데 하나가 성립하면 $\int_{\gamma_0} F = \int_{\gamma_1} F$이다.
   - (i) (두 끝점을 고정한 변형) $H((\tau, a_2))$와 $H((\tau, b_2))$가 $\tau$에 따르지 않는다.
   - (ii) (닫힌 곡선의 변형) $a_1 \le \tau \le b_1$인 모든 $\tau$에서 $H((\tau, a_2)) = H((\tau, b_2))$이다.
5. (별 모양이면 경계만 본다) $V$가 $\mathbb{R}^n$의 별 모양 열린집합([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]])이고 $\eta$가 $V$ 위의 닫힌 $k$-형식이며, $A$, $B$가 상이 $V$에 포함되는 두 번 연속미분가능한 $k$-입방체 사슬이라 하자.
   - (i) $\partial A$와 빈 사슬의 적분이 같으면 $\int_A \eta = 0$이다.
   - (ii) $\partial A$와 $\partial B$의 적분이 같으면 $\int_A \eta = \int_B \eta$이다.
:::

:::english
$k$, $n$ are natural numbers. Let $S \subseteq \mathbb{R}^{k+1}$ be the nondegenerate closed box determined by $a$ and $b$, let $H : S \to \mathbb{R}^n$ be a twice continuously differentiable $(k+1)$-cube, and let $T = S_{\hat{1}}$ be $S$ without its first side. For $a_1 \le \tau \le b_1$ the map $h_\tau(t) = H((\tau, t_1, \dots, t_k))$ is a $k$-cube on $T$, with $h_{a_1} = H_1^-$ and $h_{b_1} = H_1^+$. We call $H$ a **deformation of cubes** from $H_1^-$ to $H_1^+$, and $H_{i+1}^+$, $H_{i+1}^-$ ($1 \le i \le k$) its **side faces**. The first coordinate $\tau$ is the time of the deformation. Let $U \subseteq \mathbb{R}^n$ be open with $H(S) \subseteq U$ and let $\omega$ be a closed $k$-form on $U$.

1. (Boundary of a deformation) $\partial H$ is the chain $H_1^+ - H_1^- + \sum_{i=1}^{k} ((-1)^iH_{i+1}^+ - (-1)^iH_{i+1}^-)$, where the sum lists the terms in order.
2. (The side faces determine the difference) $\int_{H_1^+} \omega - \int_{H_1^-} \omega = \sum_{i=1}^{k} (-1)^{i-1}(\int_{H_{i+1}^+} \omega - \int_{H_{i+1}^-} \omega)$.
3. (When the integral does not change) If $\int_{H_{i+1}^+} \omega = \int_{H_{i+1}^-} \omega$ for all $i$, then $\int_{H_1^+} \omega = \int_{H_1^-} \omega$. The hypothesis holds for every closed $k$-form $\omega$ in the following cases: (i) for each $t$ in the boundary $\partial T$, $h_\tau(t)$ does not depend on $\tau$; then all side faces are degenerate; (ii) $H_{i+1}^+ = H_{i+1}^-$ for all $i$; (iii) for each $i$, either $H_{i+1}^+ = H_{i+1}^-$ or both side faces are degenerate.
4. (Curves, $k = 1$) Let $k = 1$, let $F$ be a curl-free vector field on $U$, and let $\gamma_0$, $\gamma_1$ be the curves with values $H((a_1, t))$, $H((b_1, t))$ for $a_2 \le t \le b_2$. Then $\int_{\gamma_0} F = \int_{\gamma_1} F$ if one of the following holds: (i) $H((\tau, a_2))$ and $H((\tau, b_2))$ do not depend on $\tau$; (ii) $H((\tau, a_2)) = H((\tau, b_2))$ for all $\tau$ with $a_1 \le \tau \le b_1$.
5. (On a star-shaped set only the boundary matters) Let $V \subseteq \mathbb{R}^n$ be a star-shaped open set, $\eta$ a closed $k$-form on $V$, and $A$, $B$ twice continuously differentiable chains of $k$-cubes with images in $V$. (i) If $\partial A$ and the empty chain have the same integrals, then $\int_A \eta = 0$. (ii) If $\partial A$ and $\partial B$ have the same integrals, then $\int_A \eta = \int_B \eta$.
:::

## 직관

고무줄을 못이 박힌 판 위에 놓고 천천히 움직인다고 생각해 봅시다. 고무줄이 지나간 자리는 띠 모양의 곡면이고, 그 곡면의 경계는 처음 고무줄, 마지막 고무줄, 그리고 두 끝점이 지나간 자취입니다. 닫힌 형식은 곡면의 경계에서 적분이 $0$이므로, 처음과 마지막의 적분의 차는 두 끝점의 자취에서만 나옵니다. 끝점을 붙잡고 있었다면 자취가 점이라 차가 없고, 고무줄이 고리라면 두 끝점의 자취가 같은 곡선이라 서로 지워집니다.

정리는 이 그림을 $k$차원의 조각에 옮긴 것입니다. 움직인 자리 전체가 $(k + 1)$-입방체 $H$이고, 스토크스 정리는 $H$의 상이 형식의 정의역 안에 있을 때만 쓸 수 있습니다. 고무줄이 못을 넘어가면 결론이 깨질 수 있는 까닭입니다. 못은 형식이 정의되지 않은 점입니다.

(2)의 부호는 옆면이 첫째가 아니라 $i + 1$째 좌표의 면이라는 데서 나옵니다. 경계의 정의에서 $i + 1$째 끝 면의 부호는 $(-1)^i$이고, 그것을 등식의 다른 쪽으로 옮기면 $(-1)^{i-1}$이 됩니다.

(5)에는 변형이 나오지 않습니다. 별 모양 열린집합에서는 닫힌 형식이 완전 형식이고, 완전 형식의 적분은 스토크스 정리에 의해 경계 위의 적분이기 때문입니다.

## 증명

:::idea
$\partial H$를 적고 스토크스 정리의 닫힌 형식에 대한 꼴을 쓴다. (3)은 옆면이 언제 사라지는지 보는 일이고, (5)는 푸앵카레 보조정리로 원시 형식을 만들어 스토크스 정리를 한 번 더 쓴다.
:::

:::hint
- $H_{i+1}^+$의 정의역의 첫째 좌표는 $H$의 몇째 좌표인가?
- (3)의 (i)에서 $T$의 $i$번째 좌표를 끝 값에 묶은 점은 $\partial T$의 점인가?
:::

:::proof
**1의 증명.** 입방체의 경계의 정의에서 $\partial H$는 $m = 1, \dots, k + 1$의 순서로 $(-1)^{m-1}H_m^+$와 $-(-1)^{m-1}H_m^-$를 늘어놓은 것이다. $m = 1$의 두 항이 $H_1^+ - H_1^-$이고, $m = i + 1$의 두 항의 계수는 $(-1)^i$와 $-(-1)^i$이다. $h_{a_1} = H_1^-$과 $h_{b_1} = H_1^+$은 시작 면과 끝 면의 정의이다. $a_1 \le \tau \le b_1$일 때 $h_\tau$는 $H$와 아핀 입방체 $t \in T$에 $(\tau, t_1, \dots, t_k)$를 짝짓는 사상의 합성이므로 [[cube-in-rn|k-입방체]]의 (5)와 (4)의 (ii)에 의해 $k$-입방체이다.

**2의 증명.** $H(S) \subseteq U$이고 $\omega$는 닫힌 형식이므로 [[stokes-theorem|스토크스 정리]]의 (3)의 (i)에 의해 $\int_{\partial H} \omega = 0$이다. (1)에 의해
$$
\begin{aligned}
0 = {}&\int_{H_1^+} \omega - \int_{H_1^-} \omega \\
&+ \sum_{i=1}^{k} (-1)^i\Bigl(\int_{H_{i+1}^+} \omega \\
&\qquad\qquad\quad - \int_{H_{i+1}^-} \omega\Bigr)
\end{aligned}
$$
이다. 합을 옮기고 $-(-1)^i = (-1)^{i-1}$을 쓴다.

**3의 증명.** 첫 문장은 (2)에서 오른쪽의 괄호가 모두 $0$이라는 말이다. (iii)이면 $i$마다 두 옆면의 적분은 같은 입방체 위의 적분이거나, 입방체 위의 적분의 (4)의 (i)에 의해 둘 다 $0$이다. (ii)는 (iii)의 특별한 경우이다.

(i) $i \in \{1, \dots, k\}$이고 $\sigma$가 $a_{i+1}$이거나 $b_{i+1}$이라 하자. 해당하는 옆면의 $s \in S_{\widehat{i+1}}$에서의 값은, $s$의 $i$번째 값과 $i + 1$번째 값 사이($i = k$이면 맨 뒤)에 $\sigma$를 끼워 넣은 점에서 $H$의 값이다. 끼워 넣은 점의 첫째 좌표는 $s_1$이고, 나머지 좌표로 된 점 $t \in T$는 $t_i = \sigma$이다. $T$의 $i$번째 변의 끝 값이 $a_{i+1}$과 $b_{i+1}$이므로 [[boundary-of-a-cube|입방체의 경계]]의 (3)을 포함 입방체 $i_T$에 쓰면 $t \in \partial T$이다. 따라서 옆면의 값 $h_{s_1}(t)$는 가정에 의해 $s_1$에 따르지 않는다. $t$는 $s_2, \dots, s_k$만으로 정해지므로 옆면은 첫째 좌표에 따라 값이 바뀌지 않는 $k$-입방체이고, 입방체 위의 적분의 (4)의 (iii)에 의해 퇴화한 입방체이다. (iii)을 쓴다.

**4의 증명.** [[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (1)의 (ii)에 의해 $\gamma_0$, $\gamma_1$은 연속미분가능한 곡선이고 $\overline{\gamma_0} = H_1^-$, $\overline{\gamma_1} = H_1^+$이다. $F$가 회전이 없으므로 닫힌 형식과 완전 형식의 (5)의 (ii)에 의해 ${\operatorname{wk}_F}$는 닫힌 $1$-형식이다. $H_2^-(\tau e_1) = H((\tau, a_2))$이고 $H_2^+(\tau e_1) = H((\tau, b_2))$이므로, (i)이면 두 옆면은 상수 입방체라 퇴화하고 (ii)이면 두 옆면이 같다. (3)의 (iii)에 의해 $\int_{H_1^+} {\operatorname{wk}_F} = \int_{H_1^-} {\operatorname{wk}_F}$이고, 입방체 위의 적분과 이미 아는 적분의 (2)로 선적분으로 옮긴다.

**5의 증명.** $V$가 $p$에 대해 별 모양이라 하자. $k \ge 1$이므로 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (3)과 (1)의 (ii)에 의해 $\zeta = {\operatorname{K}_p}\eta$는 $V$ 위의 연속미분가능한 $(k - 1)$-형식이고 $d\zeta = \eta$이다. (i)은 스토크스 정리의 (3)의 (ii)를, (ii)는 (3)의 (iii)을 $\zeta$에 쓴 것이다.
:::

## 예시와 반례

:::example[타원을 원으로 변형해 적분 하나를 계산하기]
$\alpha$, $\beta$가 양수일 때 타원 $\gamma(t) = (\alpha\cos t, \beta\sin t)$($0 \le t \le 2\pi$)를 단위원으로 옮기는 변형
$$
\begin{aligned}
H((\tau, t)) = (&((1 - \tau)\alpha + \tau)\cos t, \\
&((1 - \tau)\beta + \tau)\sin t)
\end{aligned}
$$
($0 \le \tau \le 1$)를 생각합시다. 두 계수 $(1 - \tau)\alpha + \tau$와 $(1 - \tau)\beta + \tau$가 양수이고 $\cos t$와 $\sin t$가 함께 $0$이 되지 않으므로 $H$의 상에 원점이 없습니다. $H((\tau, 0)) = H((\tau, 2\pi))$이므로 (3)의 (ii)의 변형입니다. [[angle-form-is-not-exact|각 형식은 완전 형식이 아니다]]의 (1)에 의해 각 형식 $\vartheta$는 원점을 뺀 평면 위의 닫힌 형식이므로, 타원 위의 적분은 단위원 위의 적분 $2\pi$와 같습니다. 타원에서 식을 적으면
$$
\begin{aligned}
&\int_0^{2\pi} \frac{\alpha\beta}{\alpha^2(\cos t)^2 + \beta^2(\sin t)^2}\,dt \\
&\quad = 2\pi
\end{aligned}
$$
입니다. 원시함수를 찾지 않고 얻은 값입니다.
:::

:::example[넓어지는 정사각형에서 옆면이 내는 몫]
$S = \{s \in \mathbb{R}^3 : 0 \le s_1, s_2, s_3 \le 1\}$에서 $H(s) = (s_2(1 + s_1), s_3)$이라 하고 $\omega = dx_1 \wedge dx_2$라 합시다. $H_1^-$는 변의 길이가 $1$인 정사각형, $H_1^+$는 가로가 $2$이고 세로가 $1$인 직사각형을 주므로 두 적분은 $1$과 $2$입니다. $\mathbb{R}^2$의 $2$-형식은 모두 닫힌 형식인데도 적분이 바뀌었습니다. 움직인 오른쪽 변이 그 차를 냅니다. $H_2^+(s) = (1 + s_1, s_2)$의 적분은 $1$이고, $H_2^-(s) = (0, s_2)$와 $H_3^+(s) = (s_2(1 + s_1), 1)$, $H_3^-(s) = (s_2(1 + s_1), 0)$의 적분은 $0$입니다. (2)의 오른쪽은 $(1 - 0) - (0 - 0) = 1$입니다.
:::

:::counterexample[원점을 지나가는 변형]
$0 \le \tau \le 1$, $0 \le t \le 2\pi$에서 $H((\tau, t)) = (3\tau + \cos t, \sin t)$라 합시다. 단위원을 오른쪽으로 $3$만큼 밀고 가는 변형이고, 모든 $\tau$에서 닫힌 곡선입니다. 처음 곡선에서 각 형식 $\vartheta$의 적분은 $2\pi$입니다. 마지막 곡선은 별 모양 열린집합인 잘린 평면 $\mathbb{R}^2 - \{(a, 0) : a \le 0\}$ 안의 닫힌 곡선이고 거기서 $\vartheta$는 완전 형식이므로(각 형식은 완전 형식이 아니다의 (3)) 적분이 $0$입니다. 두 값이 다른 것은 $H((1/3, \pi)) = (0, 0)$이라 $H$의 상이 $\vartheta$의 정의역에 포함되지 않기 때문입니다.
:::

## 확인 질문

:::check[닫힌 형식이 아닌 ω 에서는 두 끝의 적분의 차가 무엇이 되는가?]
$\omega$가 연속미분가능하기만 하면 $\int_{\partial H} \omega = \int_H d\omega$이므로 (2)의 오른쪽에 $\int_H d\omega$가 더해집니다. 이를테면 $H((\tau, t)) = \tau(\cos t, \sin t)$($0 \le \tau \le 1$, $0 \le t \le 2\pi$)는 원점에 머무는 상수 곡선을 단위원으로 옮기고, 옆면 둘은 같습니다. $\omega = x_1\,dx_2$의 적분은 $0$에서 $\pi$로 바뀌고, 그 차 $\pi$는 $H$가 쓸고 간 원판의 넓이입니다.
:::

:::check[(3)의 (i)에서 가장자리만 고정하고 안쪽은 마음대로 움직여도 되는가?]
$H$의 상이 $U$ 안에 있으면 됩니다. 별 모양이 아닌 $U$에서는 이 조건을 빠뜨릴 수 없습니다. 위쪽 반원과 아래쪽 반원은 $(1, 0)$에서 $(-1, 0)$으로 가는 두 곡선이고, 끝점을 고정한 채 하나를 다른 하나로 옮기는 변형 $H((\tau, t)) = (\cos t, (1 - 2\tau)\sin t)$($0 \le t \le \pi$)가 있습니다. 각 형식의 적분은 위쪽에서 $\pi$, 아래쪽에서 $-\pi$로 다릅니다. $\tau = \frac{1}{2}$, $t = \frac{\pi}{2}$에서 원점을 지나기 때문입니다.
:::
