---
title: 도플러 효과와 광행차
title_en: Doppler Effect and Aberration
aliases: [도플러 효과, 상대론적 도플러 효과, 가로 도플러 효과, 광행차, 빛의 진동수, Doppler effect, transverse Doppler effect, aberration of light]
kind: theorem
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 빛을 나타내는 미래 빛꼴 벡터를 관찰자의 시간과 공간으로 나누면 진동수와 진행 방향이 나온다. 관찰자가 바뀔 때 진동수가 바뀌는 식과 방향이 바뀌는 식을 구한다. 반각의 탄젠트로 적으면 방향의 변화는 신속도의 지수함수를 곱하는 것이다.
requires: [minkowski-form, causal-vectors, subspaces-of-minkowski-space, inertial-observer, lorentz-boost, relative-velocity, hyperbolic-tangent-and-inverses, inverse-cosine, orthochronous-lorentz-group, trigonometric-addition-formulas]
proof: full
sources:
  - ref: zakamska-special-relativity
    loc: "7.2절, 식 (7.13)–(7.14), p.73; 7.3절, 식 (7.15)–(7.17), p.74–75; Problem 7.6–7.7, 식 (7.22)–(7.23), p.76–77"
    checked: original
    note: "출처는 빛을 내는 쪽의 각과 진동수에 프라임을 붙이고 받는 쪽의 값을 구한다. 이 항목의 (1)과 (5)는 거꾸로 표준 관찰자의 값에서 움직이는 관찰자의 값을 구하므로 속도의 부호가 반대이다. (4)의 1/γ 은 (7.23)이고, 출처는 어느 쪽에서 직각인지를 헷갈리면 반대의 답이 나온다고 적는다. 반례 '직각이라는 말은 누가 재는지 밝혀야 한다'는 Problem 7.7 과 같은 대상이다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "4.3.1절, 식 (4.9), p.47; 4.3.3절 A local derivation, 식 (4.10), p.50"
    checked: original
    note: "출처의 각은 빛이 오는 쪽을 보는 방향의 각이어서 (4.10)의 인자가 e^{−χ} 이다. 이 항목의 (7)이 그것이고, 진행 방향의 각으로 쓴 (6)에서는 지수의 부호가 반대이다. 예시 '앞쪽으로 모이는 별'은 (4.9) 뒤의 설명과 같은 대상이다."
  - ref: firk-relativistic-collisions
    loc: "2절, 식 (12)–(14), p.3"
    checked: original
    note: "출처의 (14)가 이 항목의 (3)이다. 출처는 에너지와 진동수의 비례를 써서 얻고, 이 항목은 진동수를 내적으로 정하고 (2)로 그 뜻을 확인한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], 미래 벡터와 빛꼴은 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다. 4-속도와 관찰자, 표준 관찰자는 [[inertial-observer|관성 관찰자와 4-속도]], $L_u$와 로런츠 인자는 [[lorentz-boost|로런츠 부스트]], 상대속도 $v_u(u')$은 [[relative-velocity|상대속도]]의 것이다. $\operatorname{artanh}$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이다.

**진동수와 진행 방향.** $k$가 미래 빛꼴 벡터이고 $u$가 4-속도이면 관성 관찰자 항목의 (5)에 의해
$$
\begin{aligned}
&k = \nu(u + w), \quad \nu = -\eta(k, u) > 0, \\
&w \in u^{\perp}, \quad q(w) = 1
\end{aligned}
$$
로 꼭 한 가지로 쓰인다. $\nu$를 관찰자 $u$가 재는 $k$의 **진동수**(frequency), $w$를 **진행 방향**이라 한다.

1. (진동수의 변화) $\mathbf{e} \in \mathbb{R}^n$이 단위벡터이고 $\nu > 0$이며 $k = \nu(1, \mathbf{e})$라 하자. 표준 관찰자가 재는 진동수는 $\nu$이고 진행 방향은 $(0, \mathbf{e})$이다. $\lVert \mathbf{v} \rVert < 1$이고 $\gamma$가 $\mathbf{v}$의 로런츠 인자이면, 관찰자 $u = \gamma(1, \mathbf{v})$가 재는 진동수는
   $$
   \nu' = \gamma\bigl(1 - \langle \mathbf{v}, \mathbf{e} \rangle\bigr)\nu
   $$
   이다.
