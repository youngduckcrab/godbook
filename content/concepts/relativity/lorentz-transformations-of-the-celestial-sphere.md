---
title: 로런츠 변환이 밤하늘에 하는 일
title_en: What Lorentz Transformations Do to the Night Sky
aliases: [광행차, 별빛의 광행차, 움직이는 공의 윤곽, 천구의 원, aberration of light, relativistic aberration, apparent outline of a moving sphere, Penrose-Terrell effect]
kind: theorem
field: relativity
msc: ["83A05", "51B10", "78A05"]
level: undergrad
summary: 제한 로런츠 변환은 세 빛의 방향을 어디로 보내는지로 정해지고, 천구의 원을 원으로 보낸다. 그래서 정지한 공의 윤곽이 원으로 보이면 그 곁을 지나가는 관찰자에게도 윤곽은 원이다. 부스트는 방향과 축이 이루는 각의 절반의 탄젠트에 신속도로 정해지는 수를 곱하며, 별들이 나아가는 쪽으로 모여 보인다.
requires: [celestial-sphere, sl2c-to-lorentz-group, sl2c-onto-the-lorentz-group, hermitian-matrices-and-minkowski-space, minkowski-form, causal-vectors, lorentz-group, orthochronous-lorentz-group, lorentz-boost, extended-complex-plane, generalized-circle, moebius-transformations-preserve-circles, three-points-determine-a-moebius-transformation, moebius-transformation, unit-sphere-in-rn, standard-inner-product, norm-in-inner-product-space, cosine-and-sine, inverse-cosine, trigonometric-addition-formulas, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, square-root-exists, determinant]
proof: full
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "4.3.1절 Boosts, optics and the Millenium Falcon, 식 (4.9), p.47; 4.3.3절 A local derivation, 식 (4.10)과 그 앞뒤의 문단, p.50–51"
    checked: original
    note: "(5)의 각의 식은 출처의 (4.10)과 같은 꼴이다. 출처는 눈에 들어오는 광자의 운동량을 두 관찰자의 좌표로 적고 부스트의 행렬로 이어 각의 탄젠트를 구한 뒤, 반각의 탄젠트에 관한 이차식을 풀어 얻는다. 이 항목은 코사인의 식을 먼저 구하고 1 에서 뺀 것과 1 에 더한 것의 비를 잡는다. 출처의 각은 빛이 오는 쪽의 각이므로 (5)의 끝에 적은 보이는 방향의 각에 해당한다. 출처의 (4.9)는 같은 사실을 입체사영의 좌표에 수를 곱하는 꼴로 적은 것이다. 출처는 p.51 의 괄호 안에서 θ 가 π/2 보다 크면 θ′ 이 θ 보다 크다고 적는다. (4.10)과 (5)에서는 χ > 0 이면 0 < θ < π 인 모든 θ 에서 θ′ < θ 이다. 확인 질문 '신속도 $\\chi$를 키우면 바로 뒤를 뺀 모든 별은 어디로 가는가?'는 p.47–49 의 설명과 같은 대상이다."
  - ref: martelli-geometric-topology
    loc: "2.3.1절 Möbius transformations, Exercise 2.3.1 과 그 뒤의 문단, p.65"
    checked: original
    note: "출처는 뫼비우스 변환이 서로 다른 세 점의 순서 있는 짝들에 자유롭고 추이적으로 작용한다는 것을 연습문제로 둔다. (1)은 이것을 빛의 방향으로 옮긴 것이다. (2)의 켤레를 먼저 취하는 변환은 출처의 Möbius anti-transformation 이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원이 $3$인 민코프스키 공간 $\mathbb{R}^{1+3}$의 $\eta$, $q$, $e_0$은 [[minkowski-form|민코프스키 공간]], 공간꼴 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], $\operatorname{O}^{+}(1, 3)$과 $\operatorname{SO}^{+}(1, 3)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]], $L(\chi, \mathbf{e})$는 [[lorentz-boost|로런츠 부스트]]의 것이다. 천구 $\mathbb{S}^2$, 빛의 방향과 보이는 방향, 함수 $\Lambda_{\mathbb{S}}$, 사상 $\operatorname{Dir}$은 [[celestial-sphere|천구와 뫼비우스 변환]]의 것이다. $\langle \cdot, \cdot \rangle$은 $\mathbb{R}^3$의 [[standard-inner-product|표준내적]]이다.

