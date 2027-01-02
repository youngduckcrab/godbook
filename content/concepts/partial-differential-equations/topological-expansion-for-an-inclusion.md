---
title: 전도율이 다른 원판의 점근 전개
title_en: Asymptotic Expansion for a Disc of Different Conductivity
aliases: [전도율이 다른 원판의 위상미분, 포함물의 위상미분, topological derivative for an inclusion, asymptotic expansion for a conductivity inclusion]
kind: theorem
field: partial-differential-equations
msc: ["35B40", "49Q12", "35J25"]
level: undergrad
summary: "작은 원판의 전도율을 1에서 k로 바꿀 때 푸아송 방정식의 해로 정해지는 수의 변화를 구한다. 원판의 넓이로 나눈 극한은 처음 해와 수반 상태의 그 점에서의 기울기의 내적에 2(1−k)/(1+k)를 곱한 것이고, 오차는 반지름의 세제곱의 상수배 이하이다."
requires: [conductivity-inclusion-problem, estimate-for-an-inclusion, topological-derivative, difference-formula-with-the-perturbed-adjoint, derivative-with-respect-to-conductivity]
proof: full
sources:
  - ref: sturm-topological-sensitivities
    loc: "4.6절, Corollary 4.18, 식 (4.54) (p.18), Definition 4.17 (p.18), 4.4절, Lemma 4.8 (p.13)"
    checked: original
    note: "반선형 방정식과 일반의 모양의 물체에서 위상미분을 분극 행렬로 적은 식이 (4.54)이다. 영차항이 없고 오른쪽 변이 그대로이며 물체가 원판이면 이 항목의 (2)의 꼴이 된다. 출처는 배율을 바꾼 수반 상태의 약한 수렴으로 극한만 구하고, 이 항목은 보정 함수를 써서 오차의 크기까지 구한다. 출처의 수반 상태는 부호가 반대이다."
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "1절, 식 (2)와 그 뒤의 설명 (p.2), 6절, Proposition 8 (p.41)"
    checked: original
    note: "물질의 계수만 바꾸는 경우에도 위상미분이라고 부른다는 말과, 원판의 분극 행렬의 식이 있다. 출처는 반지름의 제곱으로 나누므로 이 항목의 값과 π 배만큼 다르다."
  - ref: ammari-kang-voltage-potential-expansions
    loc: "1절, Theorem 1.1, 식 (1.4) (pp.2–3), 4절, Theorem 4.2 (p.16)"
    checked: original
    note: "바깥 경계에 노이만 조건을 준 문제에서 바깥 경계에서의 해의 값을 모든 차수까지 전개한다. Theorem 4.2 는 바깥 경계에서 값을 준 문제에서 해의 법선 도함수를 같은 방법으로 전개한다. 이 항목은 𝐋² 의 원소와의 내적으로 해를 재고 첫 항만 구한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
기호는 [[conductivity-inclusion-problem|전도율이 다른 원판의 문제]]의 것이다. $f$와 $h$가 모두 [[estimate-for-an-inclusion|전도율이 다른 원판에서 보정한 해의 어림]]의 뜻으로 $z$ 가까이에서 매끄럽다고 하고, $\operatorname{grad} u(z)$와 $\operatorname{grad} q(z)$도 그 뜻으로 읽는다. $q$는 $-\operatorname{lap} q = h$의 약한 해이다. $k$는 양수이고 $0 < \varepsilon \le \frac{\rho_0}{2}$이다. 크기 함수는 $s(\varepsilon) = \pi\varepsilon^2$이다.

1. (점근 전개) $\varepsilon$에 관계없는 실수 $C$가 있어
   $$
   \begin{aligned}
   &\Bigl| J(u_\varepsilon) - J(u) - \pi\varepsilon^2\,\frac{2(1 - k)}{1 + k} \\
   &\qquad \cdot \langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle \Bigr| \\
   &\quad \le C\varepsilon^3
   \end{aligned}
   $$
   이다. $C$는 $k$에 의존해도 된다.
2. (위상미분) $J(\Omega) = J(u)$라 하고, [[topological-derivative|위상미분]]의 정의의 (다)의 방식, 곧 $\Omega$는 그대로 두고 $C(z, \varepsilon)$의 전도율만 $1$에서 $k$로 바꾸는 방식을 쓰면
   $$
   \begin{aligned}
   &\mathrm{D}^{\mathrm{top}}_{s}J(z) \\
   &\ = \frac{2(1 - k)}{1 + k} \\
   &\quad \cdot \langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle
   \end{aligned}
   $$
   이다.
