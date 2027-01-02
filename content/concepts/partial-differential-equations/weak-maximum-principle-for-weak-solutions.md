---
title: 약한 해의 비교 원리
title_en: The Comparison Principle for Weak Solutions
aliases: [약한 해의 최대 원리, 약한 꼴의 최대 원리, 비교 원리, weak maximum principle, comparison principle]
kind: theorem
field: partial-differential-equations
msc: ["35B50", "35B51", "35D30"]
level: undergrad
summary: "오른쪽이 0 이상이고 경계에서 0 이상이면 타원형 방정식의 약한 해는 0 이상이라는 것을 증명한다. 여기서 두 해의 비교, 경계값으로 해를 아래위에서 누르는 최대 원리, 영역의 너비로 적은 해의 크기의 어림이 나온다. 이차 도함수도 경계의 매끄러움도 쓰지 않는다."
requires: [weak-solution-of-the-dirichlet-problem, lipschitz-functions-of-l2-elements, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, multiplication-operators-on-l2-of-an-open-set, sobolev-space-h1, sobolev-space-h1-zero, weak-derivative, weak-derivatives-of-classical-functions, chain-rule-in-h1, positive-part-in-h1, poincare-friedrichs-inequality, vanishing-boundary-values-criterion]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절, Proposition 1.13 과 증명 (pp.14–15), Lemma 1.14 와 증명 (pp.15–16)"
    checked: original
    note: "Proposition 1.13 은 라플라스 작용소의 경우의 (1)이고, 시험함수 자리에 음의 부분을 바로 넣어 증명한다. 이 항목은 음의 부분을 조금 깎은 원소를 넣고 극한을 잡으며, 계수가 변하는 방정식에서 증명한다. Lemma 1.14 는 경계값이 있는 경우의 크기의 어림으로, 상수가 영역의 지름에만 의존한다고 적는다. (4)는 경계값이 0 인 경우에 이차식과 비교하는 같은 방법으로 상수를 계산한 것이다."
  - ref: dionne-partial-differential-equations
    loc: "General Maximum Principle 절, 디리클레 문제의 최대 원리 명제와 증명 (elliptic.tex:6865–7008), 계수가 변하는 방정식의 정리와 증명 (elliptic.tex:7014–7139)"
    checked: original
    note: "출처는 영차항의 계수가 1 인 방정식의 해가 폐포까지 연속일 때, 해를 경계값과 f 의 상한과 하한으로 누른다. 0 이하에서 0 이고 도함수가 유계인 연속미분가능한 함수를 해와 합성해 시험하는 방법이 이 항목의 (1)의 증명과 같은 종류이다. 계수가 변하는 방정식의 정리는 폐포까지 연속인 약한 해에서, f 가 0 이상이고 경계에서 0 이상이면 해가 0 이상이라는 것과, 영차항이 없고 영역이 유계이며 f = 0 이면 해가 경계값의 하한과 상한 사이에 있다는 것이다. 이 항목의 (1)과 (3)에 해당하며, 출처는 계수의 도함수에 관한 조건을 더 둔다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 유계 열린집합이고 공집합이거나 연결이 아니어도 된다. $(A, c_0)$은 $\Omega$에서 상수 $c$, $C$로 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 계수의 조건을 만족하고, 형식 $a$와 "방정식을 약한 꼴로 만족한다"는 그 항목의 것이다. $\mathbf{L}^2(\Omega)$의 원소 사이의 $u \ge 0$, $u \le v$와 $u^+$, $u^-$는 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 것이고, $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $C_c^1(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다. 실수 $m$과 $u \in \mathbf{L}^2(\Omega)$에 대하여 $m \le u$는 $J_\Omega m \le u$를, $u \le m$은 $u \le J_\Omega m$을 뜻하고, $|u| \le m$은 $-m \le u \le m$을 뜻한다($J_\Omega m$은 값이 $m$인 상수함수가 주는 원소이다).