**천구의 원.** $a = (a_0, \mathbf{a}) \in \mathbb{R}^{1+3}$이 공간꼴 벡터, 곧 $|a_0| < \lVert \mathbf{a} \rVert$일 때
$$
\begin{aligned}
\operatorname{Cir}(a) &= \{y \in \mathbb{S}^2 : \eta(a, (1, y)) = 0\} \\
&= \{y \in \mathbb{S}^2 : \langle \mathbf{a}, y \rangle = a_0\}
\end{aligned}
$$
으로 쓰고 이런 꼴의 집합을 **천구의 원**이라 한다.

다음이 성립한다. 아래에서 $\Lambda \in \operatorname{O}^{+}(1, 3)$이고 $a$는 공간꼴 벡터이다.

1. (세 방향) $y_1, y_2, y_3$이 천구의 서로 다른 세 점이고 $y'_1, y'_2, y'_3$도 그러면, $j = 1, 2, 3$에서 모두 $\Lambda_{\mathbb{S}}(y_j) = y'_j$인 $\Lambda \in \operatorname{SO}^{+}(1, 3)$이 꼭 하나 있다.
2. (행렬식이 $-1$인 것) $\det \Lambda = -1$이면, 영벡터가 아닌 모든 $v = (v_1, v_2) \in \mathbb{C}^2$에서
   $$
   \begin{aligned}
   &\Lambda_{\mathbb{S}}(\operatorname{Dir}([v_1 : v_2])) \\
   &\quad = \operatorname{Dir}(N[\overline{v_1} : \overline{v_2}])
   \end{aligned}
   $$
   인 $N \in SL_2(\mathbb{C})$가 있다.
3. (원은 원으로 간다) $\Lambda a$도 공간꼴 벡터이고 $\Lambda_{\mathbb{S}}(\operatorname{Cir}(a)) = \operatorname{Cir}(\Lambda a)$이다. 또 $\Lambda_{\mathbb{S}}$는 $\{y \in \mathbb{S}^2 : \eta(a, (1, y)) > 0\}$을 $a$의 자리에 $\Lambda a$를 넣은 집합으로 보낸다.
4. (세 점을 지나는 원) $\operatorname{Cir}(a)$는 $\mathbb{P}^1(\mathbb{C})$의 [[generalized-circle|원]]의 $\operatorname{Dir}$에 의한 상이고, $\mathbb{P}^1(\mathbb{C})$의 원의 상은 모두 이렇게 나온다. 공간꼴 벡터 $a'$에 대하여 $\operatorname{Cir}(a) = \operatorname{Cir}(a')$인 것은 정확히 $a' = sa$인 실수 $s \ne 0$이 있을 때이다. 천구의 서로 다른 세 점을 품는 천구의 원은 꼭 하나이다.
5. (부스트와 각) $\mathbf{e} \in \mathbb{R}^3$이 단위벡터이고 $\chi$가 실수이며 $y \in \mathbb{S}^2$라 하자. $y' = L(\chi, \mathbf{e})_{\mathbb{S}}(y)$로 두면
   $$
   \langle \mathbf{e}, y' \rangle = \frac{\langle \mathbf{e}, y \rangle \cosh\chi + \sinh\chi}{\cosh\chi + \langle \mathbf{e}, y \rangle \sinh\chi}
   $$
   이다. $y \ne -\mathbf{e}$이고 $\theta, \theta' \in [0, \pi)$가 $\cos\theta = \langle \mathbf{e}, y \rangle$, $\cos\theta' = \langle \mathbf{e}, y' \rangle$인 수이면
   $$
   \frac{\sin(\theta'/2)}{\cos(\theta'/2)} = \exp(-\chi)\,\frac{\sin(\theta/2)}{\cos(\theta/2)}
   $$
   이다. $y = -\mathbf{e}$이면 $y' = -\mathbf{e}$이다. 좌표를 $L(\chi, \mathbf{e})^{-1}$로 바꾸면 보이는 방향 $s$는 $L(\chi, \mathbf{e})_{\mathbb{S}}(s)$가 되므로, 보이는 방향에서도 같은 두 식이 성립한다.
