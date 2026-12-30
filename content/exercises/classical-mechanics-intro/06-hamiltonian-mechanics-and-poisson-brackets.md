---
written_by: Claude
status: reviewed
sources:
  - ref: brauner-analytical-mechanics
    loc: "Problem 3.3 (pp.71–72) — 문제 '서로 다른 세기로 미는 두 자리'의 1과 같은 물음(주어진 1계 방정식이 해밀턴 방정식인지 판정하고 해밀토니안을 찾기). 문헌은 자유도가 하나인 경우를 묻고, 이 문제는 자유도가 둘일 때 운동량을 다르게 고르는 것으로 나아간다"
  - ref: dunajski-integrable-systems
    loc: "5.1절 Example sheet 1, 문제 1 (p.76) — 문제 '시각이 드는 보존량과 던진 질점'의 2와 비슷한 물음(제일적분 둘의 괄호가 다시 제일적분임을 야코비 항등식으로 보이기). 문헌은 시각에 의존하지 않는 제일적분을 묻고, 이 문제는 시각에 의존하는 것을 묻는다"
added: 2026-12-30
---

:::exercise[로그가 나오는 해밀토니안과 유한한 시각에 끝나는 운동]
$n = 2$이고 $\mathbb{R}^4$에서
$$
\begin{aligned}
&\mathcal{L}(q, v) = \exp(v_1) \\
&\quad + \tfrac{1}{2}(v_2 - v_1)^2 - q_1
\end{aligned}
$$
이라 하자.

1. $\mathcal{L}$이 [[legendre-transform-in-several-variables|여러 변수의 르장드르 변환]]의 가정 (가), (나)를 만족함을 보이고, $\mathcal{D}^*$, $\theta$, $H$를 구하라.
2. $q(0) = 0$, $q'(0) = 0$인 라그랑주 방정식의 해를 구하라.
3. 이 해는 $t = 1$까지 이어지지 않는다. $t$가 왼쪽에서 $1$로 갈 때 자리, 속도, 운동량은 각각 어떻게 되는가?
:::

:::solution
**1.** 정의역은 $\mathbb{R}^4$ 전체이므로 (나)가 성립한다. $u \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
&\langle \mathcal{L}_{vv}u, u \rangle \\
&\quad = \exp(v_1)u_1^2 + (u_2 - u_1)^2
\end{aligned}
$$
이다. 이 값은 $0$ 이상이고, $0$이면 $u_1 = 0$이고 $u_2 = u_1 = 0$이다. 따라서 (가)도 성립한다.

운동량은
$$
\begin{aligned}
p_1 &= \exp(v_1) - (v_2 - v_1), \\
p_2 &= v_2 - v_1
\end{aligned}
$$
이다. 더하면 $p_1 + p_2 = \exp(v_1) > 0$이다. 거꾸로 $p_1 + p_2 > 0$이면 $v_1 = \ln(p_1 + p_2)$, $v_2 = v_1 + p_2$가 위의 두 식을 만족한다. $\sigma = p_1 + p_2$로 쓰면
$$
\begin{aligned}
\mathcal{D}^* &= \{(q, p) \in \mathbb{R}^4 : \sigma > 0\}, \\
\theta(q, p) &= (\ln \sigma,\ \ln \sigma + p_2)
\end{aligned}
$$
이고
$$
\begin{aligned}
H &= p_1\ln \sigma + p_2(\ln \sigma + p_2) \\
&\quad - \sigma - \tfrac{1}{2}p_2^2 + q_1 \\
&= \sigma\ln \sigma - \sigma + \tfrac{1}{2}p_2^2 + q_1
\end{aligned}
$$
이다.

**2.** [[hamiltonian-system-in-phase-space|자리–운동량 공간의 해밀턴계]]의 (2)에 의해 라그랑주 방정식의 해를 구하는 것은 $H$의 해밀턴 방정식
$$
\begin{aligned}
q_1' &= \ln \sigma, & p_1' &= -1, \\
q_2' &= \ln \sigma + p_2, & p_2' &= 0
\end{aligned}
$$
을 푸는 것과 같다. 처음 속도가 $0$이므로 $p_1(0) = 1$, $p_2(0) = 0$이다. 따라서 $p_2 = 0$, $p_1(t) = 1 - t$이고 $\sigma(t) = 1 - t$이다. $t < 1$에서
$$
\begin{aligned}
q_1(t) &= q_2(t) \\
&= -(1 - t)\ln(1 - t) - t
\end{aligned}
$$
로 두면 $q_1(0) = 0$이고
$$
q_1'(t) = \ln(1 - t) + 1 - 1 = \ln(1 - t)
$$
이므로 이것이 $(-\infty, 1)$에서의 해이다.

