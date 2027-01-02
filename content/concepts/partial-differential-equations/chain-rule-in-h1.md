---
title: 약한 도함수의 연쇄법칙
title_en: Chain Rule in H¹
aliases: [소볼레프 공간에서의 합성, 매끄럽게 자른 양의 부분, chain rule for weak derivatives, superposition in Sobolev spaces]
kind: theorem
field: partial-differential-equations
msc: ["46E35"]
level: undergrad
summary: 도함수가 유계이고 립시츠 연속인 실함수를 𝐇¹ 의 원소에 합성하면 다시 𝐇¹ 의 원소가 되고 보통의 연쇄법칙이 성립한다. 합성한 원소로 시험할 때 쓰는 에너지 부등식과, 양의 부분을 도함수가 연속이 되도록 깎은 함수를 마련한다.
requires: [weak-derivative, weak-derivatives-of-classical-functions, sobolev-space-h1, local-approximation-in-h1, lipschitz-functions-of-l2-elements, multiplication-operators-on-l2-of-an-open-set, mollification-in-l2, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, square-integrable-functions-on-an-open-set, lipschitz-continuity, mean-value-theorem, rules-for-k-times-continuously-differentiable-maps, fundamental-theorem-of-calculus-second-form, heine-borel-in-rn]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces (pp.15–16)"
    checked: original
    note: "출처는 매끄러운 함수에서 보인 연쇄법칙을 조밀성으로 소볼레프 공간에 옮길 수 있다고만 적는다. (1)의 진술을 가정까지 정해 적고, 전체에서의 조밀성 대신 시험함수의 둘레에서의 어림으로 증명했다."
  - ref: dionne-partial-differential-equations
    loc: "Trace Operators 절의 Appendix, 보조정리 sob_comp_DF (sobolev.tex:4815–4829), 명제 sob_w0_trad2 의 둘째 증명 (sobolev.tex:4876–4893), General Maximum Principle 절, 명제 ell_max_DP 의 증명 (elliptic.tex:6890–6908)"
    checked: original
    note: "보조정리 sob_comp_DF 는 k번까지의 도함수가 f 의 값의 집합의 폐포에서 유계인 함수를 W^{k,p} 의 원소 f 에 합성하면 다시 W^{k,p} 에 든다는 것으로 (1)의 마지막 문장에 해당하고, 출처는 증명의 개요만 적는다. (4)의 θ_δ 는 출처의 뒤의 두 증명이 쓰는 함수, 곧 크기가 작은 값을 0 으로 깎는 함수와 0 이하에서 0 인 함수를 합친 것과 같은 발상이고, (4)의 (iii)은 앞의 증명에서 깎은 함수의 받침이 영역 안에 든다는 것에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathsf{D}_j u$와 $\mathsf{D}u$는 [[weak-derivative|약한 도함수]]의 것이다. $\Omega$에서 합성할 수 있다는 말과 $\theta(u)$, $\mathsf{M}_{g(u)}$, $u^+$는 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 것이고, $\mathsf{M}_A$와 무시할 수 있는 집합은 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 것이다. $\mathsf{M}_{g(u)}$를 $\mathbf{L}^2(\Omega)^n$의 원소에 쓸 때는 성분마다 쓴다.

(1)–(3)과 (5)에서 $\theta : \mathbb{R} \to \mathbb{R}$는 미분가능하고, $\theta'$은 유계이며 [[lipschitz-continuity|립시츠 연속]]이고, $\Omega$가 유계이거나 $\theta(0) = 0$이다. $|\theta'| \le L$이라 하자. 그러면 $\theta$는 $\Omega$에서 합성할 수 있다.

