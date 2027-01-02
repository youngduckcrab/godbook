---
title: 바깥 문제의 유일성
title_en: Uniqueness for Exterior Helmholtz Problems
aliases: [산란 문제의 유일성, 헬름홀츠 방정식의 바깥 문제, exterior boundary value problem, uniqueness of scattering solutions]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35J25", "35A02", "35P25"]
level: grad
summary: 물체 바깥이 연결이면 헬름홀츠 방정식의 방사하는 해는 경계값으로 정해진다. 부드러운 벽에서는 경계가 매끄럽지 않아도 되고 기울기가 경계에서 어떤지 몰라도 된다. 단단한 벽과 임피던스 벽에서도 증명하고, 가정을 하나씩 뺄 때의 반례를 든다.
requires: [bounded-domain-with-smooth-boundary, radiation-condition, connected-space, rellich-lemma-for-the-helmholtz-equation, divergence-theorem-on-smooth-domains, complex-valued-integrals-over-open-sets, smooth-bump-functions, energy-flux-of-time-harmonic-waves, mean-value-property-for-the-helmholtz-equation]
proof: full
sources:
  - ref: dalla-riva-luzzini-musolino-obstacle-scattering
    loc: "2절 Theorem 2.3 p.7 과 그 증명 pp.7–8"
    checked: original
    note: "3차원에서 경계가 C^{1,α} 이고 바깥이 연결인 물체의 디리클레 문제에 방사하는 해가 정확히 하나 있다고 적고, 유일성은 다른 책에 맡긴다. 출처의 해는 경계까지 C^{1,α} 이다. 이 항목의 (1)은 경계값이 연속이라는 것만 가정하며, 그 증명과 (5)는 이 사이트에서 썼다."
  - ref: liu-sun-zhang-generalized-rellich
    loc: "2절 식 (2.1)–(2.5) pp.2–3"
    checked: original
    note: "평면에서 경계가 립시츠인 물체의 디리클레 문제와 노이만 문제가 k 의 허수부가 0 이상일 때 유일한 해를 가진다는 것을 잘 알려진 사실로 적는다."
  - ref: moiola-spence-acoustic-transmission
    loc: "부록 A p.21"
    checked: original
    note: "립시츠 물체의 투과 문제에서 유일성이 그린 항등식과 렐리히의 고전적인 결과에서 나온다고 적고 다른 문헌을 가리킨다. 이 항목의 (1), (2)도 에너지의 흐름을 계산한 뒤 렐리히 보조정리를 쓰는 길이다."
  - ref: ortiz-saavedra-londono-cartesian-pml
    loc: "3.2절 명제 3.3의 (1) pp.13–14"
    checked: original
    note: "평면 전체에서 계수가 실숫값으로 변하는 방정식의 방사하는 해가 하나뿐이라는 것을, 그린 항등식으로 에너지의 흐름을 계산하고 렐리히 보조정리로 먼 곳에서 0 이라는 것을 얻은 뒤 유일한 연속성의 정리로 안까지 잇는 차례로 증명한다. 벽은 없다. 앞의 두 걸음이 이 항목의 (1), (2)와 같은 길이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$ 또는 $3$, $k > 0$이고 $D \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 열린집합, $E = \mathbb{R}^n - \overline{D}$이다. $\overline{E}$와 $\partial E$는 $E$의 폐포와 경계이고 $\partial E \subseteq \partial D$이다. $D$의 경계가 [[bounded-domain-with-smooth-boundary|매끄러우면]] $\partial E = \partial D$이다. $u$가 $E$에서 방사한다는 것은 $\overline{D} \subseteq C(0, R_0)$인 $R_0$에 대하여 $\lVert x \rVert > R_0$에서 [[radiation-condition|방사하는 해]]라는 뜻이다. (1)–(3)에서는 $E$가 [[connected-space|연결]]이라고 가정한다.