6. (공의 윤곽) $p \in \mathbb{R}^3$이고 $0 < r < \lVert p \rVert$라 하자. $s \in \mathbb{S}^2$에 대하여 반직선 $\{ts : t \ge 0\}$이 공 $B = \{x \in \mathbb{R}^3 : \lVert x - p \rVert \le r\}$와 만나는 것은 정확히 $\langle p, s \rangle \ge \sqrt{\lVert p \rVert^2 - r^2}$일 때이고, 꼭 한 점에서 만나는 것은 정확히 등호가 성립할 때이다. 보이는 방향이 이런 $s$인 빛들을 $\Lambda$로 옮기고 $\Lambda\bigl(-\sqrt{\lVert p \rVert^2 - r^2},\, p\bigr) = (a'_0, \mathbf{a}')$으로 쓰면, 만나는 $s$에서 온 보이는 방향 전체는
   $$
   \{s' \in \mathbb{S}^2 : \langle \mathbf{a}', s' \rangle \ge -a'_0\}
   $$
   이고 꼭 한 점에서 만나는 $s$에서 온 것 전체는 천구의 원 $\operatorname{Cir}\bigl((-a'_0, \mathbf{a}')\bigr)$이다.
:::

:::english
On Minkowski space $\mathbb{R}^{1+3}$ with three space dimensions, $\eta$, $q$, $e_0$, spacelike vectors, the groups $\operatorname{O}^{+}(1, 3)$ and $\operatorname{SO}^{+}(1, 3)$ and the boosts $L(\chi, \mathbf{e})$ are as usual. The celestial sphere $\mathbb{S}^2$, light directions and apparent directions, the function $\Lambda_{\mathbb{S}}$ and the map $\operatorname{Dir}$ are as in the description of the celestial sphere. The standard inner product of $\mathbb{R}^3$ is written $\langle \cdot, \cdot \rangle$.

**Circles on the celestial sphere.** For a spacelike vector $a = (a_0, \mathbf{a}) \in \mathbb{R}^{1+3}$, that is, $|a_0| < \lVert \mathbf{a} \rVert$, write
$$
\begin{aligned}
\operatorname{Cir}(a) &= \{y \in \mathbb{S}^2 : \eta(a, (1, y)) = 0\} \\
&= \{y \in \mathbb{S}^2 : \langle \mathbf{a}, y \rangle = a_0\}.
\end{aligned}
$$
A set of this form is called a circle on the celestial sphere.

The following hold for $\Lambda \in \operatorname{O}^{+}(1, 3)$ and a spacelike vector $a$.

1. (Three directions) If $y_1, y_2, y_3$ are three distinct points of the celestial sphere and so are $y'_1, y'_2, y'_3$, there is exactly one $\Lambda \in \operatorname{SO}^{+}(1, 3)$ with $\Lambda_{\mathbb{S}}(y_j) = y'_j$ for all $j = 1, 2, 3$.
2. (Determinant $-1$) If $\det \Lambda = -1$, there is $N \in SL_2(\mathbb{C})$ such that
   $$
   \begin{aligned}
   &\Lambda_{\mathbb{S}}(\operatorname{Dir}([v_1 : v_2])) \\
   &\quad = \operatorname{Dir}(N[\overline{v_1} : \overline{v_2}])
   \end{aligned}
   $$
   for all nonzero $v = (v_1, v_2) \in \mathbb{C}^2$.