1. (연쇄법칙) $u \in \mathbf{L}^2(\Omega)$이고 $\mathsf{D}_j u$가 있으면 $\mathsf{D}_j(\theta(u))$도 있고
   $$
   \mathsf{D}_j(\theta(u)) = \mathsf{M}_{\theta'(u)}(\mathsf{D}_j u)
   $$
   이다. 따라서 $u \in \mathbf{H}^1(\Omega)$이면 $\theta(u) \in \mathbf{H}^1(\Omega)$이다.
2. (크기) $u \in \mathbf{H}^1(\Omega)$이면 $\lVert \mathsf{D}(\theta(u)) \rVert \le L\lVert \mathsf{D}u \rVert$이다. $\theta(0) = 0$이면 $\lVert \theta(u) \rVert_{\mathbf{H}^1} \le L\lVert u \rVert_{\mathbf{H}^1}$이다.
3. (에너지 부등식) $g : \mathbb{R} \to [0, 1]$이 립시츠 연속이고 $\theta' = g^2$이라 하자. $A$가 성분이 모두 유계이고 상자마다 적분가능한 $n \times n$ 행렬값 함수이고, 실수 $c \ge 0$과 무시할 수 있는 집합 $E \subseteq \Omega$가 있어 모든 $x \in \Omega - E$와 $\xi \in \mathbb{R}^n$에서 $\langle A(x)\xi, \xi \rangle \ge c\lVert \xi \rVert^2$이라 하자. 그러면 모든 $u \in \mathbf{H}^1(\Omega)$에서
   $$
   \langle \mathsf{M}_A\mathsf{D}u, \mathsf{D}(\theta(u)) \rangle \ge c\lVert \mathsf{D}(\theta(u)) \rVert^2
   $$
   이다.
4. (깎은 양의 부분) $\delta > 0$에 대하여
   $$
   \begin{gathered}
   g_\delta(s) = \min\Bigl\{1, \max\Bigl\{0, \frac{s - \delta}{\delta}\Bigr\}\Bigr\}, \\
   \theta_\delta(t) = \int_0^t g_\delta(s)^2\,ds
   \end{gathered}
   $$
   로 둔다.
   - (i) $g_\delta$는 립시츠 연속이고 $\theta_\delta$는 미분가능하며 $\theta_\delta' = g_\delta^2$은 $[0, 1]$에 값을 갖고 립시츠 연속이다. $t \le \delta$이면 $\theta_\delta(t) = 0$이고, $t \ge 2\delta$이면 $\theta_\delta(t) = t - \frac{5}{3}\delta$이다. 모든 $t$에서 $0 \le t^+ - \theta_\delta(t) \le \frac{5}{3}\delta$이다. 따라서 $\theta_\delta$와, $t$를 $\theta_\delta(t) - \theta_\delta(-t)$로 보내는 함수는 모든 열린집합에서 (1)–(3)의 가정을 만족한다.
   - (ii) 모든 $u \in \mathbf{L}^2(\Omega)$에서 $\delta \to 0$일 때 $\theta_\delta(u)$는 $\mathbf{L}^2(\Omega)$에서 $u^+$로 수렴한다.
   - (iii) $w : \Omega \to \mathbb{R}$가 연속이고, 모든 $\delta > 0$에서 $\{x \in \Omega : |w(x)| \ge \delta\}$가 콤팩트이면 $\theta_\delta \circ w$와 $x$에서의 값이 $\theta_\delta(w(x)) - \theta_\delta(-w(x))$인 함수는 $C_c(\Omega)$의 원소이다. $w$가 연속미분가능하면 둘 다 $C_c^1(\Omega)$의 원소이다.
5. (합성의 연속) $u \in \mathbf{H}^1(\Omega)$이고 $(u_m)$이 $\mathbf{H}^1(\Omega)$에서 $u$로 수렴하면 $(\theta(u_m))$은 $\mathbf{H}^1(\Omega)$에서 $\theta(u)$로 수렴한다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$. The space $\mathbf{H}^1(\Omega)$ is as in the entry on the Sobolev space, and $\mathsf{D}_j u$ and $\mathsf{D}u$ as in the entry on weak derivatives. The term composable on $\Omega$ and the notations $\theta(u)$, $\mathsf{M}_{g(u)}$, $u^+$ are as in the entry on Lipschitz functions of $\mathbf{L}^2$ elements, and $\mathsf{M}_A$ and ignorable sets as in the entry on multiplication by bounded functions. When $\mathsf{M}_{g(u)}$ is applied to an element of $\mathbf{L}^2(\Omega)^n$, it is applied to each component.

In (1)–(3) and (5), $\theta : \mathbb{R} \to \mathbb{R}$ is differentiable, $\theta'$ is bounded and Lipschitz continuous, and $\Omega$ is bounded or $\theta(0) = 0$. Let $|\theta'| \le L$. Then $\theta$ is composable on $\Omega$.

1. (Chain rule) If $u \in \mathbf{L}^2(\Omega)$ and $\mathsf{D}_j u$ exists, then $\mathsf{D}_j(\theta(u))$ exists and
   $$
   \mathsf{D}_j(\theta(u)) = \mathsf{M}_{\theta'(u)}(\mathsf{D}_j u).
   $$
   Hence if $u \in \mathbf{H}^1(\Omega)$, then $\theta(u) \in \mathbf{H}^1(\Omega)$.
2. (Size) If $u \in \mathbf{H}^1(\Omega)$, then $\lVert \mathsf{D}(\theta(u)) \rVert \le L\lVert \mathsf{D}u \rVert$. If $\theta(0) = 0$, then $\lVert \theta(u) \rVert_{\mathbf{H}^1} \le L\lVert u \rVert_{\mathbf{H}^1}$.
3. (Energy inequality) Let $g : \mathbb{R} \to [0, 1]$ be Lipschitz continuous with $\theta' = g^2$. Let $A$ be an $n \times n$ matrix-valued function all of whose entries are bounded and integrable on every box, and suppose there are a real number $c \ge 0$ and an ignorable set $E \subseteq \Omega$ with $\langle A(x)\xi, \xi \rangle \ge c\lVert \xi \rVert^2$ for all $x \in \Omega - E$ and $\xi \in \mathbb{R}^n$. Then for all $u \in \mathbf{H}^1(\Omega)$
   $$
   \langle \mathsf{M}_A\mathsf{D}u, \mathsf{D}(\theta(u)) \rangle \ge c\lVert \mathsf{D}(\theta(u)) \rVert^2.
   $$
4. (Trimmed positive part) For $\delta > 0$ put
   $$
   \begin{gathered}
   g_\delta(s) = \min\Bigl\{1, \max\Bigl\{0, \frac{s - \delta}{\delta}\Bigr\}\Bigr\}, \\
   \theta_\delta(t) = \int_0^t g_\delta(s)^2\,ds.
   \end{gathered}
   $$
   - (i) The function $g_\delta$ is Lipschitz continuous, and $\theta_\delta$ is differentiable with $\theta_\delta' = g_\delta^2$, which takes values in $[0, 1]$ and is Lipschitz continuous. If $t \le \delta$, then $\theta_\delta(t) = 0$, and if $t \ge 2\delta$, then $\theta_\delta(t) = t - \frac{5}{3}\delta$. For all $t$ we have $0 \le t^+ - \theta_\delta(t) \le \frac{5}{3}\delta$. Hence $\theta_\delta$ and the function sending $t$ to $\theta_\delta(t) - \theta_\delta(-t)$ satisfy the assumptions of (1)–(3) on every open set.
   - (ii) For every $u \in \mathbf{L}^2(\Omega)$, $\theta_\delta(u)$ converges to $u^+$ in $\mathbf{L}^2(\Omega)$ as $\delta \to 0$.
   - (iii) If $w : \Omega \to \mathbb{R}$ is continuous and $\{x \in \Omega : |w(x)| \ge \delta\}$ is compact for every $\delta > 0$, then $\theta_\delta \circ w$ and the function with value $\theta_\delta(w(x)) - \theta_\delta(-w(x))$ at $x$ are elements of $C_c(\Omega)$. If $w$ is continuously differentiable, both are elements of $C_c^1(\Omega)$.
5. (Continuity of composition) If $u \in \mathbf{H}^1(\Omega)$ and $(u_m)$ converges to $u$ in $\mathbf{H}^1(\Omega)$, then $(\theta(u_m))$ converges to $\theta(u)$ in $\mathbf{H}^1(\Omega)$.
:::

## 직관

온도 $u$의 눈금을 $\theta$로 바꾸어 읽으면 기울기는 $\theta'$배가 됩니다. 점에서의 값이 없는 원소에서도 이 말이 맞는다는 것이 (1)입니다. 점마다의 값 $\theta'(u(x))$ 대신 원소의 함수를 곱하는 작용소 $\mathsf{M}_{\theta'(u)}$가 그 일을 합니다.

방정식의 해의 부호나 크기를 알고 싶을 때는 해 자신을 깎은 것으로 시험합니다. (3)은 그때 나오는 에너지가 깎은 것의 에너지보다 작지 않다고 말합니다. $\theta'$이 $0$과 $1$ 사이에 있어서, 기울기를 한 번 줄인 것과 두 번 줄인 것을 견줄 수 있기 때문입니다.

양의 부분 $t^+$는 $0$에서 꺾여 있어 (1)에 바로 넣을 수 없습니다. 그래서 $\delta$까지는 $0$이고 $2\delta$부터 기울기가 $1$이 되도록 부드럽게 깎은 $\theta_\delta$를 씁니다. 차이는 $\frac{5}{3}\delta$를 넘지 않습니다.

## 증명

:::idea
시험함수가 $0$이 아닌 곳의 둘레에서 $u$를 매끄럽게 하면 보통의 연쇄법칙을 쓸 수 있다. 극한에서 $\theta(u)$와 $\mathsf{M}_{\theta'(u)}$가 $u$에 대하여 연속이라는 사실을 쓴다.
:::

:::hint
(3)에서 $\mathsf{M}_{\theta'(u)} = \mathsf{M}_{g(u)}\mathsf{M}_{g(u)}$이고 $\mathsf{M}_{g(u)}$는 대칭이며 $\mathsf{M}_A$와 순서를 바꿀 수 있다.
:::

:::proof
립시츠 함수와의 합성의 번호를 "합성 (1)"처럼 적는다. 평균값 정리에 의해 $L$은 $\theta$의 립시츠 상수이므로 $\theta$는 $\Omega$에서 합성할 수 있다. $\theta'$은 연속이다.

**(1).** $\varphi \in C_c^1(\Omega)$가 콤팩트 집합 $K$ 밖에서 $0$이라 하고, $K \subseteq V$이고 폐포가 $\Omega$에 포함되는 콤팩트 집합인 열린집합 $V$를 잡는다. $\varepsilon$이 작을 때 $f = u^{[\varepsilon]}|_V$와 $\partial_jf = (\mathsf{D}_ju)^{[\varepsilon]}|_V$는 $\mathcal{R}^2(V)$의 원소이다. $\theta \circ f$는 연속미분가능하고 $\partial_j(\theta \circ f) = (\theta' \circ f)\partial_jf$이며, $V$는 유계이므로 둘 다 $\mathcal{R}^2(V)$의 원소이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해
$$
\begin{aligned}
&\langle \theta(J_Vf), J_V(\partial_j\varphi) \rangle \\
&\quad = -\langle J_V(\partial_jf), \mathsf{M}_{\theta'(J_Vf)}J_V\varphi \rangle
\end{aligned}
$$
이다. $\varepsilon \to 0$일 때 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (3)에 의해 $J_Vf$와 $J_V(\partial_jf)$는 $\operatorname{res}_V u$와 $\operatorname{res}_V(\mathsf{D}_ju)$로 수렴한다. 합성 (1)과 (2)의 연속성에 의해 극한의 식은
$$
\begin{aligned}
&\langle \theta(\operatorname{res}_V u), J_V(\partial_j\varphi) \rangle \\
&\quad = -\langle \mathsf{M}_{\theta'(\operatorname{res}_V u)}\operatorname{res}_V(\mathsf{D}_ju), J_V\varphi \rangle
\end{aligned}
$$
이다. 합성 (1)의 (iii)과 (2)의 (v)에 의해 왼쪽의 원소는 $\operatorname{res}_V(\theta(u))$이고 오른쪽의 원소는 $\operatorname{res}_V(\mathsf{M}_{\theta'(u)}\mathsf{D}_ju)$이다. $\varphi$는 $V$에 포함되는 콤팩트 집합 밖에서 $0$이므로 이것은 $\Omega$에서의 약한 도함수의 식이다.

**(2).** 합성 (2)의 (i)에 의해 $\lVert \mathsf{M}_{\theta'(u)}\mathsf{D}_ju \rVert \le L\lVert \mathsf{D}_ju \rVert$이다. $\theta(0) = 0$이면 $\lVert \theta(u) \rVert \le L\lVert u \rVert$도 성립한다.

**(3).** $G = \mathsf{M}_{g(u)}$로 쓴다. 합성 (2)에 의해 $G$는 대칭이고 $\mathsf{M}_{\theta'(u)} = GG$이며 $G$는 $\mathsf{M}_{a_{jk}}$와 순서를 바꿀 수 있다. 곱하는 작용소의 (5)의 (iii)과 $\lVert G\xi \rVert \le \lVert \xi \rVert$에 의해
$$
\begin{aligned}
&\langle \mathsf{M}_A\mathsf{D}u, GG\mathsf{D}u \rangle = \langle \mathsf{M}_AG\mathsf{D}u, G\mathsf{D}u \rangle \\
&\quad \ge c\lVert G\mathsf{D}u \rVert^2 \ge c\lVert GG\mathsf{D}u \rVert^2
\end{aligned}
$$
이다. 마지막 부등식에 $c \ge 0$을 썼다.

**(4).** (i) $g_\delta$는 $1/\delta$이 립시츠 상수인 일차함수를 $0$과 $1$에서 자른 것이므로 $1/\delta$이 그 립시츠 상수이고, $0 \le g_\delta \le 1$이므로 $2/\delta$이 $g_\delta^2$의 립시츠 상수이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\theta_\delta' = g_\delta^2$이다. $s \le \delta$에서 $g_\delta(s) = 0$이므로 $t \le \delta$이면 $\theta_\delta(t) = 0$이다. $t \ge 2\delta$이면
$$
\begin{aligned}
\theta_\delta(t) &= \int_\delta^{2\delta} \frac{(s - \delta)^2}{\delta^2}\,ds + (t - 2\delta) \\
&= t - \frac{5}{3}\delta
\end{aligned}
$$
이다. $t \ge 0$에서 $t - \theta_\delta(t)$의 도함수는 $1 - g_\delta^2 \ge 0$이므로 이 함수는 $0$에서 $0$이고 증가하며 $2\delta$부터 $\frac{5}{3}\delta$이다. $t < 0$이면 $t^+ = \theta_\delta(t) = 0$이다. $\theta_\delta(t) - \theta_\delta(-t)$의 도함수는 $g_\delta(t)^2 + g_\delta(-t)^2$이고, $g_\delta(t)$와 $g_\delta(-t)$ 가운데 적어도 하나는 $0$이므로 이것은 $[0, 1]$에 값을 갖는 립시츠 연속인 함수 $g_\delta(t) + g_\delta(-t)$의 제곱이다.

(ii) $\eta > 0$이라 하고 $\lVert u - J_\Omega\varphi \rVert < \eta$인 $\varphi \in C_c(\Omega)$를 잡는다. $\theta_\delta$와 양의 부분은 $1$이 립시츠 상수이므로 $\lVert \theta_\delta(u) - u^+ \rVert \le 2\eta + \lVert \theta_\delta \circ \varphi - \varphi^+ \rVert_\Omega$이다. $\varphi$가 닫힌 상자 $Q$ 밖에서 $0$이면 마지막 항은 $\frac{5}{3}\delta\operatorname{vol}(Q)^{1/2}$ 이하이다.

(iii) $|w(x)| < \delta$이면 두 함수의 $x$에서의 값은 $0$이므로 두 함수는 콤팩트 집합 $\{|w| \ge \delta\}$ 밖에서 $0$이다. 연속과 연속미분가능은 합성의 성질이다.

**(5).** (1)에 의해
$$
\begin{aligned}
&\lVert \mathsf{D}_j(\theta(u_m)) - \mathsf{D}_j(\theta(u)) \rVert \\
&\quad \le L\lVert \mathsf{D}_ju_m - \mathsf{D}_ju \rVert \\
&\qquad + \lVert (\mathsf{M}_{\theta'(u_m)} - \mathsf{M}_{\theta'(u)})\mathsf{D}_ju \rVert
\end{aligned}
$$
이고, 합성 (2)의 연속성에 의해 둘째 항도 $0$으로 수렴한다. $\theta(u_m)$이 $\theta(u)$로 수렴하는 것은 합성 (1)의 (i)이다.
:::

## 예시와 반례

:::example[사인을 합성하기]
$\theta(t) = \sin t$이면 $\theta' = \cos$은 유계이고 립시츠 연속이며 $\theta(0) = 0$입니다. 모든 열린집합 $\Omega$와 $u \in \mathbf{H}^1(\Omega)$에서 $\sin(u) \in \mathbf{H}^1(\Omega)$이고 $\lVert \sin(u) \rVert_{\mathbf{H}^1} \le \lVert u \rVert_{\mathbf{H}^1}$입니다. $u$가 유계가 아닌 함수가 주는 원소여도 그렇습니다.
:::

:::example[에너지 부등식의 값]
$\Omega = (0, 1)$이고 $u$가 $f(x) = x$가 주는 원소, $A = 1$, $\delta = \frac{1}{4}$이라 합시다. $\theta_\delta \circ f$의 도함수는 $g_\delta(x)^2$이고
$$
\begin{aligned}
&\langle \mathsf{D}u, \mathsf{D}(\theta_\delta(u)) \rangle = \int_0^1 g_\delta^2 \\
&\quad = \frac{1}{4} \cdot \frac{1}{3} + \frac{1}{2} = \frac{7}{12}, \\
&\lVert \mathsf{D}(\theta_\delta(u)) \rVert^2 = \int_0^1 g_\delta^4 \\
&\quad = \frac{1}{4} \cdot \frac{1}{5} + \frac{1}{2} = \frac{11}{20}
\end{aligned}
$$
입니다. $\frac{7}{12} \ge \frac{11}{20}$이므로 (3)의 부등식과 맞습니다.
:::

:::counterexample[제곱은 합성할 수 없다]
$\theta(t) = t^2$은 도함수 $2t$가 유계가 아닙니다. $\mathbb{R}^5$에서 $\Omega = B(0, 1)$이고 $f(x) = \lVert x \rVert^{-5/4}$이라 합시다. $\Omega$를 $2^{-k-1} \le \lVert x \rVert < 2^{-k}$인 껍질로 나누면 $k$번째 껍질의 부피는 $2^{-5k}$의 상수배입니다. 그 위에서 $f^2$은 $2^{5k/2}$, 기울기의 제곱은 $2^{9k/2}$의 상수배를 넘지 않으므로, 두 적분은 $2^{-5k/2}$과 $2^{-k/2}$의 합으로 눌립니다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (3)의 (ii)에 의해 $J_\Omega f \in \mathbf{H}^1(\Omega)$입니다. 그러나 $(f^2)^2 = \lVert x \rVert^{-5}$의 적분은 껍질마다 같은 양수 이상이므로 $\infty$입니다. 제곱은 $\mathbf{L}^2(\Omega)$의 원소조차 주지 않습니다.
:::

## 확인 질문

:::check[$\theta' \ge 0$이면 $\langle \mathsf{D}u, \mathsf{D}(\theta(u)) \rangle \ge 0$인가?]
그렇습니다. 이 값은 $\langle \mathsf{D}u, \mathsf{M}_{\theta'(u)}\mathsf{D}u \rangle$이고, 합성 (2)의 (iii)을 $c = 0$으로 쓰면 $0$ 이상입니다. $\theta'$의 제곱근이 립시츠 연속일 필요는 없습니다.
:::

:::check[왜 $\theta_\delta$의 도함수를 $g_\delta$가 아니라 $g_\delta^2$으로 두었는가?]
(3)에서 $\theta' = g^2$인 립시츠 연속 함수 $g$가 필요하기 때문입니다. 도함수가 $g_\delta$이면 그 제곱근은 $\delta$의 둘레에서 $\sqrt{(s - \delta)/\delta}$이고, 이것은 립시츠 연속이 아닙니다.
:::