최대 해의 정의역이 $1$을 품는다고 하자. $p$는 연속이므로 $p_1(1) + p_2(1) = 0$이 되는데, 이것은 해의 값이 $\mathcal{D}^*$에 있어야 한다는 것에 어긋난다. 최대 해의 정의역은 구간이므로 정확히 $(-\infty, 1)$이다.

**3.** $s = 1 - t$로 두면 $s$는 오른쪽에서 $0$으로 간다. $0 < s < 1$이면 [[natural-logarithm|자연로그]]의 (3), (6)과 [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $\ln s < 0$이고 $\ln s = 2\ln\sqrt{s} \ge 2(1 - 1/\sqrt{s})$이므로
$$
2s - 2\sqrt{s} \le s\ln s < 0
$$
이고, $s\ln s$는 $0$으로 간다. 그러므로 자리 $q(t)$는 $(-1, -1)$로 수렴한다. 속도의 두 성분은 모두 $\ln s$이고 아래로 유계가 아니다. 운동량 $(s, 0)$은 $(0, 0)$으로 수렴한다.

자리와 운동량은 모두 수렴하는데 해가 끝나는 것은, 극한인 운동량이 $\mathcal{D}^*$의 원소가 아니기 때문이다. 그런 운동량을 갖는 속도는 없다.
:::

:::exercise[서로 다른 세기로 미는 두 자리]
$a$, $b$는 실수이고, $\mathbb{R}^2$의 곡선 $q$에 대한 방정식
$$
q_1'' = -aq_2, \quad q_2'' = -bq_1
$$
을 생각한다.

1. $p = q'$으로 두어 얻은 1계 방정식의 오른쪽 변은 $\mathbb{R}^4$의 벡터장
   $$
   X(q, p) = (p_1, p_2, -aq_2, -bq_1)
   $$
   이다. $X = X_H$인 두 번 연속미분가능한 $H$가 있는 것은 정확히 $a = b$일 때임을 보여라.
2. $a$와 $b$가 무엇이든, $p = (q_2', q_1')$으로 두면 이 방정식이 어떤 해밀토니안의 해밀턴 방정식이 됨을 보여라. 이 방정식의 해를 따라 일정한 양을 하나 적어라.
3. 2의 해밀토니안은 [[legendre-transform-in-several-variables|여러 변수의 르장드르 변환]]의 (가), (나)를 만족하는 어떤 라그랑지언의 해밀토니안도 아님을 보여라.
:::

:::solution
**1.** $\mathbb{R}^4$는 볼록하므로 별 모양이다. [[hamiltonian-system-in-phase-space|자리–운동량 공간의 해밀턴계]]의 (5)에 의해 그런 $H$가 있는 것은 정확히 $\mathbb{J}[DX]$가 대칭행렬일 때이다. $C = \begin{pmatrix} 0 & a \\ b & 0 \end{pmatrix}$로 쓰면
$$
\begin{aligned}
\mathbb{J}[DX] &= \begin{pmatrix} O & I_2 \\ -I_2 & O \end{pmatrix}\begin{pmatrix} O & I_2 \\ -C & O \end{pmatrix} \\
&= \begin{pmatrix} -C & O \\ O & -I_2 \end{pmatrix}
\end{aligned}
$$
이고, 이것이 대칭인 것은 정확히 $a = b$일 때이다. 이때 $H = \tfrac{1}{2}\lVert p \rVert^2 + aq_1q_2$이다.

**2.** $\mathbb{R}^4$에서
$$
\begin{aligned}
&H(q, p) = p_1p_2 \\
&\quad + \tfrac{1}{2}(bq_1^2 + aq_2^2)
\end{aligned}
$$
이라 하면 해밀턴 방정식은
$$
\begin{aligned}
q_1' &= p_2, & p_1' &= -bq_1, \\
q_2' &= p_1, & p_2' &= -aq_2
\end{aligned}
$$
이다. $q$가 두 번 미분가능하고 처음 방정식을 만족하면, $p_1 = q_2'$, $p_2 = q_1'$으로 둘 때 $p_1' = q_2'' = -bq_1$, $p_2' = q_1'' = -aq_2$이므로 $(q, p)$는 이 방정식의 해이다. 거꾸로 $(q, p)$가 이 방정식의 해이면 $q_1'' = p_2' = -aq_2$, $q_2'' = p_1' = -bq_1$이다.

자리–운동량 공간의 해밀턴계의 (1)에 의해 $H$는 제일적분이다. 따라서 처음 방정식의 모든 해를 따라
$$
q_1'q_2' + \tfrac{1}{2}(bq_1^2 + aq_2^2)
$$
이 일정하다. $a \ne b$이면 1의 벡터장은 해밀턴 벡터장이 아니지만, 이것은 자리와 짝지을 운동량으로 속도를 골랐을 때의 이야기이다.

**3.** $p$의 함수로 본 $H$의 헤세 행렬은 $M = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고, $u = (1, -1)$에서 $\langle Mu, u \rangle = -2$이므로 양의 정부호가 아니다. 여러 변수의 르장드르 변환의 (3)에 의해, (가), (나)를 만족하는 라그랑지언의 해밀토니안이면 이 헤세 행렬이 양의 정부호이다. 따라서 $H$는 그런 해밀토니안이 아니다.
:::

:::exercise[시각이 드는 보존량과 던진 질점]
$\mathcal{W}$는 $\mathbb{R}^{1+2n}$의 열린집합이고 $H : \mathcal{W} \to \mathbb{R}$, $(t, q, p)$에서의 값이 $H(t, q, p)$인 함수는 두 번 연속미분가능하다. 두 번 연속미분가능한 $F : \mathcal{W} \to \mathbb{R}$가 $\mathcal{W}$에서
$$
F_t + \{F, H\} = 0
$$
을 만족할 때 $F$를 (이 문제에서만) $H$의 **시각이 드는 보존량**이라 하자. 괄호는 $t$를 고정하고 $(q, p)$의 함수로 본 것이다.

1. 시각이 드는 보존량의 값은 $H$의 해밀턴 방정식의 해를 따라 일정함을 보여라.
2. $F$, $G$가 시각이 드는 보존량이면 $\{F, G\}$도 $\{F, G\}_t + \{\{F, G\}, H\} = 0$을 만족함을 보여라.
3. $n = 2$이고 $g > 0$, $H = \tfrac{1}{2}\lVert p \rVert^2 + gq_2$라 하자. 다음 셋이 시각이 드는 보존량임을 확인하고, 둘씩 괄호를 구하라. 거기에서 얻은 것으로 방정식의 해를 모두 구하라.
   $$
   \begin{aligned}
   F &= q_1 - tp_1, \\
   G &= p_2 + gt, \\
   K &= q_1p_2 - q_2p_1 \\
   &\quad + gtq_1 - \tfrac{1}{2}gt^2p_1
   \end{aligned}
   $$
:::

:::solution
**1.** [[poisson-bracket|푸아송 괄호]]의 (4)의 (ii)에 의해, $t$에서의 값이 $F(t, q(t), p(t))$인 함수의 도함수는 $F_t + \{F, H\}$의 값이므로 $0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 이 함수는 상수함수이다.

**2.** $F$, $G$는 두 번 연속미분가능하므로 $\{F, G\}$는 연속미분가능하고, $t$에 대한 편미분과 $q$, $p$에 대한 편미분의 순서를 바꿀 수 있다([[symmetry-of-mixed-partial-derivatives]]). 따라서
$$
\begin{aligned}
\{F, G\}_t &= \{F_t, G\} + \{F, G_t\} \\
&= -\{\{F, H\}, G\} \\
&\quad - \{F, \{G, H\}\}
\end{aligned}
$$
이다. 한편 $t$를 고정하고 푸아송 괄호의 (5)를 $F$, $G$, $H$에 쓰고 (2)로 순서를 바꾸면
$$
\begin{aligned}
\{\{F, G\}, H\} &= -\{H, \{F, G\}\} \\
&= \{F, \{G, H\}\} \\
&\quad + \{G, \{H, F\}\} \\
&= \{F, \{G, H\}\} \\
&\quad + \{\{F, H\}, G\}
\end{aligned}
$$
이다. 두 식을 더하면 $0$이다.

**3.** 해밀턴 방정식은 $q_1' = p_1$, $q_2' = p_2$, $p_1' = 0$, $p_2' = -g$이다. $q_1$, $q_2$, $p_1$, $p_2$와 $H$의 괄호는 차례로 $p_1$, $p_2$, $0$, $-g$이므로, 푸아송 괄호의 (2)의 곱의 규칙으로
$$
\begin{aligned}
F_t + \{F, H\} &= -p_1 + p_1 = 0, \\
G_t + \{G, H\} &= g - g = 0
\end{aligned}
$$
이고
$$
\begin{aligned}
K_t &= gq_1 - gtp_1, \\
\{K, H\} &= p_1p_2 - gq_1 \\
&\quad - p_2p_1 + gtp_1
\end{aligned}
$$
이므로 $K_t + \{K, H\} = 0$이다.

괄호를 구한다. $F_q = (1, 0)$, $F_p = (-t, 0)$, $G_q = 0$, $G_p = (0, 1)$이고 $K_{q_1} = p_2 + gt$, $K_{q_2} = -p_1$, $K_{p_1} = -q_2 - \tfrac{1}{2}gt^2$이다. 따라서
$$
\begin{aligned}
\{F, G\} &= 0, \\
\{K, G\} &= K_{q_2} = -p_1, \\
\{K, F\} &= -tK_{q_1} - K_{p_1} \\
&= q_2 - tp_2 - \tfrac{1}{2}gt^2
\end{aligned}
$$
이다. $F$와 $G$에서는 새로운 것이 나오지 않지만, $K$와의 괄호에서 두 개가 새로 나온다. 2와 1에 의해 이 둘도 해를 따라 일정하다.

구간에서 정의된 해를 따라 $p_1$, $F$, $G$, $\{K, F\}$의 값을 차례로 $\alpha_1$, $\beta_1$, $\alpha_2$, $\beta_2$라 하면
$$
\begin{aligned}
p_1 &= \alpha_1, \\
q_1 &= \beta_1 + \alpha_1t, \\
p_2 &= \alpha_2 - gt, \\
q_2 &= \beta_2 + \alpha_2t - \tfrac{1}{2}gt^2
\end{aligned}
$$
이다. 마지막 식은 $q_2 = \beta_2 + t(\alpha_2 - gt) + \tfrac{1}{2}gt^2$을 정리한 것이다. 거꾸로 이 식으로 정한 곡선은 네 실수가 무엇이든 방정식을 만족한다.
:::

:::exercise[중심력에 각운동량의 한 성분을 더하기]
$J$는 $(0, \infty)$에 포함된 공집합이 아닌 열린집합이고 $U : J \to \mathbb{R}$는 두 번 연속미분가능하며 $m > 0$이다. $\lVert q \rVert \in J$인 $(q, p) \in \mathbb{R}^6$ 전체의 집합 $\mathcal{D}$에서
$$
\begin{aligned}
H_0 &= \tfrac{1}{2m}\lVert p \rVert^2 + U(\lVert q \rVert), \\
H_c &= H_0 + c\langle u, \mathbf{L} \rangle
\end{aligned}
$$
라 하자. $\mathbf{L} = q \times p$이고, $u \in \mathbb{R}^3$은 단위벡터, $c \ne 0$은 실수이다.

1. $H_0$, $\lVert \mathbf{L} \rVert^2$, $\langle u, \mathbf{L} \rangle$은 $x' = X_{H_c}(x)$의 제일적분임을 보여라. $\langle a, \mathbf{L} \rangle$이 제일적분인 $a \in \mathbb{R}^3$을 모두 구하라.
2. $I$가 구간이고 $R(t) = \operatorname{Rot}(u, ct)$라 하자. 미분가능한 곡선 $(q, p) : I \to \mathcal{D}$가 $H_0$의 해밀턴 방정식의 해인 것은 정확히 $(Rq, Rp)$가 $H_c$의 해밀턴 방정식의 해일 때임을 보여라.
3. $m = 1$, $U(r) = -k/r$($k > 0$)이라 하자. $q$가 $E < 0$, $L \ne 0$이고 이심률이 $0 < \varepsilon < 1$인 [[elliptic-kepler-motion|타원 운동]]이고 그 주기가 $T$이며 $u = L/\lVert L \rVert$일 때, $Rq$가 주기를 갖는 것은, 곧 모든 $t$에서 $R(t + \tau)q(t + \tau) = R(t)q(t)$인 $\tau > 0$이 있는 것은 정확히 $cT/(2\pi)$가 유리수일 때임을 보여라.
:::

:::solution
**1.** [[angular-momentum-brackets|각운동량과 케플러 보존량의 푸아송 괄호]]의 (3)에 의해 모든 $a$에서 $\langle a, \mathbf{L} \rangle$과 $H_0$, $\lVert \mathbf{L} \rVert^2$과 $H_0$, $\langle a, \mathbf{L} \rangle$과 $\lVert \mathbf{L} \rVert^2$의 괄호는 모두 $0$이다. 따라서 $\{H_0, H_c\} = 0$이고 $\{\lVert \mathbf{L} \rVert^2, H_c\} = 0$이다. 또 그 항목의 (1)에 의해
$$
\{\langle a, \mathbf{L} \rangle, H_c\} = c\langle a \times u, \mathbf{L} \rangle
$$
이고, $a = u$이면 $0$이다. [[first-integrals-and-hamiltonian-symmetry|제일적분과 해밀토니안의 대칭]]의 (1)에 의해 셋은 제일적분이다.

$d = a \times u$라 하자. $d \ne 0$이면 $d$와 직교하고 $\lVert q \rVert \in J$인 $q$를 잡고 $p = d \times q$로 둔다. $q \times (d \times q) = \lVert q \rVert^2d$이므로 $\langle d, \mathbf{L}(q, p) \rangle = \lVert q \rVert^2\lVert d \rVert^2 \ne 0$이다. 그러므로 $\langle a, \mathbf{L} \rangle$이 제일적분인 것은 정확히 $a \times u = 0$일 때, 곧 $a$가 $u$의 실수배일 때이다.

**2.** [[rotation-about-an-axis|축과 각으로 정한 회전]]의 정의를 $\theta$로 미분하고 그 (1)의 (iii)의 $K_uK_uK_u = -K_u$를 쓰면
$$
\begin{aligned}
&\tfrac{d}{d\theta}\operatorname{Rot}(u, \theta) \\
&\quad = (\cos\theta)K_u + (\sin\theta)K_uK_u \\
&\quad = K_u\operatorname{Rot}(u, \theta)
\end{aligned}
$$
이다. 따라서 $R' = cK_uR$이고, 미분가능한 곡선 $y$에 대하여 $(Ry)' = c\,u \times Ry + Ry'$이다.

각운동량과 케플러 보존량의 푸아송 괄호의 (1)에 의해 $X_{\langle u, \mathbf{L} \rangle}(q, p) = (u \times q, u \times p)$이므로 $H_c$의 해밀턴 방정식은
$$
\begin{aligned}
q' &= \tfrac{1}{m}p + c\,u \times q, \\
p' &= -\tfrac{U'(\lVert q \rVert)}{\lVert q \rVert}q + c\,u \times p
\end{aligned}
$$
이다. $c = 0$으로 읽으면 $H_0$의 방정식이다. $R$는 직교행렬이므로 $\lVert Rq \rVert = \lVert q \rVert$이고 $(Rq, Rp)$의 값도 $\mathcal{D}$에 있다.

