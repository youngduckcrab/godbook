---
title: 계수로 적은 에너지 등식
title_en: The Energy Identity for Systems of Coefficients
aliases: [에너지 등식, 적분가능한 계수의 그론월 부등식, 르베그 적분의 부분적분, energy equality, Gronwall inequality with integrable coefficient]
kind: theorem
field: functional-analysis
msc: ["46E40", "35Q30", "26D10"]
level: grad
summary: "좌표마다 적분방정식을 만족하는 함수에서 크기의 제곱과 두 함수의 내적이 시각에 따라 어떻게 변하는지를 등식으로 적는다. 좌표마다의 등식을 더해 극한을 잡을 수 있는 조건을 밝히고, 비선형항이 그 조건을 지키면 에너지 등식과 강한 연속성이 나온다는 것, 계수가 적분가능하기만 한 그론월 부등식을 증명한다."
requires:
  - weakly-continuous-functions-with-finite-dissipation
  - lebesgue-integrable-function
  - representation-family
  - gronwall-inequality
  - properties-of-the-lebesgue-integral
  - lebesgue-dominated-convergence-theorem
  - fundamental-theorem-of-calculus-first-form
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "3.1절, 정리 3.4 와 그 증명 (pp.25–26), 4.3절, 보조정리 4.9 의 증명 (pp.50–52)"
    checked: original
    note: "출처는 전체 공간 ℝ³ 의 매끄러운 해의 에너지 등식을 적고, 약한 해와 좋은 해의 내적에 대한 등식과 그론월 부등식으로 두 해를 견준다. 이 항목은 그 계산을 고유벡터의 좌표로 적은 추상적인 꼴이다. 가정의 꼴과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$, $(e_k)$, $(\lambda_k)$, $c_k$, $P_K$, $\mathsf{E}$, $V$와 $\langle \cdot, \cdot \rangle_V$, $T > 0$, 부류 $\mathcal{W}_T$, 영집합 $Z_u$, 영집합을 뺀 곳에서만 정해진 함수의 적분에 대한 약속은 [[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 것이다. "적분가능"은 $[0, T]$에서의 [[lebesgue-integrable-function|르베그 적분]]이 있다는 뜻이고, 표현과 [[representation-family|표현족]]은 $0$으로 늘인 함수의 것이다.

**변화율의 계수.** $u \in \mathcal{W}_T$라 하자. 적분가능한 함수의 열 $(\gamma_k)$가 표현족 하나와 함께 주어지고, 모든 $k$와 $t \in [0, T]$에서
$$
c_k(u(t)) = c_k(u(0)) + \int_0^t\gamma_k(s)\,ds
$$
일 때, $(\gamma_k)$를 $u$의 **변화율의 계수**라 부른다. 다음이 성립한다.

1. (적분의 도구) $f$가 적분가능하고 $\Phi$가 그 표현이라 하자.
   - (i) $0 \le a \le b \le T$이면 $f$는 $[a, b]$에서 적분가능하다($a = b$이면 적분은 $0$으로 둔다). $\int_0^bf = \int_0^af + \int_a^bf$이고, $F(t) = \int_0^tf$는 $[0, T]$에서 연속이다.
   - (ii) $R$가 실수이고, 연속함수의 열 $(y_K)$가 모든 점에서 $y : [0, T] \to \mathbb{R}$로 수렴하며 $|y_K| \le R$라 하자. 그러면 $fy$는 적분가능하고 $|\int_0^Tfy| \le R\int_0^T|f|$이며, $fy$의 표현 하나가 $\Phi$와 $(y_K)$로 정해진다. $y$가 연속이거나 $u \in \mathcal{W}_T$이고 $y(s) = \lVert u(s) \rVert^2$이면 그런 $(y_K)$가 있다.
   - (iii) (부분적분) $\gamma$, $\delta$가 적분가능하고 $c(t) = c(0) + \int_0^t\gamma$, $d(t) = d(0) + \int_0^t\delta$이면 모든 $t$에서
     $$
     \begin{aligned}
     &c(t)d(t) = c(0)d(0) \\
     &\quad + \int_0^t(\gamma d + c\delta)
     \end{aligned}
     $$
     이다.