1. (**부드러운 벽**) $u : \overline{E} \to \mathbb{C}$가 연속이고 $E$에서 두 번 연속미분가능하며 $\operatorname{lap} u + k^2u = 0$이고 $E$에서 방사한다고 하자. $\partial E$에서 $u = 0$이면 $u = 0$이다. $D$의 경계는 매끄럽지 않아도 되고, $\operatorname{grad} u$가 경계까지 넓혀진다고 가정하지 않는다.
2. (**단단한 벽과 임피던스 벽**) $D$의 경계가 매끄럽고 $\nu$가 $D$의 바깥쪽 단위법벡터이며, $\beta : \partial D \to \mathbb{C}$가 연속이고 $\operatorname{Re}\beta \ge 0$이라 하자. $u$가 $E$에서 두 번 연속미분가능하고 $u$와 일계 편도함수가 $\overline{E}$의 연속함수로 넓혀지며, $\operatorname{lap} u + k^2u = 0$이고 $E$에서 방사한다고 하자. $\partial D$에서
   $$
   \partial_\nu u = -ik\beta u
   $$
   이면 $u = 0$이다. $\beta = 0$이면 단단한 벽이다.
3. (**경계값 문제**) (1)의 매끄러움을 갖는 방사하는 해 가운데 $\partial E$에서 주어진 연속함수 $g$와 같은 것은 많아야 하나이다. (2)의 매끄러움을 갖는 방사하는 해 가운데 $\partial D$에서 $\partial_\nu u + ik\beta u$가 주어진 연속함수 $h$와 같은 것도 많아야 하나이다.
4. (**가정을 뺄 수 없다**) $n = 3$이고 $a > 0$이라 하자. 다음은 영함수가 아니다.
   - (i) (방사 조건) $D = B(0, a)$에서 $u(x) = \dfrac{\sin(k(r - a))}{r}$은 (1)에서 방사한다는 것만 빼고 모두 만족한다($r = \lVert x \rVert$).
   - (ii) (연결) $ka = \pi$이고 $b > a$, $D = \{x : a < \lVert x \rVert < b\}$일 때, $\lVert x \rVert \le a$에서 $\dfrac{\sin(kr)}{r}$($r = 0$에서는 $k$)이고 $\lVert x \rVert \ge b$에서 $0$인 함수는 (1)에서 $E$가 연결이라는 것만 빼고 모두 만족한다.
   - (iii) (파수) $D = B(0, a)$에서 $u(x) = 1 - \dfrac{a}{r}$은 $k = 0$으로 읽은 (1)의 모든 가정을 만족한다. 방사 조건의 적분은 $\dfrac{4\pi a^2}{r^2}$이다.
   - (iv) (벽의 부호) $D = B(0, a)$에서 $u(x) = \dfrac{e^{ikr}}{r}$은 상수 $\beta = -1 - \dfrac{i}{ka}$로 (2)에서 $\operatorname{Re}\beta \ge 0$만 빼고 모두 만족한다.
5. (**부드러운 벽은 에너지를 통과시키지 않는다**) $E$가 연결이 아니어도 되고 방사 조건도 가정하지 않는다. $u : \overline{E} \to \mathbb{C}$가 연속이고 $E$에서 두 번 연속미분가능하며 $\operatorname{lap} u + k^2u = 0$이고 $\partial E$에서 $u = 0$이라 하자. $\overline{D} \subseteq B(0, R)$이고 $E_R = E \cap B(0, R)$이면
   $$
   \begin{aligned}
   &\int_{E_R}\lVert \operatorname{grad} u \rVert^2 < \infty, \\
   &\int_{\lVert x \rVert = R}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma = 0
   \end{aligned}
   $$
   이다. $\lVert \operatorname{grad} u \rVert^2 = \sum_j|\partial_ju|^2$이다.
:::

