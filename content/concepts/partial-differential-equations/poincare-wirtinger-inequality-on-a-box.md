---
title: 상자 위의 푸앵카레–비르팅거 부등식
title_en: Poincaré–Wirtinger Inequality on a Box
aliases: [평균을 뺀 푸앵카레 부등식, 비르팅거 부등식, Poincaré–Wirtinger inequality]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "26D10"]
level: undergrad
summary: "상자 위의 𝐇¹ 의 원소에서 평균을 빼면, 남은 것의 𝐋² 노름은 약한 도함수에 그 방향의 변의 길이를 곱한 것들로 눌린다. 경계에 관한 가정은 없다. 상수에는 1/π² 이 나오고, 코사인 함수가 등호를 준다. 약한 기울기가 0 인 원소는 상수라는 것도 나온다."
requires: [l2-space-of-an-open-set, weak-derivative, sobolev-space-h1, poincare-friedrichs-inequality, fundamental-theorem-of-calculus-second-form, vanishing-boundary-values-criterion, sobolev-space-h1-zero, closed-box-in-rn, parameter-integral-on-an-open-set, cauchy-schwarz-inequality, fubini-theorem-on-a-box, local-approximation-in-h1, restriction-and-zero-extension-in-l2]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1 Preliminaries: Sobolev and Hölder spaces, Theorem 1.6 의 첫째 부등식 (p.6)"
    checked: original
    note: "출처는 유계 립시츠 영역과 1 ≤ p < ∞ 에서 영역만으로 정해지는 상수가 있다는 것을 증명 없이 적는다. 이 항목은 상자와 p = 2 만 다루고 상수를 변의 길이로 적는다. 한 변수에서는 평균이 0 인 함수의 원시함수에 푸앵카레–프리드릭스 부등식을 쓰고, 여러 변수에서는 좌표를 하나씩 평균한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$Q = \{x \in \mathbb{R}^n : \text{모든 } j\text{에서 } a_j < x_j < a_j + \ell_j\}$라 하자($a_j \in \mathbb{R}$, $\ell_j > 0$). $Q$의 부피는 $\operatorname{vol}(Q) = \ell_1\cdots\ell_n$이다. $J_Q$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(Q)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 것이고, $J_Q1$은 값이 $1$인 상수함수가 주는 원소이다. $u \in \mathbf{L}^2(Q)$에 대하여
$$
\overline{u} = \frac{1}{\operatorname{vol}(Q)}\langle u, J_Q1 \rangle
$$
을 $u$의 **평균**이라 한다. $u = J_Qf$이면 $\overline{u} = \operatorname{vol}(Q)^{-1}\int_Q f$이다.

1. (부등식) 모든 $u \in \mathbf{H}^1(Q)$에서
   $$
   \begin{aligned}
   &\lVert u - \overline{u}\,J_Q1 \rVert^2 \\
   &\quad \le \frac{1}{\pi^2}\sum_{j=1}^{n} \ell_j^2\,\lVert \mathsf{D}_ju \rVert^2
   \end{aligned}
   $$
   이다.
2. (등호) $k \in \{1, \dots, n\}$이고 $f(x) = \cos(\pi(x_k - a_k)/\ell_k)$이면 $u = J_Qf$에서 (1)의 등호가 성립하고 $u \ne 0$, $\overline{u} = 0$이다.
3. (기울기로 재기) $u \in \mathbf{H}^1(Q)$라 하자.
   - (i) 모든 $j$에서 $\mathsf{D}_ju = 0$이면 $u = \overline{u}\,J_Q1$이다.
   - (ii) $\ell$이 $\ell_1, \dots, \ell_n$ 가운데 가장 큰 수이고 $\overline{u} = 0$이면
     $$
     \lVert u \rVert_{\mathbf{H}^1}^2 \le \Bigl(1 + \frac{\ell^2}{\pi^2}\Bigr)\sum_{j=1}^{n} \lVert \mathsf{D}_ju \rVert^2
     $$
     이다.
:::

:::english
Let $Q = \{x \in \mathbb{R}^n : a_j < x_j < a_j + \ell_j \text{ for every } j\}$ with $a_j \in \mathbb{R}$ and $\ell_j > 0$; its volume is $\operatorname{vol}(Q) = \ell_1\cdots\ell_n$. For $u \in \mathbf{L}^2(Q)$ call
$$
\overline{u} = \frac{1}{\operatorname{vol}(Q)}\langle u, J_Q1 \rangle
$$
the **mean** of $u$. If $u = J_Qf$, then $\overline{u} = \operatorname{vol}(Q)^{-1}\int_Q f$.