$(q, p)$가 $H_0$의 해이면
$$
\begin{aligned}
(Rq)' &= c\,u \times Rq + \tfrac{1}{m}Rp, \\
(Rp)' &= c\,u \times Rp - \tfrac{U'(\lVert Rq \rVert)}{\lVert Rq \rVert}Rq
\end{aligned}
$$
이므로 $(Rq, Rp)$는 $H_c$의 해이다. 거꾸로 $(Rq, Rp)$가 $H_c$의 해이면, 위의 식과 $(Rq)' = c\,u \times Rq + Rq'$, $(Rp)' = c\,u \times Rp + Rp'$을 견주어
$$
\begin{aligned}
Rq' &= \tfrac{1}{m}Rp, \\
Rp' &= -\tfrac{U'(\lVert q \rVert)}{\lVert q \rVert}Rq
\end{aligned}
$$
를 얻는다. $R$가 가역이므로 $(q, p)$는 $H_0$의 해이다.

**3.** $q$는 $L$과 직교하므로 $\langle u, q(t) \rangle = 0$이다.

$cT/(2\pi) = j/n$이고 $j$는 정수, $n$은 자연수라 하자. $\tau = nT$로 두면 타원 운동의 (4)에 의해 $q(t + \tau) = q(t)$이고 $c\tau = 2\pi j$이므로 $R(t + \tau) = R(t)$이다. 따라서 $\tau$가 $Rq$의 주기이다.