:::english
Let $n$ be $2$ or $3$, $k > 0$, $D \subseteq \mathbb{R}^n$ a nonempty bounded open set and $E = \mathbb{R}^n - \overline{D}$, with closure $\overline{E}$ and boundary $\partial E \subseteq \partial D$; if the boundary of $D$ is smooth, $\partial E = \partial D$. "$u$ is outgoing in $E$" means that $u$ is an outgoing solution for $\lVert x \rVert > R_0$, where $\overline{D} \subseteq C(0, R_0)$. In (1)–(3) $E$ is assumed connected.

1. (**Sound-soft wall**) Let $u : \overline{E} \to \mathbb{C}$ be continuous, twice continuously differentiable in $E$ with $\operatorname{lap} u + k^2u = 0$, and outgoing in $E$. If $u = 0$ on $\partial E$, then $u = 0$. The boundary of $D$ need not be smooth, and $\operatorname{grad} u$ is not assumed to extend to the boundary.
2. (**Sound-hard and impedance walls**) Let $D$ have smooth boundary with unit normal $\nu$ pointing out of $D$, and let $\beta : \partial D \to \mathbb{C}$ be continuous with $\operatorname{Re}\beta \ge 0$. Let $u$ be twice continuously differentiable in $E$, let $u$ and its first derivatives extend continuously to $\overline{E}$, and let $u$ be an outgoing solution of $\operatorname{lap} u + k^2u = 0$. If
   $$
   \partial_\nu u = -ik\beta u
   $$
   on $\partial D$, then $u = 0$. The case $\beta = 0$ is the sound-hard wall.
3. (**Boundary value problems**) At most one outgoing solution with the regularity of (1) equals a given continuous function $g$ on $\partial E$. At most one outgoing solution with the regularity of (2) has $\partial_\nu u + ik\beta u$ equal to a given continuous function $h$ on $\partial D$.
4. (**No hypothesis can be dropped**) Let $n = 3$, $a > 0$. The following are not zero.
   - (i) (Radiation) For $D = B(0, a)$ the function $u(x) = \dfrac{\sin(k(r - a))}{r}$ satisfies everything in (1) except being outgoing ($r = \lVert x \rVert$).
   - (ii) (Connectedness) Let $ka = \pi$, $b > a$, $D = \{x : a < \lVert x \rVert < b\}$. The function equal to $\dfrac{\sin(kr)}{r}$ for $\lVert x \rVert \le a$ ($k$ at $r = 0$) and $0$ for $\lVert x \rVert \ge b$ satisfies everything in (1) except connectedness of $E$.
   - (iii) (Wavenumber) For $D = B(0, a)$ the function $u(x) = 1 - \dfrac{a}{r}$ satisfies all hypotheses of (1) read with $k = 0$; the integral in the radiation condition is $\dfrac{4\pi a^2}{r^2}$.
   - (iv) (Sign at the wall) For $D = B(0, a)$ the function $u(x) = \dfrac{e^{ikr}}{r}$ satisfies, with the constant $\beta = -1 - \dfrac{i}{ka}$, everything in (2) except $\operatorname{Re}\beta \ge 0$.
5. (**A sound-soft wall lets no energy through**) Here $E$ need not be connected and no radiation condition is assumed. Let $u : \overline{E} \to \mathbb{C}$ be continuous, twice continuously differentiable in $E$ with $\operatorname{lap} u + k^2u = 0$, and $u = 0$ on $\partial E$. If $\overline{D} \subseteq B(0, R)$ and $E_R = E \cap B(0, R)$, then
   $$
   \begin{aligned}
   &\int_{E_R}\lVert \operatorname{grad} u \rVert^2 < \infty, \\
   &\int_{\lVert x \rVert = R}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma = 0,
   \end{aligned}
   $$
   where $\lVert \operatorname{grad} u \rVert^2 = \sum_j|\partial_ju|^2$.
:::

## 직관