1. (Inequality) For every $u \in \mathbf{H}^1(Q)$
   $$
   \begin{aligned}
   &\lVert u - \overline{u}\,J_Q1 \rVert^2 \\
   &\quad \le \frac{1}{\pi^2}\sum_{j=1}^{n} \ell_j^2\,\lVert \mathsf{D}_ju \rVert^2.
   \end{aligned}
   $$
2. (Equality) If $k \in \{1, \dots, n\}$ and $f(x) = \cos(\pi(x_k - a_k)/\ell_k)$, then equality holds in (1) for $u = J_Qf$, and $u \ne 0$, $\overline{u} = 0$.
3. (Measuring by the gradient) Let $u \in \mathbf{H}^1(Q)$.
   - (i) If $\mathsf{D}_ju = 0$ for every $j$, then $u = \overline{u}\,J_Q1$.
   - (ii) If $\ell$ is the largest of $\ell_1, \dots, \ell_n$ and $\overline{u} = 0$, then
     $$
     \lVert u \rVert_{\mathbf{H}^1}^2 \le \Bigl(1 + \frac{\ell^2}{\pi^2}\Bigr)\sum_{j=1}^{n} \lVert \mathsf{D}_ju \rVert^2.
     $$
:::

## 직관

경계에서 묶지 않은 줄은 통째로 들어 올릴 수 있으므로 기울기만으로 높이를 누를 수 없습니다. 그러나 통째로 들어 올린 만큼을 빼고 나면 사정이 다릅니다. 평균이 $0$인 줄이 어디에선가 높으려면 다른 곳에서는 낮아야 하고, 그 사이에 기울기가 필요합니다.

가장 경제적인 모양은 한쪽 끝에서 가장 높고 다른 쪽 끝에서 가장 낮은 반 바퀴의 코사인입니다. 이 함수의 원시함수는 양 끝에서 $0$인 사인이고, 증명도 이 관계를 씁니다. 평균이 $0$이라는 것은 원시함수가 양 끝에서 $0$이라는 것과 같은 말이기 때문입니다.

(1)의 오른쪽에서 변의 길이가 곱해져 있다는 것이 쓸모 있습니다. 상자를 작게 나누면 상자마다 평균으로 바꾼 것과 원래의 것의 차이가 작아집니다. 도함수의 노름만 알면 그 차이를 미리 알 수 있습니다.

## 증명

:::idea
한 변수에서는 $G(t) = \int_a^t g$가 양 끝에서 $0$이므로 $G$에 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]을 씁니다. 여러 변수에서는 마지막 좌표로만 평균한 함수 $F$를 사이에 두고 $f - \overline{f} = (f - F) + (F - \overline{f})$로 나눕니다. 두 조각은 서로 직교합니다.
:::

:::hint
$\int g^2 = \int G'g$를 부분적분하면 $G$와 $g'$이 나옵니다. $G$의 노름은 다시 $g$의 노름으로 눌립니다.
:::