거꾸로 $\tau > 0$이 $Rq$의 주기라 하자. 노름을 취하면 모든 $t$에서 $\lVert q(t + \tau) \rVert = \lVert q(t) \rVert$이다. 거리가 가장 작은 순간 $t_0$을 잡으면 $t_0 + \tau$에서도 거리가 가장 작으므로, 타원 운동의 (6)에 의해 $\tau = nT$인 자연수 $n$이 있다. $q(t_0 + nT) = q(t_0)$이므로
$$
\begin{aligned}
&\operatorname{Rot}(u, c(t_0 + nT))q(t_0) \\
&\quad = \operatorname{Rot}(u, ct_0)q(t_0)
\end{aligned}
$$
이고, 축과 각으로 정한 회전의 (5)에 의해 $\operatorname{Rot}(u, cnT)q(t_0) = q(t_0)$이다. $\langle u, q(t_0) \rangle = 0$이므로 그 항목의 (2)를 쓰고 양변과 $q(t_0)$의 내적을 취하면, $u \times q(t_0)$이 $q(t_0)$과 직교하므로 $\cos(cnT) = 1$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $cnT = 2\pi j$인 정수 $j$가 있고 $cT/(2\pi) = j/n$은 유리수이다.
:::

:::exercise[거리의 제곱에 반비례하는 퍼텐셜과 세 함수의 괄호]
$\mathcal{D} = \{(q, p) \in \mathbb{R}^{2n} : q \ne 0\}$이다. $W$는 $\mathbb{R}^n$에서 원점을 뺀 집합 위의 두 번 연속미분가능한 함수이고, 모든 $q \ne 0$과 $s > 0$에서 $W(sq) = s^{-2}W(q)$이다. $\mathcal{D}$에서
$$
\begin{aligned}
H &= \tfrac{1}{2}\lVert p \rVert^2 + W(q), \\
D &= \langle q, p \rangle, \quad K = \tfrac{1}{2}\lVert q \rVert^2
\end{aligned}
$$
이라 하자.

