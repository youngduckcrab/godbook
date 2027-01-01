---
title: 맥스웰 방정식
title_en: Maxwell's Equations
aliases: [맥스웰 방정식계, 전하 밀도, 전류 밀도, 4-전류, 연속 방정식, 전하 보존, Maxwell equations, four-current, continuity equation, charge conservation]
kind: definition
field: relativity
msc: ["78A25", "35Q61", "83A05"]
level: undergrad
summary: 전자기장과 전하, 전류가 만족할 조건을 2-형식의 외미분 두 식으로 적는다. 시간과 공간을 나누어 읽으면 발산과 컬로 된 네 방정식이 되고, 장이 두 번 연속미분가능하면 전하가 보존된다는 것과 전하와 전류가 없는 곳에서 장의 성분이 파동방정식을 만족한다는 것이 따라 나온다.
requires: [electromagnetic-field, minkowski-form, differential-form, exterior-derivative, rules-for-the-exterior-derivative, vector-fields-and-forms, forms-on-r3-and-cross-product, pullback-of-an-alternating-form, wedge-product-properties, partial-derivative, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, alternating-form, open-set-in-metric-space]
sources:
  - ref: hehl-maxwell-minkowski
    loc: "1절, 식 (4)–(5), (7), p.2; 식 (30)–(36), p.8; 식 (37)–(38), p.9"
    checked: original
    note: "출처는 여기 장(excitation)의 형식 H 와 세기의 형식 F 를 따로 두고 둘을 (7)로 잇는다. 이 항목은 진공에서 비례상수를 1 로 둔 경우이고 H 자리에 ⋆F 를 바로 쓴다. 발산과 컬로 나눈 네 식은 출처의 (31)–(32), (34), (36)–(37) 둘레의 시간과 공간의 분해에 해당한다. ⋆ 를 전기장과 자기장의 자리바꿈으로 정의하는 것과 증명은 이 항목에서 썼다."
  - ref: zakamska-special-relativity
    loc: "1장, 식 (1.5)–(1.13), p.9; 식 (1.14), p.10"
    checked: original
    note: "출처는 벡터로 쓴 네 방정식과 진공에서의 파동방정식을 적는다. 출처의 단위에는 빛의 빠르기와 4π 가 들어 있고, 이 항목은 둘이 나오지 않는 단위를 쓴다."
  - ref: physlib-relativity
    loc: "Physlib/Electromagnetism/ThreeDimension/MaxwellEquations.lean:66, 72, 77, 86"
    checked: original
    note: "네 방정식이 하나씩 정리로 있다. 출처는 장을 퍼텐셜에서 얻고 전하와 전류가 든 둘을 라그랑지안의 극값 조건에서 이끌어 내지만, 이 항목은 네 방정식을 정의의 조건으로 둔다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이거나 가정이 모자란 설명 문장을 고치고 부호와 변환식을 기호 계산으로 맞추었다. 지휘자가 외미분, 별 연산, 부스트의 식과 예의 수를 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원은 $3$이고 $U$는 $\mathbb{R}^{1+3}$의 [[open-set-in-metric-space|열린집합]]이다. 좌표 $x = (t, \mathbf{x})$, 형식 $dt$, $dx_k$, ${\operatorname{wk}_a}$, ${\operatorname{fl}_a}$, $\omega = dt \wedge dx_1 \wedge dx_2 \wedge dx_3$과 전자기장 $F$, 그 전기장 $E$와 자기장 $B$는 [[electromagnetic-field|전자기장]]의 것이다. 끼워 넣기 $\lrcorner$는 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]], 외미분 $d$는 [[exterior-derivative|외미분]]의 것이다. $r$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다.

