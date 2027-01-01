---
title: 맥스웰 방정식의 로런츠 불변성
title_en: Lorentz Invariance of Maxwell's Equations
aliases: [맥스웰 방정식의 공변성, 전자기장의 당김, Lorentz covariance of Maxwell's equations, Poincaré covariance]
kind: theorem
field: relativity
msc: ["78A25", "83A05"]
level: undergrad
proof: full
summary: 로런츠 변환과 평행이동을 이은 사상으로 전자기장을 당기고 4-전류를 함께 옮기면 맥스웰 방정식의 해가 다시 해가 된다. 시간이나 공간을 뒤집는 변환에서도 성립하며, 그때 전기장과 자기장, 전하와 전류의 부호가 어떻게 바뀌는지를 적는다.
requires: [electromagnetic-field, maxwell-equations, minkowski-form, lorentz-group, lorentz-boost, differential-form, exterior-derivative, pullback-of-a-form, pullback-of-an-alternating-form, pullback-commutes-with-exterior-derivative, forms-on-r3-and-cross-product, rules-for-k-times-continuously-differentiable-maps, trace, trace-of-product, total-derivative, alternating-form, continuous-map, open-set-in-metric-space]
sources:
  - ref: hehl-maxwell-minkowski
    loc: "1절, 식 (1) 둘레, p.2; 2절, 식 (13), p.4"
    checked: original
    note: "출처는 민코프스키가 쓴 꼴의 방정식이 푸앵카레 변환에서 모양을 지킨다고 적고 증명은 싣지 않는다. 형식으로 쓴 이 항목의 증명은 이 사이트에서 썼다."
  - ref: zakamska-special-relativity
    loc: "1.2절, p.9–10; Problem 6.7, p.56–57; 9.3절, 식 (9.19), p.93"
    checked: original
    note: "출처의 (9.19)가 이 항목의 (1)의 행렬 식이다. 출처의 Λ 는 움직이는 쪽의 좌표를 처음 좌표로 바꾸는 행렬이고, 이 항목의 f 의 선형 부분이 그 자리에 온다. 반례 '갈릴레이 변환으로 당기면 해가 아닐 수 있다'는 빛의 빠르기를 들어 갈릴레이 변환이 전자기 법칙과 맞지 않는다고 하는 1.2절과, 예시 '고르게 퍼진 전하를 움직이는 이가 볼 때'는 전하 밀도의 변환을 구하는 Problem 6.7 과 같은 발상이다."
  - ref: physlib-relativity
    loc: "Physlib/Electromagnetism/Kinematics/FieldStrength.lean:194; Physlib/Electromagnetism/Dynamics/IsExtrema.lean:177"
    checked: original
    note: "장의 행렬과 로런츠 작용이 바뀐다는 것(194행)과, 전하와 전류가 든 방정식의 해가 로런츠 작용으로 해가 된다는 것(177행)이다. 출처에서 Λ 로 옮긴 장의 x 에서의 값은 Λ 의 역행렬로 보낸 점에서의 값을 Λ 로 옮긴 것이므로, 이 항목에서 Λ 의 역행렬로 당긴 것에 해당한다. 출처는 장이 매끄러운 퍼텐셜에서 나온다고 가정한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이거나 가정이 모자란 설명 문장을 고치고 부호와 변환식을 기호 계산으로 맞추었다. 지휘자가 외미분, 별 연산, 부스트의 식과 예의 수를 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원은 $3$이고 $U$는 $\mathbb{R}^{1+3}$의 [[open-set-in-metric-space|열린집합]]이다. 전자기장 $F$, 전기장 $E$, 자기장 $B$, 행렬 $\widehat{F}$와 $\widehat{\varphi}$, $\omega = dt \wedge dx_1 \wedge dx_2 \wedge dx_3$은 [[electromagnetic-field|전자기장]], 별 연산 $\star$와 $4$-전류 $\mathcal{J} = (\rho, j)$는 [[maxwell-equations|맥스웰 방정식]]의 것이다. $\operatorname{O}(1, 3)$은 [[lorentz-group|로런츠 군]], 당김 $f^*F$는 [[pullback-of-a-form|형식의 당김]]의 것이다. $\operatorname{tr}$은 [[trace|대각합]]이다.

$\Lambda \in \operatorname{O}(1, 3)$, $a \in \mathbb{R}^{1+3}$이고
$$
\begin{aligned}
f &: \mathbb{R}^{1+3} \to \mathbb{R}^{1+3}, \\
f(x) &= \Lambda x + a
\end{aligned}
$$
라 하자. $f^{-1}(U) = \{x : f(x) \in U\}$는 열린집합이고, $U$ 위의 전자기장 $F$의 당김 $f^*F$는 $f^{-1}(U)$ 위의 전자기장이다. 다음이 성립한다.

1. (당긴 장의 행렬) $F$가 $U$ 위의 전자기장이고 $x \in f^{-1}(U)$이면
   $$
   \widehat{f^*F}(x) = \Lambda^{-1}\,\widehat{F}(f(x))\,\Lambda
   $$
   이다.
2. (별 연산의 특징) $\psi, \varphi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$이면
   $$
   \psi \wedge \star\varphi = -\tfrac{1}{2}\operatorname{tr}(\widehat{\psi}\,\widehat{\varphi})\,\omega
   $$
   이다. $\psi = {\operatorname{wk}_a} \wedge dt + {\operatorname{fl}_b}$이고 $\varphi = {\operatorname{wk}_{a'}} \wedge dt + {\operatorname{fl}_{b'}}$이면 $\operatorname{tr}(\widehat{\psi}\,\widehat{\varphi}) = 2\langle a, a' \rangle - 2\langle b, b' \rangle$이다. $\star\varphi$는 모든 $\psi$에서 이 식을 만족하는 하나뿐인 $2$-교대형식이다.
3. (별 연산과 당김) $F$가 $U$ 위의 전자기장이면 $f^{-1}(U)$에서
   $$
   \star(f^*F) = (\det \Lambda)\,f^*(\star F)
   $$
   이다.
4. (**불변성**) $F$가 $U$ 위의 연속미분가능한 전자기장이고 $\mathcal{J} : U \to \mathbb{R}^{1+3}$이 연속이라 하자. $x \in f^{-1}(U)$에서
   $$
   \mathcal{J}_f(x) = \Lambda^{-1}\mathcal{J}(f(x))
   $$
   로 둔다. $(F, \mathcal{J})$가 $U$에서 맥스웰 방정식을 만족하는 것은 정확히 $(f^*F, \mathcal{J}_f)$가 $f^{-1}(U)$에서 맥스웰 방정식을 만족할 때이다.
5. (공간 뒤집기와 시간 뒤집기) $a = 0$이라 하자. $(t, \mathbf{x}) \in f^{-1}(U)$에서 $f^*F$의 전기장과 자기장의 값, $\mathcal{J}_f$의 값은 다음과 같다.
   - (i) $\Lambda = \operatorname{diag}(1, -1, -1, -1)$이면 차례로
     $$
     \begin{gathered}
     -E(t, -\mathbf{x}), \qquad B(t, -\mathbf{x}), \\
     \bigl(\rho(t, -\mathbf{x}), -j(t, -\mathbf{x})\bigr)
     \end{gathered}
     $$
     이다.
   - (ii) $\Lambda = J = \operatorname{diag}(-1, 1, 1, 1)$이면 차례로
     $$
     \begin{gathered}
     -E(-t, \mathbf{x}), \qquad B(-t, \mathbf{x}), \\
     \bigl(-\rho(-t, \mathbf{x}), j(-t, \mathbf{x})\bigr)
     \end{gathered}
     $$
     이다.
:::

:::english
The dimension of space is $3$ and $U$ is an open subset of $\mathbb{R}^{1+3}$. The electromagnetic field $F$, the electric field $E$, the magnetic field $B$, the matrices $\widehat{F}$ and $\widehat{\varphi}$ and $\omega = dt \wedge dx_1 \wedge dx_2 \wedge dx_3$ are those of the entry on the electromagnetic field, and the star operation $\star$ and the four-current $\mathcal{J} = (\rho, j)$ are those of the entry on Maxwell's equations. $\operatorname{O}(1, 3)$ is the Lorentz group and $f^*F$ is the pullback of a form. $\operatorname{tr}$ is the trace.

Let $\Lambda \in \operatorname{O}(1, 3)$, $a \in \mathbb{R}^{1+3}$ and
$$
\begin{aligned}
f &: \mathbb{R}^{1+3} \to \mathbb{R}^{1+3}, \\
f(x) &= \Lambda x + a .
\end{aligned}
$$
The set $f^{-1}(U) = \{x : f(x) \in U\}$ is open, and the pullback $f^*F$ of an electromagnetic field $F$ on $U$ is an electromagnetic field on $f^{-1}(U)$. The following hold.

1. (Matrix of the pulled-back field) If $F$ is an electromagnetic field on $U$ and $x \in f^{-1}(U)$, then
   $$
   \widehat{f^*F}(x) = \Lambda^{-1}\,\widehat{F}(f(x))\,\Lambda .
   $$
2. (Characterization of the star operation) For $\psi, \varphi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$,
   $$
   \psi \wedge \star\varphi = -\tfrac{1}{2}\operatorname{tr}(\widehat{\psi}\,\widehat{\varphi})\,\omega .
   $$
   If $\psi = {\operatorname{wk}_a} \wedge dt + {\operatorname{fl}_b}$ and $\varphi = {\operatorname{wk}_{a'}} \wedge dt + {\operatorname{fl}_{b'}}$, then $\operatorname{tr}(\widehat{\psi}\,\widehat{\varphi}) = 2\langle a, a' \rangle - 2\langle b, b' \rangle$. The form $\star\varphi$ is the only alternating $2$-form satisfying this equation for all $\psi$.
3. (Star operation and pullback) If $F$ is an electromagnetic field on $U$, then on $f^{-1}(U)$
   $$
   \star(f^*F) = (\det \Lambda)\,f^*(\star F) .
   $$
4. (**Invariance**) Let $F$ be a continuously differentiable electromagnetic field on $U$ and let $\mathcal{J} : U \to \mathbb{R}^{1+3}$ be continuous. For $x \in f^{-1}(U)$ put
   $$
   \mathcal{J}_f(x) = \Lambda^{-1}\mathcal{J}(f(x)) .
   $$
   Then $(F, \mathcal{J})$ satisfies Maxwell's equations on $U$ if and only if $(f^*F, \mathcal{J}_f)$ satisfies Maxwell's equations on $f^{-1}(U)$.
5. (Space reversal and time reversal) Let $a = 0$. At $(t, \mathbf{x}) \in f^{-1}(U)$ the values of the electric and the magnetic field of $f^*F$ and of $\mathcal{J}_f$ are as follows.
   - (i) If $\Lambda = \operatorname{diag}(1, -1, -1, -1)$, they are, in this order,
     $$
     \begin{gathered}
     -E(t, -\mathbf{x}), \qquad B(t, -\mathbf{x}), \\
     \bigl(\rho(t, -\mathbf{x}), -j(t, -\mathbf{x})\bigr).
     \end{gathered}
     $$
   - (ii) If $\Lambda = J = \operatorname{diag}(-1, 1, 1, 1)$, they are, in this order,
     $$
     \begin{gathered}
     -E(-t, \mathbf{x}), \qquad B(-t, \mathbf{x}), \\
     \bigl(-\rho(-t, \mathbf{x}), j(-t, \mathbf{x})\bigr).
     \end{gathered}
     $$
:::

## 직관

맥스웰 방정식의 첫째 식 $dF = 0$은 외미분만으로 되어 있습니다. 외미분은 두 번 연속미분가능한 사상으로 당기는 것과 순서를 바꿀 수 있으므로, 이 식은 로런츠 변환이 아닌 그런 사상으로 당겨도 유지됩니다. 로런츠 변환이라는 조건이 필요한 곳은 별 연산이 든 둘째 식입니다.

별 연산은 전기장과 자기장을 나누어 놓고 정의했으므로 시간 축을 무엇으로 잡는지에 달린 것처럼 보입니다. (2)는 그렇지 않다는 것을 말합니다. 오른쪽의 대각합은 행렬을 켤레로 바꾸어도 그대로이므로, 로런츠 변환이 바꿀 수 있는 것은 $\omega$의 부호뿐입니다. 그래서 (3)에는 $\det \Lambda$ 하나만 남습니다.

공간과 시간 가운데 하나만 뒤집으면 $\det \Lambda = -1$이어서 별 연산의 부호가 바뀌지만, 둘째 식의 오른쪽에 있는 $\omega$도 함께 부호가 바뀌어 상쇄됩니다. 시간을 뒤집을 때 전하 밀도의 부호가 바뀌는 것은 $\mathcal{J}$를 벡터로 옮겼기 때문입니다. 물리 책에서는 이때 장과 전류의 부호를 모두 한 번 더 바꾸어, 전하 밀도와 전기장은 그대로 두고 전류 밀도와 자기장의 부호를 바꾸는 쪽을 흔히 시간 뒤집기라 부릅니다. 맥스웰 방정식이 선형이므로 어느 쪽으로 해도 해가 됩니다.

## 증명

:::idea
별 연산을 쐐기곱과 대각합으로 특징지으면 로런츠 변환으로 당길 때 행렬식만 곱해진다는 것이 나온다. 외미분이 당김과 바꿀 수 있으므로 두 방정식을 그대로 당기면 된다.
:::

:::hint
당긴 형식의 행렬을 먼저 구해 봅니다. $\eta(\widehat{f^*F}\,u, w)$를 $F$의 값으로 적고 $\eta(\Lambda x, \Lambda y) = \eta(x, y)$를 쓰면 됩니다.
:::

:::hint
$\star$의 정의를 로런츠 변환에 바로 넣어 계산하지 말고, $\psi \wedge \star\varphi$가 모든 $\psi$에서 무엇인지를 견주어 봅니다.
:::

:::proof
"장의 ($k$)"는 [[electromagnetic-field|전자기장]]의 번호이다. $\Lambda$는 가역이고([[lorentz-group|로런츠 군]]의 (2)) $f$는 연속이므로 $f^{-1}(U)$는 [[continuous-map|열린집합]]이다. $T$를 행렬이 $\Lambda$인 선형사상이라 하면 모든 점에서 $Df(x) = T$이므로([[total-derivative|전미분]]의 (3)) $(f^*F)(x) = T^*\bigl(F(f(x))\bigr)$이다.

**(1)의 증명.** $\varphi = F(f(x))$로 둔다. 장의 (2)와 $\eta$의 보존에 의해
$$
\begin{aligned}
(T^*\varphi)(w, u) &= \varphi(\Lambda w, \Lambda u) \\
&= \eta(\widehat{\varphi}\Lambda u, \Lambda w) \\
&= \eta(\Lambda^{-1}\widehat{\varphi}\Lambda u, w)
\end{aligned}
$$
이다. 장의 (2)의 유일성에 의해 $T^*\varphi$의 행렬은 $\Lambda^{-1}\widehat{\varphi}\Lambda$이다.

**(2)의 증명.** $\star\varphi = {\operatorname{wk}_{-b'}} \wedge dt + {\operatorname{fl}_{a'}}$이므로 장의 (5)에 의해 $\psi \wedge \star\varphi = -\bigl(\langle a, a' \rangle - \langle b, b' \rangle\bigr)\omega$이다. 대각합은 성분으로 계산한다.
$$
\begin{aligned}
\widehat{\psi} &= \begin{pmatrix} 0 & a_1 & a_2 & a_3 \\ a_1 & 0 & b_3 & -b_2 \\ a_2 & -b_3 & 0 & b_1 \\ a_3 & b_2 & -b_1 & 0 \end{pmatrix}
\end{aligned}
$$
이고 $\widehat{\varphi}$도 같은 꼴이다. $\widehat{\psi}\,\widehat{\varphi}$의 대각성분은 차례로
$$
\begin{gathered}
\langle a, a' \rangle, \\
a_1a'_1 - b_3b'_3 - b_2b'_2, \\
a_2a'_2 - b_3b'_3 - b_1b'_1, \\
a_3a'_3 - b_2b'_2 - b_1b'_1
\end{gathered}
$$
이므로 합은 $2\langle a, a' \rangle - 2\langle b, b' \rangle$이다. 이것으로 두 식이 나온다. $\theta$도 모든 $\psi$에서 $\psi \wedge \theta = -\frac{1}{2}\operatorname{tr}(\widehat{\psi}\,\widehat{\varphi})\,\omega$이면 모든 $\psi$에서 $\psi \wedge (\theta - \star\varphi) = 0$이므로 장의 (5)에 의해 $\theta = \star\varphi$이다.

**(3)의 증명.** $\varphi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$에 대하여 $\star(T^*\varphi) = (\det \Lambda)\,T^*(\star\varphi)$임을 보이면 충분하다. $\psi$가 $2$-교대형식이라 하고 $S = T^{-1}$, $\psi' = S^*\psi$로 두면 $T^*\psi' = \psi$이다([[pullback-of-an-alternating-form|교대형식의 당김]]의 (3)). 같은 항목의 (2), (5)와 (2)에 의해
$$
\begin{aligned}
\psi \wedge T^*(\star\varphi) &= T^*(\psi' \wedge \star\varphi) \\
&= -\tfrac{1}{2}\operatorname{tr}(\widehat{\psi'}\,\widehat{\varphi})\,(\det \Lambda)\,\omega
\end{aligned}
$$
이다. (1)의 계산에 의해 $\psi$와 $T^*\varphi$의 행렬은 $\Lambda^{-1}\widehat{\psi'}\Lambda$와 $\Lambda^{-1}\widehat{\varphi}\Lambda$이고 그 곱은 $\Lambda^{-1}\widehat{\psi'}\,\widehat{\varphi}\Lambda$이므로, [[trace-of-product|곱의 대각합]]의 (3)에 의해 대각합은 $\operatorname{tr}(\widehat{\psi'}\,\widehat{\varphi})$와 같다. 따라서
$$
\begin{aligned}
&\psi \wedge (\det \Lambda)\,T^*(\star\varphi) \\
&\quad = (\det \Lambda)^2\,\psi \wedge \star(T^*\varphi)
\end{aligned}
$$
이다. $(\det \Lambda)^2 = 1$이고([[lorentz-group|로런츠 군]]의 (3)) $\psi$는 임의이므로 (2)의 유일성에 의해 두 형식은 같다.

**(4)의 증명.** $f$는 아핀이므로 모든 $k$에서 $k$번 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)). 따라서 $f^*F$는 연속미분가능하고 $\mathcal{J}_f$는 연속이다. $(F, \mathcal{J})$가 맥스웰 방정식을 만족한다고 하자. [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]]의 (2)에 의해 $d(f^*F) = f^*(dF) = 0$이고, (3)에 의해
$$
\begin{aligned}
d\bigl(\star(f^*F)\bigr) &= (\det \Lambda)\,f^*\bigl(d(\star F)\bigr) \\
&= (\det \Lambda)\,f^*(\mathcal{J} \lrcorner \omega)
\end{aligned}
$$
이다. $x \in f^{-1}(U)$에서 $z = \mathcal{J}_f(x)$로 두면 $Tz = \mathcal{J}(f(x))$이다. [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (2)의 (ii)와 [[pullback-of-an-alternating-form|교대형식의 당김]]의 (5)에 의해
$$
\begin{aligned}
T^*\bigl((Tz) \lrcorner \omega\bigr) &= z \lrcorner (T^*\omega) \\
&= (\det \Lambda)\,z \lrcorner \omega
\end{aligned}
$$
이다. $(\det \Lambda)^2 = 1$이므로 $d\bigl(\star(f^*F)\bigr) = \mathcal{J}_f \lrcorner \omega$이다.

거꾸로 $(f^*F, \mathcal{J}_f)$가 $f^{-1}(U)$에서 맥스웰 방정식을 만족한다고 하자. $g(y) = \Lambda^{-1}y - \Lambda^{-1}a$는 $f$의 역함수이고 $\Lambda^{-1} \in \operatorname{O}(1, 3)$이므로 방금 보인 것을 $g$에 쓸 수 있다. $g^{-1}(f^{-1}(U)) = U$이고 [[pullback-of-a-form|형식의 당김]]의 (4)에 의해 $g^*(f^*F) = F$이며, $y \in U$에서 $\Lambda\mathcal{J}_f(g(y)) = \mathcal{J}(y)$이다. 그러므로 $(F, \mathcal{J})$가 $U$에서 맥스웰 방정식을 만족한다.

**(5)의 증명.** 두 행렬을 모두 $\Lambda = \operatorname{diag}(\varepsilon, \delta I_3)$으로 쓴다. (i)에서는 $\varepsilon = 1$, $\delta = -1$이고 (ii)에서는 $\varepsilon = -1$, $\delta = 1$이다. $T^*dt = \varepsilon\,dt$이고 $T^*dx_k = \delta\,dx_k$이므로
$$
\begin{aligned}
&T^*({\operatorname{wk}_a} \wedge dt + {\operatorname{fl}_b}) \\
&\quad = \varepsilon\delta\,{\operatorname{wk}_a} \wedge dt + \delta^2\,{\operatorname{fl}_b} \\
&\quad = {\operatorname{wk}_{-a}} \wedge dt + {\operatorname{fl}_b}
\end{aligned}
$$
이다. $\Lambda^{-1} = \Lambda$이므로 $\mathcal{J}_f(x) = \bigl(\varepsilon\rho(\Lambda x), \delta j(\Lambda x)\bigr)$이다.
:::

## 예시와 반례

:::example[고르게 퍼진 전하를 움직이는 이가 볼 때]
$E(t, \mathbf{x}) = \frac{1}{3}\mathbf{x}$, $B = 0$은 $\mathcal{J} = (1, 0)$인 해입니다. $u = (\frac{5}{4}, \frac{3}{4}, 0, 0)$의 [[lorentz-boost|부스트]] $L_u$를 $\Lambda$로, $a = 0$으로 두면 $\mathcal{J}_f = L_u^{-1}e_0 = (\frac{5}{4}, -\frac{3}{4}, 0, 0)$입니다. 첫째 축 방향으로 빛의 $0.6$배로 움직이는 이에게는 전하가 반대쪽으로 흐르는 전류로 보이고, 전하 밀도는 $\frac{5}{4}$배입니다. (4)에 의해 당긴 장은 이 $4$-전류의 해입니다.
:::

:::example[시간을 뒤집은 해]
$E = (-x_2, x_1, 0)$, $B = (0, 0, -2t)$는 $\mathcal{J} = 0$인 해입니다. (5)의 (ii)로 당기면 전기장은 $(x_2, -x_1, 0)$, 자기장은 $(0, 0, 2t)$입니다. $\operatorname{curl}(x_2, -x_1, 0) = (0, 0, -2)$이고 자기장의 시간 미분은 $(0, 0, 2)$이므로 첫째 벌이 성립하고, 나머지도 바로 확인됩니다. 만약 시간만 뒤집고 전기장의 부호를 그대로 두면 $\operatorname{curl}(-x_2, x_1, 0) + (0, 0, 2) = (0, 0, 4)$가 되어 해가 아닙니다.
:::

:::counterexample[갈릴레이 변환으로 당기면 해가 아닐 수 있다]
$0 < \beta < 1$이고 $f(t, \mathbf{x}) = (t, x_1 + \beta t, x_2, x_3)$이라 합시다. 시간을 그대로 두고 움직이는 좌표로 옮기는 사상이고, 그 행렬 $A$는 로런츠 변환이 아닙니다. $E = 0$, $B = (0, x_1, 0)$은 $\mathcal{J} = (0, 0, 0, 1)$인 해입니다. 당긴 장 $f^*F$의 전기장은 $(0, 0, \beta(x_1 + \beta t))$, 자기장은 $(0, x_1 + \beta t, 0)$입니다. 첫째 벌은 성립하지만
$$
\begin{aligned}
&\operatorname{curl} B' - \partial_tE' \\
&\quad = (0, 0, 1) - (0, 0, \beta^2) \\
&\quad = (0, 0, 1 - \beta^2)
\end{aligned}
$$
입니다($E'$, $B'$은 당긴 장의 것입니다). $A^{-1}\mathcal{J} = (0, 0, 0, 1)$과 다르므로 (4)가 성립하지 않습니다. $\beta$가 작으면 차이 $\beta^2$은 매우 작습니다.
:::

## 확인 질문

:::check[전하와 전류가 없는 해를 평행이동하면 다시 해인가?]
그렇습니다. $\Lambda = I_4$로 두면 (4)에 의해 $E(x + a)$와 $B(x + a)$가 $\{x : x + a \in U\}$에서 $\mathcal{J} = 0$인 해를 줍니다. 맥스웰 방정식에는 점의 위치가 직접 나오지 않으니 예상할 수 있는 일입니다.
:::

:::check[별 연산과 당김의 순서를 늘 바꿀 수 있는가?]
$\det \Lambda = 1$일 때에는 그렇습니다. $\det \Lambda = -1$이면 부호가 바뀝니다. $\Lambda = J$이고 $\varphi = dx_1 \wedge dt$이면 $\star\varphi = dx_2 \wedge dx_3$은 당겨도 그대로이지만, $\varphi$를 당긴 것은 $-\varphi$이고 그 별은 $-dx_2 \wedge dx_3$입니다.
:::