1. $\{D, H\} = 2H$, $\{K, H\} = D$, $\{K, D\} = 2K$를 보여라.
2. $C = 4KH - D^2$이 $x' = X_H(x)$의 제일적분임을 보이고, $C$를 $q$와 $p$로 적어라. $n = 1$이면 무엇인가?
3. $x$가 최대 해이고 그 위에서 $C > 0$이라 하자. $x$가 모든 실수에서 정의되고, $\lVert q \rVert$의 가장 작은 값이 $\sqrt{C/(2H)}$임을 보여라.
:::

:::solution
**1.** [[virial-and-lagrange-jacobi|비리얼 정리와 라그랑주–야코비 항등식]]의 (1)을 $d = -2$로 쓰면 $\langle q, \operatorname{grad} W(q) \rangle = -2W(q)$이다. $D_q = p$, $D_p = q$, $K_q = q$, $K_p = 0$, $H_q = \operatorname{grad} W(q)$, $H_p = p$이므로
$$
\begin{aligned}
\{D, H\} &= \lVert p \rVert^2 - \langle q, \operatorname{grad} W(q) \rangle \\
&= \lVert p \rVert^2 + 2W(q) = 2H, \\
\{K, H\} &= \langle q, p \rangle = D, \\
\{K, D\} &= \langle q, q \rangle = 2K
\end{aligned}
$$
이다.