**시각을 고정한 미분.** $U$ 위의 함수의 [[partial-derivative|편도함수]]를 $t$와 $x_1, x_2, x_3$에 대해 $\partial_t$와 $\partial_1, \partial_2, \partial_3$으로 쓴다. 연속미분가능한 $g : U \to \mathbb{R}$와 $V : U \to \mathbb{R}^3$에 대하여
$$
\begin{aligned}
\operatorname{grad} g &= (\partial_1 g, \partial_2 g, \partial_3 g), \\
\operatorname{div} V &= \partial_1V_1 + \partial_2V_2 + \partial_3V_3, \\
\operatorname{curl} V &= (\partial_2V_3 - \partial_3V_2, \\
&\qquad \partial_3V_1 - \partial_1V_3, \\
&\qquad \partial_1V_2 - \partial_2V_1)
\end{aligned}
$$
로 둔다. 곧 $t$를 고정해 $\mathbb{R}^3$의 열린집합 $\{\mathbf{x} : (t, \mathbf{x}) \in U\}$ 위의 함수로 보고 [[vector-fields-and-forms|그래디언트, 발산, 컬]]을 취한 것이다. $g$가 두 번 연속미분가능하면 $\operatorname{lap} g = \partial_1\partial_1g + \partial_2\partial_2g + \partial_3\partial_3g$이다. $\partial_tV$와 $\operatorname{lap} V$는 성분마다 취한다.

**별 연산.** $\varphi = {\operatorname{wk}_a} \wedge dt + {\operatorname{fl}_b} \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$에 대하여
$$
{\star\varphi} = {\operatorname{wk}_{-b}} \wedge dt + {\operatorname{fl}_a}
$$
로 정한다. 전자기장 $F$의 $\star F$는 점마다 정한다. 곧 $\star F = {\operatorname{wk}_{-B}} \wedge dt + {\operatorname{fl}_E}$이다. $\star$는 선형이고 $\star\star\varphi = -\varphi$이다. 이 기호는 $\mathbb{R}^{1+3}$의 $2$-형식에만 쓴다.