같은 물체에 같은 소리를 부딪히게 하면 늘 같은 메아리가 돌아옵니다. 방정식이 현실을 제대로 적은 것이라면 해도 하나뿐이어야 합니다. 유계인 방에서는 이것이 틀릴 수 있습니다. 어떤 진동수에서는 방이 저 혼자 울리기 때문입니다. 물체 바깥에서는 그런 일이 없습니다. 울림의 에너지가 끝없이 먼 곳으로 빠져나가 버리기 때문입니다.

증명도 이 말을 그대로 따라갑니다. 두 해의 차이를 $u$라 하면 $u$는 벽에서 에너지를 받지 못합니다. 부드러운 벽에서는 압력이 $0$이고, 단단한 벽에서는 공기가 벽을 밀지 못하며, 임피던스 벽은 에너지를 빨아들이기만 합니다. 방정식에는 원천이 없으므로 멀리로 나가는 에너지는 $0$ 이하입니다. 그런데 나가는 해에서 [[rellich-lemma-for-the-helmholtz-equation|에너지가 나가지 않으면 해가 없다]]는 것을 이미 압니다. 그래서 차이는 멀리에서 $0$이고, 바깥이 이어져 있으므로 어디서나 $0$입니다.

한 곳에서만 조심하면 됩니다. 부드러운 벽에서 압력이 $0$인 것은 알지만, 벽에 뾰족한 모서리가 있으면 그 옆에서 기울기가 한없이 커질 수 있습니다. $0$과 한없이 큰 것을 곱한 값이 $0$이라고 말할 수는 없습니다. (5)의 증명은 $u$의 값이 아주 작은 곳을 통째로 잘라 내어 벽에 손대지 않고 계산하는 것으로 이 어려움을 피합니다.

## 증명

:::idea
원천이 없고 벽이 에너지를 내지 않으므로 큰 구면을 나가는 유량이 $0$ 이하이고, 렐리히 보조정리로 끝난다. 부드러운 벽에서는 기울기가 벽까지 넓혀지지 않을 수 있으므로, $u$의 값이 작은 곳에서 $0$이 되도록 고친 벡터장에 발산 정리를 쓴다.
:::

:::hint
단단한 벽과 임피던스 벽에서는 공으로 자른 바깥에 에너지 보존을 그대로 쓴다.
:::

:::hint
$|s| \le \delta$에서 $0$이고 $|\Theta_\delta(s) - s| \le 2\delta$인 연속미분가능한 $\Theta_\delta$를 잡으면, $\Theta_\delta(w)\operatorname{grad} w$는 벽 둘레에서 $0$이므로 $0$으로 늘려도 연속미분가능하다.
:::

:::hint
$u = w_1 + iw_2$이면 $\operatorname{Im}(\overline{u}\operatorname{grad} u) = w_1\operatorname{grad} w_2 - w_2\operatorname{grad} w_1$이다.
:::

:::proof
**(5).** *잘라 내는 함수.* $\delta > 0$에 대하여 $\Theta_\delta : \mathbb{R} \to \mathbb{R}$를 홀함수이고 $s \ge 0$에서
$$
\Theta_\delta(s) = \begin{cases} 0 & (s \le \delta) \\ \dfrac{(s - \delta)^2}{4\delta} & (\delta \le s \le 3\delta) \\ s - 2\delta & (3\delta \le s) \end{cases}
$$
인 것으로 정한다. 이음매 $\delta$와 $3\delta$에서 값과 도함수가 맞으므로 $\Theta_\delta$는 연속미분가능하고, $0 \le \Theta_\delta' \le 1$, $|\Theta_\delta(s)| \le |s|$, $|s - \Theta_\delta(s)| \le 2\delta$이다.