1. (비교 원리) $u \in \mathbf{H}^1(\Omega)$가 $0 \le \varphi$인 모든 $\varphi \in C_c^1(\Omega)$에서 $a(J_\Omega\varphi, u) \ge 0$이고 $u^- \in \mathbf{H}^1_0(\Omega)$이면 $u \ge 0$이다. $g \in \mathbf{H}^1(\Omega)$가 $0$ 이상이고 $u - g \in \mathbf{H}^1_0(\Omega)$이면 $u^- \in \mathbf{H}^1_0(\Omega)$이다.
2. (두 해의 비교) $f_1, f_2 \in \mathbf{L}^2(\Omega)$, $F \in \mathbf{L}^2(\Omega)^n$이고 $f_1 \le f_2$라 하자. $i = 1, 2$에서 $u_i \in \mathbf{H}^1(\Omega)$가
   $$
   \begin{aligned}
   &-\operatorname{div}(A\operatorname{grad} u_i) + c_0u_i \\
   &\quad = f_i - \operatorname{div} F
   \end{aligned}
   $$
   를 약한 꼴로 만족하고 $(u_1 - u_2)^+ \in \mathbf{H}^1_0(\Omega)$이면 $u_1 \le u_2$이다. 특히 디리클레 문제의 약한 해는 $F = 0$이고 $f \ge 0$이면 $0$ 이상이다.
3. (최대 원리) $g \in \mathbf{H}^1(\Omega)$이고 실수 $m$, $M$이 $m \le g \le M$을 만족하며, $c_0 = 0$이거나 $m \le 0 \le M$이라 하자. $u \in \mathbf{H}^1(\Omega)$가 $-\operatorname{div}(A\operatorname{grad} u) + c_0u = 0$을 약한 꼴로 만족하고 $u - g \in \mathbf{H}^1_0(\Omega)$이면 $m \le u \le M$이다.
4. (크기의 어림) $A$가 단위행렬이고, $j \in \{1, \dots, n\}$과 실수 $\alpha$, $d > 0$이 있어 $\Omega$의 모든 점에서 $\alpha < x_j < \alpha + d$라 하자. $f \in \mathbf{L}^2(\Omega)$와 실수 $M_0 \ge 0$이 $|f| \le M_0$을 만족하면, $F = 0$인 디리클레 문제의 약한 해 $u$에 대하여
   $$
   q(x) = \frac{M_0}{2}(x_j - \alpha)(\alpha + d - x_j)
   $$
   로 쓸 때 $-J_\Omega q \le u \le J_\Omega q$이다. 따라서 $|u| \le \frac{M_0d^2}{8}$이다.
:::

:::english
Let $\Omega$ be a bounded open subset of $\mathbb{R}^n$, possibly empty or not connected. Let $(A, c_0)$ satisfy the condition on the coefficients of the entry on weak solutions of the Dirichlet problem in $\Omega$ with constants $c$, $C$; the form $a$ and the phrase "satisfies the equation in the weak form" are those of that entry. The relations $u \ge 0$, $u \le v$ between elements of $\mathbf{L}^2(\Omega)$ and $u^+$, $u^-$ are as in the entry on composition with Lipschitz functions. The spaces $\mathbf{H}^1(\Omega)$, $\mathbf{H}^1_0(\Omega)$, the map $J_\Omega$ and the set $C_c^1(\Omega)$ are as in their entries. For a real number $m$ and $u \in \mathbf{L}^2(\Omega)$, $m \le u$ means $J_\Omega m \le u$, $u \le m$ means $u \le J_\Omega m$, and $|u| \le m$ means $-m \le u \le m$, where $J_\Omega m$ is the element given by the constant function with value $m$.

1. (Comparison principle) If $u \in \mathbf{H}^1(\Omega)$ satisfies $a(J_\Omega\varphi, u) \ge 0$ for all $\varphi \in C_c^1(\Omega)$ with $0 \le \varphi$, and $u^- \in \mathbf{H}^1_0(\Omega)$, then $u \ge 0$. If $g \in \mathbf{H}^1(\Omega)$ is $\ge 0$ and $u - g \in \mathbf{H}^1_0(\Omega)$, then $u^- \in \mathbf{H}^1_0(\Omega)$.
2. (Comparison of two solutions) Let $f_1, f_2 \in \mathbf{L}^2(\Omega)$, $F \in \mathbf{L}^2(\Omega)^n$ and $f_1 \le f_2$. Suppose that for $i = 1, 2$ the element $u_i \in \mathbf{H}^1(\Omega)$ satisfies
   $$
   \begin{aligned}
   &-\operatorname{div}(A\operatorname{grad} u_i) + c_0u_i \\
   &\quad = f_i - \operatorname{div} F
   \end{aligned}
   $$
   in the weak form, and $(u_1 - u_2)^+ \in \mathbf{H}^1_0(\Omega)$. Then $u_1 \le u_2$. In particular the weak solution of the Dirichlet problem is $\ge 0$ if $F = 0$ and $f \ge 0$.