**맥스웰 방정식.** $F$가 $U$ 위의 연속미분가능한 전자기장이고 $\mathcal{J} = (\rho, j) : U \to \mathbb{R}^{1+3}$이 연속이라 하자. $(F, \mathcal{J})$가 $U$에서 **맥스웰 방정식**(Maxwell's equations)을 만족한다는 것은 정확히
$$
\begin{aligned}
dF &= 0, \\
d(\star F) &= \mathcal{J} \lrcorner \omega
\end{aligned}
$$
일 때이다. 오른쪽은 $x$에서의 값이 $\mathcal{J}(x) \lrcorner \omega$인 $3$-형식이다. $\mathcal{J}$를 **$4$-전류**(four-current), $\rho : U \to \mathbb{R}$를 **전하 밀도**(charge density), $j : U \to \mathbb{R}^3$을 **전류 밀도**(current density)라 한다.

다음이 성립한다. $F$는 $U$ 위의 연속미분가능한 전자기장이고 $\mathcal{J} = (\rho, j)$는 연속이다.

1. (첫째 식)
   $$
   \begin{aligned}
   dF &= (\operatorname{div} B)\,dx_1 \wedge dx_2 \wedge dx_3 \\
   &\quad + {\operatorname{fl}_{\operatorname{curl} E + \partial_tB}} \wedge dt
   \end{aligned}
   $$
   이다. 따라서 $dF = 0$인 것은 정확히
   $$
   \begin{aligned}
   \operatorname{div} B &= 0, \\
   \operatorname{curl} E + \partial_tB &= 0
   \end{aligned}
   $$
   일 때이다.
2. (둘째 식)
   $$
   \begin{aligned}
   &d(\star F) \\
   &\ = (\operatorname{div} E)\,dx_1 \wedge dx_2 \wedge dx_3 \\
   &\quad - {\operatorname{fl}_{\operatorname{curl} B - \partial_tE}} \wedge dt, \\
   &\mathcal{J} \lrcorner \omega \\
   &\ = \rho\,dx_1 \wedge dx_2 \wedge dx_3 \\
   &\quad - {\operatorname{fl}_j} \wedge dt
   \end{aligned}
   $$
   이다. 따라서 $d(\star F) = \mathcal{J} \lrcorner \omega$인 것은 정확히
   $$
   \begin{aligned}
   \operatorname{div} E &= \rho, \\
   \operatorname{curl} B - \partial_tE &= j
   \end{aligned}
   $$
   일 때이다. 특히 이 식을 만족하는 $\mathcal{J}$는 $F$마다 꼭 하나이다.
3. (전하의 보존) $(F, \mathcal{J})$가 맥스웰 방정식을 만족하고 $F$가 두 번 연속미분가능하면, $\rho$와 $j$는 연속미분가능하고
   $$
   \partial_t\rho + \operatorname{div} j = 0
   $$
   이다.
4. (파동방정식) $(F, \mathcal{J})$가 맥스웰 방정식을 만족하고 $F$가 두 번 연속미분가능하면
   $$
   \begin{aligned}
   \partial_t\partial_tE - \operatorname{lap} E &= -\operatorname{grad} \rho - \partial_tj, \\
   \partial_t\partial_tB - \operatorname{lap} B &= \operatorname{curl} j
   \end{aligned}
   $$
   이다. 특히 $\mathcal{J} = 0$이면 $E$와 $B$의 여섯 성분 $g$는 모두 파동방정식 $\partial_t\partial_tg = \operatorname{lap} g$를 만족한다.
5. (해에서 해로)
   - (i) $(F, \mathcal{J})$와 $(G, \mathcal{K})$가 $U$에서 맥스웰 방정식을 만족하고 $c$가 실수이면 $(cF + G, c\mathcal{J} + \mathcal{K})$도 그렇다.
   - (ii) $(F, 0)$이 맥스웰 방정식을 만족하면 $(\star F, 0)$도 그렇다. $\star F$의 전기장은 $-B$이고 자기장은 $E$이다.
   - (iii) $W \subseteq U$가 열린집합이고 $(F, \mathcal{J})$가 $U$에서 맥스웰 방정식을 만족하면 $W$로 제한한 것은 $W$에서 만족한다.
:::

:::english
The dimension of space is $3$ and $U$ is an open subset of $\mathbb{R}^{1+3}$. The coordinates $x = (t, \mathbf{x})$, the forms $dt$, $dx_k$, ${\operatorname{wk}_a}$, ${\operatorname{fl}_a}$, $\omega = dt \wedge dx_1 \wedge dx_2 \wedge dx_3$, and the electromagnetic field $F$ with its electric field $E$ and magnetic field $B$ are those of the entry on the electromagnetic field. The contraction $\lrcorner$ is that of the entry on contraction and forms on $\mathbb{R}^3$, and $d$ is the exterior derivative. Being $r$ times continuously differentiable is as in the entry on $k$ times continuously differentiable functions.

**Derivatives at fixed time.** The partial derivatives of a function on $U$ with respect to $t$ and $x_1, x_2, x_3$ are written $\partial_t$ and $\partial_1, \partial_2, \partial_3$. For continuously differentiable $g : U \to \mathbb{R}$ and $V : U \to \mathbb{R}^3$ put
$$
\begin{aligned}
\operatorname{grad} g &= (\partial_1 g, \partial_2 g, \partial_3 g), \\
\operatorname{div} V &= \partial_1V_1 + \partial_2V_2 + \partial_3V_3, \\
\operatorname{curl} V &= (\partial_2V_3 - \partial_3V_2, \\
&\qquad \partial_3V_1 - \partial_1V_3, \\
&\qquad \partial_1V_2 - \partial_2V_1).
\end{aligned}
$$
In other words, fix $t$, regard the function as one on the open subset $\{\mathbf{x} : (t, \mathbf{x}) \in U\}$ of $\mathbb{R}^3$, and take the gradient, divergence and curl there. If $g$ is twice continuously differentiable, $\operatorname{lap} g = \partial_1\partial_1g + \partial_2\partial_2g + \partial_3\partial_3g$. $\partial_tV$ and $\operatorname{lap} V$ are taken componentwise.

**The star operation.** For $\varphi = {\operatorname{wk}_a} \wedge dt + {\operatorname{fl}_b} \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$ define
$$
{\star\varphi} = {\operatorname{wk}_{-b}} \wedge dt + {\operatorname{fl}_a} .
$$
For an electromagnetic field $F$, $\star F$ is defined pointwise, that is, $\star F = {\operatorname{wk}_{-B}} \wedge dt + {\operatorname{fl}_E}$. The operation $\star$ is linear and $\star\star\varphi = -\varphi$. The symbol is used only for $2$-forms on $\mathbb{R}^{1+3}$.

**Maxwell's equations.** Let $F$ be a continuously differentiable electromagnetic field on $U$ and let $\mathcal{J} = (\rho, j) : U \to \mathbb{R}^{1+3}$ be continuous. We say that $(F, \mathcal{J})$ satisfies **Maxwell's equations** on $U$ if and only if
$$
\begin{aligned}
dF &= 0, \\
d(\star F) &= \mathcal{J} \lrcorner \omega .
\end{aligned}
$$
The right-hand side is the $3$-form whose value at $x$ is $\mathcal{J}(x) \lrcorner \omega$. $\mathcal{J}$ is called the **four-current**, $\rho : U \to \mathbb{R}$ the **charge density** and $j : U \to \mathbb{R}^3$ the **current density**.

The following hold, where $F$ is a continuously differentiable electromagnetic field on $U$ and $\mathcal{J} = (\rho, j)$ is continuous.

1. (First equation) We have
   $$
   \begin{aligned}
   dF &= (\operatorname{div} B)\,dx_1 \wedge dx_2 \wedge dx_3 \\
   &\quad + {\operatorname{fl}_{\operatorname{curl} E + \partial_tB}} \wedge dt .
   \end{aligned}
   $$
   Hence $dF = 0$ if and only if
   $$
   \begin{aligned}
   \operatorname{div} B &= 0, \\
   \operatorname{curl} E + \partial_tB &= 0 .
   \end{aligned}
   $$
2. (Second equation) We have
   $$
   \begin{aligned}
   &d(\star F) \\
   &\ = (\operatorname{div} E)\,dx_1 \wedge dx_2 \wedge dx_3 \\
   &\quad - {\operatorname{fl}_{\operatorname{curl} B - \partial_tE}} \wedge dt, \\
   &\mathcal{J} \lrcorner \omega \\
   &\ = \rho\,dx_1 \wedge dx_2 \wedge dx_3 \\
   &\quad - {\operatorname{fl}_j} \wedge dt .
   \end{aligned}
   $$
   Hence $d(\star F) = \mathcal{J} \lrcorner \omega$ if and only if
   $$
   \begin{aligned}
   \operatorname{div} E &= \rho, \\
   \operatorname{curl} B - \partial_tE &= j .
   \end{aligned}
   $$
   In particular, for each $F$ there is exactly one $\mathcal{J}$ satisfying this equation.
3. (Conservation of charge) If $(F, \mathcal{J})$ satisfies Maxwell's equations and $F$ is twice continuously differentiable, then $\rho$ and $j$ are continuously differentiable and
   $$
   \partial_t\rho + \operatorname{div} j = 0 .
   $$
4. (Wave equation) If $(F, \mathcal{J})$ satisfies Maxwell's equations and $F$ is twice continuously differentiable, then
   $$
   \begin{aligned}
   \partial_t\partial_tE - \operatorname{lap} E &= -\operatorname{grad} \rho - \partial_tj, \\
   \partial_t\partial_tB - \operatorname{lap} B &= \operatorname{curl} j .
   \end{aligned}
   $$
   In particular, if $\mathcal{J} = 0$, then each of the six components $g$ of $E$ and $B$ satisfies the wave equation $\partial_t\partial_tg = \operatorname{lap} g$.
5. (From solutions to solutions)
   - (i) If $(F, \mathcal{J})$ and $(G, \mathcal{K})$ satisfy Maxwell's equations on $U$ and $c$ is a real number, then so does $(cF + G, c\mathcal{J} + \mathcal{K})$.
   - (ii) If $(F, 0)$ satisfies Maxwell's equations, then so does $(\star F, 0)$. The electric field of $\star F$ is $-B$ and its magnetic field is $E$.
   - (iii) If $W \subseteq U$ is open and $(F, \mathcal{J})$ satisfies Maxwell's equations on $U$, then its restriction to $W$ satisfies them on $W$.
:::

## 직관

네 방정식은 두 벌입니다. 첫째 벌 $dF = 0$에는 전하도 전류도 나오지 않습니다. 자기장에는 샘이 없고, 자기장이 시간에 따라 변하면 그 둘레에 전기장이 감긴다는 말입니다. 둘째 벌은 장이 어디에서 나오는지를 말합니다. 전하가 전기장의 샘이고, 전류와 변하는 전기장의 둘레에 자기장이 감깁니다.

두 벌의 모양은 거의 같습니다. $E$ 자리에 $-B$를, $B$ 자리에 $E$를 넣으면 첫째 벌의 왼쪽이 전체의 부호를 빼면 둘째 벌의 왼쪽으로 바뀝니다. 별 연산은 바로 이 자리바꿈입니다. 차이는 오른쪽에 있습니다. 전하에 해당하는 것이 자기장 쪽에는 없습니다.

맥스웰 방정식은 이 강의에서 정리가 아니라 정의입니다. 실험으로 얻은 법칙을 조건으로 적어 두고, 정리는 그 조건에서 수학으로 따라 나오는 것만 말합니다. 전하의 보존이 그런 예입니다. 둘째 식의 왼쪽이 이미 외미분이라 한 번 더 외미분하면 $0$이므로, 오른쪽의 $\rho$와 $j$를 아무렇게나 고를 수 없습니다.

(4)의 파동방정식에서 파동의 빠르기는 $1$, 곧 이 단위에서 빛의 빠르기입니다. 다만 (4)의 거꾸로는 성립하지 않습니다. 여섯 성분이 저마다 파동방정식을 만족해도 네 방정식이 성립한다고 할 수 없습니다.

## 성질의 증명

:::proof
$\mu = dx_1 \wedge dx_2 \wedge dx_3$으로 쓴다. $1$-형식과 $2$-형식의 쐐기곱은 순서를 바꾸어도 같고 $\mu \wedge dt = -dt \wedge \mu = -\omega$이다([[wedge-product-properties|쐐기곱의 성질]]의 (2)).

**별 연산.** 모든 $2$-교대형식은 ${\operatorname{wk}_a} \wedge dt + {\operatorname{fl}_b}$로 꼭 한 가지로 쓰이므로([[electromagnetic-field|전자기장]]의 (1)) $\star\varphi$가 정해진다. ${\operatorname{wk}_a}$와 ${\operatorname{fl}_a}$가 $a$에 대해 선형이므로 $\star$는 선형이고, 두 번 하면 $(a, b)$가 $(-b, a)$를 거쳐 $(-a, -b)$가 된다.

**두 미분.** $V : U \to \mathbb{R}^3$이 연속미분가능하다고 하자. 다음 두 식을 보인다.
$$
\begin{aligned}
d({\operatorname{wk}_V} \wedge dt) &= {\operatorname{fl}_{\operatorname{curl} V}} \wedge dt, \\
d({\operatorname{fl}_V}) &= (\operatorname{div} V)\,\mu \\
&\quad + {\operatorname{fl}_{\partial_tV}} \wedge dt
\end{aligned}
$$
함수의 외미분은 $dV_k = \partial_tV_k\,dt + \partial_1V_k\,dx_1 + \partial_2V_k\,dx_2 + \partial_3V_k\,dx_3$이다. [[exterior-derivative|외미분]]의 (3)과 (6)의 (iii)에 의해
$$
\begin{aligned}
&d({\operatorname{wk}_V} \wedge dt) \\
&\quad = (dV_1 \wedge dx_1 + dV_2 \wedge dx_2 \\
&\qquad + dV_3 \wedge dx_3) \wedge dt
\end{aligned}
$$
이다. $dt$가 든 항은 $dt \wedge dt = 0$이므로 사라지고, 남은 괄호에서 $dx_2 \wedge dx_3$의 계수는 $\partial_2V_3 - \partial_3V_2$, $dx_3 \wedge dx_1$의 계수는 $\partial_3V_1 - \partial_1V_3$, $dx_1 \wedge dx_2$의 계수는 $\partial_1V_2 - \partial_2V_1$이다. 이것이 첫 식이다. 또
$$
\begin{aligned}
d({\operatorname{fl}_V}) &= dV_1 \wedge dx_2 \wedge dx_3 \\
&\quad + dV_2 \wedge dx_3 \wedge dx_1 \\
&\quad + dV_3 \wedge dx_1 \wedge dx_2
\end{aligned}
$$
이다. 첫 항에서 $dx_2$, $dx_3$이 두 번 나오는 것은 사라지므로 $\partial_1V_1\,\mu + \partial_tV_1\,dt \wedge dx_2 \wedge dx_3$이 남고, 나머지 두 항도 같다($dx_2 \wedge dx_3 \wedge dx_1 = dx_3 \wedge dx_1 \wedge dx_2 = \mu$). 모두 더하면 $(\operatorname{div} V)\,\mu + dt \wedge {\operatorname{fl}_{\partial_tV}}$이고 $dt \wedge {\operatorname{fl}_{\partial_tV}} = {\operatorname{fl}_{\partial_tV}} \wedge dt$이다.

**계수 비교.** $g\,\mu + {\operatorname{fl}_V} \wedge dt$의 계수함수는 부호를 빼면 $g$, $V_1$, $V_2$, $V_3$이다. 따라서 [[differential-form|미분형식]]의 (1)의 (i)에 의해, 이 꼴의 두 $3$-형식이 같은 것은 정확히 $g$와 $V$가 각각 같을 때이다.

**(1)의 증명.** $F = {\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B}$에 두 미분의 식을 쓰고 계수를 견준다.

**(2)의 증명.** $\star F$는 전기장이 $-B$, 자기장이 $E$인 전자기장이므로 (1)에서 첫 식이 나온다. 끼워 넣기의 곱의 규칙([[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (3)의 (i))에 의해
$$
\begin{aligned}
\mathcal{J} \lrcorner (dt \wedge \mu) &= dt(\mathcal{J})\,\mu \\
&\quad - dt \wedge (\mathcal{J} \lrcorner \mu)
\end{aligned}
$$
이다. $dt(\mathcal{J}) = \rho$이다. $\mu$는 $\mathbb{R}^3$의 $dx_1 \wedge dx_2 \wedge dx_3$을 $\pi$로 당긴 것이므로 같은 항목의 (2)의 (ii)와 유량 형식의 정의에 의해 $\mathcal{J} \lrcorner \mu = {\operatorname{fl}_j}$이다. 이것이 둘째 식이고, 계수를 견주면 나머지가 나온다. $\operatorname{div} E$와 $\operatorname{curl} B - \partial_tE$는 연속이므로 이것으로 정한 $\mathcal{J}$는 연속이다.

**(3)의 증명.** $F$가 두 번 연속미분가능하면 $E$와 $B$도 그렇고([[electromagnetic-field|전자기장]]의 (1)), (2)의 식에 의해 $\rho$와 $j$는 연속미분가능하다. $\star F$도 두 번 연속미분가능하므로 [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (2)에 의해 $d(\mathcal{J} \lrcorner \omega) = d(d(\star F)) = 0$이다. 한편 $d(\rho\,\mu) = \partial_t\rho\,\omega$이고, 곱의 규칙과 두 미분의 둘째 식, $dt \wedge dt = 0$에 의해
$$
\begin{aligned}
d({\operatorname{fl}_j} \wedge dt) &= d({\operatorname{fl}_j}) \wedge dt \\
&= (\operatorname{div} j)\,\mu \wedge dt \\
&= -(\operatorname{div} j)\,\omega
\end{aligned}
$$
이다. 따라서 $0 = d(\rho\,\mu - {\operatorname{fl}_j} \wedge dt) = (\partial_t\rho + \operatorname{div} j)\,\omega$이다.

**(4)의 증명.** $V : U \to \mathbb{R}^3$이 두 번 연속미분가능하면
$$
\operatorname{curl}(\operatorname{curl} V) = \operatorname{grad}(\operatorname{div} V) - \operatorname{lap} V
$$
이다. 첫째 성분은 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해
$$
\begin{aligned}
&\partial_2(\partial_1V_2 - \partial_2V_1) \\
&\qquad - \partial_3(\partial_3V_1 - \partial_1V_3) \\
&\quad = \partial_1(\partial_2V_2 + \partial_3V_3) \\
&\qquad - \partial_2\partial_2V_1 - \partial_3\partial_3V_1 \\
&\quad = \partial_1(\operatorname{div} V) - \operatorname{lap} V_1
\end{aligned}
$$
이고, 번호를 $1, 2, 3$의 차례로 돌리면 나머지 성분이 된다. 같은 대칭에 의해 $\operatorname{curl}(\partial_tV) = \partial_t(\operatorname{curl} V)$이다. (1)과 (2)의 네 식을 쓰면
$$
\begin{aligned}
&\operatorname{grad} \rho - \operatorname{lap} E \\
&\quad = \operatorname{curl}(\operatorname{curl} E) \\
&\quad = -\partial_t(\operatorname{curl} B) \\
&\quad = -\partial_tj - \partial_t\partial_tE
\end{aligned}
$$
이고
$$
\begin{aligned}
-\operatorname{lap} B &= \operatorname{curl}(\operatorname{curl} B) \\
&= \operatorname{curl} j + \partial_t(\operatorname{curl} E) \\
&= \operatorname{curl} j - \partial_t\partial_tB
\end{aligned}
$$
이다. 옮겨 적으면 (4)이다.

**(5)의 증명.** 외미분, $\star$, 끼워 넣기가 모두 선형이므로 (i)이 나온다. $\star\star F = -F$이므로 $d(\star F) = 0$이고 $d(\star\star F) = -dF = 0$이다. 이것이 (ii)이다. 외미분은 제한과 바꿀 수 있고([[exterior-derivative|외미분]]의 (3)) $\star$와 끼워 넣기는 점마다 정하므로 (iii)이 나온다.
:::

## 예시와 반례

:::example[변하는 자기장의 둘레에 감긴 전기장]
$\mathbb{R}^{1+3}$에서 $E(t, \mathbf{x}) = (-x_2, x_1, 0)$, $B(t, \mathbf{x}) = (0, 0, -2t)$라 합시다. $\operatorname{curl} E = (0, 0, 2)$이고 $\partial_tB = (0, 0, -2)$이므로 $\operatorname{curl} E + \partial_tB = 0$입니다. $\operatorname{div} B = 0$, $\operatorname{div} E = 0$이고 $\operatorname{curl} B - \partial_tE = 0$입니다. 따라서 $\mathcal{J} = 0$인 해입니다. 전하도 전류도 없지만 장은 $0$이 아닙니다. 맥스웰 방정식은 $\mathcal{J}$만으로 장을 하나로 정하지 않습니다.
:::

:::example[고르게 퍼진 전하]
$E(t, \mathbf{x}) = \frac{1}{3}\mathbf{x}$, $B = 0$이면 $\operatorname{curl} E = 0$이고 $\operatorname{div} E = 1$입니다. 곧 $\mathcal{J} = (1, 0)$인 해입니다. $E'(t, \mathbf{x}) = (x_1, 0, 0)$, $B' = 0$도 같은 $\mathcal{J}$의 해입니다. 두 해의 차는 $\mathcal{J} = 0$인 해입니다.
:::

:::counterexample[시간이 지나며 저절로 늘어나는 전하]
$\rho(t, \mathbf{x}) = t$이고 $j = 0$이라 합시다. $\partial_t\rho + \operatorname{div} j = 1$이므로 (3)에 의해, 이 $\mathcal{J}$로 맥스웰 방정식을 만족하는 두 번 연속미분가능한 $F$는 공집합이 아닌 어떤 열린집합 위에도 없습니다. 전하가 늘어나려면 그만큼 전류가 흘러 들어와야 합니다.
:::

:::counterexample[파동방정식을 만족하지만 맥스웰 방정식을 만족하지 않는 장]
$E = (x_1, 0, 0)$이고 $B = 0$이면 모든 성분이 $\partial_t\partial_tg = \operatorname{lap} g$를 만족합니다. 그러나 $\operatorname{div} E = 1$이므로 $(F, 0)$은 맥스웰 방정식을 만족하지 않습니다. $E = 0$이고 $B = (x_1, 0, 0)$이면 어떤 $\mathcal{J}$를 잡아도 만족하지 않습니다. $\operatorname{div} B = 1$이기 때문입니다.
:::

## 확인 질문

:::check[장이 시간에 따라 변하지 않으면 네 방정식은 어떻게 되는가?]
$\partial_tE = \partial_tB = 0$이므로 $\operatorname{curl} E = 0$, $\operatorname{div} E = \rho$와 $\operatorname{curl} B = j$, $\operatorname{div} B = 0$으로 갈라집니다. 앞의 둘에는 전기장만, 뒤의 둘에는 자기장만 나옵니다. 시간에 따라 변할 때에만 두 장이 얽힙니다.
:::

:::check[공간 전체에 고른 전기장이 시간에 비례해 커지면 전류는 얼마인가?]
$E = (t, 0, 0)$, $B = 0$이면 $\rho = \operatorname{div} E = 0$이고 $j = \operatorname{curl} B - \partial_tE = (-1, 0, 0)$입니다. 전기장과 반대 방향으로 고른 전류가 흐릅니다. $\operatorname{curl} E + \partial_tB = 0$과 $\operatorname{div} B = 0$도 성립합니다.
:::