3. (컴플라이언스) $h = f$이면 (2)의 값은
   $$
   \frac{2(1 - k)}{1 + k}\lVert \operatorname{grad} u(z) \rVert^2
   $$
   이다.
4. (목표와의 차의 제곱) $g \in \mathbf{L}^2(\Omega)$가 $z$ 가까이에서 매끄럽고 $J_g(v) = \frac{1}{2}\lVert v - g \rVert^2$이라 하자. $h = u - g$로 두면 $h$는 $z$ 가까이에서 매끄럽다. 이 $h$에 대한 $q$를 쓰면, $J$를 $J_g$로 바꾼 (1)과 (2)가 성립한다.
:::

:::english
The notation is that of the entry on the problem with a disc of different conductivity. Suppose that $f$ and $h$ are both smooth near $z$ in the sense of the entry on the estimate for the corrected solution with an inclusion, and read $\operatorname{grad} u(z)$ and $\operatorname{grad} q(z)$ in the sense of that entry. Here $q$ is the weak solution of $-\operatorname{lap} q = h$. Let $k$ be positive and $0 < \varepsilon \le \frac{\rho_0}{2}$. The size function is $s(\varepsilon) = \pi\varepsilon^2$.

1. (Asymptotic expansion) There is a real number $C$ not depending on $\varepsilon$ with
   $$
   \begin{aligned}
   &\Bigl| J(u_\varepsilon) - J(u) - \pi\varepsilon^2\,\frac{2(1 - k)}{1 + k} \\
   &\qquad \cdot \langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle \Bigr| \\
   &\quad \le C\varepsilon^3.
   \end{aligned}
   $$
   The number $C$ may depend on $k$.
2. (Topological derivative) Let $J(\Omega) = J(u)$ and use way (다) in the definition of the topological derivative, that is, keep $\Omega$ and change only the conductivity of $C(z, \varepsilon)$ from $1$ to $k$. Then
   $$
   \begin{aligned}
   &\mathrm{D}^{\mathrm{top}}_{s}J(z) \\
   &\ = \frac{2(1 - k)}{1 + k} \\
   &\quad \cdot \langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle.
   \end{aligned}
   $$
3. (Compliance) If $h = f$, the value in (2) is
   $$
   \frac{2(1 - k)}{1 + k}\lVert \operatorname{grad} u(z) \rVert^2.
   $$
4. (Squared distance to a target) Let $g \in \mathbf{L}^2(\Omega)$ be smooth near $z$ and let $J_g(v) = \frac{1}{2}\lVert v - g \rVert^2$. Put $h = u - g$. Then $h$ is smooth near $z$. With $q$ taken for this $h$, statements (1) and (2) hold with $J$ replaced by $J_g$.
:::

## 직관

값의 차는 원판 위에서 처음 해의 기울기와 바뀐 수반 상태의 기울기를 곱해 적분한 것의 $1 - k$배입니다. 원판이 작으면 앞의 기울기는 거의 $\operatorname{grad} u(z)$입니다. 뒤의 기울기는 처음의 $\operatorname{grad} q(z)$가 아니라 거의 그 $\frac{2}{1 + k}$배입니다. 고른 장 속에 놓인 원판 안에서 일어나는 일이 여기에서 그대로 일어납니다. 둘을 곱하고 넓이 $\pi\varepsilon^2$을 곱하면 공식이 됩니다.

공식을 쓰는 데 필요한 것은 원판을 바꾸기 전의 두 해뿐입니다. $u$와 $q$를 한 번씩 풀어 두면 전도율을 바꿀 자리 $z$와 새 전도율 $k$를 어떻게 골라도 답을 바로 어림할 수 있습니다. 다만 $f$와 $h$가 그 자리의 가까이에서 매끄러워야 합니다.

하중은 원판 위에서도 그대로 두었으므로 공식에 $f$나 $h$의 값은 나오지 않습니다. $z$의 가까이에서 $f = 0$이어도 기울기가 $0$이 아니면 변화가 있습니다.

## 증명