2. (신호의 간격) $u$, $u'$이 4-속도이고 $k$가 미래 빛꼴 벡터이며, $u$와 $u'$이 재는 $k$의 진동수가 $\nu$, $\nu'$이라 하자. 시공간의 점 $z_1, z_2, z_1', z_2'$과 실수 $T$, $T'$이 있어 $z_2 - z_1 = Tu$, $z_2' - z_1' = T'u'$이고 $z_1' - z_1$과 $z_2' - z_2$가 $k$의 실수배이면 $\nu T = \nu'T'$이다.
3. (세로 도플러 효과) (1)에서 $\mathbf{v} = v\mathbf{e}$, $-1 < v < 1$이고 $\chi = \operatorname{artanh} v$이면
   $$
   \nu' = \sqrt{\frac{1 - v}{1 + v}}\,\nu = \exp(-\chi)\,\nu
   $$
   이다.
4. (가로 도플러 효과) (1)에서 $\langle \mathbf{v}, \mathbf{e} \rangle = 0$이면 $\nu' = \gamma\nu$이다. 관찰자 $u$가 재는 $k$의 진행 방향이 상대속도 $v_u(e_0)$과 직교하면, 곧 둘의 $\eta$의 값이 $0$이면 $\nu' = \nu/\gamma$이다.
5. (광행차) $\mathbf{a} \in \mathbb{R}^n$이 단위벡터이고 $-1 < v < 1$이며 (1)에서 $\mathbf{v} = v\mathbf{a}$라 하자. $L_u^{-1}k = \nu'(1, \mathbf{e}')$인 단위벡터 $\mathbf{e}'$이 꼭 하나 있다. $\theta = \arccos\langle \mathbf{a}, \mathbf{e} \rangle$, $\theta' = \arccos\langle \mathbf{a}, \mathbf{e}' \rangle$이면([[inverse-cosine|아크코사인]])
   $$
   \begin{aligned}
   \cos \theta' &= \frac{\cos \theta - v}{1 - v\cos \theta}, \\
   \sin \theta' &= \frac{\sin \theta}{\gamma(1 - v\cos \theta)}
   \end{aligned}
   $$
   이고
   $$
   \mathbf{e}' - \cos \theta'\,\mathbf{a} = \frac{\mathbf{e} - \cos \theta\,\mathbf{a}}{\gamma(1 - v\cos \theta)}
   $$
   이다.
6. (반각으로 쓴 광행차) (5)에서 $\chi = \operatorname{artanh} v$라 하자. $\theta = \pi$인 것은 정확히 $\theta' = \pi$일 때이고, $\theta \ne \pi$이면
   $$
   \frac{\sin(\theta'/2)}{\cos(\theta'/2)} = \exp(\chi)\,\frac{\sin(\theta/2)}{\cos(\theta/2)}
   $$
   이다. $v$를 고정하고 $[0, \pi]$의 원소 $\theta$에 (5)의 첫 식으로 정해지는 $\theta' \in [0, \pi]$를 대응시키는 함수는 $[0, \pi]$에서 자신으로 가는 순증가인 전단사이다. $v > 0$이면 $0 < \theta < \pi$에서 $\theta' > \theta$이다.
7. (보는 방향) (5)에서 빛이 오는 쪽을 보는 방향 $-\mathbf{e}$, $-\mathbf{e}'$이 $\mathbf{a}$와 이루는 각을 $\vartheta = \arccos\langle \mathbf{a}, -\mathbf{e} \rangle$, $\vartheta' = \arccos\langle \mathbf{a}, -\mathbf{e}' \rangle$이라 하자. $\vartheta = \pi - \theta$이고 $\vartheta' = \pi - \theta'$이며, $\vartheta \ne \pi$이면 $\vartheta' \ne \pi$이고
   $$
   \frac{\sin(\vartheta'/2)}{\cos(\vartheta'/2)} = \exp(-\chi)\,\frac{\sin(\vartheta/2)}{\cos(\vartheta/2)}
   $$
   이다. $v > 0$이면 $0 < \vartheta < \pi$에서 $\vartheta' < \vartheta$이다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $q$ and $u^{\perp}$ be those of Minkowski space $\mathbb{R}^{1+n}$. Four-velocities, observers, the standard observer, boosts $L_u$, Lorentz factors and relative velocities $v_u(u')$ are as in the earlier definitions.