3. (Circles go to circles) $\Lambda a$ is also spacelike and $\Lambda_{\mathbb{S}}(\operatorname{Cir}(a)) = \operatorname{Cir}(\Lambda a)$. Moreover $\Lambda_{\mathbb{S}}$ maps $\{y \in \mathbb{S}^2 : \eta(a, (1, y)) > 0\}$ to the set obtained by replacing $a$ by $\Lambda a$.
4. (The circle through three points) $\operatorname{Cir}(a)$ is the image under $\operatorname{Dir}$ of a circle of $\mathbb{P}^1(\mathbb{C})$, and the images of the circles of $\mathbb{P}^1(\mathbb{C})$ all arise in this way. For a spacelike vector $a'$, $\operatorname{Cir}(a) = \operatorname{Cir}(a')$ if and only if $a' = sa$ for some real $s \ne 0$. Exactly one circle on the celestial sphere contains three given distinct points.
5. (Boosts and angles) Let $\mathbf{e} \in \mathbb{R}^3$ be a unit vector, $\chi$ real and $y \in \mathbb{S}^2$. Put $y' = L(\chi, \mathbf{e})_{\mathbb{S}}(y)$. Then
   $$
   \langle \mathbf{e}, y' \rangle = \frac{\langle \mathbf{e}, y \rangle \cosh\chi + \sinh\chi}{\cosh\chi + \langle \mathbf{e}, y \rangle \sinh\chi}.
   $$
   If $y \ne -\mathbf{e}$ and $\theta, \theta' \in [0, \pi)$ are the numbers with $\cos\theta = \langle \mathbf{e}, y \rangle$ and $\cos\theta' = \langle \mathbf{e}, y' \rangle$, then
   $$
   \frac{\sin(\theta'/2)}{\cos(\theta'/2)} = \exp(-\chi)\,\frac{\sin(\theta/2)}{\cos(\theta/2)}.
   $$
   If $y = -\mathbf{e}$, then $y' = -\mathbf{e}$. When the coordinates are changed by $L(\chi, \mathbf{e})^{-1}$, the apparent direction $s$ becomes $L(\chi, \mathbf{e})_{\mathbb{S}}(s)$, so the same two formulas hold for apparent directions.
6. (The outline of a ball) Let $p \in \mathbb{R}^3$ and $0 < r < \lVert p \rVert$. For $s \in \mathbb{S}^2$ the half-line $\{ts : t \ge 0\}$ meets the ball $B = \{x \in \mathbb{R}^3 : \lVert x - p \rVert \le r\}$ if and only if $\langle p, s \rangle \ge \sqrt{\lVert p \rVert^2 - r^2}$, and it meets it in exactly one point if and only if equality holds. Move the light with these apparent directions $s$ by $\Lambda$ and write $\Lambda\bigl(-\sqrt{\lVert p \rVert^2 - r^2},\, p\bigr) = (a'_0, \mathbf{a}')$. Then the apparent directions coming from all $s$ that meet $B$ form the set
   $$
   \{s' \in \mathbb{S}^2 : \langle \mathbf{a}', s' \rangle \ge -a'_0\},
   $$
   and those coming from the $s$ that meet $B$ in exactly one point form the circle $\operatorname{Cir}\bigl((-a'_0, \mathbf{a}')\bigr)$ on the celestial sphere.
:::

## 직관

두 사람이 같은 순간 같은 자리에서 밤하늘을 봅니다. 한 사람은 서 있고 다른 사람은 빠르게 지나가는 중입니다. 두 사람의 눈에 들어오는 빛은 같은 빛이지만, 각자의 좌표로 적은 방향은 다릅니다. 두 좌표는 로런츠 변환으로 이어지므로, 두 사람이 그린 별자리 그림은 천구에 주는 함수 하나로 이어집니다.

(5)는 그 함수가 부스트일 때의 모습입니다. 축과 이루는 각이 줄어드는 쪽으로, 곧 나아가는 쪽으로 별들이 모여 보입니다. 바로 앞과 바로 뒤의 별만 그대로입니다. (1)은 서로 다른 방향의 별 세 개가 어디로 옮겨 보이는지를 알면 나머지 별의 자리도 모두 정해진다는 말입니다.