:::idea
값의 차의 등식에 들어 있는 $\operatorname{res}_\varepsilon\mathsf{D}u$와 $\operatorname{res}_\varepsilon\mathsf{D}q_\varepsilon$을 각각 상수 벡터와 노름이 $\varepsilon^2$의 상수배 이하인 나머지로 나눈다.
:::

:::hint
$\lVert J_{B_\varepsilon}b \rVert = \sqrt{\pi}\,\varepsilon\lVert b \rVert$이므로, 상수와 나머지의 곱은 $\varepsilon^3$의 상수배 이하이다.
:::

:::hint
(4)에서는 이차 범함수의 차의 등식을 쓰고, 남는 항 $\frac{1}{2}\lVert u_\varepsilon - u \rVert^2$을 어림한다.
:::

:::proof
$b = \operatorname{grad} u(z)$, $b' = \operatorname{grad} q(z)$로 쓴다.

**(1).** 보정한 해의 어림의 (2)에 의해 $B_\varepsilon$에서 $\lVert \operatorname{grad} u(x) - b \rVert \le M\varepsilon$인 실수 $M$이 있으므로
$$
\begin{aligned}
&\operatorname{res}_\varepsilon\mathsf{D}u = J_{B_\varepsilon}b + R_\varepsilon, \\
&\lVert R_\varepsilon \rVert \le \sqrt{\pi}\,M\varepsilon^2
\end{aligned}
$$
이다. $q_\varepsilon$은 하중이 $h$인 바꾼 문제의 해이고 $h$가 $z$ 가까이에서 매끄러우므로, 같은 정리의 (3)을 $u$, $u_\varepsilon$ 대신 $q$, $q_\varepsilon$에 쓰면
$$
\begin{aligned}
&\operatorname{res}_\varepsilon\mathsf{D}q_\varepsilon = J_{B_\varepsilon}\frac{2}{1 + k}b' + R'_\varepsilon, \\
&\lVert R'_\varepsilon \rVert \le C'\varepsilon^2
\end{aligned}
$$
인 $C'$이 있다. 두 식의 내적은
$$
\pi\varepsilon^2\,\frac{2}{1 + k}\langle b, b' \rangle
$$
에 세 항을 더한 것이고, 세 항의 절댓값은 코시–슈바르츠 부등식에 의해 각각
$$
\begin{gathered}
\sqrt{\pi}\,\varepsilon\lVert b \rVert\,C'\varepsilon^2, \\
\sqrt{\pi}\,M\varepsilon^2\cdot\frac{2}{1 + k}\sqrt{\pi}\,\varepsilon\lVert b' \rVert, \\
\sqrt{\pi}\,M\,C'\varepsilon^4
\end{gathered}
$$
이하이다. $\varepsilon \le \frac{\rho_0}{2}$이므로 모두 $\varepsilon^3$의 상수배 이하이다. 전도율이 다른 원판의 문제의 (3)에 의해 이 내적에 $1 - k$를 곱한 것이 $J(u_\varepsilon) - J(u)$이다.

**(2).** (1)의 부등식을 $\pi\varepsilon^2$으로 나누면 오른쪽은 $\frac{C}{\pi}\varepsilon$이고 $\varepsilon \to 0^+$일 때 $0$으로 간다.

**(3).** $h = f$이면 $q = u$이다.

**(4).** $u$를 주는 함수와 $g$를 주는 함수가 $B(z, \rho_0)$에서 두 번 연속미분가능하고 제곱적분가능하므로 $h = u - g$도 $z$ 가까이에서 매끄럽다. $J_g(v) = \frac{1}{2}\langle v, v \rangle - \langle g, v \rangle + \frac{1}{2}\lVert g \rVert^2$이고, 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $a_\varepsilon(v, q_\varepsilon) = \langle h, v \rangle = \langle u, v \rangle - \langle g, v \rangle$이다. [[difference-formula-with-the-perturbed-adjoint|섭동된 수반 상태로 적은 차]]의 (4)에 의해
$$
\begin{aligned}
&J_g(u_\varepsilon) - J_g(u) \\
&\quad = -(a_\varepsilon - a)(u, q_\varepsilon) + \frac{1}{2}\lVert u_\varepsilon - u \rVert^2
\end{aligned}
$$
이다. 첫째 항은 전도율이 다른 원판의 문제의 (1)에 의해 $(1 - k)\langle \operatorname{res}_\varepsilon\mathsf{D}u, \operatorname{res}_\varepsilon\mathsf{D}q_\varepsilon \rangle$이고, 이것은 (1)에서 어림하였다. 둘째 항은 보정한 해의 어림의 (4)에 의해 $\varepsilon^3$의 상수배 이하이다.
:::