:::proof
**한 변수.** $a < b$, $\ell = b - a$이고 $g : [a, b] \to \mathbb{R}$가 연속미분가능하며 $\int_a^b g = 0$이라 하자.
$$
\int_a^b g^2 \le \frac{\ell^2}{\pi^2}\int_a^b (g')^2
$$
임을 보인다. $I = (a, b)$라 하고 $G(t) = \int_a^t g$로 둔다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $G$는 연속미분가능하고 $G' = g$이며, $G(a) = G(b) = 0$이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)에 의해 $J_IG \in \mathbf{H}^1_0(I)$이고 $\mathsf{D}_1J_IG = J_Ig$이다. $g$와 $g'$은 유계인 연속함수이므로 $J_Ig \in \mathbf{H}^1(I)$이고 $\mathsf{D}_1J_Ig = J_Ig'$이다. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)와 푸앵카레–프리드릭스 부등식의 (1)에 의해
$$
\begin{aligned}
\lVert J_Ig \rVert^2 &= -\langle J_IG, J_Ig' \rangle \\
&\le \lVert J_IG \rVert\,\lVert J_Ig' \rVert \\
&\le \frac{\ell}{\pi}\lVert J_Ig \rVert\,\lVert J_Ig' \rVert
\end{aligned}
$$
이다. $\lVert J_Ig \rVert = 0$이면 부등식은 분명하고, 아니면 나누어 얻는다.

**연속미분가능한 함수.** $R$가 변의 길이가 $\ell_1, \dots, \ell_n$인 비퇴화 닫힌 상자이고 $f$가 $R$를 포함하는 열린집합 $U$에서 연속미분가능하면, $\overline{f} = \operatorname{vol}(R)^{-1}\int_R f$라 할 때
$$
\int_R (f - \overline{f})^2 \le \frac{1}{\pi^2}\sum_{j=1}^{n} \ell_j^2\int_R (\partial_jf)^2
$$
임을 $n$에 대한 귀납법으로 보인다. $n = 1$은 방금 보인 것을 $g = f - \overline{f}$에 쓴 것이다.

$n \ge 2$이고 $n - 1$에서 참이라 하자. $R = R' \frown S$, $S = \{te_1 : a \le t \le b\}$로 쓴다([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (8)). $R$는 콤팩트이므로 모든 변을 조금 늘인 상자도 $U$에 포함되고, 따라서 $R'$을 포함하는 $\mathbb{R}^{n-1}$의 열린집합 $U'$이 있어 $y \in U'$이고 $a \le t \le b$이면 $y \frown te_1 \in U$이다. $y \in U'$에서
$$
F(y) = \frac{1}{\ell_n}\int_a^b f(y \frown te_1)\,dt
$$
로 두자. [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (2)와 (3)에 의해 $F$는 연속미분가능하고 $j \le n - 1$이면 $\partial_jF(y) = \ell_n^{-1}\int_a^b \partial_jf(y \frown te_1)\,dt$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&\ell_n\,(\partial_jF(y))^2 \\
&\quad \le \int_a^b (\partial_jf(y \frown te_1))^2\,dt
\end{aligned}
$$
이다. 아래에서 $R$ 위의 적분을 $R'$과 $[a, b]$ 위의 반복 적분으로 바꾸는 것은 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (5)이다. $F$의 $R'$에서의 평균은 $\overline{f}$이다. $y$를 고정하면 $t$에서의 값이 $f(y \frown te_1) - F(y)$인 함수의 적분은 $0$이므로, 한 변수의 부등식과
$$
\begin{aligned}
&\int_a^b (f(y \frown te_1) - \overline{f})^2\,dt \\
&\ = \int_a^b (f(y \frown te_1) - F(y))^2\,dt \\
&\qquad + \ell_n(F(y) - \overline{f})^2
\end{aligned}
$$
에서
$$
\begin{aligned}
\int_R (f - \overline{f})^2 &\le \frac{\ell_n^2}{\pi^2}\int_R (\partial_nf)^2 \\
&\quad + \ell_n\int_{R'} (F - \overline{f})^2
\end{aligned}
$$
를 얻는다. 귀납 가정을 $F$에 쓰고 위의 $\partial_jF$의 부등식을 넣으면 마지막 항은 $\pi^{-2}\sum_{j=1}^{n-1}\ell_j^2\int_R (\partial_jf)^2$ 이하이다.

**1의 증명.** $u \in \mathbf{H}^1(Q)$라 하자. 자연수 $m \ge 3$에 대하여, $x$가 모든 $j$에서 $a_j + \ell_j/m < x_j < a_j + \ell_j - \ell_j/m$을 만족할 때 $x \in V_m$이라 하자. $\overline{V_m}$은 $Q$에 포함되는 비퇴화 닫힌 상자이고 그 변의 길이는 $\ell_j$보다 작다. [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (2)의 (i)에 의해, 작은 $\varepsilon$에서 $u^{[\varepsilon]}$은 $\overline{V_m}$을 포함하는 열린집합에서 매끄럽고, $\varepsilon \to 0$일 때 $J_{V_m}(u^{[\varepsilon]}|_{V_m})$은 $\mathbf{H}^1(V_m)$에서 $\operatorname{res}_{V_m}u$로 수렴한다. 평균은 $\mathbf{L}^2(V_m)$에서 연속이므로, $u^{[\varepsilon]}$에 대한 위의 부등식에서 극한을 잡으면 $v_m = \operatorname{res}_{V_m}u$와 그 평균 $\overline{v_m}$에 대하여
$$
\begin{aligned}
&\lVert v_m \rVert^2 - \operatorname{vol}(V_m)\,\overline{v_m}^2 \\
&\ = \lVert v_m - \overline{v_m}\,J_{V_m}1 \rVert^2 \\
&\ \le \frac{1}{\pi^2}\sum_{j=1}^{n} \ell_j^2\lVert \mathsf{D}_jv_m \rVert^2 \\
&\ \le \frac{1}{\pi^2}\sum_{j=1}^{n} \ell_j^2\lVert \mathsf{D}_ju \rVert^2
\end{aligned}
$$
이다. 마지막은 $\mathsf{D}_jv_m = \operatorname{res}_{V_m}(\mathsf{D}_ju)$에서 나온다. $(V_m)$은 커지고 합집합이 $Q$이므로 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (7)에 의해 $m$이 커질 때 $\lVert v_m \rVert \to \lVert u \rVert$이고
$$
\begin{aligned}
\langle v_m, J_{V_m}1 \rangle &= \langle \operatorname{ext}_Q v_m, J_Q1 \rangle \\
&\to \langle u, J_Q1 \rangle
\end{aligned}
$$
이다. $\operatorname{vol}(V_m) \to \operatorname{vol}(Q)$이므로 왼쪽 끝은 $\lVert u \rVert^2 - \operatorname{vol}(Q)\,\overline{u}^2 = \lVert u - \overline{u}\,J_Q1 \rVert^2$으로 수렴한다.

**2의 증명.** $\omega = \pi/\ell_k$라 하자. $f$는 $Q$에서 유계이고 $\partial_kf(x) = -\omega\sin(\omega(x_k - a_k))$이며 $j \ne k$이면 $\partial_jf = 0$이다. $\int_0^{\ell_k}\cos(\omega t)\,dt = 0$이므로 $\overline{u} = 0$이고, $\int_0^{\ell_k}\cos(\omega t)^2\,dt = \int_0^{\ell_k}\sin(\omega t)^2\,dt = \ell_k/2$이므로 $\lVert \mathsf{D}_ku \rVert^2 = \omega^2\lVert u \rVert^2 > 0$이다.

**3의 증명.** (i)은 (1)의 오른쪽이 $0$인 경우이다. (ii)에서는 (1)에 의해 $\lVert u \rVert^2 \le \frac{\ell^2}{\pi^2}\sum_j\lVert \mathsf{D}_ju \rVert^2$이고, 양변에 $\sum_j\lVert \mathsf{D}_ju \rVert^2$을 더한다.
:::

## 예시와 반례

:::example[일차함수]
$Q = (0, 1) \times (0, 1)$이고 $f(x) = x_1$이면 $\overline{u} = \frac12$, $\lVert u - \frac12J_Q1 \rVert^2 = \frac1{12}$이고 (1)의 오른쪽은 $\frac{1}{\pi^2}$입니다. $\frac{1}{12} < \frac{1}{\pi^2}$이며 두 수의 비는 약 $0.82$입니다.
:::

:::counterexample[떨어진 두 조각에서는 상수를 잡을 수 없다]
$\Omega = (0, 1) \cup (2, 3)$에서 앞의 구간에서 $-1$, 뒤의 구간에서 $1$인 함수가 주는 원소 $u$는 평균이 $0$이고 $\mathsf{D}_1u = 0$이지만 $0$이 아닙니다. 평균을 빼는 것만으로는 조각마다 다르게 들어 올린 것을 없앨 수 없습니다. 상자는 연결이어서 이런 일이 없습니다.
:::

## 확인 질문

:::check[변의 길이가 모두 h 인 상자에서 (1)은 어떤 모양이 되는가?]
$\lVert u - \overline{u}\,J_Q1 \rVert \le \frac{h}{\pi}\bigl(\sum_j\lVert \mathsf{D}_ju \rVert^2\bigr)^{1/2}$입니다. 상수에 차원 $n$이 나오지 않습니다.
:::

:::check[경계에서 0 인 원소에서는 (1)과 푸앵카레–프리드릭스 부등식 가운데 어느 쪽이 더 강한가?]
한 변수에서 $u \in \mathbf{H}^1_0(Q)$이면 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]은 $\lVert u \rVert^2 \le \frac{\ell_1^2}{\pi^2}\lVert \mathsf{D}_1u \rVert^2$을 줍니다. $\lVert u - \overline{u}\,J_Q1 \rVert^2 = \lVert u \rVert^2 - \ell_1\overline{u}^2 \le \lVert u \rVert^2$이므로 이 경우에는 (1)이 거기서 나옵니다. (1)의 값어치는 경계에 관한 가정이 없다는 데 있습니다.
:::