**Frequency and direction of propagation.** If $k$ is a lightlike future vector and $u$ is a four-velocity, then there is exactly one way to write
$$
\begin{aligned}
&k = \nu(u + w), \quad \nu = -\eta(k, u) > 0, \\
&w \in u^{\perp}, \quad q(w) = 1 .
\end{aligned}
$$
The number $\nu$ is called the **frequency** of $k$ measured by the observer $u$, and $w$ its **direction of propagation**.

1. (Change of frequency) Let $\mathbf{e} \in \mathbb{R}^n$ be a unit vector, $\nu > 0$ and $k = \nu(1, \mathbf{e})$. The standard observer measures the frequency $\nu$ and the direction $(0, \mathbf{e})$. If $\lVert \mathbf{v} \rVert < 1$ and $\gamma$ is the Lorentz factor of $\mathbf{v}$, the frequency measured by the observer $u = \gamma(1, \mathbf{v})$ is
   $$
   \nu' = \gamma\bigl(1 - \langle \mathbf{v}, \mathbf{e} \rangle\bigr)\nu .
   $$
2. (Intervals between signals) Let $u$, $u'$ be four-velocities, $k$ a lightlike future vector, and $\nu$, $\nu'$ the frequencies of $k$ measured by $u$ and $u'$. If points $z_1, z_2, z_1', z_2'$ of spacetime and real numbers $T$, $T'$ satisfy $z_2 - z_1 = Tu$ and $z_2' - z_1' = T'u'$, and if $z_1' - z_1$ and $z_2' - z_2$ are real multiples of $k$, then $\nu T = \nu'T'$.
3. (Longitudinal Doppler effect) If $\mathbf{v} = v\mathbf{e}$ with $-1 < v < 1$ in (1), and $\chi = \operatorname{artanh} v$, then
   $$
   \nu' = \sqrt{\frac{1 - v}{1 + v}}\,\nu = \exp(-\chi)\,\nu .
   $$