*늘리기.* $w_1 = \operatorname{Re} u$, $w_2 = \operatorname{Im} u$라 하면 둘 다 실수값이고 $E$에서 $\operatorname{lap} w_i = -k^2w_i$이다. $u$를 $E$ 밖에서 $0$으로 늘린 함수는 $\partial E$에서 $u = 0$이므로 $\mathbb{R}^n$에서 연속이다. $w$가 $w_1$이나 $w_2$이고 $Z : E \to \mathbb{R}^n$이 연속미분가능하다고 하자. $E$에서 $\Theta_\delta(w)Z$이고 $E$ 밖에서 $0$인 벡터장은 $\mathbb{R}^n$에서 연속미분가능하다. $E$의 점 둘레에서는 분명하고, $E$에 들지 않는 점 둘레에는 $|w| < \delta$인 열린 공이 있어 그 위에서 벡터장이 $0$이기 때문이다.

*기울기의 크기.* $X = \Theta_\delta(w)\operatorname{grad} w$를 위와 같이 늘리고 $B(0, R)$에서 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (1)을 쓰자. 구면 $\lVert x \rVert = R$는 $E$에 포함된다. $E$에서 $\operatorname{div} X = \Theta_\delta'(w)\lVert \operatorname{grad} w \rVert^2 - k^2\Theta_\delta(w)w$이므로
$$
\begin{aligned}
&\int_{E_R}\Theta_\delta'(w)\lVert \operatorname{grad} w \rVert^2 \\
&\ = k^2\int_{E_R}\Theta_\delta(w)w \\
&\qquad + \int_{\lVert x \rVert = R}\Theta_\delta(w)\,\partial_rw\,d\sigma \\
&\ \le C_0
\end{aligned}
$$
이다. $|\Theta_\delta(s)| \le |s|$이므로 $C_0 = k^2\int_{E_R}|u|^2 + \int_{\lVert x \rVert = R}|u|\,|\partial_rw|\,d\sigma$로 잡으면 되고, 이것은 $\delta$와 상관없다.