(6)은 처음 들으면 이상합니다. 빠르게 움직이는 물체는 나아가는 방향으로 짧아지니 공도 찌그러져 보일 것 같습니다. 그런데 눈에 보이는 윤곽은 여전히 원입니다. 짧아진다는 것은 물체의 여러 점을 같은 시각에 잰 결과이고, 눈에 보이는 것은 같은 순간 눈에 닿은 빛이기 때문입니다. 떠난 시각이 서로 다른 빛들이 함께 들어옵니다. 증명은 그 시각들을 따지지 않습니다. 정지한 사람이 본 윤곽이 원이고, 로런츠 변환이 원을 원으로 보낸다는 것만 씁니다.

## 증명

:::idea
(1)과 (2)는 뫼비우스 변환의 사실을 옮긴 것이다. 원은 $\eta(a, (1, y)) = 0$으로 적히고 $\eta$는 로런츠 변환에서 변하지 않으므로 (3)은 한 줄이다. (6)은 정지한 공의 윤곽을 이런 꼴로 적는 일이다.
:::

:::hint
$\Lambda(1, y)$는 $(1, \Lambda_{\mathbb{S}}(y))$의 양수배입니다. $\eta(\Lambda a, \Lambda(1, y))$는 얼마입니까?
:::

:::hint
(6)에서는 $t$의 이차식 $\lVert ts - p \rVert^2$의 최솟값이 어느 $t$에서 나오는지 봅니다. 그 $t$가 음수이면 어떻게 됩니까?
:::

:::proof
"천구의 ($k$)"는 [[celestial-sphere|천구와 뫼비우스 변환]]의 번호이다. 미래 빛꼴 벡터 $\Lambda(1, y)$의 시간 성분을 $f(y)$로 쓰면 $f(y) > 0$이고
$$
\Lambda(1, y) = f(y)\,(1, \Lambda_{\mathbb{S}}(y))
$$
이다.

**(1)의 증명.** 천구의 (4)에 의해 $\operatorname{Dir}$은 전단사이므로 $y_j = \operatorname{Dir}(P_j)$, $y'_j = \operatorname{Dir}(P'_j)$인 서로 다른 세 점 $P_j$와 서로 다른 세 점 $P'_j$가 있다. [[three-points-determine-a-moebius-transformation|세 점으로 정해지는 뫼비우스 변환]]의 (2)에 의해 모든 $j$에서 $P_j$를 $P'_j$로 보내는 뫼비우스 변환이 꼭 하나 있고, 천구의 (6)의 동형사상에 의해 그런 $\Lambda \in \operatorname{SO}^{+}(1, 3)$도 꼭 하나 있다.