3. (Maximum principle) Let $g \in \mathbf{H}^1(\Omega)$ and let $m$, $M$ be real with $m \le g \le M$. Suppose that $c_0 = 0$ or $m \le 0 \le M$. If $u \in \mathbf{H}^1(\Omega)$ satisfies $-\operatorname{div}(A\operatorname{grad} u) + c_0u = 0$ in the weak form and $u - g \in \mathbf{H}^1_0(\Omega)$, then $m \le u \le M$.
4. (A bound on the size) Let $A$ be the identity matrix, and let $j \in \{1, \dots, n\}$, $\alpha \in \mathbb{R}$, $d > 0$ be such that $\alpha < x_j < \alpha + d$ at every point of $\Omega$. Let $f \in \mathbf{L}^2(\Omega)$ and $M_0 \ge 0$ satisfy $|f| \le M_0$, and let $u$ be the weak solution of the Dirichlet problem with $F = 0$. With
   $$
   q(x) = \frac{M_0}{2}(x_j - \alpha)(\alpha + d - x_j)
   $$
   we have $-J_\Omega q \le u \le J_\Omega q$. Hence $|u| \le \frac{M_0d^2}{8}$.
:::

## 직관

막을 위로만 밀면 막은 테두리 아래로 내려가지 않습니다. 이것을 두 번 미분하지 않고 보이려면 에너지를 보면 됩니다. 해 $u$가 $0$ 아래로 내려간 부분이 있다고 합시다. 그 부분 $u^-$를 시험하는 원소로 쓰면, 왼쪽 $a(u^-, u)$는 내려간 부분의 에너지에 음의 부호를 붙인 값입니다. 오른쪽은 $0$ 이상이므로 그 에너지는 $0$이어야 하고, 경계에서 $0$인 원소의 에너지가 $0$이면 그 원소가 $0$입니다.

경계의 조건은 "$u^-$가 경계에서 $0$이다"로 적습니다. 점마다의 값을 읽지 않고도 경계에서 음수가 아니라는 뜻을 담는 방법입니다.

(4)는 답을 아는 문제와 비교합니다. 너비가 $d$인 띠에서 힘이 어디서나 $M_0$이고 양쪽 벽에서 $0$인 해는 포물선 $q$입니다. 영역이 띠 안에 들어 있고 힘이 $M_0$을 넘지 않으면 해는 이 포물선을 넘지 못합니다.

## 증명

:::idea
$u^-$를 바로 넣는 대신 $u^-$를 아래에서 조금 깎은 $v = \theta_\delta(-u)$를 시험하는 원소로 쓴다. 연쇄법칙의 에너지 부등식이 $a(v, u) \le -c\lVert \mathsf{D}v \rVert^2$을 주므로 $v = 0$이고, $\delta \to 0$으로 보낸다. 나머지는 두 원소의 차에 (1)을 쓴다.
:::

:::hint
$0 \le v \le u^-$이고 $u^- \in \mathbf{H}^1_0(\Omega)$이면 $v$는 어떤 공간에 드는가?
:::

:::hint
(3)에서는 $u - J_\Omega m$에, (4)에서는 $J_\Omega q - u$와 $J_\Omega q + u$에 (1)을 써라.
:::