다음으로 $\psi : E_R \to [0, 1]$이 매끄럽고 $E_R$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이라 하자. 연속미분가능한 벡터장 $\psi\,(w - \Theta_\delta(w))\operatorname{grad} w$의 발산의 적분은 $0$이므로([[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (5))
$$
\begin{aligned}
&\int_{E_R}\psi\,(1 - \Theta_\delta'(w))\lVert \operatorname{grad} w \rVert^2 \\
&\ = \int_{E_R}(w - \Theta_\delta(w)) \\
&\qquad \cdot \bigl(k^2\psi w - \langle \operatorname{grad}\psi, \operatorname{grad} w \rangle\bigr) \\
&\ \le C_\psi\delta
\end{aligned}
$$
인, $\psi$에 따르고 $\delta$에 따르지 않는 $C_\psi$가 있다. 두 부등식을 더하면 $\int_{E_R}\psi\lVert \operatorname{grad} w \rVert^2 \le C_0 + C_\psi\delta$이고, $\delta \to 0$으로 보내면 왼쪽은 $C_0$ 이하이다. $E_R$에 포함되는 콤팩트 집합마다 그 위에서 $1$인 $\psi$가 있으므로([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)) $\int_{E_R}\lVert \operatorname{grad} w \rVert^2 \le C_0$이다. $w_1$과 $w_2$의 것을 더하면 첫 결론이다.

*유량.* 벡터장
$$
\begin{aligned}
X_\delta &= \Theta_\delta(w_1)\operatorname{grad} w_2 \\
&\quad - \Theta_\delta(w_2)\operatorname{grad} w_1
\end{aligned}
$$
도 $0$으로 늘리면 $\mathbb{R}^n$에서 연속미분가능하다. $\langle \operatorname{grad} w_1, \operatorname{grad} w_2 \rangle$를 $q$로 쓰면 $E$에서
$$
\begin{aligned}
&\operatorname{div} X_\delta \\
&\ = \bigl(\Theta_\delta'(w_1) - \Theta_\delta'(w_2)\bigr)q \\
&\quad - k^2\bigl(\Theta_\delta(w_1)w_2 \\
&\qquad\quad - \Theta_\delta(w_2)w_1\bigr)
\end{aligned}
$$
이고, 발산 정리에 의해 $\int_{E_R}\operatorname{div} X_\delta = \int_{\lVert x \rVert = R}\langle X_\delta, \hat{x} \rangle\,d\sigma$이다. $\delta \to 0$일 때 오른쪽은
$$
\begin{aligned}
&\int_{\lVert x \rVert = R}(w_1\,\partial_rw_2 - w_2\,\partial_rw_1)\,d\sigma \\
&\ = \int_{\lVert x \rVert = R}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma
\end{aligned}
$$
로 간다. 왼쪽이 $0$으로 감을 보이자. 둘째 괄호는 $w_1w_2 - w_2w_1 = 0$과의 차가 $2\delta(|w_1| + |w_2|)$ 이하이므로 그 적분은 $0$으로 간다.

첫째 항을 보자. $t > 0$이라 하고 $G = \lVert \operatorname{grad} w_1 \rVert^2 + \lVert \operatorname{grad} w_2 \rVert^2$으로 쓰면 $\int_{E_R}G \le 2C_0'$이다. $C_0'$은 $w_1$과 $w_2$의 $C_0$ 가운데 큰 것이다. $\int_{E_R}G$는 콤팩트 집합 위의 적분의 상한이므로 $\int_{E_R}(1 - \psi)G \le t$인 $\psi$를 위와 같이 잡을 수 있다. $|\Theta_\delta'(w_1) - \Theta_\delta'(w_2)|$는 $1$ 이하이고 $(1 - \Theta_\delta'(w_1)) + (1 - \Theta_\delta'(w_2))$ 이하이며, $|q| \le \frac{1}{2}G$이고 $|q| \le \frac{1}{2t}\lVert \operatorname{grad} w_i \rVert^2 + \frac{t}{2}G$이다($i = 1, 2$). 그러므로
$$
\begin{aligned}
&\int_{E_R}|\Theta_\delta'(w_1) - \Theta_\delta'(w_2)|\,|q| \\
&\ \le \int_{E_R}(1 - \psi)|q| \\
&\quad + \sum_{i=1}^{2}\int_{E_R}\psi\,(1 - \Theta_\delta'(w_i))|q| \\
&\ \le \frac{t}{2} + \frac{C_\psi\delta}{t} + 2tC_0'
\end{aligned}
$$
이다. $C_\psi$는 $w_1$과 $w_2$의 것 가운데 큰 것이다. $\delta \to 0$으로 보낸 뒤 $t$를 작게 잡으면 왼쪽이 $0$으로 간다.

**(1).** (5)에 의해 $\overline{D} \subseteq B(0, R)$인 $R$에서 구면을 지나는 유량이 $0$이다. $E$는 연결 열린집합이고 $u$는 $E$에서 해이며 방사하므로 [[rellich-lemma-for-the-helmholtz-equation|헬름홀츠 방정식의 렐리히 보조정리]]의 (2)와, 연결 열린집합에 대한 그 (3)의 끝말에 의해 $E$에서 $u = 0$이다. $u$는 연속이므로 $\overline{E}$에서도 $0$이다.

**(2).** $\overline{D} \subseteq B(0, R)$이고 $G = B(0, R) - \overline{D}$라 하자. $G$의 경계는 매끄럽고 바깥쪽 단위법벡터는 큰 구면에서 $\hat{x}$, $\partial D$에서 $-\nu$이다(경계가 매끄러운 유계 열린집합의 (5)의 (ii)). [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]의 (2)의 (ii)에서
$$
\begin{aligned}
&\int_{\lVert x \rVert = R}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \\
&\ = \int_{\partial D}\operatorname{Im}(\overline{u}\,\partial_\nu u)\,d\sigma \\
&\ = -k\int_{\partial D}\operatorname{Re}\beta\,|u|^2\,d\sigma \le 0
\end{aligned}
$$
이다. (1)에서와 같이 렐리히 보조정리에 의해 $u = 0$이다.

**(3).** 같은 자료를 갖는 두 해의 차는 (1)이나 (2)의 가정을 만족한다. 방사하는 두 해의 차는 방사한다.

**(4).** 네 함수는 $f(r)/r$ 꼴이고 $n = 3$에서 그 라플라시안은 $f''(r)/r$이므로, (i), (ii), (iv)에서는 $f'' = -k^2f$, (iii)에서는 $f'' = 0$을 확인하면 방정식이 성립한다. (ii)의 함수는 안쪽 공에서 [[mean-value-property-for-the-helmholtz-equation|헬름홀츠 방정식의 평균값 성질]]의 (3)의 해의 $k$배이고, $\sin(ka) = 0$이므로 $\partial E$에서 $0$이다. (i)은 (1)에 의해 방사할 수 없다. (iii)에서는 $\partial_ru = \frac{a}{r^2}$이므로 적분은 $4\pi r^2 \cdot \frac{a^2}{r^4}$이다. (iv)의 함수는 기본해의 $4\pi$배이므로 방사하고, $r = a$에서 $\partial_\nu u = \bigl(ik - \frac{1}{a}\bigr)u$이므로 $-ik\beta = ik - \frac{1}{a}$에서 $\beta = -1 - \frac{i}{ka}$이다.
:::

## 예시와 반례

:::example[공에 대한 가장 쉬운 바깥 문제]
$n = 3$이고 $D = B(0, a)$, 경계값이 상수 $g$이면 $u(x) = \frac{ga}{r}e^{ik(r - a)}$가 방사하는 해입니다. (3)에 의해 해는 이것뿐이므로, 방향에 따라 달라지는 다른 해가 있을지 찾아볼 필요가 없습니다.
:::

:::example[바늘이 박힌 물체]
$n = 3$에서 $D$가 정육면체이거나 겉에 뾰족한 가시가 난 모양이어도, 바깥이 연결이고 $u$가 겉면까지 연속이면 (1)을 쓸 수 있습니다. 기울기는 모서리 옆에서 한없이 커져도 됩니다. 반대로 단단한 벽의 (2)는 경계가 매끄럽고 기울기가 경계까지 연속일 때만 말했습니다.
:::

:::example[벽의 법벡터를 어느 쪽으로 잡는가]
(2)의 $\nu$는 물체의 바깥쪽, 곧 공기 쪽을 향합니다. 공기 쪽에서 물체로 들어가는 방향의 법벡터 $\nu' = -\nu$로 쓰면 같은 조건이 $\partial_{\nu'}u = ik\beta u$입니다. 부호를 잘못 옮기면 $\beta$가 $-\beta$가 되어 벽이 에너지를 내놓는 문제로 바뀌고, (4)의 (iv)처럼 유일성이 깨질 수 있습니다.
:::

:::counterexample[속이 빈 물체]
(4)의 (ii)의 껍질은 속에 빈 방이 있고, 방의 크기가 꼭 맞아 저 혼자 울립니다. 바깥에서는 이 울림을 알 수 없습니다. 바깥만 문제로 삼으려면 $D$를 껍질과 빈 방을 합친 공 $B(0, b)$로 바꾸면 됩니다.
:::

:::counterexample[유일하다고 해서 잘 정해진 것은 아니다]
유일성은 해가 있다는 말이 아니고, 해가 자료에 따라 조금씩 바뀐다는 말도 아닙니다. 이 항목은 많아야 하나라는 것만 증명합니다.
:::

## 확인 질문

:::check[증명의 어느 곳에서 $E$가 연결이라는 것을 썼나요?]
멀리에서 $u = 0$이라는 것을 $E$ 전체로 옮길 때입니다. 에너지의 계산인 (5)에는 연결이 필요하지 않습니다.
:::

:::check[$\beta$가 허수이면 (2)를 쓸 수 있나요?]
쓸 수 있습니다. $\operatorname{Re}\beta = 0$이므로 벽은 에너지를 빨아들이지도 내놓지도 않고, 유량이 $0$입니다.
:::