**(2)의 증명.** $P = \operatorname{diag}(1, 1, -1, 1)$로 두자(이 이름은 이 증명에서만 쓴다). $P \in \operatorname{O}^{+}(1, 3)$이고 $\det P = -1$이며 $PP = I_4$이다. $\ell(v)$의 식에서 성분을 켤레로 바꾸면 둘째 공간 성분 $-2\operatorname{Im}(v_1\overline{v_2})$의 부호만 바뀌므로, $\ell((\overline{v_1}, \overline{v_2})) = P\ell(v)$이다. [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 군에서 $\Lambda P$의 행렬식은 $1$이므로 $\Lambda P \in \operatorname{SO}^{+}(1, 3)$이고, [[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]]의 (4)에 의해 $\Lambda P = \Phi(N)$인 $N \in SL_2(\mathbb{C})$가 있다. 그러면 $\Lambda\ell(v) = \Phi(N)\ell((\overline{v_1}, \overline{v_2}))$이고, 천구의 (3)과 (5)에 의해 두 변의 빛의 방향이 주어진 등식의 두 변이다.

**(3)의 증명.** [[lorentz-group|로런츠 군]]의 (4)에 의해 $\Lambda a$는 공간꼴이고, (1)의 (나)에 의해
$$
\begin{aligned}
\eta(a, (1, y)) &= \eta(\Lambda a, \Lambda(1, y)) \\
&= f(y)\,\eta\bigl(\Lambda a, (1, \Lambda_{\mathbb{S}}(y))\bigr)
\end{aligned}
$$
이다. $f(y) > 0$이므로 왼쪽과 오른쪽의 $\eta$의 값은 부호가 같다. $\Lambda_{\mathbb{S}}$가 전단사이므로 두 문장이 나온다.

**(4)의 증명.** $a = (a_0, \mathbf{a})$일 때 $M = H(-a_0, \mathbf{a})$로 두자. [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]]의 (2)와 (5)에 의해 $\det M = -q(a)$이고
$$
\begin{aligned}
\langle Mv, v \rangle &= 2\bigl(-a_0\ell(v)_0 + \langle \mathbf{a}, \boldsymbol{\ell}(v) \rangle\bigr) \\
&= 2\eta(a, \ell(v))
\end{aligned}
$$
이다. $v \ne 0$이면 $\ell(v) = \ell(v)_0(1, \operatorname{Dir}([v]))$이고 $\ell(v)_0 > 0$이므로, $\langle Mv, v \rangle = 0$인 것은 정확히 $\operatorname{Dir}([v]) \in \operatorname{Cir}(a)$일 때이다. $q(a) > 0$이므로 $\det M < 0$이고 $\operatorname{Cir}(a) = \operatorname{Dir}(\operatorname{Zer}(M))$이다. 거꾸로 같은 항목의 (1)에 의해 에르미트 행렬은 모두 $H(-a_0, \mathbf{a})$ 꼴이고, 그 행렬식이 음수이면 $q(a) > 0$이므로 첫 문장이 나온다. $H$는 선형이고 단사이므로 [[generalized-circle|ℙ¹(ℂ) 의 원]]의 (3)에서 둘째 문장이 나온다. 마지막 문장은 [[moebius-transformations-preserve-circles|뫼비우스 변환은 원을 원으로 보낸다]]의 (3)이다.