**2.** [[poisson-bracket|푸아송 괄호]]의 (2)에 의해
$$
\begin{aligned}
\{C, H\} &= 4H\{K, H\} - 2D\{D, H\} \\
&= 4HD - 4DH = 0
\end{aligned}
$$
이므로 [[first-integrals-and-hamiltonian-symmetry|제일적분과 해밀토니안의 대칭]]의 (1)에 의해 $C$는 제일적분이다. 대입하면
$$
\begin{aligned}
C &= \lVert q \rVert^2\lVert p \rVert^2 - \langle q, p \rangle^2 \\
&\quad + 2\lVert q \rVert^2W(q)
\end{aligned}
$$
이다. $n = 1$이면 처음 두 항이 지워지고 $C = 2q^2W(q)$이다. $W(sq) = s^{-2}W(q)$이므로 이것은 $q > 0$과 $q < 0$에서 각각 상수이고, 운동에 대해 새로 알려 주는 것이 없다.

**3.** 해의 정의역을 $I$, 해를 따른 $H$의 값을 $E$라 하자. $4KE = C + D^2 > 0$이고 $K > 0$이므로 $E > 0$이다. 푸아송 괄호의 (4)의 (i)과 1에 의해 해를 따라 $D' = 2E$이므로 $D(t) = D(0) + 2Et$이고, $4KE = C + D^2$에서
$$
\begin{aligned}
\lVert q(t) \rVert^2 &= 2K(t) \\
&= \frac{C + (D(0) + 2Et)^2}{2E}
\end{aligned}
$$
이다. 특히 모든 $t \in I$에서 $\lVert q(t) \rVert^2 \ge C/(2E) > 0$이다.

$I$가 위로 유계라 하자. $0 \le t$인 $t \in I$에서 $\lVert q(t) \rVert$는 위의 식에 의해 어떤 실수 $\rho$ 이하이다. $q$의 값이 드는 집합 $\{a \in \mathbb{R}^n : C/(2E) \le \lVert a \rVert^2 \le \rho^2\}$은 콤팩트이므로 그 위에서 연속함수 $W$의 값은 어떤 실수 $w$ 이상이고, $\lVert p(t) \rVert^2 = 2E - 2W(q(t)) \le 2E - 2w$이다. 따라서 $0 \le t$인 동안 해는 $\mathcal{D}$의 한 콤팩트 부분집합에 머문다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)에 의해 $I$는 위로 유계가 아니어야 하므로 모순이다. $I$가 아래로 유계이면 $t \le 0$인 동안 $\lVert q(t) \rVert$가 유계이고, 위와 같은 어림으로 해가 콤팩트 부분집합에 머물러 그 항목의 (7)의 (ii)에 어긋난다. 따라서 $I = \mathbb{R}$이다.

$t = -D(0)/(2E)$에서 제곱한 항이 $0$이 되므로 $\lVert q \rVert$의 가장 작은 값은 $\sqrt{C/(2E)}$이다.
:::

:::exercise[무게를 단 부피]
$U$는 $\mathbb{R}^N$의 열린집합이고 $f : U \to \mathbb{R}^N$은 연속미분가능하다. $\varphi_t : U_t \to U_{-t}$는 [[conservation-of-phase-volume|자리–운동량 부피의 보존]]의 것이다. $\rho : U \to \mathbb{R}$는 값이 모두 양수인 연속미분가능한 함수이고 $U$에서 $\operatorname{div}(\rho f) = 0$이라 하자.

1. 모든 실수 $t$와 $x \in U_t$에서 $\rho(\varphi_t(x))\det\,[D\varphi_t(x)] = \rho(x)$임을 보여라.
2. $S \subseteq U_t$가 콤팩트이고 조르당 가측이면
   $$
   \int_{\varphi_t(S)} \rho = \int_S \rho
   $$
   임을 보여라.