## 예시와 반례

:::example[식으로 확인하기]
$\Omega = B(0, 1)$, $z = 0$이고 $f = h$가 함수 $8x_1$로 주어진다고 합시다. $u$를 주는 함수는 $(1 - \lVert x \rVert^2)x_1$이고 $\operatorname{grad} u(0) = (1, 0)$입니다. 이때 바뀐 해의 원판 안의 식은 $\bigl(D - \frac{1}{k}\lVert x \rVert^2\bigr)x_1$이고
$$
D = \frac{2 + \frac{1 - k}{k}\varepsilon^2(1 + \varepsilon^2)}{(1 + k) + (1 - k)\varepsilon^2}
$$
입니다(보정한 해의 어림의 예). 전도율이 다른 원판의 문제의 (3)에 넣어 적분하면
$$
\begin{aligned}
&J(u_\varepsilon) - J(u) \\
&\quad = \pi(1 - k)\Bigl(D\varepsilon^2 \\
&\qquad - \Bigl(D + \frac{1}{k}\Bigr)\varepsilon^4 + \frac{5\varepsilon^6}{3k}\Bigr)
\end{aligned}
$$
입니다. $\pi\varepsilon^2$으로 나누고 $\varepsilon \to 0$으로 보내면 $\frac{2(1 - k)}{1 + k}$가 되어 (3)과 맞습니다. $\varepsilon = 0.1$일 때 $\pi\varepsilon^2$으로 나눈 값과 공식의 값을 견주면 다음과 같습니다.

| $k$ | 나눈 값 | 공식의 값 |
|---|---|---|
| $0.1$ | $1.5914$ | $1.6364$ |
| $0.5$ | $0.6513$ | $0.6667$ |
| $1$ | $0$ | $0$ |
| $3$ | $-0.9851$ | $-1$ |
| $50$ | $-1.9017$ | $-1.9216$ |
:::

:::counterexample[바뀐 기울기를 처음 기울기로 대신하기]
$\operatorname{res}_\varepsilon\mathsf{D}q_\varepsilon$을 $\operatorname{res}_\varepsilon\mathsf{D}q$로 바꾸어 셈하면 [[derivative-with-respect-to-conductivity|전도율에 대한 미분]]의 (5)의 일차 어림이 되고, 넓이로 나눈 극한은 $(1 - k)\langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle$입니다. 앞의 예에서 $k = 3$이면 $-2$인데 정리의 값은 $-1$입니다. 원판을 아무리 줄여도 이 차이는 없어지지 않습니다.
:::

:::example[변화가 넓이보다 작은 경우]
$\operatorname{grad} u(z) = 0$이거나 $\operatorname{grad} q(z) = 0$이거나 두 기울기가 수직이면 위상미분은 $0$입니다. 그렇다고 $J(u_\varepsilon) = J(u)$라는 뜻은 아닙니다. 단위원판에서 $f = h = J_\Omega1$이고 $z = 0$이면 $\operatorname{grad} u(0) = 0$이지만 $J(u_\varepsilon) - J(u) = \frac{\pi(1 - k)}{8k}\varepsilon^4$이므로, $k \ne 1$이면 $0$이 아닙니다.
:::

## 확인 질문

:::check[전도율을 높이면($k > 1$) $J(u_\varepsilon)$은 작은 $\varepsilon$에서 늘 $J(u)$보다 작아지는가?]
$\langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle$의 부호에 달려 있습니다. 이 수가 양수이면 위상미분이 음수이므로 작은 $\varepsilon$에서 작아지고, 음수이면 커집니다. $0$이면 이 정리만으로는 알 수 없습니다.
:::

:::check[$z$의 자리를 백 군데, $k$의 값을 열 가지 시험하려면 방정식을 몇 번 풀어야 하는가?]
위상미분만 알면 되는 경우에는 두 번입니다. $u$와 $q$는 $z$와 $k$에 관계없습니다. $h = f$이면 한 번으로 됩니다.
:::