**(5)의 증명.** $c = \langle \mathbf{e}, y \rangle$로 두자. $(1, y) = e_0 + c(0, \mathbf{e}) + (0, y - c\mathbf{e})$이고 $\langle \mathbf{e}, y - c\mathbf{e} \rangle = 0$이므로, 로런츠 부스트의 (1)에 의해 $L(\chi, \mathbf{e})(1, y)$의 시간 성분은 $D = \cosh\chi + c\sinh\chi$이고 공간 성분과 $\mathbf{e}$의 내적은 $\sinh\chi + c\cosh\chi$이다. 이것이 첫 식이다. $D > 0$이고
$$
\begin{aligned}
1 - \langle \mathbf{e}, y' \rangle &= \frac{(1 - c)(\cosh\chi - \sinh\chi)}{D} \\
&= \frac{(1 - c)\exp(-\chi)}{D}, \\
1 + \langle \mathbf{e}, y' \rangle &= \frac{(1 + c)\exp(\chi)}{D}
\end{aligned}
$$
이다. $y = -\mathbf{e}$이면 $c = -1$이므로 $\langle \mathbf{e}, y' \rangle = -1$이고, 두 단위벡터에 대하여 $\lVert y' + \mathbf{e} \rVert^2 = 2 + 2\langle \mathbf{e}, y' \rangle = 0$이므로 $y' = -\mathbf{e}$이다. $y \ne -\mathbf{e}$이면 같은 식에서 $1 + c > 0$이고 $1 + \langle \mathbf{e}, y' \rangle > 0$이므로 $\theta$와 $\theta'$이 [[inverse-cosine|아크코사인]]의 값으로 하나씩 정해진다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $1 - \cos\theta = 2\sin^2\frac{\theta}{2}$이고 $1 + \cos\theta = 2\cos^2\frac{\theta}{2}$이므로
$$
\begin{aligned}
\frac{\sin^2(\theta'/2)}{\cos^2(\theta'/2)} &= \frac{1 - \cos\theta'}{1 + \cos\theta'} \\
&= \exp(-2\chi)\,\frac{1 - \cos\theta}{1 + \cos\theta} \\
&= \exp(-2\chi)\,\frac{\sin^2(\theta/2)}{\cos^2(\theta/2)}
\end{aligned}
$$
이다. $\frac{\theta}{2}$와 $\frac{\theta'}{2}$은 $[0, \frac{\pi}{2})$에 들어 사인은 $0$ 이상이고 코사인은 양수이므로, 제곱근을 취하면 둘째 식이 나온다.

천구의 (7)에 의해 $L(\chi, \mathbf{e})^{-1} = L(-\chi, \mathbf{e})$는 보이는 방향 $s$를 $-L(-\chi, \mathbf{e})_{\mathbb{S}}(-s)$로 옮긴다. $J = \operatorname{diag}(-1, 1, 1, 1)$이면 $L(-\chi, \mathbf{e}) = JL(\chi, \mathbf{e})J$이므로
$$
\begin{aligned}
L(-\chi, \mathbf{e})(1, -s) &= -JL(\chi, \mathbf{e})J(-1, s) \\
&= -JL(\chi, \mathbf{e})(1, s)
\end{aligned}
$$
이다. 이 벡터의 시간 성분은 $L(\chi, \mathbf{e})(1, s)$의 것과 같고 공간 성분은 부호가 반대이므로 $-L(-\chi, \mathbf{e})_{\mathbb{S}}(-s) = L(\chi, \mathbf{e})_{\mathbb{S}}(s)$이다.

**(6)의 증명.** $d = \lVert p \rVert$, $h = \sqrt{d^2 - r^2}$, $g = \langle p, s \rangle$로 두자. $0 < h < d$이고
$$
\begin{aligned}
\lVert ts - p \rVert^2 &= t^2 - 2gt + d^2 \\
&= (t - g)^2 + d^2 - g^2
\end{aligned}
$$
이므로 $ts \in B$인 것은 정확히 $(t - g)^2 \le g^2 - h^2$일 때이다. $g \le 0$이면 $t \ge 0$에서 $(t - g)^2 \ge g^2 > g^2 - h^2$이므로 만나지 않는다. $0 < g < h$이면 오른쪽이 음수이므로 만나지 않는다. $g = h$이면 $t = g > 0$ 하나에서만 만난다. $g > h$이면 $\rho = \sqrt{g^2 - h^2}$은 $0 < \rho < g$이고, $g - \rho$와 $g + \rho$ 사이의 모든 $t$에서 만나며 이 수들은 양수이다. 이로써 앞 문장이 나온다.

$a = (-h, p)$로 두자. $q(a) = d^2 - h^2 = r^2 > 0$이므로 $a$는 공간꼴이다. 보이는 방향이 $s$인 빛의 방향은 $y = -s$이고 $\eta(a, (1, y)) = h - \langle p, s \rangle$이다. 따라서 만나는 $s$의 빛의 방향 전체는 $\{y : \eta(a, (1, y)) \le 0\}$이고, 꼭 한 점에서 만나는 것의 전체는 $\operatorname{Cir}(a)$이다. (3)에 의해 $\Lambda$는 이 둘을 $\{y' : \eta(\Lambda a, (1, y')) \le 0\}$과 $\operatorname{Cir}(\Lambda a)$로 보낸다. 옮긴 보이는 방향을 $s' = -y'$으로 쓰면 $\eta(\Lambda a, (1, y')) = -a'_0 - \langle \mathbf{a}', s' \rangle$이므로 진술의 두 집합이 나온다. $(-a'_0, \mathbf{a}')$은 $\Lambda a$의 시간 성분의 부호를 바꾼 것이므로 공간꼴이다.
:::

## 예시와 반례

:::example[속도 3/5에서 옆에 있던 별]
$\mathbf{e}$ 방향의 속도가 $\frac{3}{5}$이면 $\cosh\chi = \frac{5}{4}$, $\sinh\chi = \frac{3}{4}$이고 $\exp(-\chi) = \frac{1}{2}$입니다. 서 있는 사람에게 바로 옆, 곧 $\cos\theta = 0$인 쪽에 보이는 별은 움직이는 사람에게 $\cos\theta' = \frac{3}{5}$인 쪽에 보입니다. $\theta = \frac{\pi}{2}$에서 각의 절반의 탄젠트는 $1$이고, $\cos\theta' = \frac{3}{5}$에서는 $\sqrt{\frac{2/5}{8/5}} = \frac{1}{2}$이므로 (5)의 둘째 식과 맞습니다. 뒤쪽의 $\cos\theta = -\frac{3}{5}$인 별은 $\cos\theta' = 0$, 곧 바로 옆으로 옵니다.
:::

:::example[지나가는 공의 윤곽]
중심이 $p = 5\mathbf{e}_2$이고 반지름이 $3$인 공을 봅시다. $h = 4$이므로 윤곽은 $\langle \mathbf{e}_2, s \rangle = \frac{4}{5}$인 원입니다. 좌표를 $L(\chi, \mathbf{e}_1)^{-1}$로 바꾸고 $\cosh\chi = \frac{5}{4}$, $\sinh\chi = \frac{3}{4}$이라 하면 $(-4, 0, 5, 0)$은 $(-5, 3, 5, 0)$이 됩니다. 새 윤곽은 $3s'_1 + 5s'_2 = 5$인 원입니다. 원의 중심 쪽 방향은 $(3, 5, 0)$의 방향이어서 나아가는 쪽으로 기울었고, $\frac{5}{\sqrt{34}} > \frac{4}{5}$이므로 원은 처음보다 작아졌습니다.
:::

:::counterexample[큰 원이 큰 원이 아닌 원으로 가기도 한다]
원 $\operatorname{Cir}((0, \mathbf{e}_1)) = \{y : y_1 = 0\}$은 구면의 중심을 지나는 평면으로 자른 것입니다. $\Lambda = L(\chi, \mathbf{e}_1)$이면 $\Lambda(0, \mathbf{e}_1) = (\sinh\chi, \cosh\chi\,\mathbf{e}_1)$이므로 이 원은 $\{y : y_1 = \tanh\chi\}$로 갑니다. $\chi \ne 0$이면 이 평면은 중심을 지나지 않습니다. 원이라는 것은 남지만 원의 크기는 남지 않습니다.
:::

:::counterexample[행렬식이 1이 아니어도 되면 세 방향으로 정해지지 않는다]
$\Lambda = \operatorname{diag}(1, 1, 1, -1)$은 $\operatorname{O}^{+}(1, 3)$의 원소이고, 셋째 좌표가 $0$인 방향 $\mathbf{e}_1$, $\mathbf{e}_2$, $-\mathbf{e}_1$을 모두 고정하지만 항등행렬이 아닙니다. (1)에서 $\operatorname{SO}^{+}(1, 3)$이라는 조건이 하는 일입니다.
:::

## 확인 질문

:::check[(6)은 공의 겉면의 무늬도 그대로 보인다는 말인가?]
아닙니다. (6)은 공이 하늘에서 차지하는 자리와 그 가장자리에 관한 것입니다. 무늬를 이루는 방향들은 $\Lambda_{\mathbb{S}}$에 따라 자리를 옮기므로, 윤곽 안에서 무늬가 놓인 모습은 바뀔 수 있습니다.
:::

:::check[신속도 $\chi$를 키우면 바로 뒤를 뺀 모든 별은 어디로 가는가?]
$\theta \in [0, \pi)$인 별에서 $\frac{\sin(\theta/2)}{\cos(\theta/2)}$는 정해진 수이고 여기에 $\exp(-\chi)$가 곱해지므로 $\theta'$은 $0$에 한없이 가까워집니다. 별마다 나아가는 방향으로 모입니다. $\theta = \pi$인 별은 $\chi$가 얼마이든 바로 뒤에 남습니다.
:::