3. $0 < c < 2$이고 $\mathbb{R}^2$에서 원점을 뺀 집합에서 $f(q, p) = (p, -q - cp)$라 하자. $\rho = 1/(q^2 + cqp + p^2)$이 위의 조건을 만족함을 보여라.
4. $c > 0$일 때 $\mathbb{R}^2$ 전체에서 $f(q, p) = (p, -q - cp)$에 대하여 위의 조건을 만족하는 $\rho$는 없음을 보여라.
:::

:::solution
**1.** $x \in U_t$를 고정한다. $0$과 $t$ 사이의 $s$에서 $\delta(s) = \det\,[D\varphi_s(x)]$라 하면 자리–운동량 부피의 보존의 (1)에 의해
$$
\delta(s) = \exp\Bigl(\int_0^s \operatorname{div} f(\varphi_x(\tau))\,d\tau\Bigr)
$$
이므로 $\delta' = \operatorname{div} f(\varphi_x(s))\,\delta$이다. $\varphi_x' = f(\varphi_x)$이므로 $\rho(\varphi_x(s))\delta(s)$의 도함수는
$$
\bigl(\langle \operatorname{grad} \rho, f \rangle + \rho\operatorname{div} f\bigr)\delta
$$
이다. 괄호 안의 함수는 $\varphi_x(s)$에서 값을 잡고, 곱의 미분법에 의해 $\operatorname{div}(\rho f) = 0$과 같다. 따라서 $\rho(\varphi_x(s))\delta(s)$는 상수이고, $s = 0$에서의 값은 $\rho(x)$이다.

**2.** $\varphi_t$는 $U_t$에서 연속미분가능한 단사이고 그 야코비 행렬식은 양수이므로, $\varphi_t$와 연속함수 $\rho$에 [[change-of-variables-theorem|변수 바꾸기 정리]]의 (1)을 쓸 수 있다. 1에 의해
$$
\begin{aligned}
&\int_{\varphi_t(S)} \rho \\
&\quad = \int_S \rho(\varphi_t(x))\det\,[D\varphi_t(x)]\,dx \\
&\quad = \int_S \rho
\end{aligned}
$$
이다.

**3.** $Q = q^2 + cqp + p^2 = (q + \tfrac{c}{2}p)^2 + (1 - \tfrac{c^2}{4})p^2$이고 $0 < c < 2$이므로 원점이 아닌 점에서 $Q > 0$이다. $\rho = 1/Q$은 양수이고 연속미분가능하다. 또
$$
\begin{aligned}
&\langle \operatorname{grad} Q, f \rangle \\
&\quad = (2q + cp)p \\
&\qquad + (cq + 2p)(-q - cp) \\
&\quad = -cq^2 - c^2qp - cp^2 \\
&\quad = -cQ
\end{aligned}
$$
이고 $\operatorname{div} f = -c$이므로
$$
\begin{aligned}
\operatorname{div}(\rho f) &= -\frac{\langle \operatorname{grad} Q, f \rangle}{Q^2} + \frac{\operatorname{div} f}{Q} \\
&= \frac{c}{Q} - \frac{c}{Q} = 0
\end{aligned}
$$
이다. 넓이는 $\exp(-ct)$배로 줄어들지만, 원점에 가까울수록 커지는 무게 $1/Q$가 그만큼을 메운다.

**4.** 그런 $\rho$가 있다고 하자. $S$를 원점을 중심으로 하는 반지름 $1$인 닫힌 원판이라 하자. [[area-of-a-disc|원판의 넓이]]의 (1)에 의해 $S$는 조르당 가측이고 넓이는 $\pi$이다. $g = \tfrac{1}{2}(q^2 + p^2)$의 해를 따른 도함수는
$$
qp + p(-q - cp) = -cp^2 \le 0
$$
이므로 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (3)에 의해 $S$에서 출발한 해는 $t \ge 0$인 동안 $S$에 머문다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)에 의해 이런 해는 모든 $t \ge 0$에서 정의되고, $\varphi_t(S) \subseteq S$이다.

$\rho$는 콤팩트 집합 $S$에서 연속이고 양수이므로 $S$에서의 최솟값 $\mu$와 최댓값 $M$은 양수이다. $W(q) = \tfrac{1}{2}q^2$으로 자리–운동량 부피의 보존의 (4)를 쓰면 $\varphi_t(S)$의 넓이는 $\exp(-ct)\pi$이다. 2와 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (2)에 의해 모든 $t \ge 0$에서
$$
\begin{aligned}
\mu\pi &\le \int_S \rho = \int_{\varphi_t(S)} \rho \\
&\le M\exp(-ct)\pi
\end{aligned}
$$
이다. $t$가 커지면 오른쪽은 $0$으로 가는데 왼쪽은 양의 상수이므로 모순이다.