2. (내적의 등식) $u, v \in \mathcal{W}_T$가 변화율의 계수 $(\gamma_k)$, $(\delta_k)$를 갖는다고 하자. $G_K(s) = \sum_{k=1}^{K}(\gamma_k(s)c_k(v(s)) + c_k(u(s))\delta_k(s))$로 두고, 적분가능한 $h$, 영집합 $Z$, 함수 $G : [0, T] - Z \to \mathbb{R}$가 있어 모든 $s \in [0, T] - Z$에서
   $$
   \begin{gathered}
   \text{모든 } K\text{에서 } |G_K(s)| \le h(s), \\
   \lim_{K \to \infty}G_K(s) = G(s)
   \end{gathered}
   $$
   라 하자. 그러면 $G$는 적분가능하고, $0 \le a \le t \le T$인 모든 $a$, $t$에서
   $$
   \begin{aligned}
   &\langle u(t), v(t) \rangle \\
   &\quad = \langle u(a), v(a) \rangle + \int_a^tG(s)\,ds
   \end{aligned}
   $$
   이다. 특히 $\langle u(t), v(t) \rangle$는 $t$의 연속함수이다.
3. (에너지 등식) $\nu > 0$이고 $u \in \mathcal{W}_T$가 $\gamma_k = -\nu\lambda_kc_k(u) + g_k$인 변화율의 계수를 갖는다고 하자. 적분가능한 $m \ge 0$과 영집합 $Z$가 있어, 모든 $s \in [0, T] - Z$, 자연수 $K$와 실수 $y_1, \dots, y_K$에서
   $$
   \Bigl(\sum_{k=1}^{K}g_k(s)y_k\Bigr)^2 \le m(s)\sum_{k=1}^{K}\lambda_ky_k^2
   $$
   이라 하자. 그러면 $s \in [0, T] - (Z \cup Z_u)$에서 급수 $G_u(s) = \sum_{k=1}^{\infty}g_k(s)c_k(u(s))$는 절대수렴하고 $G_u(s)^2 \le m(s)\lVert u(s) \rVert_V^2$이며, $G_u$는 적분가능하고 $0 \le a \le t \le T$이면
   $$
   \begin{aligned}
   &\lVert u(t) \rVert^2 + 2\nu\int_a^t\lVert u \rVert_V^2 \\
   &\quad = \lVert u(a) \rVert^2 + 2\int_a^tG_u
   \end{aligned}
   $$
   이다. 따라서 $u \in C([0, T]; H)$이고
   $$
   \begin{aligned}
   &\lVert u(t) \rVert^2 + \nu\int_a^t\lVert u \rVert_V^2 \\
   &\quad \le \lVert u(a) \rVert^2 + \frac1\nu\int_a^tm
   \end{aligned}
   $$
   이다.