:::proof
**부호에 관한 준비.** (가) $w, z \in \mathbf{L}^2(\Omega)$가 $w \le z$를 만족하면 $z^- \le w^-$이다. $\varepsilon > 0$이라 하자. [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (4)의 (i)에 의해 $z - w = (z - w)^+$이다. $\lVert w - J_\Omega f \rVert < \varepsilon$, $\lVert (z - w) - J_\Omega h \rVert < \varepsilon$인 $f, h \in C_c(\Omega)$를 잡자. 양의 부분을 잡는 사상과 음의 부분을 잡는 사상은 그 항목의 (1)의 (i)에 의해 거리를 늘리지 않으므로 $\lVert (z - w) - J_\Omega(h^+) \rVert < \varepsilon$이고
$$
\begin{gathered}
\lVert w^- - J_\Omega(f^-) \rVert < \varepsilon, \\
\lVert z^- - J_\Omega((f + h^+)^-) \rVert < 2\varepsilon
\end{gathered}
$$
이다. 모든 점에서 $(f + h^+)^- \le f^-$이므로 $J_\Omega(f^-) - J_\Omega((f + h^+)^-)$는 $0$ 이상이고, $w^- - z^-$와의 거리가 $3\varepsilon$보다 작다. $\varepsilon$은 아무 양수이고 $0$ 이상인 원소 전체의 집합은 닫혀 있으므로(그 항목의 (4)의 (ii)) $w^- - z^- \ge 0$이다.

(나) 모든 $u \in \mathbf{L}^2(\Omega)$와 $\delta > 0$에서 $\langle \theta_\delta(-u), \mathsf{M}_{c_0}u \rangle \le 0$이다. $\theta_\delta$는 [[chain-rule-in-h1|약한 도함수의 연쇄법칙]]의 (4)의 것이다. [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (2)의 (i)에 의해 $c_0$을 $c_0^+$로 바꾸어도 작용소가 같으므로 $c_0 \ge 0$이라 해도 된다. $u = J_\Omega f$, $f \in C_c(\Omega)$이면 이 내적은 $\int_\Omega c_0f\,\theta_\delta(-f)$이고, $f(x) \ge 0$이면 $\theta_\delta(-f(x)) = 0$, $f(x) < 0$이면 $\theta_\delta(-f(x)) \ge 0$이므로 적분하는 함수가 $0$ 이하이다. 두 사상 $u$에 대한 $\theta_\delta(-u)$와 $\mathsf{M}_{c_0}u$는 연속이고 $J_\Omega(C_c(\Omega))$는 조밀하므로 모든 $u$에서 성립한다.

**(1).** $v$를 $a(v, u)$로 보내는 사상은 $\mathbf{H}^1(\Omega)$에서 연속이다. [[positive-part-in-h1|양의 부분과 절댓값]]의 (3)에 의해 $\mathbf{H}^1_0(\Omega)$의 $0$ 이상인 원소는 모두 $0 \le \varphi$인 $\varphi \in C_c^1(\Omega)$가 주는 원소들의 극한이므로, $0 \le v$인 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $a(v, u) \ge 0$이다.

$\delta > 0$이고 $v = \theta_\delta(-u)$라 하자. 약한 도함수의 연쇄법칙의 (1)과 (4)의 (i)에 의해 $v \in \mathbf{H}^1(\Omega)$이다. 모든 실수 $t$에서 $0 \le \theta_\delta(-t) \le (-t)^+ = t^-$이므로 립시츠 함수와의 합성과 부호의 (4)의 (iv)에 의해 $0 \le v \le u^-$이다. $u^- \in \mathbf{H}^1_0(\Omega)$이므로 양의 부분과 절댓값의 (2)에 의해 $v \in \mathbf{H}^1_0(\Omega)$이다. 따라서
$$
\begin{aligned}
0 &\le a(v, u) \\
&= -\langle \mathsf{D}(\theta_\delta(-u)), \mathsf{M}_A\mathsf{D}(-u) \rangle \\
&\quad + \langle \theta_\delta(-u), \mathsf{M}_{c_0}u \rangle \\
&\le -c\lVert \mathsf{D}v \rVert^2
\end{aligned}
$$
이다. 마지막 부등식은 약한 도함수의 연쇄법칙의 (3)을 $-u$와 $\theta_\delta$에 쓴 것과 (나)이다. 그러므로 $\mathsf{D}v = 0$이고, [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $v = 0$이다. 약한 도함수의 연쇄법칙의 (4)의 (ii)에 의해 $\delta \to 0$일 때 $\theta_\delta(-u)$는 $(-u)^+ = u^-$로 수렴하므로 $u^- = 0$이고 $u = u^+ \ge 0$이다.

둘째 문장을 보이자. $g \ge 0$이므로 $u - g \le u$이고 (가)에 의해 $0 \le u^- \le (u - g)^-$이다. $u - g \in \mathbf{H}^1_0(\Omega)$이므로 양의 부분과 절댓값의 (1)에 의해 $(u - g)^- \in \mathbf{H}^1_0(\Omega)$이고 $u^- \in \mathbf{H}^1(\Omega)$이다. 그 항목의 (2)에 의해 $u^- \in \mathbf{H}^1_0(\Omega)$이다.

**(2).** $u = u_2 - u_1$이라 하자. $0 \le \varphi$인 $\varphi \in C_c^1(\Omega)$에서 두 등식을 빼면 $a(J_\Omega\varphi, u) = \langle J_\Omega\varphi, f_2 - f_1 \rangle \ge 0$이다. $u^- = (-u)^+ = (u_1 - u_2)^+ \in \mathbf{H}^1_0(\Omega)$이므로 (1)에 의해 $u \ge 0$이다. 마지막 문장은 $f_1 = 0$, $u_1 = 0$인 경우이다. $u_2 \in \mathbf{H}^1_0(\Omega)$이면 $(-u_2)^+ \in \mathbf{H}^1_0(\Omega)$이기 때문이다.

**(3).** $w = u - J_\Omega m$이라 하자. $\Omega$가 유계이므로 $J_\Omega m \in \mathbf{H}^1(\Omega)$이고 그 약한 기울기는 $0$이다. $0 \le \varphi$인 $\varphi \in C_c^1(\Omega)$에서
$$
\begin{aligned}
&a(J_\Omega\varphi, w) \\
&\quad = -m\langle J_\Omega\varphi, \mathsf{M}_{c_0}J_\Omega1 \rangle \\
&\quad = -m\int_\Omega c_0\varphi
\end{aligned}
$$
이다. $c_0 = 0$이거나 $m \le 0$이므로 이 값은 $0$ 이상이다($c_0$은 무시할 수 있는 집합 밖에서 $0$ 이상이고, (나)에서처럼 $c_0^+$로 바꾸어도 된다). $g - J_\Omega m \ge 0$이고 $w - (g - J_\Omega m) = u - g \in \mathbf{H}^1_0(\Omega)$이므로 (1)의 둘째 문장과 첫째 문장에 의해 $w \ge 0$이다. $u \le M$은 $-u$, $-g$, $-M$에 지금 보인 것을 쓰면 된다.

**(4).** $q$는 $\mathbb{R}^n$에서 매끄럽고 $\Omega$에서 $q$와 $\partial_jq$가 유계이며 $i \ne j$이면 $\partial_iq = 0$이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $J_\Omega q \in \mathbf{H}^1(\Omega)$이다. $\partial_j\partial_jq = -M_0$이므로 $0 \le \varphi$인 $\varphi \in C_c^1(\Omega)$에서, [[weak-derivative|약한 도함수]]의 정의에 의해
$$
\begin{aligned}
&\langle \mathsf{D}(J_\Omega\varphi), \mathsf{D}(J_\Omega q) \rangle \\
&\quad = \langle J_\Omega(\partial_j\varphi), J_\Omega(\partial_jq) \rangle \\
&\quad = \langle J_\Omega\varphi, J_\Omega M_0 \rangle
\end{aligned}
$$
이다. $\Omega$에서 $q \ge 0$이므로 $\langle J_\Omega\varphi, \mathsf{M}_{c_0}J_\Omega q \rangle \ge 0$이다. 따라서
$$
\begin{aligned}
&a(J_\Omega\varphi, J_\Omega q \mp u) \\
&\quad \ge \langle J_\Omega\varphi, J_\Omega M_0 \mp f \rangle \ge 0
\end{aligned}
$$
이다. $(J_\Omega q \mp u) - J_\Omega q = \mp u \in \mathbf{H}^1_0(\Omega)$이고 $J_\Omega q \ge 0$이므로 (1)에 의해 $J_\Omega q \mp u \ge 0$이다. $\Omega$에서 $q \le \frac{M_0d^2}{8}$이므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[구간에서 어림이 등식이 되는 경우]
$\Omega = (0, d)$이고 $f = J_\Omega1$, $A$가 단위행렬, $c_0 = 0$이라 합시다. $q(x) = \frac{1}{2}x(d - x)$가 주는 원소는 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $\mathbf{H}^1_0(\Omega)$에 들고, (4)의 증명의 계산이 그것이 약한 해라는 것을 보입니다. $q$의 최댓값은 $x = \frac{d}{2}$에서의 $\frac{d^2}{8}$입니다. 그래서 (4)의 $\frac{1}{8}$은 더 작은 수로 바꿀 수 없습니다.
:::

:::example[힘이 닿지 않는 조각]
$\Omega = (0, 1) \cup (2, 3)$이고 $f$가 $(0, 1)$의 지시함수가 주는 원소라 합시다. $-\operatorname{lap} u = f$의 디리클레 문제의 약한 해는 $(0, 1)$에서 $\frac{1}{2}x(1 - x)$이고 $(2, 3)$에서 $0$인 함수가 줍니다. $f \ge 0$이고 $f \ne 0$이지만 $u$는 $(2, 3)$에서 $0$입니다. (2)는 $u \ge 0$이라고만 말하고, 모든 점에서 양수라고 말하지 않습니다.
:::

:::counterexample[영차항의 계수가 음수인 경우]
$\Omega = (0, \pi)$이고 $A$가 단위행렬, $c_0 = -2$라 합시다. $w(x) = -\sin x$가 주는 원소 $u$는 $\mathbf{H}^1_0(\Omega)$에 들고, $-w''(x) - 2w(x) = -\sin x + 2\sin x = \sin x$이므로 부분적분에 의해 $f = J_\Omega\sin$인 방정식을 약한 꼴로 만족합니다. $f \ge 0$이지만 $u \le 0$이고 $u \ne 0$입니다. 계수의 조건에서 $c_0 \ge 0$을 빼면 (2)가 깨집니다.
:::

:::counterexample[경계의 조건을 뺀 경우]
$\Omega$가 공집합이 아니고 $c_0 = 0$이면 $u = -J_\Omega1$은 모든 $\varphi$에서 $a(J_\Omega\varphi, u) = 0$을 만족하지만 $0$ 이상이 아닙니다. $u^- = J_\Omega1$은 공간 𝐇¹₀(Ω)의 (7)에 의해 $\mathbf{H}^1_0(\Omega)$의 원소가 아니므로 (1)의 가정에 맞지 않습니다.
:::

## 확인 질문

:::check[$g$가 $\overline{\Omega}$에서 연속인 함수이고 경계에서만 $m \le g \le M$이면 (3)을 쓸 수 있는가?]
$g$가 주는 원소가 $\mathbf{H}^1(\Omega)$에 들면 쓸 수 있습니다. $g$ 대신 $h = \min(\max(g, m), M)$을 쓰면 됩니다. $h$가 주는 원소는 양의 부분과 절댓값의 (4)에 의해 $\mathbf{H}^1(\Omega)$에 들고, $g - h$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이므로 경계에서 0 인 연속함수의 (1)에 의해 $\mathbf{H}^1_0(\Omega)$의 원소를 줍니다. 그래서 $u - J_\Omega h \in \mathbf{H}^1_0(\Omega)$이고 $m \le h \le M$입니다.
:::

:::check[(2)에서 $f_1 = f_2$이고 $u_1 - u_2 \in \mathbf{H}^1_0(\Omega)$이면 무엇을 얻는가?]
두 방향으로 (2)를 쓰면 $u_1 \le u_2$이고 $u_2 \le u_1$이므로 $u_1 = u_2$입니다. 비교 원리에서 유일성이 다시 나옵니다.
:::

:::check[$\Omega$가 길고 얇으면 (4)는 지름이 아니라 무엇을 보는가?]
가장 좁은 방향의 너비를 봅니다. $0 < x_1 < 10$, $0 < x_2 < 1$인 직사각형에서 $j = 2$, $d = 1$로 쓰면 $|u| \le \frac{M_0}{8}$입니다. $j = 1$로 쓰면 그보다 $100$배 큰 수만 얻습니다.
:::