3의 무게는 원점 가까이에서 유계가 아니므로 원점까지 연속으로 늘일 수 없다. 그래서 3과 4는 서로 어긋나지 않는다.
:::

:::exercise[되돌아오는 운동에서 줄지 않는 양]
$H$는 $\mathbb{R}^{2n}$의 열린집합 $\mathcal{D}$에서 두 번 연속미분가능하고, $c$는 $\{x \in \mathcal{D} : H(x) \le c\}$가 콤팩트인 실수이며 $D = \{x \in \mathcal{D} : H(x) < c\}$이다.

1. $F : D \to \mathbb{R}$가 연속미분가능하고 $D$의 모든 점에서 $\{F, H\} \ge 0$이면 $D$에서 $\{F, H\} = 0$임을 보여라.
2. $\mathcal{D} = \mathbb{R}^{2n}$이고 $H = \tfrac{1}{2}\lVert p \rVert^2 + W(q)$이며 $D$가 공집합이 아니라 하자. $W(q) < c$이고 $\langle q, \operatorname{grad} W(q) \rangle > 0$인 $q \in \mathbb{R}^n$이 있음을 1로 보여라.
3. 1에서 $\{H \le c\}$가 콤팩트라는 가정을 뺄 수 없음을 예로 보여라.
:::

:::solution
**1.** [[recurrence-in-bounded-invariant-sets|유계 불변집합에서의 되돌아옴]]의 (4)에 의해 $D$는 유계인 열린집합이고, $D$에서 출발한 $x' = X_H(x)$의 해는 모든 실수에서 정의되고 $D$에 머문다. 따라서 시각 $1$의 사상 $\varphi_1$은 $D$에서 $D$로의 전단사이다(역은 $\varphi_{-1}$). [[conservation-of-phase-volume|자리–운동량 부피의 보존]]의 (1), (3)에 의해 $\varphi_1$은 연속미분가능하고 야코비 행렬식은 $1$이다. 그러므로 $\varphi = \varphi_1$은 유계 불변집합에서의 되돌아옴의 (2)의 가정을 만족한다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (2)에 의해, 자연수 $m$에서 $\varphi_1$을 $m$번 반복한 사상은 $\varphi_m$이다.

$\{F, H\}(x_0) > 0$인 $x_0 \in D$가 있다고 하자. $\{F, H\}$는 연속이므로 $x_0$을 품는 열린집합 $V \subseteq D$의 모든 점에서 $\{F, H\} > 0$이다. 되돌아옴의 (2)에 의해 $V$에는 $\varphi_1$의 되돌아오는 점 $x$가 있다. $t$에서의 값이 $F(\varphi_t(x))$인 함수를 $h$라 하자. [[poisson-bracket|푸아송 괄호]]의 (4)의 (i)에 의해 $h'(t) = \{F, H\}(\varphi_t(x)) \ge 0$이고 $h'(0) > 0$이므로, $h$는 단조증가이고 $h(1) > h(0)$이다. $\eta = h(1) - h(0)$이라 하면 모든 자연수 $m$에서
$$
F(\varphi_m(x)) - F(x) \ge \eta > 0
$$
이다. 그런데 $F$는 $x$에서 연속이므로, $\lVert y - x \rVert < \delta$인 $y \in D$에서 $|F(y) - F(x)| < \eta$인 $\delta > 0$이 있다. $x$는 되돌아오는 점이므로 $\lVert \varphi_m(x) - x \rVert < \delta$인 자연수 $m$이 있고, 이것은 위의 부등식에 어긋난다.

**2.** 그런 $q$가 없다고 하자. $(q, p) \in D$이면 $W(q) \le H(q, p) < c$이므로 $\langle q, \operatorname{grad} W(q) \rangle \le 0$이다. $F(q, p) = \langle q, p \rangle$로 두면 $D$에서
$$
\begin{aligned}
&\{F, H\} \\
&\quad = \lVert p \rVert^2 - \langle q, \operatorname{grad} W(q) \rangle \\
&\quad \ge \lVert p \rVert^2 \ge 0
\end{aligned}
$$
이다. 1에 의해 $\{F, H\} = 0$이고, 따라서 $D$의 모든 점에서 $p = 0$이다. 그러나 $D$는 공집합이 아닌 열린집합이므로 $p \ne 0$인 점도 있다. 모순이다.

**3.** $n = 1$, $\mathcal{D} = \mathbb{R}^2$이고 $H = \tfrac{1}{2}p^2$, $F = qp$라 하자. $\{F, H\} = p^2 \ge 0$이지만 $c > 0$이면 $\{H < c\}$에서 $0$이 아닌 함수이다. $\{H \le c\}$는 $q$ 방향으로 유계가 아니므로 콤팩트가 아니다. 해 $(q + tp, p)$는 $p \ne 0$이면 되돌아오지 않고 그 위에서 $F = qp + tp^2$은 끝없이 커진다.
:::