4. (교차 등식) $\nu > 0$이고 $u \in \mathcal{W}_T$가 $\gamma_k = -\nu\lambda_kc_k(u) + g_k$인 변화율의 계수를 갖는다고 하자.
   - (i) $v \in \mathcal{W}_T$가 $\delta_k = -\nu\lambda_kc_k(v) + g'_k$인 변화율의 계수를 갖고, 적분가능한 $h$와 영집합 $Z$가 있어 $s \in [0, T] - Z$이면 모든 $K$에서 $\sum_{k \le K}g_k(s)c_k(v(s))$와 $\sum_{k \le K}g'_k(s)c_k(u(s))$의 절댓값이 $h(s)$ 이하이고 $K \to \infty$일 때 각각 $G(s)$와 $G'(s)$로 수렴한다고 하자. 그러면 $G + G'$은 적분가능하고 $0 \le a \le t \le T$이면
     $$
     \begin{aligned}
     &\langle u(t), v(t) \rangle + 2\nu\int_a^t\langle u, v \rangle_V \\
     &\quad = \langle u(a), v(a) \rangle \\
     &\qquad + \int_a^t(G + G')
     \end{aligned}
     $$
     이다.
   - (ii) $v \in C([0, T]; V)$이고 $v \in C^1([0, T]; H)$이며, $(g_k)$가 (i)의 $v$에 대한 조건을 $h$, $Z$, $G$로 만족한다고 하자. 그러면 $G$는 적분가능하고 $0 \le a \le t \le T$이면
     $$
     \begin{aligned}
     &\langle u(t), v(t) \rangle + \nu\int_a^t\langle u, v \rangle_V \\
     &\quad = \langle u(a), v(a) \rangle \\
     &\qquad + \int_a^t(G + \langle u, v' \rangle)
     \end{aligned}
     $$
     이다.
5. (**적분가능한 계수의 그론월 부등식**)
   - (i) $\beta \ge 0$이 적분가능하고, $y : [0, T] \to \mathbb{R}$가 위로 유계이며 $\beta y$가 적분가능하고, $\alpha : [0, T] \to \mathbb{R}$가 단조증가라 하자. 모든 $t$에서
     $$
     y(t) \le \alpha(t) + \int_0^t\beta y
     $$
     이면 모든 $t$에서
     $$
     y(t) \le \alpha(t)\exp\Bigl(\int_0^t\beta\Bigr)
     $$
     이다.
   - (ii) $y : [0, T] \to \mathbb{R}$가 연속이고 $\mu \ge 0$이며 $0 \le a \le t \le T$인 모든 $a$, $t$에서 $y(t) + \mu\int_a^ty \le y(a)$이면, 그런 모든 $a$, $t$에서 $y(t) \le e^{-\mu(t-a)}y(a)$이다.
:::

:::english
The spaces $H$ and $V$, $(e_k)$, $(\lambda_k)$, $c_k$, $P_K$, the class $\mathcal{W}_T$, the null set $Z_u$ and the convention on functions defined outside a null set are those of the item on weakly continuous functions with finite dissipation. "Integrable" means Lebesgue integrable on $[0, T]$.

**Coefficients of the rate of change.** Let $u \in \mathcal{W}_T$. A sequence $(\gamma_k)$ of integrable functions, given together with a representation family, is called the coefficients of the rate of change of $u$ if $c_k(u(t)) = c_k(u(0)) + \int_0^t\gamma_k$ for all $k$ and $t \in [0, T]$.

1. (Tools) Let $f$ be integrable with representation $\Phi$.
   - (i) $f$ is integrable on each $[a, b] \subseteq [0, T]$, $\int_0^bf = \int_0^af + \int_a^bf$, and $t \mapsto \int_0^tf$ is continuous.
   - (ii) If continuous $y_K$ with $|y_K| \le R$ converge pointwise to $y$, then $fy$ is integrable, $|\int_0^Tfy| \le R\int_0^T|f|$, and $\Phi$ and $(y_K)$ determine one representation of $fy$. Such $(y_K)$ exist if $y$ is continuous, or if $y = \lVert u \rVert^2$ with $u \in \mathcal{W}_T$.
   - (iii) (Integration by parts) If $c(t) = c(0) + \int_0^t\gamma$ and $d(t) = d(0) + \int_0^t\delta$ with $\gamma$, $\delta$ integrable, then $c(t)d(t) = c(0)d(0) + \int_0^t(\gamma d + c\delta)$.
2. (The identity for the inner product) Let $u, v \in \mathcal{W}_T$ have coefficients of the rate of change $(\gamma_k)$, $(\delta_k)$, and let $G_K = \sum_{k \le K}(\gamma_kc_k(v) + c_k(u)\delta_k)$. Suppose that outside a null set $Z$ we have $|G_K| \le h$ for all $K$ with $h$ integrable, and $G_K \to G$. Then $G$ is integrable and $\langle u(t), v(t) \rangle = \langle u(a), v(a) \rangle + \int_a^tG$ for $0 \le a \le t \le T$.
3. (The energy identity) Let $\nu > 0$ and let $u \in \mathcal{W}_T$ have coefficients of the rate of change $\gamma_k = -\nu\lambda_kc_k(u) + g_k$. Suppose there are an integrable $m \ge 0$ and a null set $Z$ with $(\sum_{k \le K}g_k(s)y_k)^2 \le m(s)\sum_{k \le K}\lambda_ky_k^2$ for all $s \notin Z$, $K$ and real $y_1, \dots, y_K$. Then $G_u(s) = \sum_kg_k(s)c_k(u(s))$ converges absolutely off $Z \cup Z_u$, $G_u^2 \le m\lVert u \rVert_V^2$, $G_u$ is integrable, and $\lVert u(t) \rVert^2 + 2\nu\int_a^t\lVert u \rVert_V^2 = \lVert u(a) \rVert^2 + 2\int_a^tG_u$ for $0 \le a \le t \le T$. Hence $u \in C([0, T]; H)$ and $\lVert u(t) \rVert^2 + \nu\int_a^t\lVert u \rVert_V^2 \le \lVert u(a) \rVert^2 + \nu^{-1}\int_a^tm$.
4. (Cross identities) Let $\nu > 0$ and let $u \in \mathcal{W}_T$ have coefficients of the rate of change $\gamma_k = -\nu\lambda_kc_k(u) + g_k$.
   - (i) Let $v \in \mathcal{W}_T$ have coefficients of the rate of change $\delta_k = -\nu\lambda_kc_k(v) + g'_k$, and suppose that off a null set the partial sums of $\sum_kg_kc_k(v)$ and $\sum_kg'_kc_k(u)$ are bounded by an integrable $h$ and converge to $G$ and $G'$. Then $\langle u(t), v(t) \rangle + 2\nu\int_a^t\langle u, v \rangle_V = \langle u(a), v(a) \rangle + \int_a^t(G + G')$.
   - (ii) Let $v \in C([0, T]; V) \cap C^1([0, T]; H)$ and let $(g_k)$ satisfy the condition of (i) for $v$. Then $\langle u(t), v(t) \rangle + \nu\int_a^t\langle u, v \rangle_V = \langle u(a), v(a) \rangle + \int_a^t(G + \langle u, v' \rangle)$.
5. (**Gronwall's inequality with an integrable coefficient**)
   - (i) Let $\beta \ge 0$ be integrable, $y$ bounded above with $\beta y$ integrable, and $\alpha$ nondecreasing. If $y(t) \le \alpha(t) + \int_0^t\beta y$ for all $t$, then $y(t) \le \alpha(t)\exp(\int_0^t\beta)$ for all $t$.
   - (ii) Let $y$ be continuous and $\mu \ge 0$. If $y(t) + \mu\int_a^ty \le y(a)$ whenever $0 \le a \le t \le T$, then $y(t) \le e^{-\mu(t-a)}y(a)$ whenever $0 \le a \le t \le T$.
:::

## 직관

매끄러운 흐름에서 에너지의 변화를 구할 때는 방정식에 $u$를 곱해 적분합니다. 약한 해에서는 이것이 바로 되지 않습니다. 약한 해의 방정식은 시각에 따르지 않는 시험장으로만 확인한 것이고, $u$ 자신은 시험장으로 쓰기에 모자랄 수 있기 때문입니다.

좌표로 가면 사정이 단순합니다. 좌표 하나 $c_k$는 보통의 실함수이고 그 변화율은 적분가능한 함수입니다. 그래서 $c_k^2$의 변화는 부분적분으로 바로 계산됩니다. 이 항목의 내용은 모두 그 등식들을 $k$에 대하여 더하는 일입니다. 유한 개를 더하는 데에는 아무 문제가 없고, 무한히 많이 더할 때에는 부분합을 한꺼번에 누르는 적분가능한 함수가 필요합니다. (2)가 그 일반적인 꼴이고 (3)과 (4)는 나비에–스토크스 방정식에서 쓰는 모양으로 적은 것입니다.

(3)의 가정은 비선형항이 $V$의 시험장에 대한 유계 범함수이고 그 크기의 제곱 $m(s)$가 시각에 대해 적분가능하다는 말입니다. 2차원에서는 이것이 성립하고, 3차원에서는 우리가 가진 어림으로는 확인되지 않습니다. 에너지 등식이 2차원의 모든 약한 해에서 증명되고 3차원에서는 부등식만 남는 까닭이 여기에 있습니다.

(5)는 $y$가 자기 자신의 적분으로 눌릴 때 지수보다 빨리 자랄 수 없다는 부등식입니다. [[gronwall-inequality|그론월 부등식]]과 같은 내용이지만 계수 $\beta$가 연속이 아니어도 됩니다. 두 해의 차를 잴 때 $\beta$ 자리에는 $\lVert \mathsf{D}v(s) \rVert^2$처럼 거의 모든 시각에만 유한한 함수가 들어가므로 이 꼴이 필요합니다.

## 증명

:::idea
적분가능한 함수를 계단함수의 부분합으로 가까이 하면 부분적분은 조각마다의 미적분학의 기본정리가 된다. 내적의 등식은 좌표마다의 부분적분을 $K$까지 더하고 지배 수렴 정리로 극한을 잡는다. 그론월 부등식은 부등식을 자기 자신에 되풀이해 넣어 지수함수의 급수를 만든다.
:::

:::hint
$B(t) = \int_0^t\beta$일 때 $\int_0^t\beta B^j$을 부분적분으로 구해 보세요.
:::

:::hint
(3)의 가정에 $y_k = g_k(s)/\lambda_k$를 넣으면 $\sum_kg_k(s)^2/\lambda_k$가 눌립니다.
:::

:::proof
**1의 증명.** *리만 적분가능한 인수.* $z : [0, T] \to \mathbb{R}$가 리만 적분가능하고 $|z| \le R$라 하자. $\Phi = (\varphi_n)$이 $f$를 $0$으로 늘인 함수의 표현이면 $\varphi_nz$는 $[0, T]$에서 리만 적분가능하고
$$
\sum_{n=1}^{\infty}\int_0^T|\varphi_nz| \le R\sum_{n=1}^{\infty}\int_{\mathbb{R}}|\varphi_n| < \infty
$$
이다. $s \in [0, T]$에서 $\sum_n|\varphi_n(s)z(s)| < \infty$라 하자. $z(s) \ne 0$이면 $\sum_n|\varphi_n(s)| < \infty$이므로 $f(s)z(s) = \sum_n\varphi_n(s)z(s)$이고, $z(s) = 0$이면 두 쪽이 모두 $0$이다. 그러므로 $(\varphi_nz)$는 $fz$의 항별 표현이고, [[representation-family|표현족과 르베그 적분가능한 함수의 급수]]의 (6)의 (ii)와 (2)의 (iii)에 의해 $fz$는 적분가능하며 그 표현이 $\Phi$와 $z$로 정해진다. $|fz| \le R|f|$이므로 [[properties-of-the-lebesgue-integral|르베그 적분의 선형성·단조성·절댓값]]의 (2)와 (3)에서 $|\int_0^Tfz| \le R\int_0^T|f|$이다.

(i) $z$를 $[a, b]$의 지시함수로 두면 $f$는 $[a, b]$에서 적분가능하다. $[0, a]$와 $[a, b]$의 지시함수의 합은 한 점 $a$ 밖에서 $[0, b]$의 지시함수와 같으므로 덧셈의 식이 성립한다. $s_N = \varphi_1 + \dots + \varphi_N$으로 두면 그 항목의 (6)에 의해 $\int|f - s_N| \to 0$이다. $|s_N| \le R_N$이라 하면 $a \le b$일 때
$$
\begin{aligned}
&\Bigl|\int_a^bf\Bigr| \\
&\quad \le R_N(b - a) + \int_0^T|f - s_N|
\end{aligned}
$$
이므로 $F$는 연속이다.

(ii) 앞의 것에 의해 $(fy_K)$의 표현족이 $\Phi$와 $(y_K)$로 정해지고, 모든 점에서 $fy_K \to fy$, $|fy_K| \le R|f|$이다. $|f|$의 표현도 $\Phi$로 정해진다. [[lebesgue-dominated-convergence-theorem|르베그 적분의 지배 수렴 정리와 파투 보조정리]]의 (2)의 (i)을 공집합을 영집합으로 하여 쓴다. $y$가 연속이면 $y_K = y$로, $y = \lVert u \rVert^2$이면 $y_K = \lVert P_Ku \rVert^2$으로 둔다.

(iii) $\gamma$, $\delta$의 표현의 부분합을 $s_N$, $s'_N$이라 하고
$$
\begin{aligned}
C_N(t) &= c(0) + \int_0^ts_N, \\
D_N(t) &= d(0) + \int_0^ts'_N
\end{aligned}
$$
으로 둔다. $[0, T]$를 유한 개의 구간으로 나누면 각 구간의 안쪽에서 $s_N$과 $s'_N$은 상수이고 $C_N$, $D_N$은 일차함수이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]에 의해
$$
\begin{aligned}
&C_N(t)D_N(t) = c(0)d(0) \\
&\quad + \int_0^t(s_ND_N + C_Ns'_N)
\end{aligned}
$$
이다. $|C_N - c| \le \int_0^T|s_N - \gamma| \to 0$이므로 $C_N$은 $c$로, 마찬가지로 $D_N$은 $d$로 고르게 수렴한다. 따라서
$$
\begin{aligned}
&\int_0^T|s_ND_N - \gamma d| \\
&\quad \le \sup|D_N|\int_0^T|s_N - \gamma| \\
&\qquad + \sup|D_N - d|\int_0^T|\gamma|
\end{aligned}
$$
도 $0$으로 수렴하고, 둘째 항도 같다. $N \to \infty$로 보낸다.

**2의 증명.** $c_k = c_k(u)$, $d_k = c_k(v)$로 쓴다. 1의 (iii)을 $k \le K$에서 더하고 1의 (i)을 쓰면
$$
\begin{aligned}
&\langle P_Ku(t), v(t) \rangle \\
&\quad = \langle P_Ku(a), v(a) \rangle + \int_a^tG_K
\end{aligned}
$$
이다. $(\gamma_k)$와 $(\delta_k)$의 표현족에서 1의 (ii)와 표현족과 르베그 적분가능한 함수의 급수의 (6)의 (iii)에 의해 $(G_K)$의 표현족이 정해진다. 르베그 적분의 지배 수렴 정리와 파투 보조정리의 (2)의 (iii)에 의해 $G$는 적분가능하고 $\int_a^tG_K \to \int_a^tG$이다. 왼쪽은 $\langle u(t), v(t) \rangle$로 수렴한다. 연속성은 1의 (i)이다.

**3의 증명.** $s \notin Z \cup Z_u$라 하자. $y_k = g_k(s)/\lambda_k$로 두면 $(\sum_{k \le K}g_k^2/\lambda_k)^2 \le m\sum_{k \le K}g_k^2/\lambda_k$이므로 $\sum_kg_k(s)^2/\lambda_k \le m(s)$이다. 코시–슈바르츠 부등식에서 $\sum_k|g_kc_k| \le m^{1/2}\lVert u \rVert_V$이다. 2를 $v = u$에 쓰자. 이때
$$
\begin{aligned}
G_K &= -2\nu\sum_{k=1}^{K}\lambda_kc_k^2 \\
&\quad + 2\sum_{k=1}^{K}g_kc_k
\end{aligned}
$$
는 $-2\nu\lVert u \rVert_V^2 + 2G_u$로 수렴하고
$$
|G_K| \le 2\nu\lVert u \rVert_V^2 + m + \lVert u \rVert_V^2
$$
이다. 오른쪽은 적분가능하므로 등식을 얻는다. $\lVert u \rVert_V^2$이 적분가능하므로 $G_u$도 그렇다. $\lVert u(t) \rVert^2$이 연속이므로 약하게 연속이고 소산이 유한한 함수의 (6)에 의해 $u \in C([0, T]; H)$이다. $2|G_u| \le \nu\lVert u \rVert_V^2 + m/\nu$를 넣으면 마지막 부등식이다.

**4의 증명.** (i) 2의 $G_K$는 $-2\nu\sum_{k \le K}\lambda_kc_kd_k$에 두 부분합을 더한 것이다. $Z_u \cup Z_v$ 밖에서 $|\sum_{k \le K}\lambda_kc_kd_k| \le \frac12(\lVert u \rVert_V^2 + \lVert v \rVert_V^2)$이고 이 합은 $\langle u, v \rangle_V$로 수렴하므로, 2의 가정이 적분가능한 함수 $\nu(\lVert u \rVert_V^2 + \lVert v \rVert_V^2) + 2h$로 성립한다. $\langle u, v \rangle_V$는 약하게 연속이고 소산이 유한한 함수의 (3)에 의해 적분가능하다.

(ii) $v \in \mathcal{W}_T$이고 $c_k(v(t))$는 연속인 도함수 $\delta_k = \langle v'(t), e_k \rangle$를 가지므로 $(\delta_k)$는 $v$의 변화율의 계수이고, 표현족은 표준 표현으로 정해진다. 2의 $G_K$는
$$
\begin{aligned}
&-\nu\sum_{k=1}^{K}\lambda_kc_kd_k + \sum_{k=1}^{K}g_kd_k \\
&\quad + \langle P_Ku, v' \rangle
\end{aligned}
$$
이고, 셋째 항은 $\lVert u \rVert\lVert v' \rVert$ 이하이므로 유계이며 $\langle u, v' \rangle$로 수렴한다. 나머지는 (i)과 같다.

**5의 증명.** (i) $t$를 고정하고 $A = \alpha(t)$로 둔다. $\alpha$가 단조증가이므로 $0 \le s \le t$인 모든 $s$에서 $y(s) \le A + \int_0^s\beta y$이다. $B(s) = \int_0^s\beta$로 두면 1의 (iii)과 귀납법에 의해 $j \ge 0$에서
$$
\int_0^s\beta B^j = \frac{B(s)^{j+1}}{j + 1}
$$
이다. 실제로 $B^{j+1} = B \cdot B^j$에 (iii)을 쓰면 $B^{j+1} = \int\beta B^j + \int B \cdot j\beta B^{j-1}$이다. $y \le M$인 $M \ge 0$을 잡는다. $J$에 대한 귀납법으로
$$
y(s) \le A\sum_{j=0}^{J-1}\frac{B(s)^j}{j!} + M\frac{B(s)^J}{J!}
$$
를 보이자. $J = 0$이면 $y \le M$이다. $J$에서 성립하면 $\beta \ge 0$이므로 양쪽에 $\beta$를 곱해 적분하고 $y(s) \le A + \int_0^s\beta y$에 넣어 $J + 1$의 식을 얻는다. $s = t$로 두고 $J \to \infty$로 보내면 $y(t) \le Ae^{B(t)}$이다.

(ii) $a = 0$일 때를 보이면 된다. $I(t) = \int_0^ty$, $Y(t) = y(t) + \mu I(t)$로 두자. $a \le t$이면 가정에서 $Y(t) = y(t) + \mu\int_a^ty + \mu I(a) \le Y(a)$이므로 $Y$는 단조감소이다. $I' = y = Y - \mu I$이므로 $(e^{\mu t}I)' = e^{\mu t}Y$이고
$$
\begin{aligned}
&\mu e^{\mu t}I(t) = \int_0^t\mu e^{\mu s}Y(s)\,ds \\
&\quad \ge Y(t)(e^{\mu t} - 1)
\end{aligned}
$$
이다. 따라서 $e^{\mu t}y(t) = e^{\mu t}Y(t) - \mu e^{\mu t}I(t) \le Y(t) \le Y(0) = y(0)$이다.
:::

## 예시와 반례

:::example[외력이 없는 선형 문제]
$g_k = 0$이면 $c_k(u(t)) = e^{-\nu\lambda_kt}c_k(u(0))$이고 (3)은 $m = 0$으로
$$
\lVert u(t) \rVert^2 + 2\nu\int_0^t\lVert u \rVert_V^2 = \lVert u(0) \rVert^2
$$
입니다. 좌표 하나에서 보면 $e^{-2\nu\lambda_kt} + 2\nu\lambda_k\int_0^te^{-2\nu\lambda_ks}ds = 1$이라는 등식입니다. 처음 에너지가 남은 에너지와 점성이 쓴 에너지로 빠짐없이 나뉩니다. $\lVert u \rVert_V^2 \ge \lambda_1\lVert u \rVert^2$이므로 (5)의 (ii)를 $y = \lVert u \rVert^2$, $\mu = 2\nu\lambda_1$로 쓰면 $\lVert u(t) \rVert \le e^{-\nu\lambda_1t}\lVert u(0) \rVert$입니다.
:::

:::example[계수가 처음 시각에 무한한 그론월 부등식]
$\beta(s) = \frac{1}{2\sqrt s}$($s > 0$)은 $0$ 근처에서 유계가 아니지만 적분가능하고 $\int_0^t\beta = \sqrt t$입니다. 그래서 $y(t) \le 1 + \int_0^t\beta y$이면 (5)의 (i)에 의해 $y(t) \le e^{\sqrt t}$입니다. $y(t) = e^{\sqrt t}$이면 가정과 결론에서 모두 등호입니다. $t = 1$에서 한계는 $e$이고, 계수가 $\frac12$로 일정할 때의 $\sqrt e$보다 큽니다.
:::

:::counterexample[비선형항이 눌리지 않으면 에너지가 저절로 생길 수 있다]
$\lambda_k = \sqrt k$, $T = 1$이고 $u$가 [[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 반례의 함수라 합니다. 곧 $u(0) = 0$이고 $s > 0$에서 $\lVert u(s) \rVert = 1$이며 $u \in \mathcal{W}_1$입니다. $c_k(u)$는 $0$ 근처에서 $0$이고 유한 개의 구간마다 매끄러우므로 변화율의 계수 $\gamma_k$가 있고, $g_k = \gamma_k + \nu\lambda_kc_k(u)$로 둘 수 있습니다. $0$과 구간의 끝점을 뺀 $s$에서 $\sum_k\gamma_kc_k(u)$는 $\frac12\lVert u \rVert^2$의 도함수이므로 $0$이고, $G_u = \nu\lVert u \rVert_V^2$입니다. (3)의 등식이 $a = 0$에서 성립한다면 $1 = 0$이 됩니다.

등식이 깨졌으므로 (3)의 가정을 만족하는 적분가능한 $m$은 없습니다. 좌표마다의 방정식과 유한한 소산만으로는 에너지가 번호가 무한히 큰 좌표에서 흘러드는 일을 막지 못합니다.
:::

## 확인 질문

:::check[(3)의 등식에서 시각 a 를 0 이 아닌 곳에 두는 것이 왜 쓸모 있는가?]
임의의 두 시각 사이의 등식이 있어야 (5)의 (ii)처럼 줄어드는 빠르기를 말할 수 있기 때문입니다. $0$에서 시작하는 부등식 하나만 알면 중간에 에너지가 늘었다가 줄어드는 것을 막지 못합니다.
:::

:::check[(5)의 (i)에서 y 가 연속이어야 하는가?]
아닙니다. 위로 유계이고 $\beta y$가 적분가능하면 됩니다. $u \in \mathcal{W}_T$의 $\lVert u(t) \rVert^2$은 연속이 아닐 수 있지만 유계이고, (1)의 (ii)에 의해 $\beta\lVert u \rVert^2$은 적분가능합니다.
:::