4. (Transverse Doppler effect) If $\langle \mathbf{v}, \mathbf{e} \rangle = 0$ in (1), then $\nu' = \gamma\nu$. If the direction of propagation of $k$ measured by $u$ is orthogonal to the relative velocity $v_u(e_0)$, that is, if $\eta$ of the two is $0$, then $\nu' = \nu/\gamma$.
5. (Aberration) Let $\mathbf{a} \in \mathbb{R}^n$ be a unit vector, $-1 < v < 1$, and $\mathbf{v} = v\mathbf{a}$ in (1). There is exactly one unit vector $\mathbf{e}'$ with $L_u^{-1}k = \nu'(1, \mathbf{e}')$. If $\theta = \arccos\langle \mathbf{a}, \mathbf{e} \rangle$ and $\theta' = \arccos\langle \mathbf{a}, \mathbf{e}' \rangle$, then
   $$
   \begin{aligned}
   \cos \theta' &= \frac{\cos \theta - v}{1 - v\cos \theta}, \\
   \sin \theta' &= \frac{\sin \theta}{\gamma(1 - v\cos \theta)}
   \end{aligned}
   $$
   and
   $$
   \mathbf{e}' - \cos \theta'\,\mathbf{a} = \frac{\mathbf{e} - \cos \theta\,\mathbf{a}}{\gamma(1 - v\cos \theta)} .
   $$
6. (Aberration in terms of half angles) Let $\chi = \operatorname{artanh} v$ in (5). We have $\theta = \pi$ if and only if $\theta' = \pi$, and if $\theta \ne \pi$, then
   $$
   \frac{\sin(\theta'/2)}{\cos(\theta'/2)} = \exp(\chi)\,\frac{\sin(\theta/2)}{\cos(\theta/2)} .
   $$
   For fixed $v$, the function that assigns to $\theta \in [0, \pi]$ the $\theta' \in [0, \pi]$ determined by the first formula of (5) is a strictly increasing bijection from $[0, \pi]$ to itself. If $v > 0$, then $\theta' > \theta$ for $0 < \theta < \pi$.
7. (Direction of sight) In (5), let $\vartheta = \arccos\langle \mathbf{a}, -\mathbf{e} \rangle$ and $\vartheta' = \arccos\langle \mathbf{a}, -\mathbf{e}' \rangle$ be the angles between $\mathbf{a}$ and the directions $-\mathbf{e}$, $-\mathbf{e}'$ in which one looks toward the incoming light. Then $\vartheta = \pi - \theta$ and $\vartheta' = \pi - \theta'$. If $\vartheta \ne \pi$, then $\vartheta' \ne \pi$ and
   $$
   \frac{\sin(\vartheta'/2)}{\cos(\vartheta'/2)} = \exp(-\chi)\,\frac{\sin(\vartheta/2)}{\cos(\vartheta/2)} .
   $$
   If $v > 0$, then $\vartheta' < \vartheta$ for $0 < \vartheta < \pi$.
:::

## 직관

빛을 내는 사람이 일정한 간격으로 번쩍이는 신호를 보낸다고 합시다. 받는 사람이 멀어지고 있으면 다음 신호는 더 먼 길을 가야 하므로 간격이 늘어납니다. 소리에서도 일어나는 일입니다. 여기에 두 사람의 시계가 서로 다르게 간다는 것이 더해집니다. (1)의 식에서 $1 - \langle \mathbf{v}, \mathbf{e} \rangle$이 앞의 까닭이고 $\gamma$가 뒤의 까닭입니다. (2)는 이렇게 센 신호의 잦기가 정의에서 진동수라 부른 수와 같은 비율로 바뀐다는 것을 말합니다.

방향도 바뀝니다. 비가 곧게 내릴 때 달리면 비가 앞에서 비스듬히 오는 것처럼 보입니다. 빛에서도 그렇습니다. 달리는 관찰자가 보는 별들은 달리는 방향 쪽으로 모입니다. (7)은 모이는 정도를 말합니다. 반각의 탄젠트가, 바로 뒤에 있는 별을 빼면 모든 별에서 같은 비율 $\exp(-\chi)$로 줄어듭니다.

각을 재는 약속에 주의해야 합니다. $v > 0$이고 각이 $0$도 $\pi$도 아니면, 빛이 나아가는 방향으로 잰 각은 커지고 빛이 오는 쪽을 보는 방향으로 잰 각은 작아집니다. 두 방향이 서로 반대이기 때문입니다.

## 증명

:::idea
진동수는 $\eta$의 값이므로 성분을 넣으면 나온다. 광행차는 $L_u^{-1}$을 $(1, \mathbf{e})$에 곱한 뒤 시간 성분과 $\mathbf{a}$ 방향의 성분을 읽은 것이다. 반각의 식은 $\sin\theta/(1 + \cos\theta)$를 계산해서 얻는다.
:::

:::hint
(2)에서는 네 점을 잇는 벡터의 합 $T'u' - Tu$가 $k$의 실수배입니다. 이것과 $k$의 $\eta$의 값을 구해 봅니다.
:::

:::hint
$\theta \ne \pi$이면 $\dfrac{\sin(\theta/2)}{\cos(\theta/2)} = \dfrac{\sin \theta}{1 + \cos \theta}$입니다.
:::

:::proof
"부스트의 ($k$)"는 [[lorentz-boost|로런츠 부스트]], "아크코사인의 ($k$)"는 [[inverse-cosine|아크코사인]]의 번호이다.

**(1)의 증명.** $(1, \mathbf{e}) = e_0 + (0, \mathbf{e})$이므로 첫 문장은 정의이다. $-\eta(k, u) = \nu\gamma(1 - \langle \mathbf{e}, \mathbf{v} \rangle)$이다.

**(2)의 증명.** $z_1' - z_1 = bk$, $z_2' - z_2 = ck$라 하자. $z_2' - z_1$을 두 길로 적으면 $bk + T'u' = Tu + ck$이다. 양변과 $k$의 $\eta$의 값에 $-1$을 곱하면 $\eta(k, k) = 0$이므로 $T'\nu' = T\nu$이다.

**(3)의 증명.** (1)에서 $\nu' = \gamma(1 - v)\nu$이고 $\gamma(1 - v) = \dfrac{1 - v}{\sqrt{(1 - v)(1 + v)}}$이다. $\operatorname{artanh} v = \frac{1}{2}\ln\frac{1 + v}{1 - v}$이므로 이것은 $\exp(-\chi)$이다.

**(4)의 증명.** 앞 문장은 (1)이다. $k = \nu'(u + w)$, $w \in u^{\perp}$으로 쓰자. $v_u(e_0) = \frac{1}{\gamma}e_0 - u$이므로 $\eta(w, v_u(e_0)) = \frac{1}{\gamma}\eta(w, e_0)$이다. 이것이 $0$이면
$$
\nu = -\eta(k, e_0) = -\nu'\eta(u, e_0) = \nu'\gamma
$$
이다.

**(5)의 증명.** [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 (2)와 (3)에 의해 $L_u^{-1}k$는 미래 빛꼴 벡터이고, 시간 성분은 $-\eta(L_u^{-1}k, e_0) = -\eta(k, u) = \nu'$이므로 $\mathbf{e}'$이 꼭 하나 있다. $c = \cos \theta = \langle \mathbf{a}, \mathbf{e} \rangle$로 쓰고 $\mathbf{e} = c\mathbf{a} + \mathbf{y}$, $\langle \mathbf{a}, \mathbf{y} \rangle = 0$으로 나누자. $\gamma^2 v^2 = \gamma^2 - 1$이고, 부스트의 (3)에 의해 $L_u^{-1}$은 $\gamma(1, -v\mathbf{a})$의 부스트이므로 $L_u^{-1}(1, \mathbf{e})$의 공간 성분은
$$
\begin{aligned}
&\mathbf{e} - \Bigl(1 - \frac{\gamma vc}{1 + \gamma}\Bigr)\gamma v\mathbf{a} \\
&\quad = \mathbf{y} + \bigl(c - \gamma v + (\gamma - 1)c\bigr)\mathbf{a} \\
&\quad = \mathbf{y} + \gamma(c - v)\mathbf{a}
\end{aligned}
$$
이다. 시간 성분 $\gamma(1 - vc)$로 나누면
$$
\mathbf{e}' = \frac{c - v}{1 - vc}\,\mathbf{a} + \frac{1}{\gamma(1 - vc)}\,\mathbf{y}
$$
이다. $\mathbf{a}$와의 내적이 $\cos \theta'$이므로 첫째 식과 셋째 식이 나온다. 아크코사인의 (1)의 (ii)에 의해 $\sin \theta, \sin \theta' \ge 0$이고, $\lVert \mathbf{e} \rVert = \lVert \mathbf{e}' \rVert = 1$이므로 $\sin \theta = \lVert \mathbf{y} \rVert$, $\sin \theta' = \lVert \mathbf{e}' - \cos \theta'\,\mathbf{a} \rVert$이다. 셋째 식의 노름이 둘째 식이다.

**(6)의 증명.** (5)의 첫 식에서
$$
1 + \cos \theta' = \frac{(1 - v)(1 + \cos \theta)}{1 - v\cos \theta}
$$
이므로 $\cos \theta' = -1$인 것은 $\cos \theta = -1$과 같다. 이것이 첫 문장이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\sin \theta = 2\sin(\theta/2)\cos(\theta/2)$이고 $1 + \cos \theta = 2(\cos(\theta/2))^2$이므로, $\theta \ne \pi$이면 반각의 몫은 $\sin \theta/(1 + \cos \theta)$이다. $\theta'$에서도 그렇다. 따라서
$$
\begin{aligned}
\frac{\sin \theta'}{1 + \cos \theta'} &= \frac{1}{\gamma(1 - v)} \cdot \frac{\sin \theta}{1 + \cos \theta} \\
&= \exp(\chi)\,\frac{\sin \theta}{1 + \cos \theta}
\end{aligned}
$$
이다. 마지막 등호는 (3)의 계산이다.

$c \in [-1, 1]$에서 $g(c) = (c - v)/(1 - vc)$라 하자. $1 - vc > 0$이고
$$
\begin{aligned}
1 + g(c) &= \frac{(1 - v)(1 + c)}{1 - vc} \ge 0, \\
1 - g(c) &= \frac{(1 + v)(1 - c)}{1 - vc} \ge 0
\end{aligned}
$$
이므로 $g(c) \in [-1, 1]$이다. $c_1 > c_2$이면
$$
\begin{aligned}
&g(c_1) - g(c_2) \\
&\quad = \frac{(1 - v^2)(c_1 - c_2)}{(1 - vc_1)(1 - vc_2)} > 0
\end{aligned}
$$
이므로 $g$는 순증가이다. $-v$로 만든 같은 꼴의 함수가 $g$의 역함수이므로 $g$는 $[-1, 1]$에서 자신으로 가는 전단사이다. 아크코사인의 (1)의 (i)과 (iv)에 의해 $\cos$는 $[0, \pi]$에서 $[-1, 1]$로 가는 순감소인 전단사이므로 $\theta$에 $\arccos g(\cos \theta)$를 대응시키는 함수는 순증가인 전단사이다. $v > 0$이고 $0 < \theta < \pi$이면 $c = \cos \theta$에서
$$
c - g(c) = \frac{v(1 - c^2)}{1 - vc} > 0
$$
이므로 $\cos \theta' < \cos \theta$이고 $\theta' > \theta$이다.

**(7)의 증명.** 아크코사인의 (3)에 의해 $\arccos(-y) = \pi - \arccos y$이므로 $\vartheta = \pi - \theta$, $\vartheta' = \pi - \theta'$이다. $\cos \vartheta' = -\cos \theta'$을 (5)의 첫 식에 넣으면
$$
\cos \vartheta' = \frac{\cos \vartheta + v}{1 + v\cos \vartheta}
$$
이다. 이것은 (5)의 첫 식에서 $\theta$를 $\vartheta$로, $v$를 $-v$로 바꾼 것이고, $\sin \vartheta = \sin \theta$이고 $\sin \vartheta' = \sin \theta'$이므로 둘째 식에서도 그렇다. (6)의 첫 부분은 이 두 식만 썼고 $\operatorname{artanh}(-v) = -\chi$이므로 (7)의 식이 나온다. 마지막 문장은 $\theta' > \theta$에서 나온다.
:::

## 예시와 반례

:::example[멀어지는 관찰자와 다가오는 관찰자]
빛과 같은 쪽으로 속도 $\frac{3}{5}$로 달아나는 관찰자는 $\sqrt{\frac{2/5}{8/5}} = \frac{1}{2}$이므로 진동수를 절반으로 잽니다. 같은 빠르기로 마주 오는 관찰자는 $v = -\frac{3}{5}$이므로 두 배로 잽니다. 두 비율의 곱은 $1$입니다.
:::

:::example[앞쪽으로 모이는 별]
$n = 2$이고 관찰자가 $\mathbf{a}$ 방향으로 속도 $\frac{3}{5}$로 달린다고 합시다. 표준 관찰자가 보기에 바로 옆, 곧 $\vartheta = \frac{\pi}{2}$에 있는 별은 $\cos \vartheta' = \frac{3}{5}$인 방향에 보입니다. $\vartheta'$은 약 $53^\circ$입니다. 반각의 몫은 $1$에서 $\frac{\sin \vartheta'}{1 + \cos \vartheta'} = \frac{4/5}{8/5} = \frac{1}{2}$로 줄고, $\exp(-\ln 2) = \frac{1}{2}$과 맞습니다. 뒤쪽 반의 일부가 앞으로 넘어와, 앞쪽 반원에는 표준 관찰자가 $\cos \vartheta > -\frac{3}{5}$에서 보던 별이 모두 들어옵니다.
:::

:::counterexample[직각이라는 말은 누가 재는지 밝혀야 한다]
$\gamma = \frac{5}{4}$일 때, 표준 관찰자가 재는 진행 방향이 $\mathbf{v}$와 직각이면 $\nu' = \frac{5}{4}\nu$이고, 움직이는 관찰자가 재는 진행 방향이 상대속도와 직각이면 $\nu' = \frac{4}{5}\nu$입니다. 두 경우는 서로 다른 빛입니다. 뒤의 경우는 표준 관찰자에게 $\langle \mathbf{v}, \mathbf{e} \rangle = \frac{9}{25}$인 빛이고, $\frac{5}{4}(1 - \frac{9}{25}) = \frac{4}{5}$로 맞습니다.
:::

:::counterexample[진동수는 빛만의 성질이 아니다]
같은 $k = (1, 1)$을 $n = 1$에서 속도 $v$인 관찰자가 재면 진동수는 $\sqrt{(1 - v)/(1 + v)}$이고, $v$를 바꾸면 모든 양수가 나옵니다. $k$ 하나만 주고 "이 빛의 진동수"를 물으면 답이 없습니다. 관찰자에게 달리지 않는 것은 두 빛꼴 벡터의 $\eta$의 값 같은 것입니다.
:::

## 확인 질문

:::check[$v = 0$이면 (5)와 (6)은 무엇이 되는가?]
$\gamma = 1$, $\chi = 0$이므로 $\mathbf{e}' = \mathbf{e}$이고 $\theta' = \theta$입니다.
:::

:::check[$n = 1$이면 광행차가 있는가?]
단위벡터는 $(1)$과 $(-1)$뿐이므로 $\theta$는 $0$이나 $\pi$이고, (5)의 식에서 $\theta' = \theta$입니다. 방향은 바뀌지 않고 진동수만 (3)에 따라 바뀝니다.
:::
